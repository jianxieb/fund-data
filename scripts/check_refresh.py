#!/usr/bin/env python3
"""Reject a generated refresh that loses records or moves source dates backward."""

import json
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import data_quality
from data_status import DATA, ROOT


EXPECTED_STEPS = ('funds', 'research_funds', 'indices', 'overseas_stocks', 'screening', 'portfolio', 'quality')
IDENTITIES = {'FUNDS': 'c', 'EXTRA': 'c', 'INDEX_DATA': 'c',
              'OVERSEAS_STOCKS': 'symbol', 'BM': 'n'}
DATED_FIELDS = {'FUNDS': ('navdate', 'returnAsOf', 'riskAsOf', 'szdate'),
                'EXTRA': ('navdate', 'returnAsOf', 'riskAsOf', 'szdate'),
                'OVERSEAS_STOCKS': ('priceAsOf', 'returnAsOf', 'riskAsOf', 'valuationAsOf', 'fundamentalsAsOf'),
                'INDEX_DATA': ('asof',), 'BM': ('asOf',)}
TOP_LEVEL_DATES = (('META', 'navdate'), ('INDEX_META', 'asof'))


def baseline_snapshot(ref='HEAD'):
    with tempfile.TemporaryDirectory() as temporary:
        directory = Path(temporary)
        for name in ('snapshot.js', 'indices.js', 'screening.js', 'overseas-stocks.js', 'portfolio/catalog.js'):
            result = subprocess.run(['git', 'show', f'{ref}:data/{name}'], cwd=ROOT,
                                    capture_output=True, check=False)
            if result.returncode and name in ('portfolio/catalog.js', 'overseas-stocks.js'):
                continue  # The initial portfolio publication has no previous catalog.
            result.check_returncode()
            destination = directory / name
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_bytes(result.stdout)
        original = data_quality.DATA
        try:
            data_quality.DATA = directory
            return data_quality.read_snapshot()
        finally:
            data_quality.DATA = original


def check_results(report, quality):
    problems = []
    steps = report.get('steps') or []
    expected = EXPECTED_STEPS
    if report.get('scope') == 'targeted':
        declared = report.get('datasets') or []
        if not declared or len(declared) != len(set(declared)) or set(declared) - set(EXPECTED_STEPS) or declared[-1] != 'quality':
            problems.append('局部刷新未明确合法的数据集和最后的质量检查')
        else:
            expected = tuple(declared)
    if report.get('status') not in ('completed', 'partial') or tuple(item.get('dataset') for item in steps) != expected:
        problems.append('刷新报告不是全部阶段的成功结果')
    for item in steps:
        if item.get('exitCode') != 0 or item.get('status') != 'completed':
            retained = report.get('dailyMode') and item.get('retainedPrevious') and item.get('dataset') != 'quality'
            isolated = (report.get('dailyMode') and item.get('sourcePartial') and item.get('exitCode') == 3
                        and item.get('dataset') in ('funds', 'stocks'))
            if (report.get('dailyMode') and item.get('dataset') == 'portfolio' and item.get('sourcePartial')
                    and item.get('checkpointValidated') and (report.get('portfolioSync') or {}).get('exitCode') == 0):
                isolated = True
            if not retained and not isolated:
                problems.append('阶段失败且无可保留证据：' + str(item.get('dataset')))
    if quality.get('summary', {}).get('errors') != 0:
        problems.append('质量检查仍有错误')
    return problems


def refined_report_end(previous, row):
    """Same fiscal quarter, provider month-end replaced by the issuer's exact end.

    A provider lists an early quarter at month end (2026-10-31); the filing
    then gives the real fiscal end (2026-10-25). That is not a regression.
    """
    old, new = previous.get('financials') or {}, row.get('financials') or {}
    return (bool(old.get('period')) and old.get('period') == new.get('period')
            and old.get('dateBasis') == 'provider_month_end'
            and str(new.get('reportDate', ''))[:7] == str(old.get('reportDate', ''))[:7])


def check_snapshots(before, after):
    problems = []
    for section, key in IDENTITIES.items():
        old_rows, new_rows = before.get(section) or [], after.get(section) or []
        old_ids = [row.get(key) for row in old_rows]
        new_ids = [row.get(key) for row in new_rows]
        if len(old_ids) != len(set(old_ids)) or len(new_ids) != len(set(new_ids)):
            problems.append(section + ' 标的身份重复')
        if set(old_ids) != set(new_ids):
            problems.append(section + ' 标的集合变化')
        old_by_id = {row.get(key): row for row in old_rows}
        for row in new_rows:
            identity = row.get(key)
            previous = old_by_id.get(identity, {})
            for field in DATED_FIELDS.get(section, ()):
                old_day, new_day = previous.get(field), row.get(field)
                if field == 'fundamentalsAsOf' and refined_report_end(previous, row):
                    continue
                if old_day and (not new_day or str(new_day)[:10] < str(old_day)[:10]):
                    problems.append(f'{section} {identity} {field} 日期倒退：{old_day} → {new_day}')
    for section, field in TOP_LEVEL_DATES:
        old_day = (before.get(section) or {}).get(field)
        new_day = (after.get(section) or {}).get(field)
        if old_day and (not new_day or str(new_day)[:10] < str(old_day)[:10]):
            problems.append(f'{section}.{field} 日期倒退：{old_day} → {new_day}')
    previous = before.get('PORTFOLIO_CATALOG') or {}
    current = after.get('PORTFOLIO_CATALOG') or {}
    if previous:
        old_rows = {row['id']: row for row in previous.get('assets') or []}
        new_rows = {row['id']: row for row in current.get('assets') or []}
        if set(old_rows) != set(new_rows):
            problems.append('PORTFOLIO_CATALOG 标的集合变化')
        for identity, prior in old_rows.items():
            row = new_rows.get(identity) or {}
            if prior.get('status') == 'available' and (row.get('status') != 'available' or row.get('asOf', '') < prior.get('asOf', '')):
                problems.append('组合历史退化：' + identity)
        old_fx, new_fx = previous.get('fx') or {}, current.get('fx') or {}
        if old_fx.get('status') == 'available' and (new_fx.get('status') != 'available' or new_fx.get('asOf', '') < old_fx.get('asOf', '')):
            problems.append('组合美元兑人民币历史退化')
    return problems


def main():
    report = json.loads((DATA / 'refresh-report.json').read_text(encoding='utf-8'))
    quality = json.loads((DATA / 'quality.json').read_text(encoding='utf-8'))
    problems = check_results(report, quality)
    problems.extend(check_snapshots(baseline_snapshot(), data_quality.read_snapshot()))
    from scripts.build_portfolio_data import universe, validate_catalog
    try:
        validate_catalog(data_quality.read_snapshot().get('PORTFOLIO_CATALOG') or {}, universe())
    except (ValueError, OSError) as exc:
        problems.append('组合每日历史校验失败：' + str(exc))
    if problems:
        for item in problems:
            print('拒绝发布：' + item)
        return 1
    retained = [s['dataset'] for s in report['steps'] if s['exitCode'] != 0]
    print('刷新通过：质量错误为零、标的集合及来源日期未倒退。')
    if retained:
        print('来源本次未完全更新，沿用原数据及日期：' + '、'.join(retained))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
