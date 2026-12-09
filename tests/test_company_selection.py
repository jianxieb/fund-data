import json
import tempfile
import unittest
from copy import deepcopy
from datetime import date, datetime
from pathlib import Path
from unittest.mock import patch

from company_selection import assess
from us_stock_groups import classify

ROOT = Path(__file__).resolve().parents[1]


class CompanySelectionTests(unittest.TestCase):
    def setUp(self):
        # Historical conclusions require historical inputs. New daily filings
        # must not rewrite these cases or inherit their old group approvals.
        fixture = ROOT / 'tests/fixtures/company-selection-20261020.json'
        inputs = json.loads(fixture.read_text())
        selection = patch('company_selection.PATH', fixture)
        selection.start()
        self.addCleanup(selection.stop)
        self.us = inputs['us']
        for row in self.us.values():
            classify(row, inputs['asOf'])

    def test_numeric_outperformance_alone_cannot_select_an_unreviewed_company(self):
        annual = [dict(period=str(y)+'-12', profit=100, cash=200) for y in range(2021,2026)]
        result = assess('UNREVIEWED', 'us', '2026-06-30', '2026-10-18', 100, 200, annual, 500)
        self.assertEqual(result['groups'], ['other'])
        self.assertEqual(result['status'], 'pending')

    def test_new_filings_withdraw_historical_approvals(self):
        us = self.us['MSCI']
        self.assertIn('quality', us['screening']['groups'])
        us['financials'].update(reportDate='2026-09-30', publishedAt='2026-10-20')
        result = classify(us, '2026-10-21')['companySelection']
        self.assertEqual(result['groups'], ['other'])
        self.assertEqual(result['status'], 'pending')
        self.assertIn('2026-06-30', result['rationale'])
        self.assertIn('2026-09-30', result['rationale'])
        self.assertTrue(all(not r['qualified'] for r in result['reviews'].values()))

    def test_historical_added_companies_keep_their_reviewed_conclusions(self):
        self.assertIn('growth', self.us['FTNT']['screening']['groups'])
        self.assertEqual(self.us['NOW']['screening']['groups'], ['other'])
        self.assertIn('1.62', self.us['NOW']['companySelection']['rationale'])

    def test_a_new_report_or_missed_disclosure_expires_the_decision(self):
        row = deepcopy(self.us['MSFT'])
        row['financials']['reportDate'] = '2026-09-30'
        self.assertEqual(classify(row, '2026-10-30')['screening']['groups'], ['other'])

    def test_cash_and_earnings_deterioration_still_vetoes_manual_approval(self):
        row = deepcopy(self.us['ANET'])
        row['financials']['ttmCash'] = -1
        result = classify(row, '2026-10-18')
        self.assertEqual(result['screening']['groups'], ['other'])
        self.assertIn('经营现金', result['companySelection']['rationale'])
        self.assertIn('失效', result['companySelection']['rationale'])
        row = deepcopy(self.us['FTNT'])
        row['financials']['operatingGrowth']['value'] = -1
        self.assertNotIn('growth', classify(row, '2026-10-18')['screening']['groups'])

    def test_missing_primary_source_cannot_be_replaced_by_a_retain_label(self):
        fixture = json.loads((ROOT / 'tests/fixtures/company-selection-20261020.json').read_text())
        record = fixture['companies']['us:ANET']
        record['sources'] = []
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'company-selection.json'
            path.write_text(json.dumps({'companies': {'us:ANET': record}}))
            with patch('company_selection.PATH', path):
                result = classify(deepcopy(self.us['ANET']), '2026-10-18')['companySelection']
        self.assertEqual(result['groups'], ['other'])
        self.assertEqual(result['status'], 'pending')

    def test_latest_manufacturing_results_and_split_per_share_basis_are_not_stale(self):
        jabil=self.us['JBL']; f=jabil['financials']
        self.assertEqual(f['NetIncome'],398000000)  # Parent profit, excluding the NCI loss.
        self.assertEqual(f['ttmProfit'],1042000000)
        self.assertEqual(f['OperatingCashFlow'],733000000)  # FY 2002m - first nine months 1269m.
        self.assertEqual(f['CapitalExpenditures'],246000000)
        self.assertEqual(f['publishedAt'],'2026-09-30')
        aph=self.us['APH']; original=aph['financials']['DilutedEPS']
        self.assertEqual(original,1.37)
        self.assertEqual(aph['financials']['ListingDilutedEPSUSD'],.685)
        self.assertAlmostEqual(aph['peDynamic'],aph['price']/(.685*4))
        self.assertAlmostEqual(aph['peStatic'],aph['price']/1.67)
        self.assertIn('8000万美元',aph['research']['earningsReview']['nonOperating'])
        self.assertIn('日均吨位仍下降4.1%',self.us['ODFL']['companySelection']['groupReasons']['growth'])
        self.assertIn('物业',self.us['ODFL']['research']['earningsReview']['nonOperating'])

    def test_new_reviews_do_not_turn_investment_gains_or_falling_profit_into_growth(self):
        copart=self.us['CPRT']
        self.assertEqual(copart['screening']['groups'], ['quality'])
        self.assertAlmostEqual(copart['financials']['operatingGrowth']['value'], -10.5884520021)
        self.assertIn('下降10.6%',copart['companySelection']['groupReasons']['growth'])
        self.assertIn('经营现金下降18.5%',copart['companySelection']['groupReasons']['quality'])
        self.assertIn('8.35亿美元',self.us['ROP']['research']['earningsReview']['nonOperating'])
        self.assertAlmostEqual(self.us['ROP']['financials']['operatingGrowth']['value'],6.6387014408)
        self.assertIsNone(self.us['MSCI']['financials']['roeTTM'])
        self.assertIn('quality',self.us['MSCI']['screening']['groups'])

    def test_fastenal_uses_released_q3_and_single_quarter_cash(self):
        f=self.us['FAST']['financials']
        self.assertEqual(f['reportDate'],'2026-09-30')
        self.assertEqual(f['publishedAt'],'2026-10-14')
        self.assertEqual(f['OperatingCashFlow'],421600000)
        self.assertNotEqual(f['OperatingCashFlow'],1065700000)
        self.assertEqual(f['NetIncome'],401600000)
        self.assertAlmostEqual(f['operatingGrowth']['value'],20.22650056625)

    def test_review_does_not_backdate_endorsements(self):
        self.assertIsNone(assess('ANET','us','2026-06-30','2026-10-16',100,200,[],50))

    def test_positive_cumulative_income_cannot_hide_a_falling_single_quarter(self):
        us = deepcopy(self.us['FTNT'])
        us['financials']['operatingGrowth']['value'] = -50
        self.assertNotIn('growth', classify(us, '2026-10-18')['screening']['groups'])


