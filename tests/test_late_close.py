import os
import tempfile
import unittest
from datetime import date, datetime, timedelta, timezone

from scripts import build_condition_vix as vix
from scripts import late_close

HEADER = 'DATE,OPEN,HIGH,LOW,CLOSE\n'
THROUGH_10 = HEADER + '12/09/2026,1,1,1,16.66\n12/10/2026,1,1,1,16.10\n'
THROUGH_11 = THROUGH_10 + '12/11/2026,1,1,1,15.94\n'
DAY = date(2026, 12, 11)


def utc(hour, minute=0, day=11):
    return datetime(2026, 12, day, hour, minute, tzinfo=timezone.utc)


class Clock:
    """A fake clock whose sleep advances time, with Cboe's file changing at set moments."""

    def __init__(self, start, versions):
        self.now, self.versions, self.fetches, self.sleeps = start, versions, [], []

    def sleep(self, seconds):
        self.sleeps.append(seconds)
        self.now += timedelta(seconds=seconds)

    def fetch(self, refresh=False):
        assert refresh, 'polling must read the live Cboe file'
        self.fetches.append(self.now)
        raw = [raw for since, raw in self.versions if self.now >= since][-1]
        if isinstance(raw, Exception):
            raise raw
        return {'sourceUrl': vix.SOURCE_URL, 'fetchedAt': self.now.isoformat(), 'sha256': vix.digest(raw), 'raw': raw}

    def wait(self, budget=late_close.BUDGET):
        return late_close.wait(DAY, now=lambda: self.now, sleep=self.sleep, fetch=self.fetch, budget=budget)


class LateCloseTests(unittest.TestCase):
    def test_waits_for_settlement_then_polls_until_cboe_adds_the_row(self):
        # Refresh at 16:05 New York; Cboe publishes the row at 21:20 New York (02:20 UTC).
        clock = Clock(utc(21, 7), [(utc(0), THROUGH_10), (utc(2, 20, 12), THROUGH_11)])
        self.assertTrue(clock.wait())
        self.assertEqual(clock.fetches[0], utc(22), 'no poll before 17:00 New York')
        self.assertEqual(clock.sleeps[1:], [600.0] * (len(clock.sleeps) - 1))
        self.assertLessEqual(clock.now - utc(2, 20, 12), late_close.INTERVAL)

    def test_a_row_dated_today_is_not_taken_before_it_settles(self):
        # Even a file that already lists the day does not count until 17:00 New York.
        clock = Clock(utc(21, 30), [(utc(0), THROUGH_11)])
        self.assertTrue(clock.wait())
        self.assertEqual(clock.fetches, [utc(22)])

    def test_source_errors_are_retried_and_the_budget_ends_the_wait(self):
        clock = Clock(utc(22), [(utc(0), TimeoutError('timed out')), (utc(23), THROUGH_10)])
        self.assertFalse(clock.wait(budget=timedelta(hours=2)))
        self.assertLessEqual(clock.now, utc(22) + timedelta(hours=2))
        self.assertEqual(len(clock.fetches), 13, "every 10 minutes from 17:00 to 19:00 New York")

    def test_a_date_long_past_is_not_polled(self):
        clock = Clock(utc(22, day=16), [(utc(0), THROUGH_10)])
        self.assertFalse(clock.wait())
        self.assertEqual(clock.fetches, [])

    def test_main_reports_readiness_to_the_workflow(self):
        with tempfile.TemporaryDirectory() as temp:
            output = os.path.join(temp, 'out')
            original = late_close.wait
            try:
                late_close.wait = lambda day, budget: day == DAY and budget == timedelta(minutes=30)
                os.environ['GITHUB_OUTPUT'] = output
                self.assertEqual(late_close.main(['2026-12-11', '--budget-minutes', '30']), 0)
                late_close.wait = lambda day, budget: False
                late_close.main(['2026-12-11'])
            finally:
                late_close.wait = original
                del os.environ['GITHUB_OUTPUT']
            with open(output, encoding='utf-8') as handle:
                self.assertEqual(handle.read(), 'ready=true\nready=false\n')
            with self.assertRaises(SystemExit):
                late_close.main(['12/11/2026'])


if __name__ == '__main__':
    unittest.main()
