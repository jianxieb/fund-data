import hashlib
import json
import unittest
from bisect import bisect_right
from pathlib import Path

import annual_fees
import update


ROOT = Path(__file__).resolve().parents[1]
EXPECTED = {
    # symbol: (category, style, fee %, inception, underlying index)
    'VTI': ('全市场宽基', '宽基指数', .03, '2001-05-24', 'Morningstar US Total Market Index'),
    'VXUS': ('全市场宽基', '宽基指数', .05, '2011-01-26', 'FTSE Global All Cap ex US Index'),
    'SCHG': ('风格与因子', '成长指数', .04, '2009-12-11', 'Dow Jones U.S. Large-Cap Growth Total Stock Market Index'),
    'QUAL': ('风格与因子', '质量指数', .15, '2013-07-16', 'MSCI USA Sector Neutral Quality Index'),
    'SCHD': ('风格与因子', '股息指数', .06, '2011-10-20', 'Dow Jones U.S. Dividend 100 Index'),
}


class BroadAndStyleEtfTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        block = (ROOT / 'data/snapshot.js').read_text().split('/*__DATA_BM_BEGIN__*/', 1)[1].split('/*__DATA_BM_END__*/', 1)[0]
        cls.benchmarks = {row['n']: row for row in (
            json.loads(line.rstrip(',')) for line in block.splitlines() if line.startswith('{'))}
        catalog = json.loads((ROOT / 'data/portfolio/catalog.js').read_text().split('=', 1)[1].strip().rstrip(';'))
        cls.assets = {row['code']: row for row in catalog['assets'] if row['id'].startswith('us:')}
        cls.fx = dict(json.loads((ROOT / catalog['fx']['historyUrl']).read_text())['series'])

    def history(self, symbol):
        return json.loads((ROOT / self.assets[symbol]['historyUrl']).read_text())

    def test_each_fund_keeps_its_issuer_identity_in_the_daily_refresh_and_portfolio(self):
        for symbol, (category, style, fee, inception, underlying) in EXPECTED.items():
            with self.subTest(symbol=symbol):
                facts, row, asset = annual_fees.ETFS[symbol], self.benchmarks[symbol], self.assets[symbol]
                self.assertEqual([r[0] for r in update.BM_DEFS].count(symbol), 1)
                self.assertEqual((facts['section'], facts['category'], facts['style'], facts['leverage']), ('other', category, style, 1))
                self.assertEqual((facts['expenseRatio'], facts['inception'], facts['underlying']), (fee, inception, underlying))
                self.assertEqual((facts['distribution'], facts['checkedAt']), ('季度', '2026-12-06'))
                self.assertEqual(row['identityUrl'], facts['sourceUrl'])
                self.assertEqual(row['feeCheckedAt'], facts['checkedAt'])
                self.assertEqual((row['basis'], row['status']), ('provider_adjusted_close', 'computed'))
                self.assertIn('/' + symbol + '/', row['sourceUrl'])
                self.assertEqual((asset['id'], asset['expenseRatio'], asset['category']), ('us:' + symbol, fee, category))

    def test_index_changes_predate_every_displayed_window(self):
        # VTI's current index was renamed from CRSP to Morningstar on 2026-07-28
        # without a methodology change; Vanguard's spliced benchmark starts it on 2013-06-03.
        for symbol in ('VTI', 'VXUS'):
            with self.subTest(symbol=symbol):
                row = self.benchmarks[symbol]
                self.assertEqual(row['currentIndexSince'], '2013-06-03')
                self.assertTrue(row['historyNote'].startswith('2013-06-03起'))
                self.assertTrue(all(p['start'] is None or p['start'] >= row['currentIndexSince'] for p in row['periods']))
        self.assertIn('CRSP US Total Market Index', self.benchmarks['VTI']['historyNote'])
        for symbol in ('SCHG', 'QUAL', 'SCHD'):
            self.assertNotIn('currentIndexSince', self.benchmarks[symbol])

    def test_all_periods_use_the_funds_own_hashed_history_and_exact_fx_dates(self):
        for symbol in EXPECTED:
            with self.subTest(symbol=symbol):
                row, asset = self.benchmarks[symbol], self.assets[symbol]
                raw = (ROOT / asset['historyUrl']).read_bytes()
                self.assertEqual(hashlib.sha256(raw).hexdigest(), asset['sha256'])
                self.assertEqual(row['historySha256'], asset['sha256'])
                history = json.loads(raw)
                self.assertEqual((history['id'], history['currency'], history['dividends']), ('us:' + symbol, 'USD', 'reinvested'))
                self.assertGreaterEqual(history['first'], row['inception'])
                self.assertEqual(history['first'], row['first'])
                prices = dict(history['series'])
                for index, period in enumerate(row['periods']):
                    factor = prices[period['end']] / prices[period['start']]
                    self.assertAlmostEqual(row['usd'][index], (factor - 1) * 100, places=7)
                    yuan = factor * self.fx[period['fxEnd']] / self.fx[period['fxStart']]
                    self.assertAlmostEqual(row['cny'][index], (yuan - 1) * 100, places=7)

    def test_quarterly_cash_records_are_published_for_each_fund(self):
        source = (ROOT / 'data/etf-distributions.js').read_text()
        products = json.loads(source.split('=', 1)[1].strip().rstrip(';'))['products']
        for symbol in EXPECTED:
            with self.subTest(symbol=symbol):
                item = products[symbol]
                self.assertIn(item['status'], {'recorded', 'stale'})
                self.assertEqual(item['frequency'], '季度')
                self.assertTrue(item['records'])
                self.assertTrue(all(item['first'] <= r['exDate'] <= item['through'] and r['perShare'] > 0 for r in item['records']))

    def test_observed_total_returns_agree_with_independent_issuer_disclosures(self):
        # Market-price average annual total returns: Vanguard VTI profile (2026-11-30),
        # Vanguard F3369 fact sheet, Schwab product pages and iShares QUAL page (2026-09-30).
        # Issuers annualize over nominal years; closing-price and reinvestment conventions differ slightly.
        disclosures = {
            'VTI': ('2026-11-30', {1: 8.60, 3: 18.35, 5: 10.63, 10: 14.04}),
            'VXUS': ('2026-09-30', {1: 18.63, 3: 20.16, 5: 9.37, 10: 9.19}),
            'SCHG': ('2026-09-30', {1: 13.08, 3: 26.04, 5: 14.72, 10: 18.69}),
            'QUAL': ('2026-09-30', {1: 15.31, 3: 20.23, 5: 12.33, 10: 14.31}),
            'SCHD': ('2026-09-30', {1: 23.32, 3: 15.45, 5: 9.47, 10: 12.44}),
        }
        for symbol, (end, returns) in disclosures.items():
            series = self.history(symbol)['series']
            days, prices = [d for d, _ in series], dict(series)
            close = lambda day: prices[days[bisect_right(days, day) - 1]]
            for years, issuer_return in returns.items():
                with self.subTest(symbol=symbol, years=years):
                    start = str(int(end[:4]) - years) + end[4:]
                    actual = ((close(end) / close(start)) ** (1 / years) - 1) * 100
                    self.assertLess(abs(actual - issuer_return), .04)


if __name__ == '__main__':
    unittest.main()
