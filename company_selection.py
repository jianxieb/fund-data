"""Dated, company-specific selection decisions, separate from numeric screens.

Passing a screen creates no endorsement. A named business review must approve
each group and expires when a newer financial period is published. Historical
reports before the review date retain their original conclusions.
"""
import json
from datetime import date
from pathlib import Path

FROM = '2026-10-17'
PATH = Path(__file__).resolve().parent / 'data/company-selection.json'
GROUPS = ('quality', 'growth', 'breakout', 'dividend')
DEFAULT_CORE = 'TotalOperatingIncomeAsReported'
CORE_PROFIT = {
    DEFAULT_CORE: {'label': '营业利润（税前）', 'short': '营业利润', 'basis': 'GAAP营业利润（税前）'},
    # Only for issuers whose statements present no operating subtotal, named in
    # the catalog. Their filed pre-tax income keeps its own label.
    'PretaxIncome': {'label': '税前利润', 'short': '税前利润', 'basis': 'GAAP税前利润（报表未列营业利润）'},
}


def finite(value):
    import math
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)


def core_profit(row):
    metric = row.get('coreProfitMetric', DEFAULT_CORE)
    return metric, CORE_PROFIT[metric]


def quarter_growth(quarters, period, metric, label):
    """Single-quarter YoY with the same labels as the collector's growth()."""
    current = quarters.get(period, {}).get(metric)
    base = quarters.get(str(int(period[:4]) - 1) + period[4:], {}).get(metric)
    if not finite(current):
        return {'value': None, 'status': 'missing', 'label': '缺本季' + label}
    if not finite(base):
        return {'value': None, 'status': 'missing', 'label': '缺上年同期数据'}
    if base <= 0:
        sign = '扭亏' if current > 0 else '亏损扩大' if current < base else '亏损收窄' if current > base else '持平'
        return {'value': None, 'status': 'nonpositive_base', 'label': sign}
    return {'value': (current / base - 1) * 100, 'status': 'available', 'label': '转亏' if current < 0 else ''}


def assess(code, market, period, asof, profit, cash, annual, core_growth=None, *, core_period=None, core_basis=None, published_at=None, eligible=True, quality_trend=None):
    if asof < FROM:
        return None
    latest_record = json.loads(PATH.read_text()).get('companies', {}).get(market + ':' + code, {})
    versions = [*latest_record.get('decisionHistory', []), latest_record]
    dated = [r for r in versions if r.get('reviewedAt', '') <= asof]
    record = {k: v for k, v in max(dated, key=lambda r: r.get('reviewedAt', ''), default={}).items() if k != 'decisionHistory'}
    sources = record.get('sources') or []
    source_urls = {s.get('url') for s in sources if s.get('url') and s.get('reportPeriod') == period
                   and period <= s.get('publishedAt', '') <= record.get('reviewedAt', '')}
    evidence = record.get('evidence') or []
    current = bool(record) and record.get('reportPeriod') == period and period <= record.get('reviewedAt', '') <= asof
    current = current and 0 <= (date.fromisoformat(asof) - date.fromisoformat(period)).days <= 155
    evidenced = bool(source_urls) and len(evidence) >= 2 and all(
        e.get('sourceUrl') in source_urls and e.get('label') and e.get('unit')
        and e.get('location') and finite(e.get('value')) for e in evidence)
    decisions = record.get('groups') or []
    reviews = {}
    for group in GROUPS:
        reason = (record.get('groupReasons') or {}).get(group) or record.get('rationale') or '缺本公司逐项业务入选结论'
        checks = [
            {'label': '逐家公司评审明确入选本组', 'pass': group in decisions, 'reason': None if group in decisions else reason},
            {'label': '评审对应最新已披露财报', 'pass': current, 'reason': None if current else '选股评审覆盖' + record.get('reportPeriod', '未记录') + '，当前财报为' + period},
            {'label': '本期原始财报、定量证据及风险齐备', 'pass': evidenced and bool(record.get('risk')) and bool(record.get('invalidation')),
             'reason': None if evidenced and record.get('risk') and record.get('invalidation') else '缺本期原始财报金额、风险或退出条件'},
        ]
        if group != 'dividend':
            checks.append({'label': '已披露的经营企业财报，非特殊行业或风险警示证券',
                           'pass': eligible and bool(published_at) and period <= published_at <= asof,
                           'reason': None if eligible and published_at and period <= published_at <= asof else '缺有效公告日，或须使用金融/REIT/投资控股专项模型，或属于风险警示证券'})
            ok = finite(profit) and profit > 0 and finite(cash) and cash > 0
            checks.append({'label': '最近12个月报表利润、经营现金为正', 'pass': ok, 'reason': None if ok else '缺连续12个月正利润与正经营现金'})
        if group == 'quality':
            last = annual[-5:]
            periods = [r['period'] for r in last]
            contiguous = len(last) == 5 and all(int(b[:4]) - int(a[:4]) == 1 and a[4:] == b[4:] for a, b in zip(periods, periods[1:]))
            if periods:
                months = lambda value: int(value[:4]) * 12 + int(value[5:7])
                contiguous = contiguous and 0 <= months(period) - months(periods[-1]) < 12
            ok = contiguous and all(finite(r.get(k)) and r[k] > 0 for r in last for k in ('profit', 'cash'))
            checks.append({'label': '连续五个完整财年有正利润和正经营现金', 'pass': ok, 'reason': None if ok else '缺连续五个完整财年正利润与现金记录'})
            from quality_guard import FROM as QUALITY_FROM, quality_checks
            if asof >= QUALITY_FROM:
                checks.extend(quality_checks(record, quality_trend, asof, source_urls))
        if group in ('growth', 'breakout'):
            measured = core_period == period and finite(core_growth)
            ok = measured and core_growth > 0
            checks.append({'label': '最新单季核心盈利同比增长，且上年同期为正', 'pass': ok,
                           'reason': None if ok else str(core_basis) + '最新单季同比%.1f%%，未增长' % core_growth if measured
                           else '缺最新单季可比核心盈利增长：' + str(core_basis or '扣非/营业利润')})
        reviews[group] = {'qualified': all(c['pass'] for c in checks), 'checks': checks, 'rationale': reason}
    groups = [g for g in GROUPS if reviews[g]['qualified']]
    if 'breakout' in groups and any(g in groups for g in ('quality', 'growth')):
        groups.remove('breakout')
        reviews['breakout']['qualified'] = False
    pending_reason = '缺对应最新财报的公司入选复核：' + period
    if record.get('reportPeriod') and record['reportPeriod'] != period:
        pending_reason += '；现有复核仅覆盖' + record['reportPeriod']
    rationale = record.get('rationale') if current and evidenced else pending_reason
    if not groups and decisions and current and evidenced:
        failures = list(dict.fromkeys(c['reason'] for g in decisions if g in reviews for c in reviews[g]['checks'] if not c['pass']))
        rationale = '本期入选条件失效：' + '；'.join(failures)
    return {**record, **({'qualityOperatingTrend': quality_trend} if quality_trend is not None else {}),
            'status': 'selected' if groups else 'excluded' if current and evidenced else 'pending',
            'groups': groups or ['other'], 'reviews': reviews, 'checkedAt': asof,
            'coreGrowth': {'value': core_growth, 'period': core_period, 'basis': core_basis, 'window': 'single_quarter_yoy'},
            'rationale': rationale}


