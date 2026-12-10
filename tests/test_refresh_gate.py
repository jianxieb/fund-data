import unittest

from scripts import check_refresh


class RefreshGateTests(unittest.TestCase):
    def test_rejects_missing_or_failed_refresh_stage(self):
        steps = [dict(dataset=name, status='completed', exitCode=0) for name in check_refresh.EXPECTED_STEPS]
        self.assertEqual(check_refresh.check_results({'status': 'completed', 'steps': steps},
                                                      {'summary': {'errors': 0}}), [])
        next(step for step in steps if step['dataset'] == 'indices')['exitCode'] = 1
        self.assertTrue(any('indices' in item for item in check_refresh.check_results(
            {'status': 'partial', 'steps': steps}, {'summary': {'errors': 0}})))

    def test_rejects_date_regression_and_changed_identity_set(self):
        before = {'FUNDS': [dict(c='000001', navdate='2026-09-21', returnAsOf='2026-09-21')],
                  'INDEX_DATA': [dict(c='399001', asof='2026-09-21')],
                  'META': {'navdate': '2026-09-21'}}
        after = {'FUNDS': [dict(c='000001', navdate='2026-09-18', returnAsOf='2026-09-22')],
                 'INDEX_DATA': [dict(c='399006', asof='2026-09-22')],
                 'META': {'navdate': '2026-09-18'}}
        failures = check_refresh.check_snapshots(before, after)
        self.assertTrue(any('FUNDS 000001 navdate' in item for item in failures))
        self.assertTrue(any('INDEX_DATA 标的集合变化' in item for item in failures))
        self.assertTrue(any('META.navdate' in item for item in failures))
        good = {'FUNDS': [dict(c='000001', navdate='2026-09-22', returnAsOf='2026-09-22')],
                'INDEX_DATA': [dict(c='399001', asof='2026-09-21')],
                'META': {'navdate': '2026-09-22'}}
        self.assertEqual(check_refresh.check_snapshots(before, good), [])

    def test_issuer_quarter_end_may_refine_a_provider_month_end_of_the_same_quarter(self):
        def row(period, day, basis):
            return {'symbol': 'AMAT', 'fundamentalsAsOf': day,
                    'financials': {'period': period, 'reportDate': day, 'dateBasis': basis}}
        before = {'OVERSEAS_STOCKS': [row('2026-10', '2026-10-31', 'provider_month_end')]}
        refined = {'OVERSEAS_STOCKS': [row('2026-10', '2026-10-25', 'issuer_report_end')]}
        self.assertEqual(check_refresh.check_snapshots(before, refined), [])
        older_quarter = {'OVERSEAS_STOCKS': [row('2026-07', '2026-07-26', 'issuer_report_end')]}
        self.assertTrue(check_refresh.check_snapshots(before, older_quarter))
        exact = {'OVERSEAS_STOCKS': [row('2026-10', '2026-10-25', 'issuer_report_end')]}
        earlier = {'OVERSEAS_STOCKS': [row('2026-10', '2026-10-20', 'issuer_report_end')]}
        self.assertTrue(check_refresh.check_snapshots(exact, earlier))


if __name__ == '__main__':
    unittest.main()
