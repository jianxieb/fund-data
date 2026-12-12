#!/usr/bin/env python3
"""Wait until Cboe's official VIX history has the close for a given index date.

The on-time refresh at 16:05 New York publishes that day's index close, but VIX
settles after 16:15 and Cboe adds the row to VIX_History.csv hours later. This
polls the same file that scripts/build_condition_vix.py reads and reports
ready=true once a settled close for the date is there, so the workflow can
start a catch-up refresh. It never writes data; the refresh does that.
"""
import argparse
import os
import sys
import time
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts import build_condition_vix as vix

INTERVAL = timedelta(minutes=10)
# A GitHub-hosted job stops after six hours; the workflow chains two waits.
BUDGET = timedelta(minutes=340)
# Older dates are not worth a day of polling; the next close's refresh carries them.
MAX_AGE = timedelta(days=4)


def settled_at(day):
    return datetime.combine(day, vix.SETTLED, vix.NEW_YORK)


def latest_close(fetch=vix.source):
    """The last settled Cboe close date in the current file, or the reason it is unknown."""
    try:
        saved = fetch(refresh=True)
        series, _ = vix.parse(saved['raw'], datetime.fromisoformat(saved['fetchedAt']))
        return series[-1][0], None
    except Exception as error:  # Retried on the next poll; a refresh records lasting failures.
        return None, str(error) or type(error).__name__


def wait(day, now=lambda: datetime.now(timezone.utc), sleep=time.sleep, fetch=vix.source,
         interval=INTERVAL, budget=BUDGET):
    """Return True once Cboe has the close for day, False when the budget runs out first."""
    started = now()
    if started - settled_at(day) > MAX_AGE:
        print('%s 已过去太久，不再等待' % day.isoformat(), flush=True)
        return False
    deadline = started + budget
    while True:
        current = now()
        if current < settled_at(day):
            pause = settled_at(day) - current
        else:
            last, error = latest_close(fetch)
            if last and last >= day.isoformat():
                print('Cboe 已有 %s VIX 收盘（文件最新 %s）' % (day.isoformat(), last), flush=True)
                return True
            print('%s Cboe 尚无 %s VIX：%s' % (current.astimezone(vix.NEW_YORK).strftime('%H:%M'), day.isoformat(),
                                              error or '文件最新 ' + last), flush=True)
            pause = interval
        if current + pause > deadline:
            return False
        sleep(pause.total_seconds())


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('date', type=date.fromisoformat, help='index close date still missing its VIX')
    parser.add_argument('--budget-minutes', type=int, default=int(BUDGET.total_seconds() // 60))
    options = parser.parse_args(argv)
    ready = wait(options.date, budget=timedelta(minutes=options.budget_minutes))
    if not ready:
        print('::warning::%s VIX 仍未出现在 Cboe 日线中' % options.date.isoformat(), flush=True)
    output = os.environ.get('GITHUB_OUTPUT')
    if output:
        with open(output, 'a', encoding='utf-8') as handle:
            handle.write('ready=%s\n' % ('true' if ready else 'false'))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
