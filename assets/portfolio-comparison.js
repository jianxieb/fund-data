(function () {
  'use strict';
  const M = window.Changheng, P = window.ChanghengPortfolioModel;
  const colors = ['#35654a', '#a16738', '#627aab', '#936485', '#378d89', '#9b8637', '#a4555c', '#687c46', '#517b91', '#88766a'];
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const successful = comparison => (comparison?.strategies || []).filter(item => item.result && !item.result.error && item.result.curve?.length);
  const BASELINE_COLOR = '#555b50';
  const baselineOf = comparison => { const row = comparison?.baseline; return row?.result && !row.result.error && row.result.curve?.length ? row : null; };
  const rowsOf = comparison => (comparison.baseline ? [comparison.baseline] : []).concat(comparison.strategies);
  function dates(comparison) {
    const items = successful(comparison);
    if (!items.length) return [];
    const sets = items.slice(1).map(item => new Set(item.result.curve.map(point => point.day)));
    return items[0].result.curve.map(point => point.day).filter(day => sets.every(set => set.has(day)));
  }
  function selectedDay(comparison, day) {
    const days = dates(comparison);
    return day ? days.filter(value => value <= day).at(-1) || days[0] || '' : days.at(-1) || '';
  }
  function amount(value, H, digits = 0) {
    return finite(value) ? H.money(value, value !== 0 && Math.abs(value) < 1 ? 2 : digits) : '—';
  }
  function percent(value, H) { return finite(value) ? H.pct(Math.abs(value) < .005 ? 0 : value, 2, false) : '—'; }
  function signedAmount(value, H) { return finite(value) ? (value > .005 ? '+' : '') + amount(Math.abs(value) < .005 ? 0 : value, H) : '—'; }
  // Recurring methods fund the same holdings, so their time-weighted returns coincide; they are read by
  // money-weighted return instead. 方案对比 reuses the chart and has no dimension.
  const recurring = comparison => comparison?.dimension === 'contribution';
  const baselineName = comparison => P.comparisonDimensions[recurring(comparison) ? 'contribution' : 'initial'].baseline[1];
  function returnBasis(comparison, annual) {
    const fullYear = !!comparison.start && !!comparison.end && comparison.end >= P.addYears(comparison.start, 1);
    if (recurring(comparison)) return annual && fullYear ? '资金年化 XIRR' : '累计投入收益';
    if (!annual) return '累计收益';
    if (!comparison.start || !comparison.end) return '年化收益';
    return fullYear ? '年化收益' : '区间收益';
  }
  function returnValue(result, annual, moneyWeighted = false) {
    const fullYear = result.end >= P.addYears(result.start, 1);
    if (moneyWeighted) return annual && fullYear ? result.xirr : result.contributed > 0 ? result.profit / result.contributed * 100 : null;
    return annual && fullYear ? result.annualReturn : result.totalReturn;
  }
  const METRICS = { initial: [['return', '收益率'], ['drawdown', '回撤'], ['amount', '账户资产']], contribution: [['amount', '账户资产'], ['principal', '相对本金']] };
  function colorFor(index) { return colors[index % colors.length]; }
  function action(H, label, name, classes, extra = '') { return H.action(label, 'portfolio-compare-' + name, classes || 'btn', extra); }
  function colorOf(comparison, item) { return item === comparison.baseline ? BASELINE_COLOR : colorFor(comparison.strategies.indexOf(item)); }
  function strategyName(item, color, H) {
    return '<span class="portfolio-compare-name"><i style="background:' + color + '"></i><strong>' + H.esc(item.label) + '</strong></span>';
  }
  const PERIODS = [1, 3, 5, 10];
  // 起点稳定性 is measured on request: it reruns every row from each monthly start and takes a while.
  function stabilityBar(stability, H) {
    if (!stability) return '';
    const { years, run, progress, error } = stability;
    const periods = PERIODS.map(n => H.action(n + '年', 'portfolio-rolling-years', n === years ? 'active' : '', 'data-value="' + n + '" aria-pressed="' + (n === years) + '"' + (progress ? ' disabled' : ''))).join('');
    const status = progress
      ? '<span id="portfolio-stability-progress" class="portfolio-compare-stability-note" role="status">' + (progress.total ? '已完成 ' + progress.done + ' / ' + progress.total + ' 次模拟' : '正在读取行情…') + '</span>' + H.action('停止', 'portfolio-compare-stability-stop', 'btn')
      : (!run || run.years !== years ? H.action('测算', 'portfolio-compare-stability', 'btn') : '') +
        '<span class="portfolio-compare-stability-note">' + (run ? '持有' + run.years + '年 · ' + run.starts + ' 个起点' : '每个策略从每月首个共同交易日各建仓一次，耗时较长') + '</span>';
    return '<div class="portfolio-compare-stability"><span id="portfolio-stability-label">起点稳定性</span><div class="segmented" role="group" aria-labelledby="portfolio-stability-label">' + periods + '</div>' + status +
      (error ? '<span class="negative" role="alert">' + H.esc(error) + '</span>' : '') + '</div>';
  }
  function stabilityCell(item, isBase, run, H) {
    const s = run?.byId[item.id];
    if (!s) return '<td class="num" data-stability="' + H.esc(item.id) + '">—</td>';
    if (!s.count) return '<td data-stability="' + H.esc(item.id) + '"><span class="portfolio-compare-missing">起点都无法模拟</span></td>';
    return '<td class="num portfolio-compare-stability-cell" data-stability="' + H.esc(item.id) + '"><span>中位 ' + percent(s.annual.median, H) + '</span><span>最差 ' + percent(s.annual.min, H) + '</span>' +
      '<small>' + (isBase ? '基准' : s.beatLumpSum ? '胜过一次性投入 ' + s.beatLumpSum.wins + ' / ' + s.beatLumpSum.of : '') + '</small></td>';
  }
  function performanceTable(comparison, H, stability = null) {
    const { unit } = P.currencyInfo(comparison.config), base = baselineOf(comparison)?.result, money = recurring(comparison);
    const value = r => returnValue(r, H.annual, money), baseValue = base ? value(base) : null;
    const columns = [
      ['总投入本金 / ' + unit, r => '<td class="num">' + amount(r.contributed, H) + '</td>'],
      [returnBasis(comparison, H.annual), r => '<td class="num ' + (value(r) < 0 ? 'negative' : 'positive') + '">' + percent(value(r), H) + '</td>'],
      ['较' + baselineName(comparison), (r, isBase) => {
        const gap = base && !isBase ? value(r) - baseValue : null;
        const difference = isBase ? '基准' : !finite(gap) ? '—' : (gap > .005 ? '+' : '') + (Math.abs(gap) < .005 ? 0 : gap).toFixed(2) + ' 个百分点';
        return '<td class="num' + (!finite(gap) ? '' : gap > .005 ? ' positive' : gap < -.005 ? ' negative' : '') + '">' + difference + '</td>';
      }],
      ['盈亏 / ' + unit, r => '<td class="num ' + (r.profit < 0 ? 'negative' : 'positive') + '">' + signedAmount(r.profit, H) + '</td>'],
      ['相对本金最深亏损', r => { const loss = P.principalRisk(r.curve).deepestLoss; return '<td class="num' + (loss < -.005 ? ' negative' : '') + '">' + percent(loss, H) + '</td>'; }],
      ['最大回撤', r => '<td class="num">' + percent(r.mdd, H) + '</td>'],
      ...(money ? [] : [['年化波动', r => '<td class="num">' + percent(r.volatility, H) + '</td>'],
        ['收益回撤比', r => { const ratio = P.riskRatios(r).drawdown; return '<td class="num">' + (ratio.value === null ? '<span class="portfolio-compare-missing">' + H.esc(ratio.missing) + '</span>' : ratio.value.toFixed(2)) + '</td>'; }]]),
      ['期末资产 / ' + unit, r => '<td class="num">' + amount(r.value, H) + '</td>']
    ];
    const rows = rowsOf(comparison).map(item => {
      const r = item.result, isBase = item === comparison.baseline, name = strategyName(item, colorOf(comparison, item), H);
      if (!r || r.error) return '<tr class="portfolio-compare-unavailable"><th scope="row">' + name + '</th><td colspan="' + (columns.length + (stability ? 1 : 0)) + '"><span class="portfolio-compare-failure">' + H.esc(item.error || r?.error || '未取得本策略结果') + '</span></td></tr>';
      return '<tr' + (isBase ? ' class="portfolio-compare-baseline"' : '') + '><th scope="row">' + name + (r.start !== comparison.start || r.end !== comparison.end ? '<span class="portfolio-compare-period">' + H.esc(r.start) + ' 至 ' + H.esc(r.end) + '</span>' : '') + '</th>' +
        columns.map(([, cell]) => cell(r, isBase)).join('') + (stability ? stabilityCell(item, isBase, stability, H) : '') + '</tr>';
    }).join('');
    return '<section class="card portfolio-compare-table-card" aria-label="各策略模拟结果"><div class="table-wrap" role="region" aria-label="策略收益与风险对比" tabindex="0"><table class="portfolio-compare-table"><thead><tr><th scope="col">策略</th>' +
      columns.map(([heading]) => '<th scope="col">' + heading + '</th>').join('') + (stability ? '<th scope="col">起点稳定性<small>持有' + stability.years + '年 · 年化</small></th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }
  function plotValue(point, result, metric, annual) {
    if (metric === 'amount') return point.value;
    if (metric === 'drawdown') return point.drawdown;
    if (metric === 'principal') return point.contributed > 0 ? (point.value / point.contributed - 1) * 100 : null;
    return annual ? point.annualReturn : point.totalReturn;
  }
  // The same chart serves 多策略对比 and 方案对比; the options only rename its actions and labels.
  function plot(comparison, state, H, options = {}) {
    const prefix = options.prefix || 'compare', noun = options.noun || '策略', metrics = METRICS[recurring(comparison) ? 'contribution' : 'initial'];
    const items = (baselineOf(comparison) ? [comparison.baseline] : []).concat(successful(comparison)), metric = metrics.some(([key]) => key === state.metric) ? state.metric : metrics[0][0];
    if (!items.length) return '';
    const hidden = state.hidden || new Set(), visible = items.filter(item => !hidden.has(item.id));
    const basis = returnBasis(comparison, H.annual), annual = H.annual && basis === '年化收益';
    const name = metric === 'amount' ? '账户资产' : metric === 'drawdown' ? '回撤' : metric === 'principal' ? '相对本金' : basis;
    const legend = items.map(item => {
      const selected = !hidden.has(item.id), label = item === comparison.baseline ? item.label + '（基准）' : item.label;
      return '<label class="portfolio-compare-legend-item' + (selected ? '' : ' is-hidden') + '"><input id="portfolio-' + prefix + '-toggle-' + H.esc(item.id) + '" type="checkbox" data-action="portfolio-' + prefix + '-toggle" data-value="' + H.esc(item.id) + '"' + (selected ? ' checked' : '') + ' aria-label="显示' + H.esc(label) + '曲线"><i style="background:' + colorOf(comparison, item) + '"></i><span>' + H.esc(label) + '</span></label>';
    }).join('');
    const metricControl = '<div class="segmented" role="group" aria-label="' + noun + '对比曲线内容">' + metrics.map(([key, label]) => H.action(label, 'portfolio-' + prefix + '-metric', key === metric ? 'active' : '', 'data-value="' + key + '" aria-pressed="' + (key === metric) + '"')).join('') + '</div>';
    let figure = '<p class="portfolio-compare-chart-empty">勾选' + noun + '以显示曲线。</p>';
    if (visible.length) {
      const W = 1120, HH = 330, left = 80, right = W - 25, top = 20, bottom = HH - 38;
      const start = Date.parse(comparison.start), end = Date.parse(comparison.end);
      const x = day => left + (Date.parse(day) - start) / Math.max(1, end - start) * (right - left);
      let min = 0, max = 0;
      for (const item of visible) for (const point of item.result.curve) {
        if (point.day < comparison.start || point.day > comparison.end) continue;
        const value = plotValue(point, item.result, metric, annual);
        if (finite(value)) { min = Math.min(min, value); max = Math.max(max, value); }
      }
      const axis = P.niceAxis(min, max), low = axis.low, high = axis.high;
      const y = value => top + (high - value) / (high - low) * (bottom - top);
      const tick = value => metric !== 'amount' ? value.toFixed(axis.decimals) + '%' : axis.step >= 10000 ? H.money(value / 10000, P.stepDecimals(axis.step / 10000)) + '万' : H.money(value, axis.decimals);
      let grid = '';
      for (const value of axis.ticks) {
        grid += '<line x1="' + left + '" x2="' + right + '" y1="' + y(value).toFixed(2) + '" y2="' + y(value).toFixed(2) + '" stroke="' + (value === 0 && low < 0 ? '#cfd6c8' : '#e5eadd') + '"/><text data-axis-tick="' + value + '" x="' + (left - 12) + '" y="' + (y(value) + 4).toFixed(2) + '" text-anchor="end">' + H.esc(tick(value)) + '</text>';
      }
      const middle = new Date(start + (end - start) / 2).toISOString().slice(0, 10);
      [comparison.start, middle, comparison.end].forEach((day, index) => {
        grid += '<text x="' + x(day).toFixed(2) + '" y="' + (HH - 10) + '" text-anchor="' + (index === 0 ? 'start' : index === 2 ? 'end' : 'middle') + '">' + H.esc(day) + '</text>';
      });
      const paths = visible.map(item => {
        const isBase = item === comparison.baseline, index = comparison.strategies.indexOf(item); let path = '', connected = false;
        for (const point of item.result.curve) {
          if (point.day < comparison.start || point.day > comparison.end) continue;
          const value = plotValue(point, item.result, metric, annual);
          if (!finite(value)) { connected = false; continue; }
          path += (connected ? 'L' : 'M') + x(point.day).toFixed(2) + ',' + y(value).toFixed(2); connected = true;
        }
        return '<path data-comparison-line="' + H.esc(item.id) + '" d="' + path + '" stroke="' + colorOf(comparison, item) + '" stroke-width="2"' + (isBase ? ' stroke-dasharray="2 5"' : index >= 5 ? ' stroke-dasharray="7 3"' : '') + ' fill="none" stroke-linecap="round"><title>' + H.esc(item.label) + '</title></path>';
      }).join('');
      figure = '<div class="portfolio-compare-plot-scroll"><svg class="portfolio-compare-plot" viewBox="0 0 ' + W + ' ' + HH + '" role="img" aria-label="各' + noun + name + '对比曲线">' + grid + paths + '</svg></div>';
    }
    return '<section class="card portfolio-compare-chart"><div class="portfolio-compare-section-head"><h2>' + name + '走势' + (metric === 'amount' ? ' · ' + P.currencyInfo(comparison.config).name : '') + '</h2>' + metricControl + '</div><div class="portfolio-compare-legend" role="group" aria-label="选择显示的' + noun + '曲线">' + legend + '</div>' + figure + '</section>';
  }
  function orderLines(status, result, H) {
    const { unit } = P.currencyInfo(result.config);
    if (status.status === 'liquidated') return ['已清仓'];
    const orders = status.nextPlan?.orders || [];
    if (orders.length) return orders.map(order => {
      const code = order.code || result.holdings?.find(holding => holding.id === order.id)?.code || order.id?.replace(/^[^:]+:/, '') || '标的';
      return order.side === 'sell' ? '卖出 ' + code + ' · ' + (finite(order.sellFraction) ? '信号日持仓的 ' + percent(order.sellFraction * 100, H) : '卖出比例待确认') : '买入 ' + code + ' · ' + amount(order.amount, H, 2) + ' ' + unit;
    });
    if (status.nextSignal?.available) {
      const signal = status.nextSignal;
      return [signal.pendingChange ? signal.on ? '恢复 TQQQ 买入' : '退出 TQQQ 仓位' : signal.on ? '继续持有 TQQQ' : '继续保留 TQQQ 对应现金'];
    }
    if (status.nextPlanAvailable) return [status.status === 'missing' ? '信号缺项，暂不生成新计划' : '暂无新调仓订单'];
    return ['未记录该日待执行计划'];
  }
  function sourceLabel(status) {
    const row = status.observation, m = row?.metadata || {}, parts = [];
    if (m.vixDay) parts.push('VIX/VIX3M ' + m.vixDay);
    if (m.qqqDay) parts.push('QQQ ' + m.qqqDay);
    if (m.opportunity) for (const leg of m.opportunity.legs || []) if (leg.sourceDay) parts.push((leg.proxyId || leg.id || '').replace(/^[^:]+:/, '') + ' ' + leg.sourceDay);
    if (row?.method === 'relative_strength_rotation' && m.sourceDay) parts.push('USD/TQQQ ' + m.sourceDay);
    if (!parts.length && status.sourceDay) parts.push(status.sourceDay);
    return parts.join(' · ');
  }
  function statusDetails(status, H) {
    const Pdf = window.ChanghengPortfolioPdf;
    const indicators = (status.indicators || []).map(item => {
      const value = Pdf?.dailyDisplay ? Pdf.dailyDisplay(item) : { label: item.label || item.id, value: finite(item.value) ? String(item.value) : '—', basis: '' };
      return '<div><dt>' + H.esc(value.label) + '</dt><dd>' + H.esc(value.value) + '</dd>' + (value.basis ? '<span>' + H.esc(value.basis) + '</span>' : '') + '</div>';
    }).join('');
    const source = sourceLabel(status), calculation = status.observation && Pdf?.explainDaily ? Pdf.explainDaily(status.observation) : [];
    const facts = [status.signalDay ? ['信号决策日', status.signalDay] : null, source ? ['数据来源日', source] : null, ...calculation].filter(Boolean);
    if (!indicators && !facts.length) return '';
    return '<details class="portfolio-compare-details"><summary>查看指标与判断依据</summary>' + (indicators ? '<dl class="portfolio-compare-indicators">' + indicators + '</dl>' : '') +
      (facts.length ? '<dl class="portfolio-compare-facts">' + facts.map(([label, value]) => '<div><dt>' + H.esc(label) + '</dt><dd>' + H.esc(value) + '</dd></div>').join('') + '</dl>' : '') + '</details>';
  }
  function states(comparison, state, H) {
    const days = dates(comparison), day = selectedDay(comparison, state.day), index = days.indexOf(day), { unit } = P.currencyInfo(comparison.config);
    const controls = days.length ? '<div class="portfolio-compare-date-controls">' + action(H, '上一日', 'prev', 'btn', index <= 0 ? 'disabled' : '') +
      '<label for="portfolio-compare-date">状态日期<input type="date" id="portfolio-compare-date" data-portfolio-field="compare-date" value="' + day + '" min="' + days[0] + '" max="' + days.at(-1) + '"></label>' +
      action(H, '下一日', 'next', 'btn', index === days.length - 1 ? 'disabled' : '') + '</div>' : '';
    const rows = comparison.strategies.map((item, strategyIndex) => {
      const r = item.result;
      if (!r || r.error) return '<tr class="portfolio-compare-unavailable"><th scope="row">' + strategyName(item, colorFor(strategyIndex), H) + '</th><td colspan="4"><p class="portfolio-compare-failure">' + H.esc(item.error || r?.error || '未取得本策略结果') + '</p></td></tr>';
      const status = P.strategyStatus(r, day), account = status.account || {}, next = orderLines(status, r, H);
      return '<tr data-comparison-status="' + H.esc(item.id) + '"><th scope="row">' + strategyName(item, colorFor(strategyIndex), H) +
        (account.day && account.day !== day ? '<span class="portfolio-compare-status-date">账户截至 ' + H.esc(account.day) + '</span>' : '') + '</th>' +
        '<td class="portfolio-compare-account num">' + amount(account.securitiesValue, H, 2) + '<span class="portfolio-compare-position-pct">' + percent(account.securitiesPct, H) + '</span></td>' +
        '<td class="portfolio-compare-cash num">' + amount(account.cash, H, 2) + '</td>' +
        '<td class="portfolio-compare-state"><strong class="portfolio-compare-status-label' + (status.status === 'missing' ? ' negative' : '') + '">' + H.esc(status.label || '状态未提供') + '</strong>' +
        (status.observationDay && status.observationDay !== day ? '<span class="portfolio-compare-observation">观察截至 ' + H.esc(status.observationDay) + '</span>' : '') +
        '<p>' + H.esc(status.detail || status.label || '缺少该日状态记录') + '</p>' + statusDetails(status, H) + '</td>' +
        '<td class="portfolio-compare-next"><ul>' + next.map(line => '<li>' + H.esc(line) + '</li>').join('') + '</ul></td></tr>';
    }).join('');
    return '<section class="portfolio-compare-states" aria-label="同日各策略状态"><div class="portfolio-compare-section-head"><h2>各策略状态</h2>' + controls + '</div>' +
      '<div class="card"><div class="table-wrap" role="region" aria-label="同日策略状态对比表" tabindex="0"><table class="portfolio-compare-table portfolio-compare-state-table"><thead><tr><th scope="col">策略</th><th scope="col">证券持仓 / ' + unit + '</th><th scope="col">现金 / ' + unit + '</th><th scope="col">当日状态</th><th scope="col">下一共同交易日</th></tr></thead><tbody>' + rows + '</tbody></table></div></div></section>';
  }
  function dimensionControl(state, H) {
    const active = state.dimension === 'contribution' ? 'contribution' : 'initial';
    return '<div class="portfolio-compare-dimension"><span id="portfolio-compare-dimension-label">对比</span><div class="segmented" role="group" aria-labelledby="portfolio-compare-dimension-label">' +
      [['initial', '本金投入方式'], ['contribution', '持续投入方式']].map(([key, label]) => H.action(label, 'portfolio-compare-dimension', key === active ? 'active' : '',
        'data-value="' + key + '" aria-pressed="' + (key === active) + '"' + (state.busy ? ' disabled' : ''))).join('') + '</div></div>';
  }
  function view(comparison, state = {}, H) {
    const error = state.error ? '<p class="portfolio-compare-error negative" role="alert">' + H.esc(state.error) + '</p>' : '', dimension = dimensionControl(state, H);
    if (!comparison) return dimension + error + '<section class="card portfolio-compare-placeholder"><h2>多策略对比</h2><p>' + (state.dimension === 'contribution' ? '使用当前持仓、本金和回测条件，分别运行各持续投入方式，与每月定投对照。' : '使用当前持仓、本金和回测条件，分别运行各本金投入方式，与一次性投入对照。') + '</p><p>点击“开始对比”生成结果。</p></section>';
    // Daily signals and start-date stability belong to principal methods; recurring methods show results only.
    const money = recurring(comparison), tab = !money && state.tab === 'states' ? 'states' : 'performance', items = successful(comparison), { unit, name } = P.currencyInfo(comparison.config);
    const current = items[0]?.result;
    const holdings = (current?.holdings || []).map(holding => (holding.code || holding.name) + ' ' + percent(holding.targetWeight, H));
    if (current?.cashWeight > 0) holdings.push('现金 ' + percent(current.cashWeight, H));
    const tabs = money ? '' : '<div class="portfolio-result-tabs" role="tablist" aria-label="多策略对比分区">' + [['performance', '收益对比'], ['states', '策略状态']].map(([key, label]) => action(H, label, 'tab', 'portfolio-result-tab', 'id="portfolio-compare-tab-' + key + '" data-value="' + key + '" role="tab" aria-selected="' + (tab === key) + '" aria-controls="portfolio-compare-pane-' + key + '" tabindex="' + (tab === key ? '0' : '-1') + '"')).join('') + '</div>';
    const tools = '<div class="portfolio-compare-tools">' + (tab === 'performance' ? H.annualControl || '' : '') + action(H, tab === 'states' ? '导出所选日状态 CSV' : '导出对比结果 CSV', tab === 'states' ? 'export-states' : 'export', 'portfolio-result-link', !items.length ? 'disabled' : '') + '</div>';
    const contribution = P.contributionMethods.find(([id]) => id === comparison.config.contributionMethod)?.[1] || '每月定投';
    const principal = P.initialMethods.find(([id]) => id === comparison.config.initialMethod)?.[1] || '一次性投入';
    const rebalance = comparison.config.rebalance === 'band' ? '偏离' + comparison.config.rebalanceBand + '个百分点再平衡' :
      { none: '不再平衡', month: '每月再平衡', quarter: '每季再平衡', year: '每年再平衡' }[comparison.config.rebalance] || '不再平衡';
    const funding = money
      ? '<span>' + (comparison.config.initial > 0 ? H.esc(principal) + ' · ' : '') + '初始本金 ' + amount(comparison.config.initial, H) + ' ' + unit + '</span></p><p><span>基础月预算 ' + amount(comparison.config.monthly, H) + ' ' + unit + '</span>'
      : '<span>初始本金 ' + amount(comparison.config.initial, H) + ' ' + unit + '</span></p><p>' + (comparison.config.monthly > 0 ? '<span>' + H.esc(contribution) + ' · 基础月预算 ' + amount(comparison.config.monthly, H) + ' ' + unit + '</span>' : '<span>不追加资金</span>');
    const header = '<div class="portfolio-compare-context"><p><strong>' + H.esc(comparison.start || '—') + ' 至 ' + H.esc(comparison.end || '—') + '</strong><span>' + name + '计价</span>' + funding + '<span>' + rebalance + '</span></p>' +
      (holdings.length ? '<p>' + H.esc(holdings.join(' · ')) + '</p>' : '') + '</div>';
    const notice = comparison.catalogRefresh?.available === false ? '<p class="portfolio-warning">' + H.esc(comparison.catalogRefresh.missing) + '</p>' : '';
    return '<div class="portfolio-comparison">' + dimension + error + header + '<div class="portfolio-compare-nav">' + tabs + tools + '</div>' + notice +
      '<div id="portfolio-compare-pane-' + tab + '"' + (money ? '' : ' role="tabpanel" aria-labelledby="portfolio-compare-tab-' + tab + '"') + ' class="portfolio-compare-content">' + (tab === 'states' ? states(comparison, state, H) : (money ? '' : stabilityBar(state.stability, H)) + performanceTable(comparison, H, money ? null : state.stability?.run || null) + plot(comparison, state, H)) + '</div></div>';
  }
  function summaryCsv(comparison, stability = null) {
    const code = P.currencyInfo(comparison.config).code, base = baselineOf(comparison)?.result, money = recurring(comparison), reference = baselineName(comparison);
    const rows = [['策略ID', '策略', '模拟状态', '缺项', '实际开始日', '实际结束日', '计价币种', '总投入本金' + code, '组合年化收益%', '组合累计收益%', '税后盈亏' + code, '最大回撤%', '期末账户资产' + code, '期末现金' + code, '资金年化XIRR%', '资金年化缺项', '配置JSON',
      '年化波动%', '收益回撤比', ...(money ? ['较' + reference + '资金年化差（百分点）', '较' + reference + '累计投入收益差（百分点）'] : ['较' + reference + '年化差（百分点）', '较' + reference + '累计差（百分点）']), '相对本金最深亏损%',
      ...(stability ? ['起点稳定性持有年数', '起点个数', '起点中位年化%', '最差起点年化%', '胜过一次性投入起点数', '可比起点数'] : [])]];
    const stable = id => {
      const s = stability?.byId[id];
      return stability ? [stability.years, s?.count ?? '', s?.annual?.median ?? '', s?.annual?.min ?? '', s?.beatLumpSum?.wins ?? '', s?.beatLumpSum?.of ?? ''] : [];
    };
    const gap = (a, b) => finite(a) && finite(b) ? a - b : '';
    for (const item of rowsOf(comparison)) {
      const r = item.result, isBase = item === comparison.baseline, label = isBase ? item.label + '（基准）' : item.label;
      if (!r || r.error) { rows.push([item.id, label, '未完成', item.error || r?.error || '缺结果', '', '', code, '', '', '', '', '', '', '', '', '', JSON.stringify({ ...comparison.config, [money ? 'contributionMethod' : 'initialMethod']: item.id }), '', '', '', '', '', ...stable(item.id)]); continue; }
      const fullYear = r.end >= P.addYears(r.start, 1), compared = !!base && !isBase;
      rows.push([item.id, label, '已完成', '', r.start, r.end, code, r.contributed, fullYear ? r.annualReturn : '', r.totalReturn, r.profit, r.mdd, r.value, r.cash, r.xirr, r.xirrMissing, JSON.stringify(r.config),
        r.volatility, P.riskRatios(r).drawdown.value ?? '', compared && fullYear ? gap(returnValue(r, true, money), returnValue(base, true, money)) : '',
        compared ? gap(returnValue(r, false, money), returnValue(base, false, money)) : '', P.principalRisk(r.curve).deepestLoss, ...stable(item.id)]);
    }
    return M.csv(rows);
  }
  function statesCsv(comparison, selected) {
    const day = selectedDay(comparison, selected), code = P.currencyInfo(comparison.config).code;
    const rows = [['所选日期', '策略ID', '策略', '状态日期', '策略观察日', '策略状态', '状态说明', '证券市值' + code, '证券仓位%', '现金' + code, '账户资产' + code, '持仓本金' + code, '信号决策日', '数据来源日', '待单记录可用', '下一共同交易日计划JSON', '下一信号JSON', '指标JSON', '当日观察JSON', '缺项']];
    for (const item of comparison.strategies) {
      const r = item.result;
      if (!r || r.error) { rows.push([day, item.id, item.label, '', '', '未完成', '', '', '', '', '', '', '', '', '', '', '', '', '', item.error || r?.error || '缺结果']); continue; }
      const status = P.strategyStatus(r, day), account = status.account || {};
      rows.push([day, item.id, item.label, status.day, status.observationDay, status.label, status.detail, account.securitiesValue, account.securitiesPct, account.cash, account.value, account.positionPrincipal, status.signalDay, sourceLabel(status), status.nextPlanAvailable === true ? '是' : '否',
        status.nextPlan ? JSON.stringify(status.nextPlan) : '', status.nextSignal ? JSON.stringify(status.nextSignal) : '', JSON.stringify(status.indicators || []), status.observation ? JSON.stringify(status.observation) : '', status.status === 'missing' ? status.detail : '']);
    }
    return M.csv(rows);
  }
  window.ChanghengPortfolioComparison = { view, plot, colorFor, summaryCsv, statesCsv, dates, selectedDay };
})();
