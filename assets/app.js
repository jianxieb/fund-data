(function () {
  'use strict';
  const M = window.Changheng;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  function setInputMode(mode) {
    document.documentElement.dataset.inputMode = mode;
    document.body.classList.toggle('keyboard-navigation', mode === 'keyboard');
  }
  setInputMode('pointer');
  ['pointerdown', 'mousedown', 'touchstart'].forEach(type => document.addEventListener(type, () => setInputMode('pointer'), { capture: true, passive: true }));
  document.addEventListener('click', event => { if (event.detail > 0) setInputMode('pointer'); }, true);
  document.addEventListener('keydown', event => {
    if (['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) setInputMode('keyboard');
  }, true);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (v, dec = 0) => M.finite(v) ? v.toLocaleString('zh-CN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : '—';
  const pct = (v, digits = 2, signed = true) => M.finite(v) ? (signed && v > 0 ? '+' : '') + v.toFixed(digits) + '%' : '—';
  const pc = (v, digits = 2) => '<span class="' + (M.finite(v) ? v < 0 ? 'negative' : 'positive' : 'muted') + '">' + pct(v, digits) + '</span>';
  const badge = (text, type = '') => '<span class="badge ' + type + '">' + esc(text) + '</span>';
  const safeUrl = url => /^https:\/\//i.test(url || '') ? esc(url) : '#quality';
  const extLink = (url, text) => /^https:\/\//i.test(url || '') ? '<a class="source-link" href="' + safeUrl(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + ' ↗</a>' : '<span class="muted">' + esc(text) + '：链接未收录</span>';
  const verifiedReturn = f => !!f.performanceVerifiedAt || f.returnBasis === 'provider_daily_return_or_explicit_actions';
  const metricDate = (f, kind) => f[kind + 'AsOf'] || '未独立记录';
  const stamp = v => v && /T/.test(v) && Number.isFinite(Date.parse(v)) ? new Date(v).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false }) : v || '未记录';
  const basisText = value => ({ price_index: '价格指数，不含现金分红再投资', provider_adjusted_close: '供应商复权收盘价', provider_daily_return_or_explicit_actions: '根据每日净值及分红、拆分事件复算' }[value] || value || '口径未记录');
  const action = (text, act, cls = 'btn', extra = '') => '<button type="button" class="' + cls + '" data-action="' + act + '" ' + extra + '>' + text + '</button>';
  function selectMenu(id, label, options, value, cls = '', choiceAction = 'menu-choice') {
    const current = options.find(([key]) => key === value) || options[0] || ['', '暂无可选项'];
    return '<details class="select-menu ' + cls + '"><summary id="' + esc(id) + '" aria-label="' + esc(label + '：' + current[1]) + '"><span>' + esc(current[1]) + '</span></summary>' +
      '<div class="select-menu-list" role="group" aria-label="' + esc(label) + '">' + options.map(([key, text, disabled]) => action(esc(text), choiceAction, 'select-menu-option' + (key === value ? ' active' : ''), 'data-menu="' + esc(id) + '" data-value="' + esc(key) + '" aria-label="' + esc(text) + '" aria-current="' + (key === value) + '"' + (disabled ? ' disabled' : ''))).join('') + '</div></details>';
  }
  function eventStudyMenu(id, label, choices, value) {
    return '<div class="event-menu-field"><span>' + esc(label) + '</span>' +
      selectMenu(id, label, choices, value, 'event-study-menu', 'event-study-choice') + '</div>';
  }
  const years = [1, 2, 3, 5, 10], titles = { overview: '研究总览', indices: '指数观察', 'investing-styles': '投资流派', 'holding-period': '持有期研究', 'condition-study': '行情条件后表现', 'midterm-study': '中期选举后表现', 'ma-study': '均线穿越后表现', 'ma-story': '均线剧情', 'global-finance': '金融传导', 'financial-events': '历史事件', funds: '基金研究', stocks: '个股深入', reports: '深入报告', 'buy-location': '投资渠道', 'money-flow': '跨境资金', portfolio: '组合模拟', 'return-comparison':'收益对比', quality: '数据与方法' };
  const funds = M.dedupeFunds(window.FUNDS, window.EXTRA);
  const policy = window.SCREEN_POLICY || { shortlist: [], byCode: {}, rules: [], counts: {} };
  const VIEW = 'changheng.research-view.v2';
  const columnNames = { manager: '现任经理', risk: '回撤与波动率', status: '申购与限额', size: '规模', fees: '持续费率', trade: '买入与卖出费率', nav: '净值与日涨跌', inception: '成立日期', quote: '交易价与溢价', dates: '数据日期与复核状态' };
  const defaultColumns = ['manager', 'risk', 'status', 'size', 'fees', 'trade', 'nav', 'inception', 'dates'];
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(VIEW) || '{}') || {}; } catch (_) {}
  const defaults = { minA3: 5, minA5: 8, minHistoryYears: 7, minScale: 1, minManagerYears: 5, ...policy.defaults };
  const state = {
    route: 'overview', annual: prefs.annual !== false, periods: M.visiblePeriods(prefs.periods),
    annualFeeBasis: 'net',
    annualFeeOverrides: {},
    overseasCategories: new Set(), overseasStyles: new Set(), overseasQuery: '',
    columns: new Set(Array.isArray(prefs.columns) ? prefs.columns.filter(x => Object.hasOwn(columnNames, x)) : defaultColumns),
    indexTab: 'us', indexSort: 'default', indexDescending: true, currency: 'usd', benchmarkType: 'total', benchmarkCurrency: 'cny',
    fundTab: 'equity', poolCategory: 'all', fundFacets: new Set(), fundSectors: new Set(), query: '', channel: 'all', purchasable: false,
    screen: { minA3: defaults.minA3, minA5: defaults.minA5, minA10: null },
    fundSort: 'default', descending: true, selected: new Set(),
    stockPotential: false, holdingSymbol: 'BRK-B', reportCode: null, reportQuery: '',
    buyFamily: 'sp', buyYears: 5, buyPlan: 'lump', buyBasis: 'nav', buyLumpAmount: 100000, buyMonthlyAmount: 3000,
    buyView: 'comparison', buyTaxProduct: 'QQQI',
    buyFees: { usCommission: 0.02, usMinimum: 1, fxSpread: 0.15,
      exchangeCommission: 0.025, exchangeMinimum: 5, subscription: 0.12, redemption: 0 },
    buyFundFees: { '050025': { subscription: 0.12, redemption: 0 }, '270042': { subscription: 0.13, redemption: 0 }, '040046': { subscription: 0.12, redemption: 0 } }
  };
  let lastFocus = null, toastTimer, searchTimer;
  const lazyLists = new Map(), loadedCounts = new Map();
  function stockRows(rows, rowHtml) { return rows.map(rowHtml).join(''); }
  let loadObservers = [];
  function lazyRows(key, rows, rowHtml, batch = 20) {
    const loaded = Math.min(rows.length, loadedCounts.get(key) || batch);
    lazyLists.set(key, { rows, rowHtml, batch, loaded });
    return rows.slice(0, loaded).map(rowHtml).join('');
  }
  function loadFooter(key) {
    const list = lazyLists.get(key);
    if (!list?.rows.length) return '';
    return '<div class="load-footer" data-list-footer="' + key + '"' + (list.loaded < list.rows.length ? ' data-load-more="' + key + '"' : '') + '><span role="status">已展示 ' + list.loaded + ' / ' + list.rows.length + '</span>' +
      (list.loaded < list.rows.length ? action('继续加载', 'load-more', 'text-link small', 'data-value="' + key + '"') : '<span>已全部展示</span>') + '</div>';
  }
  function loadMore(key) {
    const list = lazyLists.get(key), body = $('[data-list-body="' + key + '"]'), footer = $('[data-list-footer="' + key + '"]');
    if (!list || !body || !footer || list.loaded >= list.rows.length) return;
    const next = M.loadWindow(list.rows.length, list.loaded, list.batch);
    body.insertAdjacentHTML('beforeend', list.rows.slice(next.start, next.end).map(list.rowHtml).join(''));
    list.loaded = next.end; loadedCounts.set(key, list.loaded);
    footer.outerHTML = loadFooter(key);
    bindAutoLoad();
  }
  function bindAutoLoad() {
    window.ChanghengTables?.sync();
    loadObservers.forEach(observer => observer.disconnect());
    loadObservers = [];
    if (!('IntersectionObserver' in window)) return;
    const groups = new Map();
    $$('[data-load-more]').forEach(el => {
      const root = el.closest('.table-scroll-managed,.portfolio-library-scroll');
      if (!groups.has(root)) groups.set(root, []);
      groups.get(root).push(el);
    });
    groups.forEach((targets, root) => {
      const observer = new IntersectionObserver(entries => {
        entries.filter(entry => entry.isIntersecting && entry.target.isConnected).forEach(entry => loadMore(entry.target.dataset.loadMore));
      }, { root, rootMargin: '200px 0px' });
      targets.forEach(el => observer.observe(el));
      loadObservers.push(observer);
    });
  }
  function toast(text) { $('#toast').textContent = text; $('#toast').classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3200); }
  function savePrefs() { try { localStorage.setItem(VIEW, JSON.stringify({ annual: state.annual, periods: state.periods, columns: [...state.columns] })); } catch (_) {} }
  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type: type || 'application/json;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = window.ChanghengI18n ? window.ChanghengI18n.text(name) : name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  function head(eyebrow, title, subtitle, actions = '') {
    return '<div class="page-head"><div><div class="eyebrow">' + eyebrow + '</div><h1>' + title + '</h1><p>' + subtitle + '</p></div><div class="page-actions">' + actions + '</div></div>';
  }
  function stat(label, value, unit, foot, tag = '', unitEn = '') {
    return '<div class="stat"><div class="stat-top"><span>' + label + '</span>' + tag + '</div><div class="stat-value num">' + value + (unit ? '<small' + (unitEn ? ' data-en="' + unitEn + '"' : '') + '>' + unit + '</small>' : '') + '</div><div class="stat-foot">' + foot + '</div></div>';
  }
  function card(title, sub, body, right = '', foot = '') {
    return '<section class="card"><div class="card-head"><div><h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + right + '</div>' + body + (foot ? '<div class="panel-foot">' + foot + '</div>' : '') + '</section>';
  }
  function annualControl() { return '<div class="segmented" aria-label="收益口径">' + action('年化收益', 'annual', state.annual ? 'active' : '', 'data-value="1" aria-pressed="' + state.annual + '"') + action('累计收益', 'annual', !state.annual ? 'active' : '', 'data-value="0" aria-pressed="' + !state.annual + '"') + '</div>'; }
  function duration(record, y) {
    const periods = record && (record.returnPeriods || record.periods);
    const period = periods && periods.find(p => p.years === y);
    const start = period ? period.start : record && record.baseDates && record.baseDates[years.indexOf(y)];
    const end = period ? period.end : record && (record.returnAsOf || record.asof || record.asOf);
    return M.yearsBetween(start, end) || y;
  }
  const feeBasisLabel = () => '年费已计入';
  const feeInfo = record => M.annualFeeInfo(record);
  function totalRet(v, y, record) { return M.returnWithAnnualFees(v, record, y, 'net'); }
  function ret(v, y, record) { const value = totalRet(v, y, record); return state.annual ? M.annualized(value, duration(record, y)) : value; }
  function feeControl() { return '<span class="annual-fee-note">收益已含年费</span>'; }
  function periodHead(y) { return '近' + y + '年' + (state.annual ? '年化' : '累计'); }
  function periodControl() {
    return '<fieldset class="period-control"><legend>显示收益周期</legend>' + years.map(y => '<label><input type="checkbox" data-period="' + y + '"' + (state.periods.includes(y) ? ' checked' : '') + '>' + y + '年</label>').join('') + '</fieldset>';
  }
  function returnControls(includeFees = state.route !== 'stocks') {
    return '<div class="return-controls">' + periodControl() + annualControl() + (includeFees ? feeControl() : '') + '</div>';
  }
  function benchmark() {
    return (window.BM || []).find(b => state.benchmarkType === 'total' ? b.n === 'SPY' : b.n === '标普500指数');
  }
  function benchmarkPanel() {
    const b = benchmark(), r = b && b[state.benchmarkCurrency];
    const shown = state.route === 'overview' ? years : state.periods;
    return '<section class="benchmark-panel' + (state.route === 'funds' ? ' compact' : '') + '" aria-label="标普500参照"><div class="benchmark-title"><div><span class="eyebrow">THE BENCHMARK</span><h2>标普500参照</h2></div><div class="benchmark-controls">' +
      selectMenu('benchmark-type', '标普500回报口径', [['total', 'SPY ETF · 含分红复权'], ['price', '标普500 · 价格指数']], state.benchmarkType) +
      selectMenu('benchmark-currency', '标普500计价币种', [['cny', '人民币'], ['usd', '美元']], state.benchmarkCurrency, 'short') + '</div></div>' +
      '<div class="benchmark-values">' + shown.map(y => '<div><span>' + periodHead(y) + '</span><strong class="num">' + pc(ret(r && r[years.indexOf(y)], y, b)) + '</strong></div>').join('') + '</div><div class="benchmark-foot"><span>截至 ' + esc(b && b.asOf || '未记录') + ' · ' + (state.route === 'funds' ? state.benchmarkType === 'total' ? 'SPY含分红 · ' + feeBasisLabel() : '价格指数，不含分红' : state.benchmarkType === 'total' ? 'SPY为可投资ETF参照，含产品费用；不是指数全收益序列。' : '价格指数不含分红，不与基金含分红回报直接计算差值。') + '</span>' + action('查看区间与来源', 'benchmark-detail', 'text-link small') + '</div></section>';
  }
  function entryArrow() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>'; }
  function home() {
    const markets = [
      ['标普500', (window.BM || []).find(b => b.n === '标普500指数')],
      ['纳斯达克100', (window.BM || []).find(b => b.n === '纳斯达克100指数')],
      ['纳斯达克综合', (window.BM || []).find(b => b.n === '纳斯达克综合指数')]
    ];
    const marketOverview = '<section class="home-markets" aria-label="市场一览"><div class="home-section-title"><h2>市场一览</h2><span>近5年年化 · 美元 · 价格指数</span></div><div class="home-market-grid">' + markets.map(([name, b]) => {
      const r = b && b.usd;
      return '<div class="home-market"><span>' + name + '</span><strong class="num">' + pc(M.annualized(r?.[3], duration(b, 5))) + '</strong><small>截至 ' + esc(b?.asOf || b?.asof || '—') + '</small></div>';
    }).join('') + '</div></section>';
    const entries = [
      ['indices', 'us', '海外指数与ETF', '标普500、纳指100，以及股票参照与海外其他ETF的长期表现。', '01', '市场与工具', (window.BM || []).filter(b => b.symbol && b.section !== 'treasury').length + '只海外ETF', '指数表现 / ETF费用'],
      ['stocks', '', '美股公司', '从业务、盈利和估值出发，结合财报证据与深入报告研究长期经营能力。', '02', '公司与经营', (window.OVERSEAS_STOCKS || []).length + '家美股', '业务与盈利 / 估值口径'],
      ['indices', 'treasury', '美债ETF', '超短至长债、全期限国债和通胀保值国债，比较利息回报与利率风险。', '03', '收益与防守', (window.BM || []).filter(b => b.section === 'treasury').length + '只美债ETF', '持有期限 / 利率风险'],
      ['holding-period', '', '持有期与买入时点', '换个月份买入，持有同样久，看看历史结果差多少。', '04', '时间与回报', '1 / 2 / 3 / 5 / 10年', '回报分布 / 亏损月份']
    ];
    const followups = [
      ['investing-styles', 'INVESTING STYLES', '投资流派', '巴菲特的价值投资、利弗莫尔的趋势交易、博格的指数投资……十八位代表人物，各自怎么买卖、赚过多少、在哪里栽过跟头。', ['看企业', '看市场', '看组合']],
      ['condition-study', 'MARKET EVENT STUDIES', '事件后表现', '按近期涨跌、回撤、均线、VIX 与大跌后的收复情况匹配历史行情，并比较美国中期选举和均线穿越之后的收益与回撤。', ['行情条件', '大跌与收复', '美国中期选举', '均线穿越', '均线剧情']],
      ['financial-events', 'HISTORICAL EVENTS', '历史事件', '沿时间线观察重大事件的市场结果，分析政策、信用与能源冲击的传导。', ['16个历史阶段', '实际收益叠图', '事件后回报']],
      ['global-finance', 'GLOBAL FINANCE', '金融传导', '从美元、通胀与利率出发，理解政策怎样影响黄金、债券、股票与生活。', ['传导关系', '政策现场', '计算实验']],
      ['funds', 'FUND RESEARCH', '基金研究', '中国内地公募基金的多年回报、经理任期、费用与回撤。', ['主动权益', '红利与债券', '指数基金']],
      ['buy-location', 'INVESTMENT CHANNELS', '投资渠道', '比较直接持有美国ETF与通过内地基金持有的历史税后结果，查看股息预扣税、分红实例与账户扣缴。', ['渠道成本', '税种与抵免', '银行与券商']],
      ['money-flow', 'CROSS-BORDER MONEY', '跨境资金', '资金从内地经香港进入美股账户、再回款或消费，逐步查看每一步的费用与可用余额。', ['汇款与换汇', '账户费用', '回款与消费']],
      ['return-comparison', 'RETURN EXPLORER', '收益对比', '指数、基金、个股的同区间收益曲线、回报柱状图与逐年表现。', ['跨资产叠图', '年化标注', '逐年收益']],
      ['portfolio', 'PORTFOLIO RESEARCH', '组合模拟', '把ETF、个股和基金组合起来，检验权重、定投和再平衡后的实际资金收益。', ['自由配置', '资金与组合收益', '持仓贡献']]
    ];
    return head('GLOBAL INVESTMENT RESEARCH', '理解市场，研究资产，检验方案。', '面向美股投资者的全球投资研究工作台，不论身在何地。从宏观与公司研究，到历史回测、组合模拟、税费与资金路径，为投资判断提供依据。') + marketOverview +
      '<div class="home-section-title home-research-title"><h2>从资产与持有期开始</h2><span>回报 · 风险 · 成本</span></div><div class="research-entry-grid home-four">' + entries.map(([route, id, title, desc, no, group, count, topics]) =>
        '<a class="home-entry" href="#' + route + '" data-home-tab="' + id + '"><span class="home-entry-top"><span class="eyebrow">' + no + ' / ' + group + '</span><span class="home-entry-arrow" aria-hidden="true">' + entryArrow() + '</span></span><span class="home-entry-body"><strong>' + title + '</strong><span>' + desc + '</span></span><span class="home-entry-foot"><b>' + count + '</b><span>' + topics + '</span></span></a>').join('') + '</div>' +
      '<div class="home-section-title home-research-title"><h2>继续研究市场、公司与投资方案</h2></div><div class="home-secondary">' + followups.map(([route, group, title, desc, tags]) =>
        '<a class="home-secondary-card" href="#' + route + '"><span class="eyebrow">' + group + '</span><span class="home-secondary-title"><strong>' + title + '</strong><span class="home-entry-arrow" aria-hidden="true">' + entryArrow() + '</span></span><p>' + desc + '</p><span class="home-tags">' + tags.map(t => '<span>' + t + '</span>').join('') + '</span></a>').join('') + '</div>';
  }
  function holdingPeriod() {
    return window.ChanghengHoldingPeriod.view({ render, openModal, modalTitle, download, symbol: state.holdingSymbol,
      annual: state.annual, setAnnual: value => { state.annual = value; savePrefs(); render(); } });
  }
  function eventStudyHead(...args) {
    const links = [['condition-study','行情条件'],['midterm-study','美国中期选举'],['ma-study','均线穿越'],['ma-story','均线剧情']].map(([route,label]) =>
      '<a href="#' + route + '"' + (state.route === route ? ' aria-current="page"' : '') + '>' + label + '</a>').join('');
    return head(...args) + '<nav class="event-study-nav" aria-label="事件类型">' + links + '</nav>';
  }
  function conditionStudy() { return window.ChanghengConditionStudy.view({ head:eventStudyHead, menu:eventStudyMenu, render, openModal, modalTitle, download, toast }); }
  function midtermStudy() { return window.ChanghengMidtermStudy.view({ head:eventStudyHead, menu:eventStudyMenu, render, openModal, modalTitle, download }); }
  function maStudy() { return window.ChanghengMAStudy.view({ head:eventStudyHead, menu:eventStudyMenu, render, openModal, modalTitle, download }); }
  function maStory() { return window.ChanghengMAStory.view({ head:eventStudyHead, menu:eventStudyMenu, render, openModal, modalTitle }); }
  function investingStyles() { return window.ChanghengInvestingStyles.view({ head }); }
  function financialEvents() { return window.ChanghengFinancialEvents.view({ head, render }); }
  function returnComparison() { return window.ChanghengReturnComparison.view({ head, render, download, annual:state.annual, annualControl }); }
  function portfolio() {
    return head('PORTFOLIO RESEARCH', '组合模拟', '按历史行情回测自选组合，查看投入规则下的收益、回撤和实际仓位。') + window.ChanghengPortfolio.view({
      esc, money, pct, pc, action, stat, card, modalTitle, openModal, toast, download, render,
      lazyRows, loadFooter, bindAutoLoad, resetList: (key = 'portfolio-library') => loadedCounts.delete(key),
      annual: state.annual, annualControl: annualControl()
    });
  }
  function moneyFlow() {
    return window.ChanghengMoneyFlow.view({ head, esc, money, action, modalTitle, openModal, render });
  }
  function globalFinance() {
    return window.ChanghengGlobalFinance.view({ render });
  }
  function indexRows() {
    const benchmarks = (window.BM || []).filter(b => state.indexTab === 'other' || state.indexTab === 'treasury' ? b.section === state.indexTab : !b.symbol || b.section === 'main');
    return state.indexTab === 'us' ? [...benchmarks, ...M.overseasStockReferences(window.OVERSEAS_STOCKS)] : benchmarks;
  }
  function indices() {
    const baseRows = indexRows();
    const tabNames = [['us', '海外指数'], ['other', '海外其他ETF'], ['treasury', '美债ETF']];
    const metric = (r, key) => {
      const risk = r[state.currency === 'usd' ? 'riskUSD5' : 'riskCNY5'] || {};
      if (key.startsWith('return:')) return ret(r[state.currency]?.[years.indexOf(+key.split(':')[1])], +key.split(':')[1], r);
      if (key === 'mdd') return risk.mdd;
      if (key === 'vol') return risk.vol;
      if (key === 'date') return Date.parse(r.asof || r.asOf || '') || null;
      if (key === 'score') return M.indexScore(r).score ?? null;
      return r.n || '';
    };
    const sorted = input => {
      const rows = input.map(r => ({ r, i: baseRows.indexOf(r) }));
      if (state.indexSort !== 'default') rows.sort((a, b) => {
      const av = metric(a.r, state.indexSort), bv = metric(b.r, state.indexSort);
      const compared = state.indexSort === 'name' ? (state.indexDescending ? -1 : 1) * String(av).localeCompare(String(bv), 'zh-CN') : M.compareNullable(av, bv, state.indexDescending);
      return compared || a.i - b.i;
      });
      return rows;
    };
    const sortHead = (label, key, sub = '', cls = '') => '<th' + (cls ? ' class="' + cls + '"' : '') + ' aria-sort="' + (state.indexSort === key ? state.indexDescending ? 'descending' : 'ascending' : 'none') + '">' + action(label + (state.indexSort === key ? state.indexDescending ? ' ↓' : ' ↑' : ''), 'index-sort', '', 'data-value="' + key + '"') + (sub ? '<span class="sub">' + sub + '</span>' : '') + '</th>';
    const scored = state.indexTab !== 'treasury';
    const indexTable = (input, label, description) => {
      const products = input.some(r => r.feesEmbedded === true);
      const rowsHtml = sorted(input).map(({ r, i }) => {
      const displayCurrency = state.currency;
      const returns = r[displayCurrency];
      const risk = r[displayCurrency === 'usd' ? 'riskUSD5' : 'riskCNY5'] || {};
      const availableYears = years.filter(y => M.finite(returns?.[years.indexOf(y)]));
      const shortHistory = r.symbol && availableYears.length && state.periods.every(y => !availableYears.includes(y))
        ? '<span class="sub">' + esc((r.inception || r.first || '').slice(0, 7)) + (r.kind === 'stock' ? '起有行情' : '成立') + ' · 可用' + availableYears.join(' / ') + '年收益</span>' : '';
      return '<tr><td>' + action(esc(r.symbol ? (r.displaySymbol || r.symbol) + ' · ' + r.label : r.n), 'index-detail', 'text-link', 'data-value="' + i + '"') + (r.status === 'unavailable' ? badge('缺原始日线', 'warn') : '') + '<span class="sub">' + esc(r.symbol ? r.style + (r.leverage > 1 ? ' · 目标按日重设' : '') : '海外价格指数') + '</span>' + shortHistory + (displayCurrency === 'cny' && r.fxMissingReason ? '<span class="sub">缺美元兑人民币历史</span>' : '') + '</td>' + (scored ? indexScoreCell(r) : '') +
        state.periods.map(y => '<td>' + pc(ret(returns && returns[years.indexOf(y)], y, r)) + ((r.backfilledPeriods || []).includes(y) ? '<span class="sub">含发布前回溯</span>' : '') + etfHistoryLabel(r, y) + '</td>').join('') +
        (products ? window.ChanghengEtfDistributions.indexCell(r, window.ETF_DISTRIBUTIONS) : '') + '<td>' + pc(risk.mdd, r.section === 'treasury' ? 2 : 1) + (risk.missingFxDates?.length ? '<span class="sub" title="' + esc(risk.reason + '：' + risk.missingFxDates.join('、')) + '">缺' + esc(risk.missingFxDates.length === 1 ? risk.missingFxDates[0] : risk.missingFxDates.length + '日') + '汇率</span>' : '') + '</td><td>' + pct(risk.vol, 1, false) + '</td><td>' + esc(r.asof || r.asOf || (r.status === 'unavailable' ? '—' : '待核验')) + '</td></tr>';
      }).join('');
      return '<section class="card index-section"><div class="index-section-head"><div><h2>' + label + '</h2><p>' + description + '</p></div><span>' + input.length + '条</span></div><div class="table-wrap"><table class="research-table overseas-table"><thead><tr>' + sortHead('指数 / 产品', 'name') + (scored ? sortHead('10年评分', 'score', '美元 · 满分100', 'index-score-cell') : '') + state.periods.map(y => sortHead(periodHead(y), 'return:' + y)).join('') + (products ? '<th class="etf-fee-cell">持续年费</th><th class="etf-yield-cell">近12月现金分配率<span class="sub">美元 · 税前</span></th>' : '') + sortHead('5年最大回撤', 'mdd') + sortHead('5年波动率', 'vol') + sortHead('截至日', 'date') + '</tr></thead><tbody>' + rowsHtml + '</tbody></table></div>' + (products ? '<div class="panel-foot"><span>' + (state.indexTab === 'treasury' ? '含利息分配再投资' : '含分红再投资') + ' · ' + feeBasisLabel() + '</span>' + '</div>' : '') + '</section>';
    };
    const categories = [...new Set(baseRows.map(r => r.category).filter(Boolean))], styles = [...new Set(baseRows.map(r => r.style).filter(Boolean))];
    const filterRow = (label, options, selected, act, field) => '<div class="fund-filter-row"><span>' + label + '<small>可多选</small></span><div class="filter-chips">' + action('全部', act, 'filter-chip' + (!selected.size ? ' active' : ''), 'data-value="all" aria-pressed="' + !selected.size + '"') + options.map(value => action(esc(value) + '<small>' + baseRows.filter(r => r[field] === value).length + '</small>', act, 'filter-chip' + (selected.has(value) ? ' active' : ''), 'data-value="' + esc(value) + '" aria-pressed="' + selected.has(value) + '"')).join('') + '</div></div>';
    const otherRows = baseRows.filter(r => M.overseasEtfMatches(r, { categories: [...state.overseasCategories], styles: [...state.overseasStyles], query: state.overseasQuery }));
    const otherFilters = '<section class="fund-filter-panel overseas-filters" aria-label="海外ETF筛选"><div class="fund-filter-heading"><h2>筛选海外ETF</h2>' + action('重置', 'overseas-reset', 'text-link small') + '</div>' + filterRow('投资方向', categories, state.overseasCategories, 'overseas-category', 'category') + filterRow('产品策略', styles, state.overseasStyles, 'overseas-style', 'style') + '<div class="overseas-search-row"><input id="overseas-search" type="search" placeholder="搜索代码、标的指数或策略" aria-label="搜索海外ETF" value="' + esc(state.overseasQuery) + '">' + action('QQQ、QQQI、VGT有何不同', 'etf-differences', 'text-link small') + '</div></section>';
    const otherDescriptions = {
      '全市场宽基': '美国全市场与美国以外股票 · 两者覆盖范围互补',
      '风格与因子': '按成长、质量或股息规则选股 · 行业权重与全市场指数不同',
      '短期现金管理': '箱式期权策略 · 历史总回报不等于当前收益率，不保本',
      '动量策略': '按价格动量选股 · 比较基金实际总回报与回撤，趋势反转时可能落后',
      '期权收益': '股票与期权策略 · 比较含分配总回报',
      '半导体': '不同标的指数分别标明 · 杠杆为每日目标',
      '纳斯达克100': '纳指100低费率产品 · 按各自成立以来的实际历史计算'
    };
    const treasuryTables = () => '<p class="basis-note">含利息分配再投资的历史回报，非当前到期收益率。长债对利率变化更敏感；ETF持续滚动持仓，没有固定到期兑付日。</p>' +
      indexTable(baseRows.filter(b => b.category === '美国国债'), '美国国债 ETF', '按持仓期限从短到长排列，另列全期限产品；使用每只基金自身历史') +
      indexTable(baseRows.filter(b => b.category === '通胀保值国债'), '通胀保值国债 ETF', '底层债券本金随美国通胀调整，基金价格仍受实际利率影响');
    const tables = state.indexTab === 'treasury' ? treasuryTables() : state.indexTab === 'other' ? otherFilters + (otherRows.length ? categories.map(category => {
      const rows = otherRows.filter(r => r.category === category);
      return rows.length ? indexTable(rows, category, otherDescriptions[category] || '信息科技行业指数 · 与纳指100的选股范围不同') : '';
    }).join('') : '<div class="empty">没有匹配的海外ETF</div>') : indexTable(baseRows.filter(b => !b.symbol), '海外指数', '价格指数 · 不含分红') + indexTable(baseRows.filter(b => b.kind === 'stock'), '公司股票参照', '复权股价回报 · 与指数使用相同收益周期') + ['标普500', '纳斯达克100'].map(category => indexTable(baseRows.filter(b => b.category === category), category + ' ETF', '普通ETF与每日2倍、3倍产品 · 长期收益不按倍数计算')).join('');
    return head('MARKET OBSERVATORY', '指数观察', '比较美股指数、股票参照、海外ETF与美债ETF的长期表现。') +
      '<div class="tabs" role="tablist">' + tabNames.map(([id, n]) => action(n, 'index-tab', state.indexTab === id ? 'active' : '', 'data-value="' + id + '" role="tab" aria-selected="' + (state.indexTab === id) + '"')).join('') + '</div>' +
      '<div class="index-controls"><div class="index-currency"><span>计价币种</span><div class="segmented">' + action('美元', 'currency', state.currency === 'usd' ? 'active' : '', 'data-value="usd"') + action('人民币', 'currency', state.currency === 'cny' ? 'active' : '', 'data-value="cny"') + '</div>' + (state.indexSort !== 'default' ? action('恢复默认顺序', 'index-sort-reset', 'text-link small') : '') + '</div>' + returnControls() + '</div>' + tables;
  }

  const crossEvidence = code => window.CROSSBORDER_DATA?.byCode?.[code];
  function distributionLabel(code) {
    const a = crossEvidence(code)?.actions;
    if (!a || a.status !== 'recorded') return '缺分红记录';
    return a.cash.length ? a.cash.length + '次现金分红' : a.splits.length ? '未见分红 · 有拆分' : '未见现金分红';
  }
  function distributionDetails(a, currency = '元') {
    if (!a || a.status !== 'recorded') return '<p class="notice warn">缺少已记录的分红事件；不能据此判断从未分红。</p>';
    const cash = a.cash || [], splits = a.splits || [];
    const reportPeriods = a.verifiedDistributionPeriods || [];
    const reportEvidence = reportPeriods.length ? '<h3 class="detail-section-title">官方报告核对</h3><div class="table-wrap"><table><thead><tr><th>报告区间</th><th>向持有人现金分红</th><th>来源</th></tr></thead><tbody>' + reportPeriods.map(p => '<tr><td>' + esc(p.start) + ' — ' + esc(p.end) + '</td><td>' + (p.cashDistributed === 0 ? '未分红' : money(p.cashDistributed) + '元') + '</td><td>' + extLink(p.sourceUrl, p.sourceTitle + ' · ' + p.section) + '</td></tr>').join('') + '</tbody></table></div>' + reportPeriods.filter(p => M.finite(p.underlyingDividends)).map(p => '<p class="notice">' + esc(p.start) + ' — ' + esc(p.end) + '，基金收到股票股息 ' + money(p.underlyingDividends / 10000) + '万元，已计入基金资产和净值；这不是向ETF持有人另发的现金分红。</p>').join('') : '';
    return '<p class="notice">收益已计入现金分红再投资，拆分仅调整份额。' + (currency === '美元' ? '投资渠道按已披露的协定与抵免基准扣除个人股息税。' : '基金净值已包含底层证券股息及基金承担的税费。') + '</p>' + detailGrid([['已收录现金分红', cash.length + '次'], ['事件截至', esc(a.through)], ['最近现金分红', cash.length ? esc(cash.at(-1).date) + ' · 每份 ' + money(cash.at(-1).perUnit, 4) + currency : '所收录历史未见现金分红'], ['拆分记录', splits.length ? splits.map(e => esc(e.date) + ' · 1份变为' + money(e.factor, 3) + '份').join('<br>') : '所收录历史未见拆分']]) +
      (cash.length ? '<div class="table-wrap"><table><thead><tr><th>除息日</th><th>每份现金分红 / ' + currency + '</th><th>收益处理</th></tr></thead><tbody>' + [...cash].reverse().map(e => '<tr><td>' + esc(e.date) + '</td><td>' + money(e.perUnit, 4) + '</td><td>已计入再投回报</td></tr>').join('') + '</tbody></table></div>' : '') + reportEvidence + '<div class="actions">' + extLink(a.source, '分红 / 拆分原始记录') + (a.verifiedEvents || []).map(e => extLink(e.sourceUrl, e.date + ' 官方公告')).join('') + '</div><p class="note">按所收录历史展示' + (a.observedAt ? '，记录采集于 ' + esc(a.observedAt) : '') + '；不把份额拆分当作分红收益。</p>';
  }
  function fundTabPass(f, tab) {
    return M.fundScopeMatches(f, policy.byCode[f.c], tab, { ...defaults, ...state.screen });
  }
  function fundRows() {
    const q = state.query.trim().toLowerCase();
    const result = funds.filter(f => fundTabPass(f, state.fundTab) &&
      (state.fundTab !== 'all' || state.poolCategory === 'all' || fundTabPass(f, state.poolCategory)) &&
      M.fundFacetMatches(f, policy.byCode[f.c], state.fundTab, [...state.fundFacets], { ...defaults, ...state.screen }) &&
      (state.fundTab !== 'passive' || !state.fundSectors.size || (M.indexFundKind(f, policy.byCode[f.c]) === 'sector' && M.indexSectorMatches(f, [...state.fundSectors]))) &&
      (!q || [f.n, f.c, f.ix, f.mgr].join(' ').toLowerCase().includes(q)) &&
      (state.channel === 'all' || (state.channel === 'exchange' ? f.exchange : !f.exchange)) &&
      (!state.purchasable || f.exchange || /^(开放|限大额|开放申购)$/.test(f.st)));
    const value = f => state.fundSort.startsWith('return:') ? ret(f.r[years.indexOf(+state.fundSort.split(':')[1])], +state.fundSort.split(':')[1], f) : state.fundSort === 'fee' ? f.totalOngoingFee : state.fundSort === 'risk' ? f.mdd5 : state.fundSort === 'size' ? f.sz : state.fundSort === 'manager' ? f.mten : f.c;
    if (state.fundSort !== 'default') result.sort((a, b) => M.compareNullable(value(a), value(b), state.descending) || a.c.localeCompare(b.c));
    else if (state.fundTab === 'equity') result.sort((a, b) => M.compareNullable(policy.byCode[a.c]?.thresholdInputs?.a5, policy.byCode[b.c]?.thresholdInputs?.a5, true) || a.c.localeCompare(b.c));
    return result;
  }
  function fundSearchAlternatives() {
    const q = state.query.trim().toLowerCase();
    if (!q) return '';
    const names = { theme: '行业与主题策略', fixed_income: '债券与固收', dividend: '红利风格', commodity: '商品', equity: '主动权益' };
    const matches = funds.filter(f => !fundTabPass(f, state.fundTab) && [f.n, f.c, f.ix, f.mgr].join(' ').toLowerCase().includes(q)).slice(0, 4);
    return matches.length ? '<div class="fund-search-alternatives"><p>其他分类中的匹配基金</p>' + matches.map(f => '<div>' + action(esc(f.n), 'fund-detail', 'text-link', 'data-code="' + f.c + '"') + '<span>' + f.c + ' · ' + esc(names[policy.byCode[f.c]?.category] || '研究池') + '</span></div>').join('') + '</div>' : '';
  }
  function buyFee(f) { return f.exchange ? '券商佣金' : esc(f.buy || '未收录'); }
  function redemption(f, full = false) {
    return f.exchange ? '券商佣金' : f.rd ? esc(f.rd) + '%' + (full ? '；持有期对应关系待核验' : '') : '未收录';
  }
  function managerText(f, full = false) {
    if (Array.isArray(f.managerRecords) && f.managerRecords.length) return f.managerRecords.filter(m => !m.end || m.end === '至今').map(m => {
      return '<span class="manager-person">' + esc(m.name) + (full ? '<span class="sub">' + esc(m.start || '起点未核验') + (m.start ? '起' : '') + '</span><span class="sub">' + esc(m.tenureText || '任期未核验') + '</span>' : '<span class="manager-tenure"> · ' + esc(m.tenureText || '任期待核验') + '</span>') + '</span>';
    }).join('') || esc(f.mgr || '未收录');
    return esc(f.mgr || '未收录') + (full ? '<span class="sub">个人任职起点待核验</span>' + (f.mstart ? '<span class="sub">旧团队记录起点：' + esc(f.mstart) + '（不作为个人任期）</span>' : '') : '');
  }
  function ongoingFee(f) {
    const values = Array.isArray(f.fee) ? f.fee.slice(0, 3) : [];
    const known = values.filter(M.finite), complete = values.length === 3 && known.length === 3;
    const summary = !known.length ? '—' : (complete ? '' : '已知≥') + pct(known.reduce((a, b) => a + b, 0), 2, false);
    const details = ['管理费', '托管费', '销售服务费'].map((label, i) => label + ' ' + pct(values[i], 2, false)).join(' · ');
    return '<button type="button" class="fee-summary" data-action="fund-detail" data-code="' + esc(f.c) + '" title="' + esc(details + '；点击查看完整费用资料') + '" aria-label="持续费率' + esc(summary) + '；' + esc(details) + '；查看详情">' + esc(summary) + '</button>';
  }
  function fundDateCell(f) {
    const returns = metricDate(f, 'return'), risk = metricDate(f, 'risk'), same = returns === risk;
    const compactDate = value => value === '未独立记录' ? '—' : value;
    const summary = same ? compactDate(returns) : '收益 ' + compactDate(returns) + ' / 风险 ' + compactDate(risk);
    return '<span title="' + esc('净值收益截至 ' + returns + '；风险截至 ' + risk) + '">' + esc(summary) + '</span><span class="audit-mark" title="' + (verifiedReturn(f) ? '收益已复算' : '缺完整分红复权收益复算证据') + '">' + (verifiedReturn(f) ? ' ✓' : ' 缺收益复算') + '</span>';
  }
  function fundRiskPeriod(f, years = 5, detail = false) {
    const p = f['risk' + years + 'Period'];
    if (!p) return '';
    if (p.status !== 'available') return '<span class="sub risk-missing">' + esc(p.missingReason || p.reason || '缺风险窗口证据') + '</span>';
    const days = (Date.parse(p.end) - Date.parse(p.start)) / 86400000;
    const span = days >= 365 ? (Math.floor(days / 365.2425 * 100) / 100).toFixed(2) + '年' : days + '天';
    if (!p.partial && !detail) return '';
    return '<span class="sub" title="' + esc(p.start + ' — ' + p.end + ' · ' + p.observations + '条日观测') + '">' + (p.partial ? '已有' + span + (detail ? ' · ' : '') : '') + (detail ? p.start + ' — ' + p.end : '') + '</span>';
  }
  function fundRiskCell(f, key) {
    const years = key === 'mdd3' || key === 'v3' ? 3 : 5, period = f['risk' + years + 'Period'];
    return '<span' + (period ? ' title="' + esc(period.start + ' — ' + period.end) + '"' : '') + '>' + (key.startsWith('mdd') ? pc(f[key], 1) : pct(f[key], 1, false)) + '</span>' + fundRiskPeriod(f, years);
  }
  function fundColumns() {
    const cols = [];
    const add = (group, label, cell, key = '', cls = '') => { if (state.columns.has(group)) cols.push({ label, cell, key, cls }); };
    add('manager', '现任经理', f => managerText(f), '', 'manager-cell');
    state.periods.forEach(y => cols.push({ label: periodHead(y), key: 'return:' + y, cell: f => pc(ret(f.r[years.indexOf(y)], y, f)) }));
    add('risk', '近5年内最大回撤', f => fundRiskCell(f, 'mdd5'), 'risk');
    add('risk', '近5年内波动率', f => fundRiskCell(f, 'vol5'));
    add('status', '申购状态', f => badge(f.exchange ? '场内交易' : f.st || '未收录', /暂停/.test(f.st) && !f.exchange ? 'warn' : ''));
    add('status', '日限额', f => '<span class="limit-inline">' + (f.exchange || /暂停/.test(f.st) ? '—' : esc(f.lm || '—')) + '</span>');
    add('size', '规模 / 亿元', f => money(f.sz, 1) + (M.finite(f.sz) ? '<span class="sub">' + esc(f.szdate || '规模日期未核验') + '</span>' : ''), 'size');
    add('fees', '持续费率 / 年', ongoingFee, 'fee');
    add('trade', '买入费率', buyFee);
    add('trade', '卖出费率', f => redemption(f));
    add('nav', '净值 / 日涨跌', f => money(f.nav, 4) + ' <span class="nav-change">' + pc(f.dz, 2) + '</span>');
    add('inception', '成立日期', f => esc(f.d || '未收录'));
    add('quote', '交易价 / 溢价', f => money(f.p, 3) + ' / ' + pct(f.prem) + (f.priceAsOf || f.quotedAt ? '<span class="sub">' + esc(f.priceAsOf || f.quotedAt) + '</span>' : ''));
    add('dates', '净值收益 / 风险截至', fundDateCell);
    return cols;
  }
  function fundTable(rows) {
    const cols = fundColumns();
    const scalePending = state.fundTab === 'equity' ? rows.filter(f => M.finite(f.sz) && !f.szdate).length : 0;
    const sort = (n, k) => action(n + (state.fundSort === k ? (state.descending ? ' ↓' : ' ↑') : ''), 'fund-sort', '', 'data-value="' + k + '"');
    const rowHtml = f => '<tr><td><div class="fund-name-row">' + action(esc(f.n), 'fund-detail', 'text-link', 'data-code="' + f.c + '" title="' + esc(f.c + ' · ' + (f.exchange ? '场内' : '场外') + ' · ' + (f.ix || '策略待核验')) + '"') +
      (state.fundTab === 'income' ? badge(f.dividend ? '红利' : '债券/固收') : '') + action(state.selected.has(f.c) ? '✓' : '＋', 'compare-toggle', 'fund-compare' + (state.selected.has(f.c) ? ' selected' : ''), 'data-code="' + f.c + '" aria-pressed="' + state.selected.has(f.c) + '" aria-label="对比' + esc(f.n) + '"') + '</div>' +
      (state.fundTab === 'passive' ? '<span class="sub">' + esc(f.ix || '跟踪标的未收录') + ' · ' + (f.exchange ? '场内' : '场外') + (/增强/.test(f.n) ? ' · 指数增强' : '') + '</span>' : '') + '</td>' + cols.map(c => '<td class="' + (c.cls || '') + '">' + c.cell(f) + '</td>').join('') + '</tr>';
    const rowsHtml = lazyRows('funds', rows, rowHtml);
    return '<div class="card"><div class="table-caption"><span><b>' + rows.length + '</b>只产品' + (state.query ? ' · 搜索“' + esc(state.query) + '”' : '') + ' · 人民币净值口径 · ' + feeBasisLabel() + (state.fundSort !== 'default' ? ' · ' + action('恢复默认顺序', 'fund-sort-reset', 'text-link small') : '') + '</span>' + columnControl() + '</div>' +
      (scalePending ? '<div class="panel-foot">' + scalePending + '只的规模日期未核验，保留为研究候选；不能据此确认其当前规模满足门槛。</div>' : '') +
      '<div class="table-wrap fund-table-wrap" tabindex="0" aria-label="基金数据表，可横向滚动"><table class="research-table fund-table"><thead><tr><th>基金 / 跟踪标的</th>' + cols.map(c => '<th' + (c.key ? ' aria-sort="' + (state.fundSort === c.key ? state.descending ? 'descending' : 'ascending' : 'none') + '"' : '') + '>' + (c.key ? sort(c.label, c.key) : c.label) + '</th>').join('') + '</tr></thead><tbody data-list-body="funds">' +
      (rowsHtml || '<tr><td colspan="' + (cols.length + 1) + '"><div class="empty"><b>没有符合条件的产品</b>' + fundSearchAlternatives() + '<p>' + action('清除筛选', 'fund-reset', 'text-link') + '</p></div></td></tr>') +
      '</tbody></table></div>' + loadFooter('funds') + '<div class="panel-foot"><span>— 表示缺失或历史不足。</span>' + action('导出完整字段 CSV', 'export-funds', 'text-link') + '</div></div>';
  }
  function screenControls() {
    return '<div class="fund-thresholds"><span>扣费后年化至少</span>' +
      [['minA3', '近3年'], ['minA5', '近5年'], ['minA10', '近10年']].map(([key, label]) => '<label>' + label + '<span><input data-screen="' + key + '" aria-label="' + label + '最低年化收益" type="number" min="-100" max="100" step="1" placeholder="不限" value="' + (state.screen[key] ?? '') + '">%</span></label>').join('') +
      '<span class="fund-fixed-thresholds">历史≥' + defaults.minHistoryYears + '年 · 规模≥' + defaults.minScale + '亿 · 经理任职≥' + defaults.minManagerYears + '年</span>' + action('筛选依据', 'screen-rules', 'text-link small') + '</div>';
  }
  function fundFilters() {
    const pool = funds.filter(f => fundTabPass(f, state.fundTab));
    const values = state.fundTab === 'equity' ? [['broad', '综合策略'], ['theme', '行业与主题']] :
      state.fundTab === 'passive' ? [['broad', '宽基'], ['sector', '行业与主题'], ['factor', '红利与因子'], ['commodity', '商品'], ['fixed', '债券'], ['overseas', '海外']] :
      state.fundTab === 'income' ? [['dividend', '红利'], ['fixed', '债券与固收']] :
      [['active', '主动权益'], ['passive', '宽基与板块'], ['income', '红利与固收'], ['commodity', '商品'], ['overseas', '海外'], ['fof', 'FOF']];
    const chips = action('全部', 'fund-facet', 'filter-chip' + (!state.fundFacets.size ? ' active' : ''), 'data-value="all" aria-pressed="' + !state.fundFacets.size + '"') + values.map(([key, label]) => {
      const count = pool.filter(f => M.fundFacetMatches(f, policy.byCode[f.c], state.fundTab, [key], { ...defaults, ...state.screen })).length;
      return action(label + '<small>' + count + '</small>', 'fund-facet', 'filter-chip' + (state.fundFacets.has(key) ? ' active' : ''), 'data-value="' + key + '" aria-pressed="' + state.fundFacets.has(key) + '"');
    }).join('');
    const channels = new Set(pool.map(f => f.exchange ? 'exchange' : 'otc'));
    const sectors = state.fundTab === 'passive' && (!state.fundFacets.size || state.fundFacets.has('sector')) ?
      '<div class="fund-filter-row"><span>行业板块 <small>可多选</small></span><div class="filter-chips">' + action('全部', 'fund-sector', 'filter-chip' + (!state.fundSectors.size ? ' active' : ''), 'data-value="all" aria-pressed="' + !state.fundSectors.size + '"') + M.indexSectors.map(([key, label]) => {
        const count = pool.filter(f => M.indexFundKind(f, policy.byCode[f.c]) === 'sector' && M.indexSectorMatches(f, [key])).length;
        return count ? action(label + '<small>' + count + '</small>', 'fund-sector', 'filter-chip' + (state.fundSectors.has(key) ? ' active' : ''), 'data-value="' + key + '" aria-pressed="' + state.fundSectors.has(key) + '"') : '';
      }).join('') + '</div></div>' : '';
    return '<section class="fund-filter-panel" aria-label="基金筛选"><div class="fund-filter-heading"><h2>筛选</h2>' + action('重置', 'fund-reset', 'text-link small') + '</div>' +
      '<div class="fund-filter-row"><span>投资范围 <small>可多选</small></span><div class="filter-chips">' + chips + '</div></div>' +
      sectors +
      (channels.size > 1 ? '<div class="fund-filter-row"><span>交易渠道</span><div class="filter-chips">' + [['all', '全部'], ['exchange', '场内交易'], ['otc', '场外申赎']].map(([key, label]) => action(label, 'fund-channel', 'filter-chip' + (state.channel === key ? ' active' : ''), 'data-value="' + key + '" aria-pressed="' + (state.channel === key) + '"')).join('') + '</div></div>' : '') +
      (state.fundTab === 'equity' ? screenControls() : '') +
      '<div class="fund-filter-bottom"><label class="check-label"><input id="purchasable" type="checkbox"' + (state.purchasable ? ' checked' : '') + '>场外可申购</label></div></section>';
  }
  function columnControl() {
    return action('表格设置', 'fund-columns', 'btn sm', 'aria-haspopup="dialog"');
  }
  function openFundColumns() {
    openModal('<div class="fund-columns">' + modalTitle('表格设置', '选择表格中的信息') + '<div class="fund-column-options">' + Object.entries(columnNames).map(([id, n]) => '<label><input type="checkbox" data-column="' + id + '"' + (state.columns.has(id) ? ' checked' : '') + '>' + n + '</label>').join('') + '</div><div class="column-actions">' + action('全部显示', 'columns-all', 'text-link') + action('恢复默认', 'columns-default', 'text-link') + '</div></div>');
  }
  function fundView() {
    const tabs = [['equity', '长期主动权益'], ['income', '红利 / 债券 / 固收'], ['passive', '宽基与板块'], ['all', '完整研究池']];
    return head('FUND RESEARCH', '基金研究', '比较多年表现、经理任期与完整成本。') +
      '<div class="tabs fund-tabs" aria-label="研究范围">' + tabs.map(([id, n]) => action(n, 'fund-tab', (state.fundTab === id ? 'active ' : '') + (id === 'all' ? 'fund-pool-tab' : ''), 'data-value="' + id + '" aria-pressed="' + (state.fundTab === id) + '"')).join('') + '</div>' +
      fundFilters() + (state.fundTab === 'equity' ? benchmarkPanel() : '') +
      '<div class="fund-controls"><div class="fund-query"><input id="fund-search" type="search" aria-label="搜索基金名称、代码、指数或经理" placeholder="搜索名称、代码、指数或经理" value="' + esc(state.query) + '"></div>' +
      returnControls(false) + '</div><div id="fund-results">' + fundTable(fundRows()) + '</div>' + compareBar();
  }
  function compareBar() {
    return '<div id="comparison-bar"' + (!state.selected.size ? ' class="hidden"' : ' class="compare-bar"') + '><span>已选 ' + state.selected.size + ' / 4 &nbsp; ' + [...state.selected].map(c => esc(c)).join(' · ') + '</span>' + action('清空', 'compare-clear', 'quiet') + action('并排比较 →', 'compare-open', 'btn', state.selected.size < 2 ? 'disabled' : '') + '</div>';
  }
  function stockRules() {
    const rows = [
      ['共同要求', '逐家公司评审最新已披露财报，列出业务依据、风险和失效条件；新报告不能沿用旧结论。经营企业的TTM利润和经营现金流须为正。'],
      ['长期优质企业', '至少五个连续完整财年利润、经营现金均为正。最近两季核心盈利和利润率须可比，连续同时同比下降则撤回；已登记的重大竞争质疑须有本期关闭证据。逐家检查重复需求与再投资能力。'],
      ['盈利成长企业', '最新单季核心盈利同比增长，上年同期基数为正；评审实际业务扩张、盈利来源和持续性。累计中报不能替代单季。'],
      ['业绩爆发股', '最新单季核心盈利同比增长，并有具体业务证据支持快速释放；单独解释周期、并购、短盈利记录和退出条件。与质量、成长重叠时在前两组展示。'],
      ['红利价值', '近12月已实施现金股息率≥3%，最近五个完整日历年均实施现金分红（按除息日），派息比率≤85%。一般企业需正TTM经营现金；银行、金融、REIT及控股公司另查资本或AFFO覆盖。']
    ];
    openModal(modalTitle('美股入选标准', '逐家公司按财报证据作出决定') + '<div class="table-wrap"><table><thead><tr><th>方向</th><th>要求</th></tr></thead><tbody>' + rows.map(([n,t]) => '<tr><td>'+n+'</td><td>'+t+'</td></tr>').join('') + '</tbody></table></div><p>核心盈利采用税前GAAP营业利润，ADR按其报表准则；它不等于扣非利润或现金流。财报新鲜度按各公司的披露周期检查。</p><p>财务过线不能单独授予入选；低于条件或缺少证据会显示具体原因。入选不代表当前价格便宜。</p><div class="actions">' + extLink('https://github.com/jianxieb/fund-data/blob/main/docs/research/quality-reassessment-2026-10-23.md', '规则、差异与验证记录') + '</div>');
  }
  function reportGroupLabel(groups) {
    return groups.includes('长期优质') && groups.includes('高质成长') ? '<span class="stock-overlap-label" title="同时入选长期优质与高质成长">长期优质</span>' : esc(groups.join(' · ') || '专题研究');
  }
  function potential() {
    return window.ChanghengPotential.view({ esc, money, pct, pc, action, modalTitle, openModal, render, renderStockView, annualControl, annual: state.annual, market: 'us' });
  }
  function stockActions() {
    return state.stockPotential ? '<a class="btn sm" href="' + esc(window.ChanghengPotential.reportPath()) + '" download>下载研究</a>' + action('研究口径', 'potential-method', 'btn sm') : '<a class="btn sm" href="#reports">研究报告</a>' + action('入选标准', 'stock-rules', 'btn sm');
  }
  function stocks() {
    return head('US COMPANY RESEARCH', '个股深入', '从业务、盈利和估值，理解公司的长期价值。', stockActions()) + window.ChanghengOverseasStocks.view({
      esc, money, pct, pc, action, modalTitle, openModal, detailGrid, render, stockRows,
      periods: state.periods, periodHead, ret, returnControls, renderStockView,
      potentialActive: state.stockPotential, potentialView: potential, setPotential: value => { state.stockPotential = value; }
    });
  }
  function reportsView() {
    const reports = window.OVERSEAS_REPORTS?.reports || [];
    const report = reports.find(r => r.code === state.reportCode);
    if (state.reportCode && !report) return head('COMPANY RESEARCH', '报告未收录', '', '<a class="btn" href="#reports">返回报告库</a>');
    if (!report) {
      const query = state.reportQuery.trim().toLowerCase();
      const rows = reports.filter(r => !query || (r.name + r.code + r.business + r.category).toLowerCase().includes(query));
      return head('COMPANY RESEARCH', '研究报告', '业务、财务、估值与风险，放在同一份分析里。', '<a class="btn sm" href="#stocks">返回个股研究</a>') +
        '<div class="report-library-controls"><label for="report-search">' + reports.length + '份报告</label><input id="report-search" type="search" placeholder="搜索公司、代码或业务" aria-label="搜索研究报告" value="' + esc(state.reportQuery) + '"></div>' +
        '<div class="report-library" data-list-body="reports">' + lazyRows('reports', rows, r => '<a class="report-cover" href="#stock-report/' + r.code + '"><div class="report-cover-top"><span>' + esc(r.code) + ' · ' + esc(r.category) + '</span><span>' + esc(r.asOf) + '</span></div><h2>' + esc(r.name) + '</h2><p class="report-cover-business">' + esc(r.business) + '</p><p>' + esc(r.summary) + '</p><div class="report-cover-bottom"><span>' + reportGroupLabel(r.groups) + '</span><span>阅读全文 <span aria-hidden="true">↗</span></span></div></a>', 18) + '</div>' + loadFooter('reports') + (rows.length ? '' : '<div class="empty">没有匹配的报告</div>');
    }
    const table = t => '<div class="table-wrap" tabindex="0" role="region" aria-label="报告数据表，可横向滚动"><table><thead><tr>' + t.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + t.rows.map(r => '<tr>' + r.map(v => '<td>' + esc(v) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
    const section = s => '<section class="report-section" id="report-' + esc(s.id) + '"><h2>' + esc(s.title) + '</h2>' + (s.paragraphs || []).map(p => '<p>' + esc(p) + '</p>').join('') + (s.bullets?.length ? '<ul>' + s.bullets.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' : '') + (s.table ? table(s.table) : '') + (s.links?.length ? '<ul class="report-sources">' + s.links.map(l => '<li>' + extLink(l.url, l.label) + '</li>').join('') + '</ul>' : '') + '</section>';
    return '<div class="report-topline"><a href="#stocks">← 个股研究</a><a href="#reports">全部报告</a>' + (report.markdown ? action('下载 Markdown', 'overseas-report-download', 'text-link', 'data-value="' + esc(report.code) + '"') : '') + '</div>' +
      '<header class="report-header"><div class="eyebrow">COMPANY RESEARCH / ' + esc(report.code) + '</div><h1>' + esc(report.name) + '</h1><p class="report-business">' + esc(report.business) + '</p><div class="report-dates"><span>研究 ' + esc(report.asOf) + '</span><span>行情 ' + esc(report.marketAsOf) + '</span><span>财报 ' + esc(report.reportPeriod) + '</span><b>' + reportGroupLabel(report.groups) + '</b></div></header>' +
      '<div class="report-layout"><nav class="report-toc" aria-label="报告章节">' + report.sections.map((s, i) => action('<span>' + String(i + 1).padStart(2, '0') + '</span>' + esc(s.title), 'report-section', '', 'data-value="' + esc(s.id) + '"')).join('') + '</nav><article class="report-article" aria-label="' + esc(report.name) + '深入分析">' + report.sections.map(section).join('') + '</article></div>';
  }
  function currentBuyData() {
    const data = window.BUY_LOCATION_DATA;
    return data ? { ...data, products: data.products.map(p => {
      const source = p.channel === 'us' ? (window.BM || []).find(b => b.symbol === p.code) : funds.find(f => f.c === p.code);
      return { ...p, n: source?.n || p.name, fee: source?.fee, expenseRatio: source?.expenseRatio,
        feeAddbackRate: source?.feeAddbackRate, feesEmbedded: true };
    }) } : null;
  }
  function buyLocation() {
    const tax = window.ChanghengInvestmentTax;
    const header = head('INVESTMENT CHANNELS', '投资渠道', '比较不同渠道的历史收益，分开查看税种、标的实例与账户扣缴。') + tax.navigation(state.buyView);
    if (state.buyView !== 'comparison') return header + tax.panel(state.buyView, tax.render(state.buyView, state.buyTaxProduct));
    const data = currentBuyData();
    if (!data) return header + tax.panel('comparison', '<p class="notice red">比较数据未加载，请检查 data/buy-location.js。</p>');
    const config = { family: state.buyFamily, years: state.buyYears, plan: state.buyPlan,
      lumpAmount: state.buyLumpAmount, monthlyAmount: state.buyMonthlyAmount, fees: window.ChanghengInvestmentTax.historyFees(state.buyFees), fundFees: state.buyFundFees, exchangeBasis: state.buyBasis, annualFeeBasis: state.annualFeeBasis, annualFeeOverrides: state.annualFeeOverrides };
    const result = M.buyLocationResult(data, config);
    const feeField = (key, label, unit, hint = '') => '<label>' + label + '<span class="buy-field"><input type="number" min="0" max="' + (key.endsWith('Minimum') ? '1000000' : '100') + '" step="any" inputmode="decimal" data-buy-input="' + key + '" value="' + esc(state.buyFees[key]) + '"><span>' + unit + '</span></span>' + (hint ? '<small>' + hint + '</small>' : '') + '</label>';
    const fundFeeFields = data.products.filter(p => p.family === state.buyFamily && p.channel === 'off').map(p => {
      const values = state.buyFundFees[p.code];
      return '<div class="buy-fund-fees"><span>' + esc(p.code + ' · ' + p.name) + '</span><div class="buy-fee-grid">' +
        ['subscription', 'redemption'].map(key => '<label>' + (key === 'subscription' ? '申购费' : '赎回费') + '<span class="buy-field"><input type="number" min="0" max="100" step="any" inputmode="decimal" data-buy-fund="' + esc(p.code) + '" data-fee="' + key + '" value="' + esc(values[key]) + '"><span>%</span></span></label>').join('') + '</div></div>';
    }).join('');
    const familySelect = '<div class="segmented" aria-label="跟踪指数">' + action('标普500', 'buy-family', state.buyFamily === 'sp' ? 'active' : '', 'data-value="sp" aria-pressed="' + (state.buyFamily === 'sp') + '"') + action('纳斯达克100', 'buy-family', state.buyFamily === 'nq' ? 'active' : '', 'data-value="nq" aria-pressed="' + (state.buyFamily === 'nq') + '"') + '</div>';
    const yearSelect = '<div class="segmented" aria-label="比较期间">' + years.map(y => action(y + '年', 'buy-years', state.buyYears === y ? 'active' : '', 'data-value="' + y + '" aria-pressed="' + (state.buyYears === y) + '"')).join('') + '</div>';
    const planSelect = '<div class="segmented" aria-label="买入方式">' + action('一次买入', 'buy-plan', state.buyPlan === 'lump' ? 'active' : '', 'data-value="lump" aria-pressed="' + (state.buyPlan === 'lump') + '"') + action('每月定投', 'buy-plan', state.buyPlan === 'monthly' ? 'active' : '', 'data-value="monthly" aria-pressed="' + (state.buyPlan === 'monthly') + '"') + '</div>';
    const amountField = '<label class="buy-amount">' + (state.buyPlan === 'lump' ? '首笔投入' : '每月投入') + '<span class="buy-field"><input type="number" min="1" max="1000000000" step="any" inputmode="decimal" data-buy-input="' + (state.buyPlan === 'lump' ? 'buyLumpAmount' : 'buyMonthlyAmount') + '" value="' + esc(state.buyPlan === 'lump' ? state.buyLumpAmount : state.buyMonthlyAmount) + '"><span>元</span></span></label>';
    const controls = '<section class="buy-controls"><div class="buy-control"><span>跟踪指数</span>' + familySelect + '</div><div class="buy-control"><span>历史窗口</span>' + yearSelect + '</div><div class="buy-control"><span>投入方式</span>' + planSelect + '</div>' + amountField + '<div class="buy-control buy-annual-fees">' + feeControl() + '</div></section>';
    const basisControls = '<div class="buy-basis-bar"><div class="cross-basis"><span>场内 ETF</span><div class="segmented" aria-label="投资渠道场内收益口径">' + [['nav', '净值 · 剔除溢价'], ['market', '成交价 · 含溢价']].map(([v, label]) => action(label, 'buy-basis', state.buyBasis === v ? 'active' : '', 'data-value="' + v + '" aria-pressed="' + (state.buyBasis === v) + '"')).join('') + '</div></div><span>' + (state.buyBasis === 'nav' ? '每次买入和期末卖出均按净值，仍扣券商佣金；实际成交可能有溢价。' : '按历史成交价模拟，计入买卖两端溢价变化。') + '</span><strong>分红已再投</strong></div>';
    const constrained = data.products.filter(p => p.family === state.buyFamily && p.channel === 'off').map(p => {
      const f = funds.find(item => item.c === p.code);
      return f && (/暂停/.test(f.st || '') || /限/.test(f.st || '')) ? p.code + ' ' + (f.st || '交易待核验') + (f.lm && f.lm !== '--' ? '，单日' + f.lm : '') + (f.navdate ? '（快照 ' + f.navdate + '）' : '') : null;
    }).filter(Boolean);
    const availability = constrained.length ? '<p class="notice warn buy-availability"><strong>当前场外申购限制：</strong>' + esc(constrained.join('；')) + '。下方是历史可投资条件模拟，当前无法按输入金额直接复现；状态以基金研究快照为准。</p>' : '';
    const assumptions = '<details class="buy-assumptions"><summary><strong>交易与换汇费用</strong><span>费用可按渠道修改；税务基准固定展示</span></summary><div class="buy-assumption-grid">' +
      '<div><h3>境外账户买美股 ETF</h3><div class="buy-fee-grid">' + feeField('usCommission', '每笔佣金', '%') + feeField('usMinimum', '最低佣金', '美元') + feeField('fxSpread', '换汇单边价差', '%') + '</div></div>' +
      '<div><h3>国内场内 ETF</h3><div class="buy-fee-grid">' + feeField('exchangeCommission', '每笔佣金', '%') + feeField('exchangeMinimum', '最低佣金', '元') + '</div><h3>国内场外基金</h3>' + fundFeeFields + '<p>申购费是示例渠道折扣；赎回费对全部份额使用同一费率。定投份额持有期不同，按费档核对。</p></div>' +
      '<div><h3>内地居民 · 已落实协定与抵免</h3><div class="buy-tax-policy"><span>普通股息 · 美国代扣10%＋内地抵免后另缴10%</span><strong>股息合计20%</strong><span>卖出 · 实现的净收益按20%计税</span></div><p>统一研究基准，不代表每家银行、券商的实际扣缴。历史分配统一按普通股息处理，未逐年复原特殊分类；账户真实政策见“银行与券商”页签。</p></div>' +
      '</div></details>';
    const feeText = code => {
      const product = data.products.find(p => p.code === code), info = feeInfo(product);
      const f = funds.find(item => item.c === code);
      return M.finite(info.rate) ? pct(info.rate, info.rate < 0.1 ? 4 : 2, false) + (info.custom ? '<span class="sub">自定义有效费率</span>' : '') : f ? ongoingFee(f) : '缺持续年费率';
    };
    const channelText = { us: '境外账户 · 美股 ETF', exchange: '国内场内 ETF', off: '国内场外基金' };
    const table = result.error ? '<p class="notice red">' + esc(result.error) + '</p>' :
      '<section class="card buy-results"><div class="card-head"><div><h2>同一期间的税后账户结果</h2><p>' + esc(result.start) + ' → ' + esc(result.end) + ' · ' + (state.buyPlan === 'lump' ? '一次投入 ¥' + money(state.buyLumpAmount) : '每月投入 ¥' + money(state.buyMonthlyAmount) + '，共' + result.purchaseDays.length + '笔') + ' · 人民币 · ' + feeBasisLabel() + '</p></div>' + action('导出 CSV', 'buy-export', 'btn sm') + '</div>' +
      '<div class="table-wrap" tabindex="0" aria-label="购买渠道收益对比表，可横向滚动"><table class="research-table buy-table"><thead><tr><th>产品 / 渠道</th><th>持续费率 / 年<span class="strategy-th-unit">已含在行情中</span></th><th>累计投入</th><th>交易及换汇</th><th>美国股息代扣</th><th>境内股息补缴</th><th>境内卖出收益税</th><th>税后期末</th><th>累计收益</th><th>资金年化 XIRR</th></tr></thead><tbody>' +
      result.rows.map(row => {
        const product = data.products.find(p => p.code === row.code);
        if (row.error) return '<tr><td><strong>' + esc(product.name) + '</strong><span class="sub">' + esc(channelText[product.channel]) + ' · ' + esc(row.code) + '</span></td><td colspan="9">' + esc(row.error) + (state.annualFeeBasis === 'gross_estimate' && product.channel !== 'us' ? ' · ' + action('填写估算有效年费', 'fund-detail', 'text-link small', 'data-code="' + esc(row.code) + '"') : '') + '</td></tr>';
        return '<tr><td><strong>' + esc(product.name) + '</strong><span class="sub">' + esc(channelText[row.channel]) + ' · ' + esc(row.code) + '</span>' +
          (row.channel === 'exchange' ? '<span class="sub buy-premium">' + (state.buyBasis === 'nav' ? '净值模拟 · 已剔除溢价' : '成交价复权 · 含溢价变化') + '</span>' : '') + '</td><td>' + feeText(row.code) + '</td><td>¥' + money(row.contributed) + '</td><td>¥' + money(row.transactionCost + row.fxCost) + '</td><td>¥' + money(row.usDividendTax) + '</td><td>¥' + money(row.cnDividendTax) + '</td><td>¥' + money(row.capitalTax) + '</td><td><strong>¥' + money(row.terminal) + '</strong></td><td>' + pc(row.totalReturn) + '</td><td>' + pc(row.xirr) + '</td></tr>';
      }).join('') + '</tbody></table></div><div class="panel-foot"><span>' + (state.annualFeeBasis === 'net' ? '年费已含于净值或复权价；现金分红已再投，再扣投资者股息税。' : '按现行有效年费逐笔估算扣费前结果；交易、换汇和投资者税仍扣除。') + '</span></div></section>';
    const distributions = '<details class="buy-method buy-distributions"><summary>各产品分红与拆分</summary><div class="buy-method-body"><div class="table-wrap"><table><thead><tr><th>产品</th><th>本区间现金分红</th><th>本区间拆分</th><th>收益处理</th><th>事件记录</th></tr></thead><tbody>' + data.products.filter(p => p.family === state.buyFamily).map(p => {
      const a = p.actions, within = e => result.start && e.date > result.start && e.date <= result.end;
      return '<tr><td>' + esc(p.name) + '<span class="sub">' + p.code + '</span></td><td>' + (a ? a.cash.filter(within).length + '次' : '缺事件记录') + '</td><td>' + (a ? a.splits.filter(within).map(e => e.date + ' · 1:' + e.factor).join('；') || '无' : '缺事件记录') + '</td><td>分红已再投' + (p.channel === 'us' ? '<span class="sub">已扣美股股息税</span>' : '') + '</td><td>' + action('查看', 'buy-actions', 'text-link', 'data-code="' + p.code + '"') + '</td></tr>';
    }).join('') + '</tbody></table></div><p class="note">统计区间 ' + esc(result.start || '—') + ' → ' + esc(result.end || '—') + '；现金分红进入总回报，份额拆分不创造额外收益。QDII 底层股息已反映在净值中。</p></div></details>';
    const taxAssumption = '<p class="buy-tax-assumption"><strong>固定税务基准：</strong>内地居民已落实10%协定预扣及有效抵免，普通股息合计20%（美国10%＋内地另缴10%）；卖出净收益20%。历史分配按普通股息处理，结果为统一条件模拟，非具体银行 / 券商的实扣结果。</p>';
    const notes = '<details class="buy-method"><summary>查看数据来源与计算边界</summary><div class="buy-method-body"><p>基于产品每日分红复权收盘价、场外基金分红再投净值及美元兑人民币实际日线。美股 ETF 使用同一日价格与汇率；每月定投在该月第一个共同交易日买入，期间股息税从账户扣除，期末全部卖出。手续费、换汇价差和投资者税费逐笔计算。场外基金按当天净值成交，未模拟申购确认时差、限购；场内默认按分红再投净值模拟买卖，剔除溢价但保留券商佣金；切换成交价后按复权收盘价模拟。净值不保证可成交，未模拟买卖价差、滑点和最小交易单位。汇率、境内纳税申报折算价、抵免及持有期间的费率变化可与个人实际交易不同。</p><p>国内基金投资者层面的申赎差价与分配在现行优惠口径下按0估算；QDII 底层可能已承担境外税，反映在净值中。美股 ETF 的历史复权价含产品运营费用，股息税按分红日折减；分配统一按普通股息情景测算，未重建每年基金的特殊税务分类；境外所得税抵免以简化的逐次模型估算，并受协定应征税额与可用凭证上限约束。结果是历史条件模拟，不是个人税务申报金额。</p><div class="buy-sources">' +
      extLink('https://www.chinatax.gov.cn/n810219/n810744/n3752930/n3752974/c3970366/content.html', '个人所得税法') + extLink('https://www.chinatax.gov.cn/chinatax/n810219/n810744/n3752930/n3752974/c5143076/content.html', '境外所得及抵免公告') + extLink('https://www.chinatax.gov.cn/chinatax/n810341/n810765/n812203/200207/c1208424/content.html', '国内基金税收政策') + extLink('https://www.irs.gov/pub/irs-trty/china.pdf', '中美税收协定') + extLink('https://www.irs.gov/individuals/international-taxpayers/federal-income-tax-withholding-and-reporting-on-other-kinds-of-us-source-income-paid-to-nonresident-aliens', '美国税务局') + extLink('https://www.ssga.com/us/en/individual/etfs/state-street-spdr-sp-500-etf-trust-spy', 'SPY 费用') + extLink('https://www.invesco.com/qqq-etf/en/market-outlook/whats-new-about-qqq.html', 'QQQ 费用') + '</div><div class="buy-sources">' + data.products.filter(p => p.family === state.buyFamily).map(p => extLink(p.source, p.code + ' 行情')).join('') + extLink(data.fxSource, '美元兑人民币汇率') + '</div><p>资料快照 ' + esc(data.asOf) + '；原始数据哈希和生成脚本保存在仓库。完整假设见 <a class="inline-link" href="docs/buy-location-method.md" target="_blank" rel="noopener">买入渠道研究方法</a>。</p></div></details>';
    return header + tax.panel('comparison', controls + basisControls + availability + taxAssumption + table + distributions + assumptions + notes);
  }
  function quality() {
    const q = window.DATA_QUALITY || { summary: {}, datasets: [] };
    const datasetLabel = d => ({ domestic_funds: '扩展基金研究池', funds: '海外基金基础样本' }[d.id] || d.label);
    const datasetDates = d => d.dateRange && d.dateRange[0] !== d.dateRange[1] ? d.dateRange.join(' → ') : d.asOf || d.asof || '各条目日期不同，见明细';
    const updateStates = (window.UPDATE_STATUS || {}).datasets || {};
    const runNote = d => {
      const item = updateStates[d.id === 'domestic_funds' ? 'research_funds' : d.id === 'benchmarks' ? 'funds' : d.id];
      if (!item) return '';
      const stamp = value => value ? new Date(value).toLocaleString('zh-CN', { hour12: false }) : '未记录';
      const online = item.lastOnlineAttempt;
      const statusLabel = value => value.status === 'partial' && !value.failures?.length && value.metadataWarnings?.length ? '收益已更新，资料缺项' : ({ cached: '缓存可读', success: '成功', checked: '检查通过', failed: '失败', partial: '部分失败' }[value.status] || value.status);
      return '<p class="note">最近运行：' + esc(stamp(item.attemptedAt)) + ' · ' + (item.mode === 'offline' ? '离线回放' : '在线更新') + ' · ' + esc(statusLabel(item)) + (online ? '<br>最近在线：' + esc(stamp(online.attemptedAt)) + ' · ' + esc(statusLabel(online)) : '') + '</p>';
    };
    const statusNames = { attention: '发现错误', checked: '计算检查通过', available: '已取得原始序列', error: '发现错误', unavailable: '缺少来源', failed: '更新失败', computed: '已重算' };
    const issueLabels = { fee_source_date: '费率生效日未核', fx_risk_incomplete: '人民币风险缺汇率', domestic_basis_unverified: '收益口径待复算', domestic_fee_missing: '申赎费率缺项', research_scale_date_unverified: '规模日期未核', manager_date_unverified: '经理日期或来源未核', index_source_unavailable: '指数原始日线缺失', overseas_business_review_pending: '最新财报经营复核待补' };
    const datasetStatus = d => statusNames[d.status] || [...new Set((d.issues || []).map(i => issueLabels[i.code] || i.message || i.code))].join(' / ') || '尚未记录核验结果';
    const coverage = d => {
      if (d.id === 'funds') return '收益已复算 ' + funds.filter(f => f.origin === 'overseas' && verifiedReturn(f)).length + ' / ' + d.records;
      if (d.id === 'domestic_funds') {
        const pending = (d.issues || []).find(i => i.code === 'domestic_basis_unverified');
        return '历史收益已复算 ' + (d.records - (pending?.affected?.length || 0)) + ' / ' + d.records;
      }
      return '';
    };
    const sources = [
      ['中证指数', 'https://www.csindex.com.cn/', '国内指数原始日线与指数身份'],
      ['国证指数', 'https://www.cnindex.com.cn/', '深证成指、创业板指日线'],
      ['万得指数', 'https://www.windindices.com/indices/zh/IndexF9/1a073179a3f0bebf923a0259cee963e4', '万得微盘股指数身份；尚无可复核完整日线'],
      ['天天基金 / 东方财富', 'https://fund.eastmoney.com/', '基金净值、申赎与费率资料'],
      ['Yahoo Finance', 'https://finance.yahoo.com/', '海外指数、复权ETF与汇率历史'],
      ['Investor.gov', 'https://www.investor.gov/introduction-investing/getting-started/asset-allocation', '资产配置、分散与再平衡方法']
    ];
    return head('DATA STATUS', '数据状态与来源', '查看各数据集的日期、覆盖范围和待补证据。', action('导出质量报告', 'export-quality', 'btn')) +
      '<div class="stats-grid">' + stat('公开国内指数', (window.INDEX_DATA || []).filter(r => ['available', 'cached'].includes(r.status)).length, '个', '指数源独立于基金产品', '', 'indices') + stat('研究产品', funds.length, '只', '按基金代码去重') + stat('长期主动权益', funds.filter(f => M.fundScopeMatches(f, policy.byCode[f.c], 'equity', defaults)).length, '只', '默认权益筛选条件') + stat('待核验类别', q.summary.unverified || 0, '项', '逐项说明见下方') + '</div>' +
      '<div class="dataset-grid" id="quality-status" tabindex="-1" role="region" aria-label="各数据集的更新状态">' + (q.datasets || []).map(d => '<article class="dataset-card"><header><h3>' + esc(datasetLabel(d)) + '</h3>' + badge(datasetStatus(d), ['checked', 'available'].includes(d.status) ? 'green' : 'warn') + '</header><p>数据日期 ' + esc(datasetDates(d)) + (d.records != null ? ' · ' + d.records + '条' : '') + '</p>' + (coverage(d) ? '<p class="dataset-coverage">' + coverage(d) + '</p>' : '') + (d.issues && d.issues.length ? '<ul>' + d.issues.map(i => '<li>' + esc(i.message) + '</li>').join('') + '</ul>' : '') + runNote(d) + '</article>').join('') +
      (window.BUY_LOCATION_DATA ? '<article class="dataset-card"><header><h3>投资渠道</h3>' + badge('固定研究快照', 'warn') + '</header><p>行情截至 ' + esc(window.BUY_LOCATION_DATA.asOf) + ' · ' + window.BUY_LOCATION_DATA.products.length + '只产品</p><p>同日价格、净值及汇率经脚本构建；券商费用可调整，个人税使用已披露的协定与抵免基准，税后结果是模拟值。</p><a class="text-link" href="docs/buy-location-method.md" target="_blank" rel="noopener">查看来源与计算边界 ↗</a></article>' : '') + '</div>' +
      '<div class="section-head"><h2>计算口径</h2></div><div class="quality-principles">' + [
        ['指数与产品', '指数取编制方日线；ETF 和基金按各自行情计算。'],
        ['收益周期', '不满完整周期留空；年化与累计可切换。'],
        ['缺失数据', '不以其他指数、币种或较短期间补齐。']
      ].map(([n, t]) => '<div><h3>' + n + '</h3><p>' + t + '</p></div>').join('') + '</div>' +
      '<div class="section-head"><h2>数据来源与核验资料</h2></div><div class="card pad"><div class="rule-list">' + sources.map(([n, url, text]) => '<div class="rule-item"><div><h3>' + extLink(url, n) + '</h3><p>' + text + '</p></div></div>').join('') + '</div><p class="note">更完整的方案比较、数据审计与测试记录见项目文档。' + '<a class="inline-link" href="docs/product-decisions.md" target="_blank" rel="noopener">产品决策</a> · <a class="inline-link" href="docs/data-pipeline-audit.md" target="_blank" rel="noopener">数据审计</a></p></div>';
  }
  function openModal(html) {
    const d = $('#dialog');
    if (!d.open) lastFocus = document.activeElement;
    d.innerHTML = action('×', 'close', 'close', 'aria-label="关闭弹窗"') + '<div class="dialog-content">' + html + '</div>';
    if (!d.open) d.showModal();
    d.querySelector('.dialog-content').scrollTop = 0;
  }
  function modalTitle(title, sub = '') { return '<div class="detail-title"><div><h2 id="dialog-title">' + title + '</h2><p class="detail-sub">' + sub + '</p></div></div>'; }
  function detailGrid(items) { return '<dl class="detail-grid">' + items.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl>'; }
  function etfHistoryLabel(record, years) {
    const period = record?.section === 'treasury' && record.periods?.find(p => p.years === years);
    if (period && !period.start) return '<span class="sub" title="实际行情始于' + esc(record.first) + '">缺完整' + years + '年行情</span>';
    return M.etfPeriodIncludesPriorIndex(record, years) ? '<span class="sub" title="' + esc(record.historyNote || '') + '">含旧基准期</span>' : '';
  }
  function indexScoreCell(r) {
    const s = M.indexScore(r), shown = M.roundedIndexScore(s);
    if (!shown) return '<td class="index-score-cell"><span class="muted">—</span><span class="sub"' + (s.first ? ' title="实际行情始于' + esc(s.first) + '"' : s.detail ? ' title="' + esc(s.detail) + '"' : '') + '>' + esc(s.reason) + '</span></td>';
    const p = shown.parts;
    return '<td class="index-score-cell"><strong class="num index-score">' + shown.score + '</strong><span class="sub" title="' + esc('10年年化 ' + pct(s.annual, 2, false) + ' · 最大回撤 ' + pct(s.mdd, 2, false) + ' · 波动率 ' + pct(s.vol, 2, false)) + '">收益' + p.return + ' + 回撤' + p.drawdown + ' + 波动' + p.volatility + '</span>' +
      (s.priceIndex ? '<span class="sub" data-en="Dividends excluded">不含分红</span>' : '') + ((r.backfilledPeriods || []).includes(10) ? '<span class="sub">含发布前回溯</span>' : '') + etfHistoryLabel(r, 10) + '</td>';
  }
  function indexScoreDetail(x) {
    const s = M.indexScore(x), shown = M.roundedIndexScore(s);
    if (x.section === 'treasury') return '';
    const heading = '<div class="detail-return-heading"><h3>10年评分' + (shown ? ' · ' + shown.score + ' / 100' : '') + '</h3><span>' + (shown ? esc(s.start) + ' → ' + esc(s.end) + ' · 美元 · ' + (s.priceIndex ? '价格指数，不含分红' : '含分红再投资') : '美元') + '</span></div>';
    if (!shown) return heading + '<p class="notice">' + esc(s.status === 'excluded' ? '现金管理产品与美债一样不参与评分。' : s.reason + (s.first ? '：实际行情始于 ' + s.first : s.detail ? '：' + s.detail : '')) + '</p>';
    const ratio = v => Number.isFinite(v) ? v.toFixed(2) : '—', points = s.rule.points;
    const row = (name, data, full, got, max) => '<tr><td>' + name + '</td><td>' + data + '</td><td>' + full + '</td><td class="num">' + got + ' / ' + max + '</td></tr>';
    return heading + '<div class="table-wrap"><table class="index-score-table"><thead><tr><th>项目</th><th>10年数据</th><th>满分条件</th><th>得分</th></tr></thead><tbody>' +
      row('收益', '年化 ' + pct(s.annual, 2, false), '年化 ≥ ' + s.rule.returnFull + '%', shown.parts.return, points.return) +
      row('回撤', '最大回撤 ' + pct(s.mdd, 2, false) + ' · 收益回撤比 ' + ratio(s.drawdownRatio), '收益回撤比 ≥ 1', shown.parts.drawdown, points.drawdown) +
      row('波动', '年化波动率 ' + pct(s.vol, 2, false) + ' · 收益波动比 ' + ratio(s.volatilityRatio), '收益波动比 ≥ 1', shown.parts.volatility, points.volatility) +
      '</tbody></table></div><p class="note">未达满分条件按比例给分。收益回撤比 = 年化 ÷ 最大回撤幅度，收益波动比 = 年化 ÷ 波动率。</p>';
  }
  function returnTable(r, record) {
    return '<div class="table-wrap"><table><thead><tr>' + years.map(y => '<th>' + periodHead(y) + '</th>').join('') + '</tr></thead><tbody><tr>' + years.map((y, i) => '<td>' + pc(ret(r && r[i], y, record)) + etfHistoryLabel(record, y) + '</td>').join('') + '</tr></tbody></table></div>';
  }
  function openFund(code) {
    const f = funds.find(x => x.c === code); if (!f) return;
    const perf = f;
    const basis = '净值总回报 · 剔除溢价 · 分红再投';
    const rule = (policy.byCode || {})[code];
    const fees = (f.fee || []).map(x => pct(x, 2, false));
    openModal(modalTitle(esc(f.n), esc(f.c) + ' · ' + esc(f.exchange ? '场内交易' : '场外申赎') + ' · ' + esc(f.ix)) +
      '<div class="pill-row">' + badge(/增强/.test(f.n + f.ix) ? '指数增强' : f.active ? '主动管理' : '指数 / 规则工具') + (f.dividend ? badge('红利是权益风格') : '') + (rule?.category === 'theme' ? badge(rule.role || '行业主题') : '') + badge(verifiedReturn(f) ? '收益已复算' : '历史字段待逐项核验', verifiedReturn(f) ? 'green' : 'warn') + '</div>' +
      (rule ? '<div class="notice"><strong>' + (rule.tier === 'shortlist' ? '权益候选：' : '研究定位：') + '</strong>' + esc(rule.reason) + (rule.classificationEvidence?.sourceUrl ? ' · ' + extLink(rule.classificationEvidence.sourceUrl, '基金合同依据') : '') + '<br>' + esc((rule.flags || []).join('；')) + '</div>' : '') +
      '<h3 class="detail-heading">' + basis + ' · ' + feeBasisLabel() + '</h3>' + returnTable(perf.r, perf) + '<p class="note">收益截至：' + esc(metricDate(perf, 'return')) + ' · ' + esc(f.historyNote || f.returnNote || '有实际区间时按日期跨度年化；旧快照无基期时按名义年数计算。完整周期不足留空。') + '</p>' +
      detailGrid([
        ['标示持续费率合计 / 年', (M.finite(f.totalOngoingFee) ? pct(f.totalOngoingFee, 2, false) : M.finite(f.knownOngoingFee) ? '已知≥' + pct(f.knownOngoingFee, 2, false) : '缺费率资料') + '<span class="sub">收益已含年费，不重复扣除</span>'],
        ['管理 / 托管 / 销售服务费（年）', fees.join(' / ') || '待核验'],
        ['买入费用', buyFee(f) + (f.exchange ? '，按实际券商约定' : '<span class="sub">原费率 / 历史渠道折扣，生效日待核验</span>')],
        ['卖出费用', redemption(f, true)],
        ['申购状态 / 日限额', f.exchange ? '场内交易；不使用场外申赎限制' : esc(f.st || '未收录') + ' / ' + (/暂停/.test(f.st) ? '暂停期间无可用额度' : esc(f.lm || '未收录'))],
        ['单位净值 / 日期', money(f.nav, 4) + ' / ' + esc(f.navdate || '未收录')],
        ['规模 / 成立日', money(f.sz, 1) + '亿元 / ' + esc(f.d) + '<span class="sub">' + (f.szdate ? '规模截至：' + esc(f.szdate) : '规模日期未核验，不能作为当前规模证据') + '</span>'],
        ['近5年内最大回撤 / 波动率', pct(perf.mdd5, 2, false) + ' / ' + pct(perf.vol5, 2, false) + (fundRiskPeriod(perf, 5, true) || '<span class="sub">截至：' + esc(metricDate(perf, 'risk')) + '</span>')],
        (Number.isFinite(f.mdd3) || Number.isFinite(f.v3) ?
          ['近3年净值回撤 / 波动率', pct(f.mdd3, 2, false) + ' / ' + pct(f.v3, 2, false) +
            (fundRiskPeriod(f, 3, true) || '<span class="sub">截至：' + esc(metricDate(f, 'risk')) + '</span>')] : null),
        ['现任经理 / 本基金任期', managerText(f, true) + '<span class="sub">任期截至：' + esc(f.managerAsOf || '未记录') + '</span>'],
        (f.exchange || Number.isFinite(f.p) ? ['交易价 / 快照溢价', money(f.p, 3) + ' / ' + pct(f.prem) +
          (f.priceAsOf || f.quotedAt ? '<span class="sub">报价时间：' + esc(f.priceAsOf || f.quotedAt) + '；快照非实时</span>' : '')] : null)
      ].filter(Boolean)) +
      (crossEvidence(code) ? '<div class="fund-distribution-summary"><strong>分红与溢价</strong><span>' + basis + '</span>' + action(distributionLabel(code) + ' · 查看记录', 'fund-actions', 'text-link', 'data-code="' + code + '"') + '</div>' : '') +
      '<div class="actions">' + extLink(f.managerSourceUrl || 'https://fundf10.eastmoney.com/jjjl_' + code + '.html', '经理任职原文') + extLink('https://fund.eastmoney.com/' + code + '.html', '净值与基金资料') + extLink('https://fundf10.eastmoney.com/jjfl_' + code + '.html', '买入卖出费率') + extLink('https://fundf10.eastmoney.com/jjgg_' + code + '.html', '正式公告') + '</div>' +
      '<p class="note">经理资料采集：' + esc(stamp(f.managerCheckedAt)) + '；持续费率采集：' + esc(stamp(f.feeCheckedAt)) + '。' + (f.exchange ? '交易佣金以实际券商约定为准，未知费项不按0处理。' : '赎回费旧档缺少持有期映射，不能用于精确估算；未知费用不按0处理。') + esc(f.note || '') + '</p><div class="dialog-footer">' + action(state.selected.has(code) ? '移出对比' : '加入对比', 'compare-toggle', 'btn primary', 'data-code="' + code + '"') + '</div>');
  }
  function openIndex(i) {
    const rows = indexRows();
    const x = rows[i]; if (!x) return;
    if (x.kind === 'stock') { openIndexStock(x); return; }
    if (x.symbol) { openOverseasEtf(x); return; }
    const displayCurrency = state.currency;
    const r = x[displayCurrency];
    const risk = x[displayCurrency === 'usd' ? 'riskUSD5' : 'riskCNY5'] || {};
    openModal(modalTitle(esc(x.n), esc(x.c || x.symbol || x.tp || '')) + '<div class="notice">' + esc(basisText(x.basis)) + '。' + esc(x.note || '') + '</div>' + returnTable(r, x) + indexScoreDetail(x) +
      detailGrid([['数据截至', esc(x.asof || x.asOf || '未核验')], ['实际序列起点', esc(x.first || (x.periods && x.periods.length && x.periods[x.periods.length - 1].start) || '查看原始来源')], ['指数发布日', esc(x.launchDate || '见编制机构')], ['近5年回撤 / 年化波动', pct(risk.mdd, 2, false) + ' / ' + pct(risk.vol, 2, false) + '<span class="sub">' + (displayCurrency === 'usd' ? '美元' : '人民币') + '</span>'], ['数据源', esc(x.source || '见供应商日线')], ['周年窗口基准日', esc((x.baseDates || []).map((d, j) => years[j] + '年：' + (d || '不足')).join('；') || (x.periods || []).map(p => p.years + '年：' + p.start + ' → ' + p.end).join('；') || '各期间实际日期见原始数据')]]) +
      (risk.reason ? '<div class="notice warn">' + esc(risk.reason) + (risk.missingFxDates ? '。缺失日期：' + esc(risk.missingFxDates.join('、')) : '') + '</div>' : '') +
      (x.backfilledPeriods && x.backfilledPeriods.length ? '<div class="notice warn">近' + x.backfilledPeriods.join(' / ') + '年包含发布前回溯；这部分不是当时可投资的指数实绩。</div>' : '') +
      '<div class="actions">' + extLink(x.sourceUrl || x.source, '原始行情来源') + (x.identityUrl ? extLink(x.identityUrl, '官方指数说明') : '') + (displayCurrency === 'cny' && x.fxSourceUrl ? extLink(x.fxSourceUrl, '美元兑人民币汇率') : '') + '</div><div class="dialog-footer">' + action('在基金库搜索此标的', 'find-index-funds', 'btn primary', 'data-value="' + esc(x.n.replace(/指数$/, '')) + '"') + '</div>');
  }
  function openIndexStock(x) {
    const cny = state.currency === 'cny', risk = x[cny ? 'riskCNY5' : 'riskUSD5'] || {};
    openModal(modalTitle(esc(x.displaySymbol) + ' · ' + esc(x.label), esc(x.style)) +
      '<p class="notice">' + esc(x.business) + '</p><div class="detail-return-heading"><h3>复权股价回报</h3><span>' + (cny ? '人民币，含汇率变化' : '美元') + '</span></div>' + returnTable(x[state.currency], x) + indexScoreDetail(x) +
      detailGrid([['收益截至 / 实际行情起点', esc(x.asOf) + ' / ' + esc(x.first)], ['5年最大回撤 / 年化波动率', pct(risk.mdd, 2, false) + ' / ' + pct(risk.vol, 2, false)]]) +
      (cny && x.fxMissingReason ? '<p class="notice warn">' + esc(x.fxMissingReason) + '</p>' : '') +
      (risk.reason ? '<p class="notice warn">' + esc(risk.reason) + (risk.missingFxDates?.length ? '。缺失日期：' + esc(risk.missingFxDates.join('、')) : '') + '</p>' : '') +
      '<details class="annual-fee-details"><summary>实际收益区间与来源口径</summary><p>采用该B类股自身的复权收盘价，未扣个人交易费用与税费。人民币收益按各窗口起止日的实际美元兑人民币汇率折算；非汇率交易日最多取此前7天内最近观测，实际日期列于下方。人民币日频风险要求每个股票交易日都有同日汇率。</p><div class="table-wrap"><table><thead><tr><th>周期</th><th>股价起日 → 截至</th>' + (cny ? '<th>汇率起日 → 截至</th>' : '') + '</tr></thead><tbody>' + (x.periods || []).map(p => '<tr><td>' + p.years + '年</td><td>' + esc(p.start || '历史不足') + ' → ' + esc(p.end) + '</td>' + (cny ? '<td>' + esc(p.fxStart || '缺起日汇率') + ' → ' + esc(p.fxEnd || '缺截至日汇率') + '</td>' : '') + '</tr>').join('') + '</tbody></table></div></details>' +
      '<div class="actions">' + extLink(x.identityUrl, '公司股类说明') + extLink(x.sourceUrl, '复权行情来源') + (cny && x.fxSourceUrl ? extLink(x.fxSourceUrl, '汇率来源') : '') + '</div><div class="dialog-footer"><a class="btn primary" href="#stock-report/' + esc(x.symbol) + '">查看伯克希尔研究报告</a><a class="btn" href="#holding-period/' + esc(x.symbol) + '">研究不同买入月份</a></div>');
  }
  function openOverseasEtf(x, tab = 'performance') {
    const tabs = '<div class="tabs etf-detail-tabs" role="tablist" aria-label="ETF详情">' + [['performance', '表现与费用'], ['distributions', '分红、再投与税']].map(([id, label]) => action(label, 'etf-detail-tab', id === tab ? 'active' : '', 'id="etf-tab-' + id + '" role="tab" aria-selected="' + (id === tab) + '" tabindex="' + (id === tab ? 0 : -1) + '" aria-controls="etf-detail-panel" data-symbol="' + esc(x.symbol) + '" data-value="' + id + '"')).join('') + '</div>';
    const heading = modalTitle(esc(x.symbol) + ' · ' + esc(x.label), esc(x.category) + ' / ' + esc(x.style)) + tabs;
    const panel = '<div id="etf-detail-panel" role="tabpanel" aria-labelledby="etf-tab-' + tab + '">';
    if (tab === 'distributions') {
      openModal(heading + panel + window.ChanghengEtfDistributions.render(x, window.ETF_DISTRIBUTIONS) + '</div>');
      return;
    }
    const risk = x[state.currency === 'usd' ? 'riskUSD5' : 'riskCNY5'] || {};
    openModal(heading + panel +
      '<p class="notice">' + esc(x.description) + '</p>' + (x.historyNote ? '<p class="notice warn">' + esc(x.historyNote) + '</p>' : '') + '<div class="detail-return-heading"><h3>' + (x.section === 'treasury' ? '含利息分配再投资' : '含分红再投资') + ' · ' + feeBasisLabel() + '</h3><span>' + (state.currency === 'usd' ? '美元' : '人民币，含汇率变化') + '</span></div>' + returnTable(x[state.currency], x) + indexScoreDetail(x) +
      detailGrid([['标的指数 / 策略', esc(x.underlying)], ['收益截至 / 实际行情起点', esc(x.asOf) + ' / ' + esc(x.first || '缺首日')], ['成立日期', esc(x.inception)], ['持续运营年费', pct(x.expenseRatio, x.expenseRatio < 0.1 || Number(x.expenseRatio.toFixed(2)) !== x.expenseRatio ? 4 : 2, false) + '<span class="sub">来源核对 ' + esc(x.feeCheckedAt) + '</span>'], ['估算还原费率', pct(x.feeAddbackRate ?? x.expenseRatio, 4, false) + '<span class="sub">现行费率固定情景，历史费率未逐日还原</span>'], ['现金分配频率', esc(x.distribution) + '<span class="sub">分配率不是总收益率</span>'], ['每日目标', x.leverage > 1 ? x.leverage + '倍标的每日收益；长期收益不等于该倍数' : '不设杠杆倍数'], ['5年实际回撤 / 波动率', pct(risk.mdd, 2, false) + ' / ' + pct(risk.vol, 2, false) + '<span class="sub">真实扣费后日线；不足5年留空</span>']]) +
      (x.category === '期权收益' ? '<p class="notice warn">分配可能包含期权收益、资本利得或资本返还。这里比较分红再投资总回报，不把月分配率乘12作为投资收益率。</p>' : '') +
      (risk.reason ? '<p class="notice warn">' + esc(risk.reason) + (risk.missingFxDates?.length ? '。缺失日期：' + esc(risk.missingFxDates.join('、')) : '') + '</p>' : '') +
      '<details class="annual-fee-details"><summary>实际收益区间与费用口径</summary><p>使用供应商明确的分红复权收盘价，产品持续费用已反映在价格中。标示费率用于了解产品成本，不再从历史收益中重复扣除。</p><div class="table-wrap"><table><thead><tr><th>周期</th><th>起日</th><th>截至</th></tr></thead><tbody>' + (x.periods || []).map(p => '<tr><td>' + p.years + '年' + etfHistoryLabel(x, p.years) + '</td><td>' + esc(p.start || '成立或行情不足') + '</td><td>' + esc(p.end) + '</td></tr>').join('') + '</tbody></table></div></details><div class="actions">' + extLink(x.identityUrl, '官方策略与费用') + extLink(x.sourceUrl, '分红复权行情') + (x.historySourceUrl ? extLink(x.historySourceUrl, '基准变更说明') : '') + (state.currency === 'cny' ? extLink(x.fxSourceUrl, '汇率来源') : '') + '</div><div class="dialog-footer"><a class="btn primary" href="#holding-period/' + esc(x.symbol) + '">研究不同买入月份</a></div></div>');
  }
  function openEtfDifferences() {
    openModal(modalTitle('QQQ、QQQI、VGT有何不同', '选股范围与回报来源不同') + '<div class="table-wrap"><table class="compare-table"><thead><tr><th>维度</th><th>QQQ</th><th>QQQI</th><th>VGT</th></tr></thead><tbody><tr><td>投资范围</td><td>纳斯达克100非金融企业，跨行业</td><td>纳指100股票组合 + NDX指数期权</td><td>美国信息科技行业，大中小盘</td></tr><tr><td>管理方式</td><td>被动指数跟踪</td><td>主动买卖看涨期权</td><td>被动行业指数跟踪</td></tr><tr><td>回报特征</td><td>主要参与股票上涨和下跌</td><td>偏向月分配；期权改变上涨参与和下跌表现</td><td>软件、硬件、半导体与设备的行业暴露</td></tr><tr><td>现行年费</td><td>0.18%</td><td>0.68%</td><td>0.09%</td></tr><tr><td>分配</td><td>季度</td><td>每月，可含资本返还</td><td>季度</td></tr></tbody></table></div><p class="notice">比较总回报：净值或价格变化 + 现金分配再投资。高分配率不代表高收益，期权策略也不保证本金安全。</p><div class="actions">' + ['QQQ', 'QQQI', 'VGT'].map(symbol => extLink((window.BM || []).find(b => b.symbol === symbol)?.identityUrl, symbol + '官方资料')).join('') + '</div>');
  }
  function openCompare() {
    const selected = [...state.selected].map(c => funds.find(f => f.c === c)).filter(Boolean);
    if (selected.length < 2) return;
    const renderRow = (name, fn) => '<tr><td>' + name + '</td>' + selected.map(f => '<td>' + fn(f) + '</td>').join('') + '</tr>';
    openModal(modalTitle('把选择放在一起看', '最多4只 · 相同字段、相同期别；截至日不同的数值不计算排名或跟踪误差。') +
      '<p class="detail-fee-basis">' + feeBasisLabel() + '</p><div class="table-wrap" tabindex="0" aria-label="基金对比表，可横向滚动"><table class="compare-table"><thead><tr><th>比较维度</th>' + selected.map(f => '<th>' + esc(f.n) + '<span class="sub">' + f.c + '</span></th>').join('') + '</tr></thead><tbody>' +
      renderRow('投资策略', f => esc(f.ix)) + renderRow('现任经理 / 本基金任期', f => managerText(f, true)) + renderRow('成立日期', f => esc(f.d)) + renderRow('规模 / 亿元', f => money(f.sz, 1)) + renderRow('单位净值 / 日期', f => money(f.nav, 4) + ' / ' + esc(f.navdate)) + renderRow('收益截至', f => esc(metricDate(f, 'return'))) +
      years.map((y, i) => renderRow(periodHead(y), f => pc(ret(f.r[i], y, f)))).join('') +
      renderRow('近5年内最大回撤', f => fundRiskCell(f, 'mdd5')) + renderRow('近5年内波动率', f => fundRiskCell(f, 'vol5')) + renderRow('风险截至', f => esc(metricDate(f, 'risk'))) +
      renderRow('管理费 / 年', f => pct(f.fee && f.fee[0], 2, false)) + renderRow('托管费 / 年', f => pct(f.fee && f.fee[1], 2, false)) + renderRow('销售服务费 / 年', f => pct(f.fee && f.fee[2], 2, false)) + renderRow('买入费用', buyFee) + renderRow('卖出费用', f => redemption(f, true)) +
      renderRow('渠道 / 申购', f => f.exchange ? '场内交易' : esc(f.st || '待核验')) + renderRow('资料原文', f => extLink('https://fund.eastmoney.com/' + f.c + '.html', '基金资料')) +
      '</tbody></table></div><p class="note">缺失数据用—表示，不以0参与比较。费用折扣和赎回档位未经当前渠道确认；历史收益不等于未来收益。</p>');
  }
  function renderFundResults() {
    const result = $('#fund-results'); if (!result) return;
    const focus = captureFocus(document.activeElement);
    result.innerHTML = fundTable(fundRows());
    const bar = $('#comparison-bar'); if (bar) bar.outerHTML = compareBar();
    restoreFocus(focus);
    bindAutoLoad();
  }
  function exportFunds() {
    const rows = [['名称', '代码', '策略', '渠道', '现任经理', '个人经理任职记录', '经理资料截至', '经理抓取时间', '经理来源',
      '成立日', '规模(亿元)', '规模日期', '单位净值', '日涨跌%', '净值截至', '交易价', '溢价%', '报价时间',
      '管理费%', '托管费%', '销售服务费%', '持续费率核对日', '买入费旧档', '卖出费旧档(持有期待核验)', '申购', '限额',
      '近5年内实际最大回撤%', '近5年内实际波动率%', '近3年实际最大回撤%', '近3年实际波动率%', '风险截至', '实际风险区间', '收益截至', '收益口径', '实际收益区间', '年费口径', '估算有效年费%', '费用缺失说明',
      ...years.map(y => '近' + y + '年累计%'), ...years.map(y => '近' + y + '年年化%'), '基金来源', '收益来源', '资料状态']];
    fundRows().forEach(f => rows.push([f.n, f.c, f.ix, f.exchange ? '场内' : '场外', f.mgr, JSON.stringify(f.managerRecords || []), f.managerAsOf, f.managerCheckedAt, f.managerSourceUrl,
      f.d, f.sz, f.szdate, f.nav, f.dz, f.navdate, f.p, f.prem, f.priceAsOf || f.quotedAt,
      ...[0, 1, 2].map(i => f.fee && f.fee[i]), f.feeCheckedAt, f.exchange ? '按实际券商约定' : f.buy, f.exchange ? '按实际券商约定' : f.rd, f.exchange ? '场内交易' : f.st, f.exchange || /暂停/.test(f.st) ? '' : f.lm,
      f.mdd5, f.vol5, f.mdd3, f.v3, metricDate(f, 'risk'), JSON.stringify(f.risk5Period || null), metricDate(f, 'return'), f.returnBasis, JSON.stringify(f.returnPeriods || []),
      feeBasisLabel(), feeInfo(f).rate, feeInfo(f).missing, ...f.r.map((r, i) => totalRet(r, years[i], f)), ...f.r.map((r, i) => M.annualized(totalRet(r, years[i], f), duration(f, years[i]))), 'https://fund.eastmoney.com/' + f.c + '.html', f.returnSourceUrl,
      verifiedReturn(f) ? '收益已复算；其他字段见个体核验记录' : '历史快照待核验；年化按名义周期估算']));
    download('长衡-基金研究.csv', M.csv(rows), 'text/csv;charset=utf-8'); toast('已导出当前筛选结果，含累计与年化两套口径');
  }
  function captureFocus(el) {
    if (!el) return null;
    const selection = Number.isInteger(el.selectionStart) ? [el.selectionStart, el.selectionEnd, el.selectionDirection] : null;
    return { element: el, id: el.id, data: Object.entries(el.dataset || {}), selection };
  }
  function restoreFocus(previous) {
    const saved = previous?.element ? previous : captureFocus(previous);
    if (!saved || saved.element.isConnected) return;
    const matches = [...$('#main').querySelectorAll('button,input,textarea,select,summary,a')];
    const next = matches.find(el => saved.id ? el.id === saved.id : saved.data.length && saved.data.every(([key, value]) => el.dataset[key] === value));
    if (!next) return;
    if (next.getClientRects().length) {
      next.focus({ preventScroll: true });
      if (saved.selection && typeof next.setSelectionRange === 'function') next.setSelectionRange(...saved.selection);
    }
    else if (next.closest('details')) next.closest('details').querySelector('summary').focus({ preventScroll: true });
  }
  function renderStockView() {
    const wrap = document.querySelector('.stock-table-wrap');
    const edge = el => Math.max(0, el.getBoundingClientRect().top, ...[...el.querySelectorAll('thead th')].map(th => th.getBoundingClientRect().bottom));
    const top = wrap ? edge(wrap) : 0;
    const row = [...(wrap?.querySelectorAll('[data-stock-row]') || [])].find(el => el.getBoundingClientRect().bottom > top);
    const rect = row?.getBoundingClientRect();
    const anchor = row && { code: row.dataset.stockRow, fraction: Math.max(0, Math.min(1, (top - rect.top) / rect.height)) };
    const position = { x: window.scrollX, y: window.scrollY, left: wrap?.scrollLeft || 0 };
    render();
    window.scrollTo({ top: position.y, left: position.x, behavior: 'instant' });
    const next = document.querySelector('.stock-table-wrap');
    if (next) next.scrollLeft = position.left;
    if (anchor) {
      const match = [...(next?.querySelectorAll('[data-stock-row]') || [])].find(el => el.dataset.stockRow === anchor.code);
      if (next && match) {
        const box = match.getBoundingClientRect();
        next.scrollTop += box.top + box.height * anchor.fraction - edge(next);
      }
    }
  }
  function render() {
    const renderers = { overview: home, indices, 'investing-styles': investingStyles, 'holding-period': holdingPeriod, 'condition-study': conditionStudy, 'midterm-study': midtermStudy, 'ma-study': maStudy, 'ma-story': maStory, 'global-finance': globalFinance, 'financial-events': financialEvents, funds: fundView, stocks, reports: reportsView, 'buy-location': buyLocation, 'money-flow': moneyFlow, portfolio, 'return-comparison':returnComparison, quality };
    const focus = captureFocus(document.activeElement);
    document.title = '长衡 · ' + (state.route === 'overview' ? '全球投资研究工作台' : titles[state.route]);
    $$('[data-route]').forEach(a => { const active = a.dataset.route === (state.route === 'reports' ? 'stocks' : ['midterm-study','ma-study','ma-story'].includes(state.route) ? 'condition-study' : state.route); a.classList.toggle('active', active); if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('#main').className = 'page-' + state.route;
    lazyLists.clear();
    $('#main').innerHTML = renderers[state.route]();
    restoreFocus(focus);
    bindAutoLoad();
  }
  function route() {
    let hash = location.hash.replace('#', '').split('?')[0];
    const legacy = { us: 'funds', cn: 'funds', cnidx: 'indices', stock: 'stocks', potential: 'stocks', 'quality-status': 'quality' };
    if (hash === 'potential') { state.stockPotential = true; history.replaceState(null, '', '#stocks'); }
    // The former 指数大跌 page is now part of 行情条件; its links open the same study there.
    if (hash === 'drop-study') { history.replaceState(null, '', window.ChanghengConditionStudy.legacy(location.hash)); hash = 'condition-study'; }
    // The former 投入策略 page is now 组合模拟 → 多策略对比; its links open that tab.
    if (hash === 'strategy') { history.replaceState(null, '', '#portfolio'); hash = 'portfolio'; window.ChanghengPortfolio.selectTab('strategies'); }
    if (hash === 'main') { $('#main').focus(); return; }
    if (hash === 'us') { state.fundTab = 'all'; state.poolCategory = 'overseas'; }
    if (hash === 'cn') state.fundTab = 'equity';
    const reportMatch = hash.match(/^stock-report\/(\d{6}|[A-Z]{1,6}(?:-[A-Z])?)$/);
    state.reportCode = reportMatch ? reportMatch[1] : null;
    const holdingMatch = hash.match(/^holding-period(?:\/([A-Z]{1,6}(?:-[A-Z])?))?$/);
    state.holdingSymbol = holdingMatch?.[1] || 'BRK-B';
    state.route = holdingMatch ? 'holding-period' : reportMatch ? 'reports' : titles[hash] ? hash : legacy[hash] || 'overview';
    if ($('#dialog').open) $('#dialog').close();
    render();
    const section = state.route === 'quality' && document.getElementById(hash);
    if (section) { section.focus({ preventScroll: true }); section.scrollIntoView({ block: 'start', behavior: 'instant' }); }
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  function go(name) { if (location.hash === '#' + name) { state.route = name; render(); } else location.hash = name; }
  document.addEventListener('click', event => {
    if (event.target.closest('.skip')) { event.preventDefault(); $('#main').focus(); $('#main').scrollIntoView(); return; }
    const homeEntry = event.target.closest('[data-home-tab]');
    if (homeEntry) {
      const tab = homeEntry.dataset.homeTab, target = homeEntry.getAttribute('href').slice(1);
      if (target === 'indices') { state.indexTab = tab; state.indexSort = 'default'; }
      if (target === 'stocks') { state.stockPotential = false; window.ChanghengOverseasStocks.show(tab); }
      if (location.hash === '#' + target) { event.preventDefault(); render(); }
      return;
    }
    const currentMenu = event.target.closest('.select-menu,.column-picker');
    $$('.select-menu[open],.column-picker[open]').forEach(menu => { if (menu !== currentMenu) menu.open = false; });
    const button = event.target.closest('[data-action]'); if (!button || button.disabled) return;
    const act = button.dataset.action, val = button.dataset.value, code = button.dataset.code;
    if (act === 'event-study-choice') {
      const menu = button.closest('.event-study-menu'), trigger = menu.querySelector('summary');
      menu.open = false;
      trigger.focus({preventScroll:true});
      const study = { 'condition-study':window.ChanghengConditionStudy, 'midterm-study':window.ChanghengMidtermStudy, 'ma-study':window.ChanghengMAStudy, 'ma-story':window.ChanghengMAStory }[state.route];
      if (study) study.choose(trigger.id.slice(3), val);
      return;
    }
    if (act.startsWith('potential-')) { window.ChanghengPotential.handleAction(button); return; }
    if (act.startsWith('os-stock-')) { window.ChanghengOverseasStocks.handleAction(button); return; }
    if (act.startsWith('portfolio-')) { window.ChanghengPortfolio.handleAction(button); return; }
    if (act.startsWith('money-flow-')) { window.ChanghengMoneyFlow.handleAction(button); return; }
    if (['fund-tab', 'fund-facet', 'fund-sector', 'fund-channel', 'fund-reset', 'fund-sort', 'fund-sort-reset', 'screen-reset', 'menu-choice', 'go-index-funds', 'find-index-funds'].includes(act)) loadedCounts.delete('funds');
    switch (act) {
      case 'etf-differences': openEtfDifferences(); return;
      case 'overseas-category':
      case 'overseas-style': {
        const set = act === 'overseas-category' ? state.overseasCategories : state.overseasStyles;
        if (val === 'all') set.clear(); else if (set.has(val)) set.delete(val); else set.add(val);
        break;
      }
      case 'overseas-reset': state.overseasCategories.clear(); state.overseasStyles.clear(); state.overseasQuery = ''; break;
      case 'close': $('#dialog').close(); return;
      case 'load-more': loadMore(val); return;
      case 'fund-facet': if (val === 'all') state.fundFacets.clear(); else if (state.fundFacets.has(val)) state.fundFacets.delete(val); else state.fundFacets.add(val); if (state.fundFacets.size && !state.fundFacets.has('sector')) state.fundSectors.clear(); break;
      case 'fund-sector': if (val === 'all') state.fundSectors.clear(); else if (state.fundSectors.has(val)) state.fundSectors.delete(val); else state.fundSectors.add(val); break;
      case 'fund-channel': state.channel = val; break;
      case 'annual': state.annual = val === '1'; savePrefs(); if (state.route === 'stocks' && state.stockPotential) { renderStockView(); return; } break;
      case 'menu-choice':
        switch (button.dataset.menu) {
          case 'benchmark-type': state.benchmarkType = val; break;
          case 'benchmark-currency': state.benchmarkCurrency = val; break;
          case 'fund-category': state.poolCategory = val; break;
          case 'fund-channel': state.channel = val; break;
          default: return;
        }
        break;
      case 'research-entry': {
        const target = button.dataset.route || 'funds';
        if (target === 'funds') { state.fundTab = val; state.poolCategory = 'all'; state.fundFacets.clear(); state.fundSectors.clear(); state.channel = 'all'; state.purchasable = false; loadedCounts.delete('funds'); state.fundSort = 'default'; }
        if (target === 'indices') { state.indexTab = val; state.indexSort = 'default'; }
        if (target === 'buy-location') state.buyFamily = val;
        go(target); return;
      }
      case 'benchmark-detail': {
        const b = benchmark(); if (!b) return;
        openModal(modalTitle('标普500参照 · ' + esc(b.n), (state.benchmarkCurrency === 'cny' ? '人民币' : '美元') + ' · 截至 ' + esc(b.asOf)) + returnTable(b[state.benchmarkCurrency], b) + '<div class="notice" style="margin-top:20px">' + esc(basisText(b.basis)) + '。' + (b.basis === 'price_index' ? '价格指数与基金含分红回报的定义不同。' : 'SPY为ETF参照；当前为' + feeBasisLabel() + '。') + (state.benchmarkCurrency === 'cny' ? '人民币回报包含汇率变化，实际区间列于下方。' : '当前显示美元回报，与人民币基金回报不直接计算差值。') + '</div>' + detailGrid((b.periods || []).map(p => ['近' + p.years + '年实际区间', esc(p.start) + ' → ' + esc(p.end)])) + '<div class="actions">' + extLink(b.sourceUrl || b.source, '原始行情来源') + (state.benchmarkCurrency === 'cny' ? extLink(b.fxSourceUrl, '汇率来源') : '') + '</div>'); return;
      }
      case 'fund-columns': openFundColumns(); return;
      case 'columns-all':
      case 'columns-default':
        state.columns = new Set(act === 'columns-all' ? Object.keys(columnNames) : defaultColumns); savePrefs();
        $$('#dialog [data-column]').forEach(el => { el.checked = state.columns.has(el.dataset.column); });
        renderFundResults(); return;
      case 'screen-reset': state.screen = { minA3: defaults.minA3, minA5: defaults.minA5, minA10: null };  state.fundSort = 'default'; break;
      case 'fund-actions': {
        const f = funds.find(f => f.c === code); if (!f) return;
        openModal(modalTitle(esc(f.n) + ' · 分红与拆分', code) + distributionDetails(crossEvidence(code)?.actions)); return;
      }
      case 'stock-rules': stockRules(); return;
      case 'report-section': $('#report-' + val)?.scrollIntoView({ behavior: 'auto', block: 'start' }); return;
      case 'overseas-report-download': {
        const report = window.OVERSEAS_REPORTS?.reports.find(r => r.code === val);
        if (report?.markdown) download(report.name + '-' + report.code + '-深入分析.md', report.markdown, 'text/markdown;charset=utf-8');
        return;
      }
      case 'index-tab': state.indexTab = val; state.indexSort = 'default'; break;
      case 'index-sort':
        ({sort:state.indexSort, descending:state.indexDescending} = M.cycleSort(state.indexSort, state.indexDescending, val));
        break;
      case 'index-sort-reset': state.indexSort = 'default'; state.indexDescending = true; break;
      case 'currency': state.currency = val; break;
      case 'index-detail': openIndex(Number(val)); return;
      case 'etf-distributions': {
        const product = (window.BM || []).find(x => x.symbol === val);
        if (product) openOverseasEtf(product, 'distributions');
        return;
      }
      case 'etf-detail-tab': {
        const product = (window.BM || []).find(x => x.symbol === button.dataset.symbol);
        if (product && ['performance', 'distributions'].includes(val)) {
          openOverseasEtf(product, val);
          $('#etf-tab-' + val)?.focus();
        }
        return;
      }
      case 'go-index-funds': state.fundTab = 'passive'; state.fundFacets.clear(); state.fundSectors.clear(); state.channel = 'all'; state.query = ''; go('funds'); return;
      case 'find-index-funds': state.fundTab = 'all'; state.poolCategory = 'all'; state.fundFacets.clear(); state.fundSectors.clear(); state.channel = 'all'; state.purchasable = false; state.query = val; $('#dialog').close(); go('funds'); return;
      case 'fund-tab': state.fundTab = val; state.poolCategory = 'all'; state.fundFacets.clear(); state.fundSectors.clear(); state.channel = 'all'; state.purchasable = false; state.fundSort = 'default'; break;
      case 'fund-sort':
        ({sort:state.fundSort, descending:state.descending} = M.cycleSort(state.fundSort, state.descending, val));
        renderFundResults(); return;
      case 'fund-sort-reset': state.fundSort = 'default'; state.descending = true; renderFundResults(); return;
      case 'fund-reset': state.query = ''; state.poolCategory = 'all'; state.fundFacets.clear(); state.fundSectors.clear(); state.channel = 'all'; state.purchasable = false; state.fundSort = 'default'; state.screen = { minA3: defaults.minA3, minA5: defaults.minA5, minA10: null };  break;
      case 'fund-detail': openFund(code); return;
      case 'export-funds': exportFunds(); return;
      case 'compare-toggle':
        if (state.selected.has(code)) state.selected.delete(code);
        else if (state.selected.size < 4) state.selected.add(code);
        else { toast('一次最多比较4只产品'); return; }
        renderFundResults(); if ($('#dialog').open) toast(state.selected.has(code) ? '已加入对比' : '已移出对比'); return;
      case 'compare-clear': state.selected.clear(); renderFundResults(); return;
      case 'compare-open': openCompare(); return;
      case 'screen-rules': openModal(modalTitle('长期权益，如何筛选', '规则生成日期 ' + esc(policy.asof || '未记录')) + '<div class="rule-list">' + (policy.rules || []).map((r, i) => '<div class="rule-item"><span class="rule-number">0' + (i + 1) + '</span><p>' + esc(r) + '</p></div>').join('') + '</div><p class="notice">原“综合分”保留为历史研究分；它不是未来概率，也不用于当前默认排序。完整研究池保留检索，研究候选不代表购买建议。</p>'); return;
      case 'buy-tax-product': if (['QQQI', 'QQQ', 'SPY', 'KO'].includes(val)) state.buyTaxProduct = val; break;
      case 'buy-tab': if (window.ChanghengInvestmentTax.tabs.some(([id]) => id === val)) state.buyView = val; break;
      case 'buy-basis': state.buyBasis = val; break;
      case 'buy-actions': {
        const p = window.BUY_LOCATION_DATA?.products.find(p => p.code === code); if (!p) return;
        openModal(modalTitle(esc(p.name) + ' · 分红与拆分', code) + distributionDetails(p.actions, p.channel === 'us' ? '美元' : '元')); return;
      }
      case 'buy-family': state.buyFamily = val; break;
      case 'buy-years': state.buyYears = Number(val); break;
      case 'buy-plan': state.buyPlan = val; break;
      case 'buy-export': {
        const result = M.buyLocationResult(currentBuyData(), { family: state.buyFamily, years: state.buyYears,
          plan: state.buyPlan, lumpAmount: state.buyLumpAmount, monthlyAmount: state.buyMonthlyAmount, fees: window.ChanghengInvestmentTax.historyFees(state.buyFees), fundFees: state.buyFundFees, exchangeBasis: state.buyBasis, annualFeeBasis: state.annualFeeBasis, annualFeeOverrides: state.annualFeeOverrides });
        if (result.error) { toast(result.error); return; }
        const columns = ['产品代码', '产品名称', '渠道', '场内收益口径', '分红处理', '开始日', '结束日', '买入笔数', '累计投入CNY', '交易费用CNY', '换汇价差CNY', '美股股息预扣CNY', '境内股息补缴CNY', '卖出收益税CNY', '税后期末CNY', '累计收益%', 'XIRR%', '年费口径', '估算有效年费%', '缺失说明', '费用假设JSON'];
        download('长衡-买入渠道-' + result.end + '.csv', M.csv([columns, ...result.rows.map(r => [r.code, r.name || currentBuyData().products.find(p => p.code === r.code)?.name,
          r.channel || currentBuyData().products.find(p => p.code === r.code)?.channel, r.exchangeBasis || '原渠道', '再投资', result.start, result.end, r.purchases, r.contributed, r.transactionCost, r.fxCost,
          r.usDividendTax, r.cnDividendTax, r.capitalTax, r.terminal, r.totalReturn, r.xirr, feeBasisLabel(), r.annualFeeRate, r.error, JSON.stringify({ ...window.ChanghengInvestmentTax.historyFees(state.buyFees), fundFees: state.buyFundFees, annualFeeOverrides: state.annualFeeOverrides })])]), 'text/csv;charset=utf-8');
        return;
      }
      case 'export-quality': download('长衡-数据质量.json', JSON.stringify(window.DATA_QUALITY || {}, null, 2)); return;
      default: return;
    }
    render();
  });
  document.addEventListener('input', e => {
    const el = e.target;
    if (e.isComposing) { clearTimeout(searchTimer); return; }
    if (el.dataset.moneyField || el.dataset.moneyQuote) { window.ChanghengMoneyFlow.handleInput(el); return; }
    if (el.id === 'portfolio-search' || el.dataset.portfolioWeight || el.dataset.portfolioAmount || el.dataset.portfolioField || el.dataset.portfolioTaxAsset) {
      if (window.ChanghengPortfolio.handleInput(el)) { clearTimeout(searchTimer); searchTimer = setTimeout(render, 120); }
      return;
    }
    if (el.id === 'potential-search') { window.ChanghengPotential.handleInput(el); clearTimeout(searchTimer); searchTimer = setTimeout(render, 120); return; }
    if (el.id === 'os-stock-search') { window.ChanghengOverseasStocks.handleInput(el); clearTimeout(searchTimer); searchTimer = setTimeout(render, 120); return; }
    if (el.id === 'report-search') { state.reportQuery = el.value; loadedCounts.delete('reports'); clearTimeout(searchTimer); searchTimer = setTimeout(render, 120); return; }
    if (el.id === 'fund-search') { state.query = el.value; loadedCounts.delete('funds'); clearTimeout(searchTimer); searchTimer = setTimeout(renderFundResults, 120); }
    if (el.id === 'overseas-search') { state.overseasQuery = el.value; clearTimeout(searchTimer); searchTimer = setTimeout(render, 120); }
  });
  document.addEventListener('compositionstart', () => clearTimeout(searchTimer));
  document.addEventListener('compositionend', e => {
    if (e.target.matches('#fund-search,#report-search,#overseas-search,#portfolio-search,#os-stock-search,#potential-search')) e.target.dispatchEvent(new Event('input', { bubbles: true }));
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.etfHistory) {
      const item = window.ETF_DISTRIBUTIONS?.products[el.dataset.etfHistory];
      if (item) $('#etf-div-history-rows').innerHTML = window.ChanghengEtfDistributions.history(item, el.value);
      return;
    }
    if (el.dataset.moneyField || el.dataset.moneySelect || el.dataset.moneyQuote || el.dataset.moneyEligible || el.dataset.moneyCheck) { window.ChanghengMoneyFlow.handleChange(el); return; }
    if (el.id === 'portfolio-import' || el.dataset.portfolioWeight || el.dataset.portfolioAmount || el.dataset.portfolioField || el.dataset.portfolioTaxAsset) {
      window.ChanghengPortfolio.handleChange(el); return;
    }
    if (el.dataset.annualFeeCode) {
      const code = el.dataset.annualFeeCode;
      if (el.value.trim() && (!el.checkValidity() || !Number.isFinite(Number(el.value)))) { toast('请输入0至99之间的有效年费率'); return; }
      if (!el.value.trim()) delete state.annualFeeOverrides[code]; else state.annualFeeOverrides[code] = Number(el.value);
      savePrefs(); render(); openFund(code); return;
    }
    if (el.dataset.buyFund) {
      if (!el.checkValidity() || !el.value.trim() || !Number.isFinite(Number(el.value))) { toast('请输入0至100之间的费率'); render(); return; }
      const code = el.dataset.buyFund, fee = el.dataset.fee;
      if (state.buyFundFees[code] && ['subscription', 'redemption'].includes(fee)) state.buyFundFees[code][fee] = Number(el.value);
      render(); return;
    }
    if (el.dataset.buyInput) {
      if (!el.checkValidity() || !el.value.trim() || !Number.isFinite(Number(el.value))) { toast('请输入有效的非负数值'); render(); return; }
      const value = Number(el.value), key = el.dataset.buyInput;
      if (key === 'buyLumpAmount' || key === 'buyMonthlyAmount') state[key] = value;
      else if (Object.hasOwn(state.buyFees, key)) state.buyFees[key] = value;
      render(); return;
    }
    if (el.dataset.period) {
      const y = Number(el.dataset.period), next = el.checked ? [...state.periods, y] : state.periods.filter(x => x !== y);
      if (!next.length) { el.checked = true; toast('至少保留一个收益周期'); return; }
      state.periods = M.visiblePeriods(next); savePrefs(); render(); return;
    }
    if (el.dataset.column) {
      if (el.checked) state.columns.add(el.dataset.column); else state.columns.delete(el.dataset.column);
      savePrefs(); renderFundResults();
      return;
    }
    if (el.dataset.screen) {
      loadedCounts.delete('funds');
      if (el.dataset.screen === 'minA10' && !el.value.trim()) state.screen.minA10 = null;
      else if (!el.value.trim() || !el.checkValidity()) { toast('请输入−100至100之间的年化收益率'); el.value = state.screen[el.dataset.screen] ?? ''; return; }
      else state.screen[el.dataset.screen] = Number(el.value);
       state.fundSort = 'default'; render(); return;
    }
    if (el.id === 'purchasable') { state.purchasable = el.checked; loadedCounts.delete('funds'); renderFundResults(); }
  });
  document.addEventListener('pointermove', e => window.ChanghengPortfolio.showPoint(e));
  document.addEventListener('pointerdown', e => window.ChanghengPortfolio.showPoint(e));
  document.addEventListener('pointerout', e => window.ChanghengPortfolio.hidePoint(e));
  // Native <dialog> backdrop clicks target the dialog itself. Require both
  // pointer-down and click outside its rectangle so an inside drag is safe.
  const dialog = $('#dialog');
  let dialogBackdropDown = false;
  const outsideDialog = event => {
    const box = dialog.getBoundingClientRect();
    return event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom);
  };
  dialog.addEventListener('pointerdown', event => { dialogBackdropDown = event.button === 0 && outsideDialog(event); });
  dialog.addEventListener('click', event => { if (dialogBackdropDown && outsideDialog(event)) dialog.close(); dialogBackdropDown = false; });
  dialog.addEventListener('keydown', event => {
    if (event.target.matches('[data-action="etf-detail-tab"]') && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const tabs = [...dialog.querySelectorAll('[data-action="etf-detail-tab"]')];
      const current = tabs.indexOf(event.target);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next]?.click();
      return;
    }
    if (event.key !== 'Tab' || !dialog.open) return;
    const controls = [...dialog.querySelectorAll('button, a[href], input, select, textarea, [tabindex]')]
      .filter(element => !element.disabled && element.tabIndex >= 0 && element.getClientRects().length);
    const first = controls[0], last = controls.at(-1), current = document.activeElement;
    if (event.shiftKey && current === first || !event.shiftKey && current === last) {
      event.preventDefault(); (event.shiftKey ? last : first)?.focus();
    }
  });
  $('#dialog').addEventListener('close', () => { if (lastFocus && lastFocus.isConnected) lastFocus.focus(); else restoreFocus(lastFocus); });
  function positionEventMenu(menu) {
    const trigger=menu.querySelector('summary').getBoundingClientRect();
    const field=menu.closest('.event-menu-field').getBoundingClientRect();
    const list=menu.querySelector('.select-menu-list');
    const below=window.innerHeight-trigger.bottom-12, above=field.top-12;
    const opensAbove=below<96 && above>below;
    list.style.top=opensAbove ? 'auto' : 'calc(100% + 4px)';
    list.style.bottom=opensAbove ? (trigger.bottom-field.top+4)+'px' : 'auto';
    list.style.maxHeight=Math.max(0,Math.min(244,opensAbove?above:below))+'px';
  }
  const positionOpenEventMenus=()=>$$('.event-study-menu[open]').forEach(positionEventMenu);
  window.addEventListener('resize',positionOpenEventMenus);
  document.addEventListener('scroll',positionOpenEventMenus,{capture:true,passive:true});
  document.addEventListener('toggle', e => {
    const menu = e.target;
    if (!menu.matches?.('.event-study-menu[open]')) return;
    $$('.event-study-menu[open]').forEach(other=>{ if (other !== menu) other.open = false; });
    positionEventMenu(menu);
  },true);
  document.addEventListener('focusout', e => {
    const menu=e.target.closest('.event-study-menu[open]');
    // Pointer activation closes via click; keyboard navigation closes on leaving the menu.
    if (menu && document.documentElement.dataset.inputMode==='keyboard' && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open=false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const menu = e.target.closest('.select-menu[open],.column-picker[open]') || $('.select-menu[open],.column-picker[open]');
      if (menu) { menu.open = false; menu.querySelector('summary').focus(); e.preventDefault(); return; }
    }
    const menu = e.target.closest('.event-study-menu');
    if (menu && ['ArrowDown','ArrowUp','Home','End'].includes(e.key)) {
      const buttons = [...menu.querySelectorAll('button:not(:disabled)')], i = buttons.indexOf(e.target);
      if (!buttons.length) return;
      e.preventDefault();
      menu.open = true;
      positionEventMenu(menu);
      const active = buttons.find(b=>b.classList.contains('active'));
      const next = e.key==='Home' ? buttons[0] : e.key==='End' ? buttons.at(-1) : i<0 ? active || (e.key==='ArrowDown'?buttons[0]:buttons.at(-1)) :
        buttons[(i + (e.key==='ArrowDown'?1:-1) + buttons.length) % buttons.length];
      next.focus(); return;
    }
    const current = e.target.closest('[role="tab"]');
    if (!current || e.defaultPrevented) return;
    const list = current.closest('[role="tablist"]'), vertical = list.getAttribute('aria-orientation') === 'vertical';
    const tabs = [...list.querySelectorAll('[role="tab"]')], i = tabs.indexOf(current), count = tabs.length;
    const next = { [vertical ? 'ArrowUp' : 'ArrowLeft']: (i + count - 1) % count,
      [vertical ? 'ArrowDown' : 'ArrowRight']: (i + 1) % count, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    const target = tabs[next], id = target.id, key = target.dataset.value;
    e.preventDefault(); target.click();
    const selected = (id && document.getElementById(id)) || $$('[role="tab"]').find(t => t.dataset.value === key);
    selected?.focus({ preventScroll: true });
  });
  // The collapsed menu is an icon rail (assets/sidebar.css). index.html restores the saved choice before the first paint.
  function setSidebar(collapsed) {
    const toggle = $('#sidebar-toggle'), label = collapsed ? '展开菜单' : '收起菜单';
    if (collapsed) document.documentElement.dataset.sidebar = 'collapsed'; else delete document.documentElement.dataset.sidebar;
    toggle.setAttribute('aria-expanded', String(!collapsed));
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    if (!collapsed) $$('.sidebar a[data-route]').forEach(a => a.removeAttribute('title'));
  }
  const sidebarCollapsed = () => document.documentElement.dataset.sidebar === 'collapsed';
  $('#sidebar-toggle').addEventListener('click', () => {
    const collapsed = !sidebarCollapsed();
    setSidebar(collapsed);
    try { localStorage.setItem('changheng.sidebar', collapsed ? 'collapsed' : 'expanded'); } catch (_) {}
  });
  // The rail shows short names; pointing at one gives the full page name in the current language.
  $('.sidebar').addEventListener('pointerover', event => {
    const link = sidebarCollapsed() && event.target.closest('a[data-route]');
    if (link) link.title = link.querySelector('span').textContent;
  });
  setSidebar(sidebarCollapsed());
  window.addEventListener('hashchange', route);
  route();
}());
