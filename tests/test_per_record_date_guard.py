import unittest

import overseas_stocks as stocks
import update
from stock_dates import date_regressions


def stock(symbol, price, fundamentals, period='2026-10', basis='issuer_report_end'):
    return {'symbol': symbol, 'priceAsOf': price, 'returnAsOf': price, 'riskAsOf': price, 'valuationAsOf': price,
            'fundamentalsAsOf': fundamentals,
            'financials': {'period': period, 'reportDate': fundamentals, 'dateBasis': basis},
            '_officialHistory': {'quarterly': {'new': 1}}}


class OverseasRowGuardTests(unittest.TestCase):
    def test_only_the_regressed_company_keeps_its_published_row(self):
        previous = {'AMAT': stock('AMAT', '2026-12-04', '2026-10-31'), 'MSFT': stock('MSFT', '2026-12-04', '2026-09-30')}
        rows = [stock('AMAT', '2026-12-09', '2026-07-26', '2026-07'), stock('MSFT', '2026-12-09', '2026-09-30')]
        kept = stocks.keep_regressed_rows(rows, previous, {'AMAT': {'quarterly': {'saved': 1}}})
        self.assertEqual(list(kept), ['AMAT'])
        self.assertIn('fundamentalsAsOf', kept['AMAT'])
        self.assertEqual(rows[0]['priceAsOf'], '2026-12-04')
        self.assertEqual(rows[0]['retainedPrevious'], kept['AMAT'])
        self.assertEqual(rows[0]['_officialHistory'], {'quarterly': {'saved': 1}})
        self.assertEqual(rows[1]['priceAsOf'], '2026-12-09')
        self.assertNotIn('retainedPrevious', rows[1])

    def test_issuer_quarter_end_refining_a_month_end_is_not_kept_back(self):
        previous = {'NVDA': stock('NVDA', '2026-12-04', '2026-10-31', basis='provider_month_end')}
        rows = [stock('NVDA', '2026-12-09', '2026-10-25')]
        self.assertEqual(stocks.keep_regressed_rows(rows, previous, {}), {})
        self.assertEqual(date_regressions(previous['NVDA'], rows[0]), [])


class FundRowGuardTests(unittest.TestCase):
    SRC = ("/*__DATA_FUNDS_BEGIN__*/\n"
           "{c:'000001',navdate:'2026-12-08',returnAsOf:'2026-12-08',nav:1.1},\n"
           "{c:'000002',navdate:'2026-12-08',returnAsOf:'2026-12-08',nav:2.1},\n"
           "/*__DATA_FUNDS_END__*/")

    def test_a_fund_whose_source_went_back_keeps_its_row_and_others_update(self):
        patches = {'000001': {'navdate': "'2026-12-05'", 'nav': '1.0'},
                   '000002': {'navdate': "'2026-12-09'", 'nav': '2.2'}}
        regressed = update.regressed_fund_patches(self.SRC, patches)
        self.assertEqual(list(regressed), ['000001'])
        self.assertIn('2026-12-05', regressed['000001'])
        src, changed = update.apply_fund_patches(self.SRC, patches)
        self.assertEqual(changed, 1)
        self.assertIn("{c:'000001',navdate:'2026-12-08',returnAsOf:'2026-12-08',nav:1.1}", src)
        self.assertIn("c:'000002',navdate:'2026-12-09'", src)
        self.assertIn('nav:2.2', src)

    def test_patches_without_dates_still_apply(self):
        src, changed = update.apply_fund_patches(self.SRC, {'000001': {'nav': '1.2'}})
        self.assertEqual(changed, 1)
        self.assertIn('nav:1.2', src)


if __name__ == '__main__':
    unittest.main()
