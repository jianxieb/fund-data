import hashlib
import json
import unittest
from datetime import date, timedelta
from pathlib import Path

import overseas_stocks as stocks
import update

ROOT = Path(__file__).resolve().parents[1]
SCORE_FIELDS = ('vol', 'mdd', 'start', 'end', 'years', 'observations', 'status')


def daily(first, count, step=1.0005):
    """Weekday closes that rise steadily and fall 20% once, so drawdown is known."""
    day, value, rows = first, 100.0, []
    while len(rows) < count:
        if day.weekday() < 5:
            rows.append((day.isoformat(), value))
            value *= 0.8 if len(rows) == count // 2 else step
        day += timedelta(days=1)
    return rows


def hashed(url, sha256):
    raw = (ROOT / url).read_bytes()
    if hashlib.sha256(raw).hexdigest() != sha256:
        raise AssertionError('history checksum mismatch: ' + url)
    return json.loads(raw)


class PipelineTenYearRisk(unittest.TestCase):
    def test_benchmarks_carry_a_full_ten_year_usd_window_or_say_history_is_short(self):
        long = dict(daily(date(2015, 1, 2), 2950))
        short = dict(daily(date(2023, 1, 2), 800))
        for series, status in ((long, 'available'), (short, 'insufficient_history')):
            with self.subTest(status=status):
                end = max(series)
                computed = update.bench_compute(end, history_loader=lambda symbol: series)
                row = next(r for r in computed['bm'] if r['n'] == 'SPY')
                closes = sorted((d, v) for d, v in series.items() if d <= end)
                expected = {**update.risk_window(closes, row['asOf'], 10), 'currency': 'USD'}
                self.assertEqual(row['riskUSD10'], expected)
                self.assertEqual(row['riskUSD10']['status'], status)
                if status == 'available':
                    self.assertAlmostEqual(row['riskUSD10']['mdd'], -20.0)
                else:
                    self.assertIsNone(row['riskUSD10']['mdd'])

    def test_stock_reference_adds_ten_year_usd_risk_without_fx(self):
        series = daily(date(2015, 1, 2), 2950)
        usd = stocks.performance(series, series[-1][0])
        result = stocks.comparison_performance(series, usd, [])
        self.assertEqual(result['riskUSD10'], {**update.risk_window(series, series[-1][0], 10), 'currency': 'USD'})
        self.assertEqual(result['riskUSD10']['status'], 'available')
        self.assertAlmostEqual(result['riskUSD10']['mdd'], -20.0)


class PublishedTenYearRisk(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        block = (ROOT / 'data/snapshot.js').read_text().split('/*__DATA_BM_BEGIN__*/', 1)[1].split('/*__DATA_BM_END__*/', 1)[0]
        cls.rows = [json.loads(line.rstrip(',')) for line in block.splitlines() if line.startswith('{')]
        cls.indices = {a['name']: a for a in json.loads((ROOT / 'data/return-comparison/catalog.json').read_text())['assets']}

    def assert_same_window(self, published, recomputed, label):
        for key in SCORE_FIELDS:
            value = published[key]
            if isinstance(value, float):
                self.assertAlmostEqual(value, recomputed[key], places=7, msg=label + ' ' + key)
            else:
                self.assertEqual(value, recomputed[key], label + ' ' + key)
        self.assertEqual(published['currency'], 'USD')

    def test_every_benchmark_row_matches_its_own_published_daily_history(self):
        checked = 0
        for row in self.rows:
            with self.subTest(row=row['n']):
                if row.get('historyUrl'):
                    history = hashed(row['historyUrl'], row['historySha256'])
                else:
                    # Price indices publish their daily path for the return-comparison page;
                    # a refresh stage may move one before the other, so compare only the same day.
                    asset = self.indices[row['n']]
                    self.assertEqual(asset['basis'], 'price_index')
                    history = hashed(asset['historyUrl'], asset['sha256'])
                    if history['asOf'] != row['asOf']:
                        continue
                closes = sorted((d, v) for d, v in history['series'] if d <= row['asOf'] and v > 0)
                self.assertEqual(closes[-1][0], row['asOf'])
                self.assert_same_window(row['riskUSD10'], update.risk_window(closes, row['asOf'], 10), row['n'])
                checked += 1
        self.assertGreaterEqual(checked, len(self.rows) - 3)

    def test_stock_reference_matches_its_published_daily_history(self):
        catalog = json.loads((ROOT / 'data/portfolio/catalog.js').read_text().split('=', 1)[1].strip().rstrip(';'))
        line = next(l for l in (ROOT / 'data/overseas-stocks.js').read_text().splitlines() if l.startswith('var OVERSEAS_STOCKS='))
        references = [s for s in json.loads(line[len('var OVERSEAS_STOCKS='):-1]) if s.get('indexReference')]
        self.assertEqual([s['symbol'] for s in references], ['BRK-B'])
        for stock in references:
            asset = next(a for a in catalog['assets'] if a['id'] == 'stock:' + stock['symbol'])
            history = hashed(asset['historyUrl'], asset['sha256'])
            if history['asOf'] != stock['returnAsOf']:
                self.skipTest('portfolio history and stock row are from different refresh days')
            series = [row for row in history['series'] if row[0] <= stock['returnAsOf']]
            self.assert_same_window(stock['indexComparison']['riskUSD10'],
                                    update.risk_window(series, stock['returnAsOf'], 10), stock['symbol'])

    def test_scored_rows_have_a_full_window_and_short_histories_say_so(self):
        for row in self.rows:
            risk, ten = row['riskUSD10'], row['periods'][4]
            with self.subTest(row=row['n']):
                if ten['start'] is None:
                    self.assertNotEqual(risk['status'], 'available')
                    self.assertIsNone(risk['mdd'])
                else:
                    self.assertEqual(risk['status'], 'available')
                    self.assertLessEqual(risk['windowStart'], ten['start'])
                    self.assertGreaterEqual(risk['observations'], risk['requiredObservations'])


if __name__ == '__main__':
    unittest.main()