def apply_us(row, asof):
    if asof < FROM:
        return row
    f = row['financials']
    annual = [{'period': r['period'], 'profit': r.get('NetIncome'), 'cash': r.get('OperatingCashFlow')}
              for r in row['analysis']['annual']]
    from quality_guard import FROM as QUALITY_FROM, operating_trend
    quarters = row['financialHistory']['quarterly']
    metric, core = core_profit(row)
    normalized = []
    for key, q in sorted(quarters.items()):
        prior = quarters.get(str(int(key[:4]) - 1) + key[4:], {})
        normalized.append({'period': q['reportDate'], 'profit': q.get(metric),
                           'revenue': q.get('TotalRevenue'), 'profitPrevious': prior.get(metric),
                           'revenuePrevious': prior.get('TotalRevenue')})
    trend = operating_trend(normalized, f['reportDate'], core['label']) if asof >= QUALITY_FROM else None
    core_growth = f.get('operatingGrowth', {})
    row.pop('coreProfit', None)
    if metric != DEFAULT_CORE:
        core_growth = quarter_growth(quarters, f['period'], metric, core['label'])
        value, revenue = quarters.get(f['period'], {}).get(metric), f.get('TotalRevenue')
        row['coreProfit'] = {'metric': metric, **core, 'growth': core_growth,
                             'margin': value / revenue * 100 if finite(value) and finite(revenue) and revenue > 0 else None}
    selection = assess(row.get('symbol', ''), 'us', f['reportDate'], asof, f.get('ttmProfit'), f.get('ttmCash'), annual,
                       core_growth.get('value'), core_period=f['reportDate'],
                       core_basis='IFRS营业利润（税前）' if row.get('symbol') == 'TSM' else core['basis'],
                       published_at=f.get('publishedAt'), eligible=row.get('accountingModel', 'corporate') == 'corporate',
                       quality_trend=trend)
    from stock_income import us_income_review
    income = us_income_review(row, asof)
    row['screening']['payoutRatio'] = income['payoutRatio']
    row['screening']['dividendYears5'] = income['dividendYears5']
    selection['reviews']['dividend'] = income
    selection['groups'] = [g for g in selection['groups'] if g not in ('other', 'dividend')]
    if income['qualified']:
        selection['groups'].append('dividend')
    if not selection['groups']:
        selection['groups'] = ['other']
        if selection['status'] == 'selected':
            selection['status'] = 'excluded'
            selection['rationale'] = '红利入选条件失效：' + '；'.join(c['reason'] for c in income['checks'] if not c['pass'])
    elif income['qualified'] or selection['status'] == 'excluded':
        selection['status'] = 'selected'
    if f.get('missingFields'):
        reason = f['missingEvidence']
        for group in ('quality', 'growth', 'breakout'):
            verdict = selection['reviews'][group]
            verdict['checks'].append({'label': '当前财季营业收入和净利润来源齐备', 'pass': False, 'reason': reason})
            verdict['qualified'] = False
        covered = row['research'].get('reportPeriod')
        selection.update(groups=['other'], status='pending', rationale=reason + '；最新财季为' + f['reportDate']
                         + ('' if covered == f['reportDate'] else '，经营复核仅覆盖' + (covered or '未注明报告期')))
    row['companySelection'] = selection
    row['screening'].update(groups=selection['groups'], reviews=selection['reviews'], basis='company_selection_v1',
                            otherReasons=[selection['rationale']] if selection['groups'] == ['other'] else [])
    from overseas_research import profit_bridge
    row['profitBridge'] = profit_bridge(row, asof)
    return row
