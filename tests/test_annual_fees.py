import math
import unittest

import annual_fees


class AnnualFeeEstimates(unittest.TestCase):
    def test_momentum_funds_keep_their_own_identity_and_enter_scheduled_updates(self):
        from update import BM_DEFS
        expected = {'SPMO': (.13, '2015-10-09'), 'MTUM': (.15, '2013-04-16'),
                    'XMMO': (.34, '2005-03-03'), 'FDMO': (.15, '2016-09-12')}
        for symbol, (fee, inception) in expected.items():
            with self.subTest(symbol=symbol):
                data = annual_fees.fee_metadata(symbol)
                self.assertEqual((data['expenseRatio'], data['inception']), (fee, inception))
                self.assertEqual(data['category'], '动量策略')
                self.assertEqual(data['section'], 'other')
                self.assertEqual(data['leverage'], 1)
                self.assertEqual(data['feeCheckedAt'], '2026-10-15')
                self.assertIn('Momentum', data['underlying'])
                self.assertEqual([row[0] for row in BM_DEFS].count(symbol), 1)
        self.assertEqual(annual_fees.fee_metadata('MTUM')['currentIndexSince'], '2020-11-23')
        self.assertEqual(annual_fees.fee_metadata('XMMO')['currentIndexSince'], '2019-06-24')

    def test_qqqm_is_a_distinct_lower_fee_nasdaq_product(self):
        qqqm, qqq = annual_fees.fee_metadata('QQQM'), annual_fees.fee_metadata('QQQ')
        self.assertEqual(qqqm['section'], 'main')
        self.assertEqual(qqqm['underlying'], qqq['underlying'])
        self.assertEqual(qqqm['inception'], '2020-10-13')
        self.assertEqual(qqqm['expenseRatio'], .15)
        self.assertEqual(qqqm['feeCheckedAt'], '2026-10-07')
        self.assertLess(qqqm['expenseRatio'], qqq['expenseRatio'])
        from update import BM_DEFS
        self.assertEqual([row[0] for row in BM_DEFS].count('QQQM'), 1)

    def test_calendar_accrual_matches_browser_math_including_leap_day(self):
        actual = annual_fees.addback_factor(1.7, '2020-01-01', '2021-01-01')
        expected = math.pow(1 - 0.017 / 365.2425, -366)
        self.assertAlmostEqual(actual, expected, places=12)
        self.assertEqual(annual_fees.addback_factor(0, '2020-01-01', '2021-01-01'), 1)
        for rate in (None, -1, 100, math.nan):
            with self.assertRaises(ValueError):
                annual_fees.addback_factor(rate, '2020-01-01', '2021-01-01')

    def test_semiconductor_fee_and_benchmark_identity_are_not_inferred_from_SOXX(self):
        self.assertEqual(annual_fees.fee_metadata('USD')['underlying'], 'Dow Jones U.S. Semiconductors Index')
        soxl = annual_fees.fee_metadata('SOXL')
        self.assertEqual(soxl['expenseRatio'], 0.75)
        self.assertEqual(soxl['feeAddbackRate'], 0.71)
        self.assertEqual(annual_fees.fee_metadata('QQQI')['style'], '主动期权')
        metadata = annual_fees.fee_metadata('QQQI')
        self.assertNotIn('sourceUrl', metadata)
        self.assertEqual(metadata['identityUrl'], metadata['feeSourceUrl'])


if __name__ == '__main__':
    unittest.main()