class CoreProfitBasisTests(unittest.TestCase):
    """Issuers without an operating subtotal use filed pre-tax income, named as such."""

    def row(self, symbol):
        rows = json.loads(next(l.split('=', 1)[1].rstrip(';') for l in (ROOT / 'data/overseas-stocks.js').read_text().splitlines()
                               if l.startswith('var OVERSEAS_STOCKS=')))
        return deepcopy(next(r for r in rows if r['symbol'] == symbol))

    def test_named_issuers_use_labelled_pretax_income_and_others_do_not_fall_back(self):
        catalog = {r['symbol']: r for r in json.loads((ROOT / 'data/overseas-stock-catalog.json').read_text())['stocks']}
        self.assertEqual({s for s, r in catalog.items() if r.get('coreProfitMetric')},
                         {'ADP', 'LLY', 'JNJ', 'ETN', 'KLAC', 'XOM', 'CVX', 'DE', 'GE', 'COHR'})
        row = classify(self.row('KLAC'), '2026-12-09')
        quarters = row['financialHistory']['quarterly']
        self.assertIsNone(row['financials'].get('TotalOperatingIncomeAsReported'))
        self.assertEqual(row['coreProfit']['label'], '税前利润')
        self.assertAlmostEqual(row['coreProfit']['growth']['value'],
                               (quarters['2026-09']['PretaxIncome'] / quarters['2025-09']['PretaxIncome'] - 1) * 100)
        selection = row['companySelection']
        self.assertEqual(selection['coreGrowth']['basis'], 'GAAP税前利润（报表未列营业利润）')
        self.assertEqual(selection['qualityOperatingTrend']['basis'], '税前利润')
        # Without the catalog flag a missing operating line stays a named gap.
        plain = self.row('KLAC')
        del plain['coreProfitMetric']
        plain = classify(plain, '2026-12-09')
        self.assertNotIn('coreProfit', plain)
        self.assertEqual(plain['companySelection']['qualityOperatingTrend']['status'], 'missing')
        self.assertIn('缺营业利润（税前）', plain['companySelection']['qualityOperatingTrend']['reason'])

    def test_a_measured_decline_is_not_reported_as_missing_growth(self):
        reasons = [c['reason'] for c in classify(self.row('JNJ'), '2026-12-09')['companySelection']['reviews']['growth']['checks']
                   if c['label'].startswith('最新单季核心盈利')]
        self.assertEqual(len(reasons), 1)
        self.assertRegex(reasons[0], r'^GAAP税前利润（报表未列营业利润）最新单季同比-99\.5%，未增长$')


class PublishedCompanySelectionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.us = {r['symbol']: r for r in json.loads(next(l.split('=', 1)[1].rstrip(';')
            for l in (ROOT / 'data/overseas-stocks.js').read_text().splitlines() if l.startswith('var OVERSEAS_STOCKS=')))}

    def assert_observed_price(self, row, first_observation):
        # Coverage dates are a lower bound, not a ban on the next daily close.
        observed = date.fromisoformat(row['priceAsOf'])
        self.assertGreaterEqual(observed, date.fromisoformat(first_observation))
        self.assertLessEqual(observed, datetime.fromisoformat(row['fetchedAt']).date())
        self.assertEqual(row['priceAsOf'], row['returnAsOf'])
        self.assertGreater(row['price'], 0)

    def test_new_companies_have_independent_identity_history_and_honest_results(self):
        for code in ['CDNS','KLAC','FTNT','NOW']:
            row = self.us[code]
            self.assertEqual(row['symbol'], code)
            self.assertIn('/'+code+'/', row['returnSourceUrl'])
            self.assert_current_filing(row, '2026-06-30')
            self.assert_observed_price(row, '2026-10-14')
            self.assertTrue(row['companySelection']['newCoverage'])
            self.assertTrue(all(v is not None for v in row['r']))

    def test_selection_refresh_preserves_prices_returns_and_financials(self):
        for row in self.us.values():
            copy = classify(deepcopy(row), '2026-10-18')
            for key in ['price', 'priceAsOf', 'r', 'returnAsOf', 'riskAsOf', 'financials', 'financialHistory', 'analysis']:
                self.assertEqual(copy.get(key), row.get(key), (row['symbol'], key))
            self.assertEqual(copy['companySelection']['checkedAt'], '2026-10-18')
            self.assertEqual(classify(deepcopy(copy), '2026-10-18'), copy)

    def test_added_us_companies_have_current_filings_and_independent_histories(self):
        expected = {'MCO':'2026-06-30','MSCI':'2026-06-30','CTAS':'2026-08-31','ROP':'2026-06-30',
                    'PH':'2026-06-30','FAST':'2026-09-30','CPRT':'2026-07-31','ADSK':'2026-07-31',
                    'JBL':'2026-08-31','LIN':'2026-06-30','WM':'2026-06-30','APH':'2026-06-30','ODFL':'2026-06-30'}
        catalog = json.loads((ROOT/'data/portfolio/catalog.js').read_text().split('=',1)[1].rstrip(';\n'))
        assets = {a['id']:a for a in catalog['assets']}
        reports = json.loads(next(l.split('=',1)[1].rstrip(';') for l in (ROOT/'data/overseas-stocks.js').read_text().splitlines() if l.startswith('var OVERSEAS_REPORTS=')))['reports']
        for symbol, period in expected.items():
            with self.subTest(symbol=symbol):
                row = self.us[symbol]
                self.assert_current_filing(row, period)
                self.assert_observed_price(row, '2026-10-16')
                self.assertTrue(row['companySelection']['newCoverage'])
                self.assertTrue(all(v is not None for v in row['r']))
                self.assertGreaterEqual(len(row['analysis']['annual']), 5)
                asset=assets['stock:'+symbol]
                history=json.loads((ROOT/asset['historyUrl']).read_text())
                self.assertEqual(history['id'], 'stock:'+symbol)
                self.assertEqual(history['currency'], 'USD')
                self.assertEqual(history['dividends'], 'reinvested')
                self.assertGreaterEqual(history['series'][-1][0], '2026-10-16')
                self.assertEqual(history['series'][-1][0], asset['asOf'])
                self.assertTrue(any(r['code']==symbol for r in reports))

    def assert_current_filing(self, row, first_period):
        latest = row['financials']['reportDate']
        self.assertGreaterEqual(date.fromisoformat(latest), date.fromisoformat(first_period))
        published = row['financials'].get('publishedAt')
        if published is None:
            # A provider's new EPS period is not an issuer filing or publication
            # date. It may be shown only as an explicitly incomplete quarter.
            self.assertEqual(row['financials'].get('dataStatus'), 'partial')
            self.assertEqual(row['financials']['dateBasis'], 'provider_month_end')
            self.assertTrue(row['financials']['missingFields'])
            self.assertIn('财季来源缺', row['financials']['missingEvidence'])
            self.assertEqual(row['screening']['groups'], ['other'])
            self.assertTrue(all(not r['qualified'] for r in row['screening']['reviews'].values()))
        else:
            self.assertLessEqual(latest, published)
            self.assertLessEqual(published, row['screening']['checkedAt'])
        self.assertLessEqual(latest, row['screening']['checkedAt'])
        self.assertTrue(row['financials']['sourceUrl'])
        self.assertLessEqual(row['research']['reportPeriod'], latest)

    def test_published_membership_follows_current_evidence_without_fixed_roster_counts(self):
        for row in self.us.values():
            code = row['symbol']
            selection = row['companySelection']
            latest = row['financials']['reportDate']
            groups = selection['groups']
            with self.subTest(code=code):
                expected = [g for g, review in selection['reviews'].items() if review['qualified']] or ['other']
                self.assertEqual(groups, expected)
                if groups == ['other']:
                    self.assertTrue(selection['rationale'])
                if selection.get('reportPeriod') != latest:
                    for group in ('quality', 'growth', 'breakout'):
                        self.assertNotIn(group, groups)
                        self.assertFalse(selection['reviews'][group]['qualified'])


if __name__ == '__main__':
    unittest.main()
