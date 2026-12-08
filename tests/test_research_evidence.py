import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import update
from scripts.build_fund_actions import build_archive
from fund_evidence import fund_actions
from update import total_return_series
from scripts.build_crossborder_data import summarize
from scripts import build_crossborder_data as crossborder
from scripts.restore_crossborder_funds import index_identity, registry_candidates, product_channel


class ResearchEvidenceTests(unittest.TestCase):
    def test_equal_weight_broad_index_is_not_a_sector_equal_weight_index(self):
        broad = index_identity({'name': '大成标普500等权重指数(QDII)C人民币',
                                'index_name': 'S&P 500 EQUAL WEIGHTED TOTAL RETURN', 'index_code': 'SP500EWTR'})
        health = index_identity({'name': '易方达标普医疗保健人民币C',
                                 'index_name': '标普500医疗保健等权重指数', 'index_code': 'SP50035'})
        self.assertEqual(broad['ix'], '标普500等权重')
        self.assertEqual(health['ix'], '标普500医疗保健等权重指数')
        self.assertNotEqual(broad['indexCode'], health['indexCode'])

    def test_registry_currency_and_share_classes_are_not_blended(self):
        rows = [['096001', '', '大成标普500等权重指数(QDII)A人民币', '指数型-海外股票'],
                ['008401', '', '大成标普500等权重指数(QDII)C人民币', '指数型-海外股票'],
                ['000075', '', '华夏恒生ETF联接现汇', '指数型-海外股票'],
                ['000076', '', '华夏恒生ETF联接现钞', '指数型-海外股票'],
                ['000001', '', '标普500指数美元A', '指数型-海外股票'],
                ['000002', '', '标普500增强指数A', '指数型-海外股票']]
        self.assertEqual([r['code'] for r in registry_candidates(rows)], ['096001', '008401'])
        self.assertEqual(product_channel({'name': '景顺长城纳斯达克科技ETF联接(QDII)E人民币'}), '场外E')
        self.assertEqual(product_channel({'name': '纳指ETF国泰'}), '场内ETF')

    def test_crossborder_nav_retains_verified_windows_after_irrelevant_bad_old_observation(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / '.tmp-hist').mkdir()
            (root / '.tmp-hist' / '096001.json').write_text(json.dumps([
                {'FSRQ': '2015-01-19', 'DWJZ': '--'},
                {'FSRQ': '2026-09-28', 'DWJZ': 1},
                {'FSRQ': '2026-09-29', 'DWJZ': 1.05, 'JZZZL': 5}]))
            with patch.object(crossborder, 'ROOT', root), patch.object(crossborder, 'fund_actions', return_value={'status':'recorded'}):
                _, result = crossborder.build({'c':'096001', 'returnAsOf':'2026-09-29', 'returnFirst':'2026-09-28', 'exchange':False}, True)
            self.assertEqual(result['errors'], [])
            self.assertEqual(result['nav']['first'], '2026-09-28')
            self.assertEqual(result['nav']['returnAsOf'], '2026-09-29')

    def test_cash_distribution_and_split_are_distinct_and_preserved(self):
        archive = {'160213': {'dividends': {'2025-05-13': 1.1, '2027-01-01': 2}, 'splits': {},
                              'observedAt': '2026-09-29', 'sourceUrl': 'https://fundf10.eastmoney.com/fhsp_160213.html'}}
        actions = fund_actions('160213', '2026-09-24', archive, [])
        self.assertEqual(actions['cash'], [{'date': '2025-05-13', 'perUnit': 1.1}])
        rows = [{'FSRQ': '2022-07-04', 'SPLIT_FACTOR': 4, 'ACTIONS_SOURCE': 'original history'}]
        actions = fund_actions('159941', '2026-09-24', {'159941': {'dividends': {}, 'splits': {}}}, rows)
        self.assertEqual(actions['splits'], [{'date': '2022-07-04', 'factor': 4}])
        self.assertFalse(actions['cash'])
        self.assertEqual(fund_actions('missing', '2026-09-24', {}, [])['status'], 'unavailable')

    def test_dividend_drop_and_split_do_not_create_false_losses_or_extra_gains(self):
        rows = [
            {'FSRQ': '2025-01-01', 'DWJZ': '10', 'FHFCZ': 0, 'SPLIT_FACTOR': 1},
            {'FSRQ': '2025-01-02', 'DWJZ': '9', 'FHFCZ': 1, 'SPLIT_FACTOR': 1},
            {'FSRQ': '2025-01-03', 'DWJZ': '3', 'FHFCZ': 0, 'SPLIT_FACTOR': 3},
        ]
        series = total_return_series(rows)
        self.assertAlmostEqual(series[-1][1], series[0][1])
        self.assertTrue(all(v is None for v in summarize(series, '2025-01-03')['r']))
        with self.assertRaisesRegex(ValueError, '缺口'):
            summarize([('2025-01-01', 1), ('2025-03-01', 2)], '2025-03-01')

    def test_official_split_survives_newer_empty_listing_in_a_cold_run(self):
        event = {'code': '159941', 'kind': 'split', 'date': '2022-07-04', 'value': 4,
                 'announcedAt': '2022-07-05', 'verifiedAt': '2026-09-29',
                 'sourceUrl': 'https://www.gffunds.com.cn/jjgg/zdsj/202207/t20220705_376047.shtml'}
        record = {'sourceUrl': 'https://fundf10.eastmoney.com/fhsp_159941.html', 'observedAt': '2026-09-29',
                  'sourceSha256': 'a' * 64, 'dividends': {}, 'splits': {}, 'verifiedEvents': [event]}
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            archive = root / 'fund-actions.json'
            archive.write_text(json.dumps({'funds': {'159941': record}}))
            # A syntactically valid provider listing erroneously omits the split.
            (root / 'fhsp_159941.html').write_text("<table class='cfxq'>暂无分红信息</table><table class='fhxq'>暂无拆分信息</table>")
            snapshot = root / 'snapshot.js'; snapshot.write_text('fixture')
            with patch.object(update, 'HTML', snapshot), patch.object(update, 'parse_fund_lines', return_value=[('', '159941', '')]):
                rebuilt = build_archive(root, archive, root / 'empty-validation.json')['funds']['159941']
            self.assertEqual(rebuilt['splits'], {'2022-07-04': 4})
            self.assertEqual(rebuilt['verifiedEvents'], [event])
            with patch.object(update, 'ACTION_ARCHIVE', str(archive)), patch.object(update, 'FHSP_DIR', directory), patch.object(update, 'OFFLINE', True):
                rows = update.attach_corporate_actions('159941', [{'FSRQ': '2022-07-01', 'DWJZ': '4'},
                                                                 {'FSRQ': '2022-07-04', 'DWJZ': '1'}])
            self.assertEqual(rows[1]['SPLIT_FACTOR'], 4)
            self.assertEqual(rows[1]['ACTIONS_SOURCE'], event['sourceUrl'])
            self.assertEqual(total_return_series(rows)[-1][1], 1)

    def test_action_archive_covers_verified_extra_and_preserves_older_records(self):
        def record(code):
            return {'sourceUrl': 'https://fundf10.eastmoney.com/fhsp_' + code + '.html',
                    'observedAt': '2026-09-30', 'sourceSha256': 'a' * 64, 'dividends': {}, 'splits': {}}
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            archive = root / 'fund-actions.json'
            archive.write_text(json.dumps({'funds': {c: record(c) for c in ('159941', '001404', '001564', '999999')}}))
            validation = root / 'validation.json'
            validation.write_text(json.dumps([{'code': '001404'}, {'code': '001564'}]))
            snapshot = root / 'snapshot.js'; snapshot.write_text('fixture')
            with patch.object(update, 'HTML', snapshot), patch.object(update, 'parse_fund_lines', return_value=[('', '159941', '')]):
                rebuilt = build_archive(root, archive, validation)['funds']
            self.assertEqual(set(rebuilt), {'159941', '001404', '001564', '999999'})
            with patch.object(update, 'ACTION_ARCHIVE', str(archive)), patch.object(update, 'FHSP_DIR', directory), patch.object(update, 'OFFLINE', True):
                rows = update.attach_corporate_actions('001404', [{'FSRQ': '2017-12-30', 'DWJZ': '1'},
                                                                 {'FSRQ': '2017-12-31', 'DWJZ': '1'}])
            self.assertEqual(total_return_series(rows)[-1][1], 1)

    def test_official_correction_requires_matching_fund_identity(self):
        with self.assertRaisesRegex(ValueError, '格式无效'):
            update.with_verified_actions('159941', {'verifiedEvents': [{'code': '513100'}]}, {'dividends': {}, 'splits': {}})


if __name__ == '__main__':
    unittest.main()
