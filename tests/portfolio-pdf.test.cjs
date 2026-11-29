const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const P = require('../assets/portfolio-model.js');
const M = require('../assets/model.js');
const Pdf = require('../assets/portfolio-pdf.js');

function fixture() {
  const days = [];
  for (let t = Date.parse('2024-01-01'); t <= Date.parse('2026-01-08'); t += 86400000) days.push(new Date(t).toISOString().slice(0, 10));
  const assets = [
    { id: 'us:TWO', code: 'TWO', name: '两倍测试ETF', kind: 'etf', leverage: 2 },
    { id: 'stock:TEST', code: 'TEST', name: '测试公司', kind: 'stock' },
    { id: 'fund:ZERO', code: 'ZERO', name: '零权重仍应完整收录的基金', kind: 'fund' }
  ].map(a => ({ ...a, status: 'available', currency: 'CNY', first: days[0], asOf: days.at(-1), sourceUrl: 'https://example.org/' + a.code, historyUrl: 'data/portfolio/stock/' + a.code + '.json' }));
  const histories = Object.fromEntries(assets.map((a, k) => [a.id, { schemaVersion: 1, id: a.id,
    currency: 'CNY', basis: 'provider_adjusted_close', dividends: 'reinvested', first: days[0], asOf: days.at(-1),
    series: days.map((day, i) => [day, 100 * Math.exp(i * (k ? .0004 : .0007)) * (1 + .06 * Math.sin(i / 21 + k))]) }]));
  const config = { positions: [{ id: assets[0].id, weight: 47.12345678 }, { id: assets[1].id, weight: 42.87654322 }, { id: assets[2].id, weight: 0 }],
    initial: 100000, monthly: 3000, rebalance: 'quarter', transactionFee: .025, feeBasis: 'net', years: 'common', benchmarkId: assets[0].id };
  const input = { catalog: { schemaVersion: 1, assets, fx: { id: 'fx:CNY', currency: 'CNY', status: 'available' }, summary: { total: assets.length } }, histories, config };
  const result = P.simulate(input);
  assert.equal(result.error, undefined);
  result.snapshots = P.simulateWindows(input, result.end);
  return { input, result };
}
const measure = { font: '', measureText(value) { const size = Number(this.font.match(/ (\d+)px/)[1]); return { width: Array.from(String(value)).reduce((s, c) => s + (c.charCodeAt(0) > 255 ? 1 : .58), 0) * size }; } };
const textOf = document => document.ops.filter(op => op.type === 'text').map(op => op.value).join('\n');

test('opportunity output identifies rule points, raw calculations and cash-limited buys', () => {
  const item = { id: 'us:TQQQ', label: 'TQQQ加仓分数', kind: 'buy_score', value: 65 };
  assert.equal(Pdf.dailyDisplay(item).value, '65.00 分');
  assert.match(Pdf.dailyDisplay(item).basis, /不是胜率/);
  const row = { status: 'ready', currency: 'CNY', metadata: { opportunity: {
    family: 'mixed', reserve: .1, threshold: 35, formula: '100 × (0.4D + 0.3S + 0.15F + 0.15R)',
    legs: [{ id: 'us:TQQQ', proxyId: 'us:QQQ', score: 76.625, inputs: { price: 80, high252: 100, ma252: 90,
      stretch: 80 / 90, rankGreater: 800, rankEqual: 0, rankCount: 1000, vix: 25, vixPeak63: 40,
      fearBelow: 750, fearCount: 1000, vixDay: '2024-01-02' }, components: { D: .8, S: .8, F: .75, R: .625 },
      weights: { D: .4, S: .3, F: .15, R: .15 }, availableCash: 3000, intensity: 51.625 / 75, buyAmount: 2065 / 1.001 }]
  } }, nextPlan: { orders: [{ id: 'us:TQQQ', side: 'buy', amount: 2065 / 1.001 }] } };
  const text = Pdf.explainDaily(row).flat().join('\n');
  for (const value of ['800个较高', '750 个 ÷ 1000', '63次VIX峰值=40', '阈值 35 分', '68.833333%', '下一共同收盘买入TQQQ']) assert.ok(text.includes(value), value);
  assert.doesNotMatch(text, /NaN|undefined|持有开关/);
  row.nextPlan = null;
  assert.match(Pdf.explainDaily(row).flat().join(' '), /没有待加仓现金，即使高分也不会买入/);
});

test('PDF freezes the result and matching catalog, retaining zero-weight configuration', () => {
  const { input, result } = fixture();
  const report = Pdf.snapshot(result, input.catalog, '2026-10-08T00:00:00Z');
  const before = JSON.stringify(report);
  result.config.initial = 1; result.curve[0].value = 1; result.snapshots[0].profit = 1;
  input.catalog.assets[0].name = 'changed'; input.config.positions[0].weight = 1;
  assert.equal(JSON.stringify(report), before);
  assert.equal(report.result.config.positions.length, 3);
  assert.equal(report.assets.length, 3);
  assert.throws(() => Pdf.snapshot({ error: 'history failed' }, input.catalog), /先完成/);
});

test('PDF includes actual strategy results, precise fee and weights, all curves and missing windows', () => {
  const { input, result } = fixture();
  const document = Pdf.layout(Pdf.snapshot(result, input.catalog), measure), text = textOf(document);
  for (const value of ['0.025%', '47.12345678%', '42.87654322%', '零权重仍应完整收录的基金', '0.00（未投入）',
    '一次性投入', '每月定投', '本金投入方式', '持续投入方式', '每季度', '策略年化收益', '累计投入收益', '近3年', '近5年', '两倍测试ETF']) assert.ok(text.includes(value), value);
  for (const window of result.snapshots.filter(s => s.error)) assert.ok(text.includes(window.error));
  const displayPct = n => n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
  for (const h of result.holdings) for (const key of ['annualReturn', 'totalReturn', 'mdd', 'volatility']) assert.ok(text.includes(displayPct(h.performance[key])), key);
  assert.ok(result.rebalances > 0 && result.deposits > 1);
  assert.equal(document.ops.filter(op => op.type === 'path').length, 7);
  assert.ok(document.ops.filter(op => op.type === 'path').every(op => op.points.length === result.curve.length && op.points.flat().every(Number.isFinite)));
  assert.doesNotMatch(text, /NaN|Infinity|undefined/);
  assert.ok(document.ops.every(op => op.y + op.h <= document.height));
});

test('PDF carries the risk section; a stored report without live prices omits correlation instead of inventing it', () => {
  const { input, result } = fixture();
  const report = Pdf.snapshot(result, input.catalog), document = Pdf.layout(report, measure), text = textOf(document);
  const risk = P.riskAnalysis(result), c = P.holdingCorrelation(result);
  assert.deepEqual(report.correlation, JSON.parse(JSON.stringify(c)));
  for (const value of ['风险分析', '年化波动', '收益回撤比', '收益波动比', '最长回撤期', '当前回撤', '相对本金最深亏损', '最长连续低于本金', '峰值日', '修复历时', '持仓相关性：周收益 ' + c.observations + '个']) assert.ok(text.includes(value), value);
  for (const e of risk.drawdowns) { assert.ok(text.includes(e.peakDay), e.peakDay); assert.ok(text.includes(e.troughDay), e.troughDay); }
  assert.ok(text.includes(c.matrix[0][1].toFixed(2)));
  assert.equal(document.ops.filter(op => op.type === 'path').length, 7, 'the risk section adds tables and cards, not charts');
  assert.doesNotMatch(text, /NaN|Infinity|undefined/);
  assert.ok(document.ops.every(op => op.y + op.h <= document.height));
  const stored = textOf(Pdf.layout({ ...report, correlation: null }, measure));
  assert.ok(stored.includes('风险分析')); assert.doesNotMatch(stored, /持仓相关性/);
});

test('long names and maximum funding fit their report bounds; all positions reach the bottom', () => {
  const { input, result } = fixture();
  result.config.initial = 1e12; result.value = 9876543210987.65; result.contributed = 9999999999999.99;
  for (let i = 0; i < 350; i++) {
    const id = 'fund:LONG' + i;
    result.config.positions.push({ id, weight: 0 });
    input.catalog.assets.push({ id, code: 'LONG' + i, kind: 'fund', name: '这是很长的基金产品名称用于检查换行和超长组合末行没有截断' + i });
  }
  const document = Pdf.layout(Pdf.snapshot(result, input.catalog), measure), text = textOf(document);
  assert.ok(text.includes('LONG349'));
  assert.ok(document.height > 14400 / (720 / document.width));
  for (const op of document.ops.filter(op => op.type === 'text')) {
    measure.font = op.weight + ' ' + op.size + 'px Arial';
    const w = measure.measureText(op.value).width;
    const left = op.align === 'right' ? op.x - w : op.align === 'center' ? op.x - w / 2 : op.x;
    assert.ok(left >= 0 && left + w <= document.width, op.value);
  }
});

test('single-page PDF has binary-safe xref offsets, contiguous bands and correct long-page units', () => {
  const content = { width: 1120, height: 30000, links: [{ x: 48, y: 29500, w: 200, h: 40, url: 'https://example.org/a?q=(one)' }] };
  const bands = [{ top: 0, logicalHeight: 15000, width: 2240, height: 30000, bytes: Uint8Array.from([255, 216, 128, 255, 217]) },
    { top: 15000, logicalHeight: 15000, width: 2240, height: 30000, bytes: Uint8Array.from([255, 216, 0, 255, 217]) }];
  const bytes = Buffer.from(Pdf.assemble(content, bands)), raw = bytes.toString('latin1');
  assert.match(raw, /^%PDF-1\.6/); assert.match(raw, /\/Count 1\b/); assert.match(raw, /\/UserUnit 2\b/);
  assert.match(raw, /\/MediaBox \[0 0 360 9642\.857143\]/);
  const start = Number(raw.match(/startxref\n(\d+)/)[1]);
  assert.equal(bytes.subarray(start, start + 4).toString(), 'xref');
  const entries = raw.slice(start).split('\n');
  const count = Number(entries[1].split(' ')[1]);
  for (let id = 1; id < count; id++) {
    const offset = Number(entries[2 + id].slice(0, 10));
    assert.equal(bytes.subarray(offset, offset + String(id).length + 6).toString(), id + ' 0 obj');
  }
  assert.match(raw, /q 360 0 0 4821\.428571 0 4821\.428571 cm \/B0 Do Q/);
  assert.match(raw, /q 360 0 0 4821\.428571 0 0 cm \/B1 Do Q/);
  assert.match(raw, /\/Rect \[15\.428571 147\.857143 79\.714286 160\.714286\]/);
  assert.ok(raw.includes('/URI (https://example.org/a?q=\\(one\\))'));
  assert.ok(raw.includes('/Title <feff957f88617ec454086a2162df62a5544a>'));
  for (const band of bands) assert.ok(bytes.includes(Buffer.from(band.bytes)));
});

const resultTabButton = (html, value) => (html.match(/<button\b[^>]*>/g) || []).find(
  tag => tag.includes('data-action="portfolio-result-tab"') && tag.includes('data-value="' + value + '"'));

function uiFixture(configure, model = P) {
  const { input } = fixture(), downloads = [], notices = [], reports = [], renderStates = [], listeners = {};
  if (configure) configure(input);
  const context = { window: { Changheng: M, ChanghengPortfolioModel: model, PORTFOLIO_CATALOG: input.catalog,
    ChanghengPortfolioPdf: { ...Pdf, snapshot: Pdf.snapshot, async create(report) { reports.push(report); return new Blob(['PDF']); } } },
    localStorage: { getItem: () => JSON.stringify(input.config), setItem() {} },
    document: { getElementById: () => null, querySelectorAll: () => [], addEventListener: (type, fn, options) => (listeners[type] ||= []).push({ fn, options }) }, TextEncoder, setTimeout,
    fetch: async url => ({ ok: true, text: async () => url === 'data/portfolio/catalog.js' ? 'var PORTFOLIO_CATALOG=' + JSON.stringify(input.catalog) + ';' : JSON.stringify(Object.values(input.histories).find(h => input.catalog.assets.find(a => a.id === h.id).historyUrl === url)) }) };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../assets/portfolio-comparison.js'), 'utf8'), context);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../assets/portfolio-scenarios.js'), 'utf8'), context);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../assets/portfolio-rolling.js'), 'utf8'), context);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../assets/portfolio-search.js'), 'utf8'), context);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../assets/portfolio.js'), 'utf8'), context);
  const ui = context.window.ChanghengPortfolio;
  const helpers = { esc: String, action: (label, act, cls, extra = '') => '<button data-action="' + act + '" ' + extra + '>' + label + '</button>',
    annual: true, annualControl: '<div aria-label="收益口径"></div>', pct: String, pc: String, money: String, card: (title, subtitle, html, controls = '', foot = '') => '<section><h2>' + title + '</h2><p>' + subtitle + '</p>' + controls + html + foot + '</section>',
    stat: (label, value, unit, note) => '<article class="stat"><strong>' + label + '</strong><b>' + value + '</b><small>' + note + '</small></article>', lazyRows: (key, rows, render) => rows.map(render).join(''), loadFooter: () => '', resetList() {},
    toast: message => notices.push(message), download: (...args) => downloads.push(args),
    render: () => renderStates.push(ui.view(helpers)) };
  ui.view(helpers);
  const action = (name, extras = {}) => ui.handleAction({ dataset: { action: 'portfolio-' + name, ...extras } });
  const monthly = value => ui.handleInput({ id: 'portfolio-monthly', value: String(value), dataset: { portfolioField: 'monthly' } });
  const resultTab = async value => {
    const button = resultTabButton(ui.view(helpers), value);
    assert.ok(button, 'No visible result tab: ' + value);
    await action('result-tab', { value });
    const html = ui.view(helpers);
    assert.ok(resultTabButton(html, value).includes('aria-selected="true"'), 'Tab should be selected: ' + value);
    return html;
  };
  return { ui, action, resultTab, monthly, context, helpers, downloads, notices, reports, renderStates, input, listeners };
}

test('a dividend policy selected in holdings reaches the simulated cash ledger, exported configuration, PDF and sales CSV', async () => {
  const f = uiFixture(input => {
    Object.assign(input.config, { monthly: 0, rebalance: 'none', transactionFee: 0, tax: P.taxConfig() });
    for (const h of Object.values(input.histories)) h.dividendEvidence = { status: 'recorded', first: h.first, through: h.asOf,
      fractions: h.id === 'us:TWO' ? { '2025-02-03': .05 } : {} };
  });
  assert.doesNotMatch(f.ui.view(f.helpers), /分红处理/);
  await f.action('tab', {value: 'holdings'});
  assert.match(f.ui.view(f.helpers), /data-value="reinvest" aria-pressed="true"/);
  await f.action('dividend-policy', {value: 'cash'});
  await f.action('save'); assert.equal(JSON.parse(f.downloads.at(-1)[1]).dividendPolicy, 'cash');
  await f.action('run'); await f.action('export-pdf');
  const report = f.reports.at(-1), r = report.result, html = await f.resultTab('holdings');
  const control = P.simulate(f.input);
  assert.ok(r.cashDividends > 0 && control.cashDividends === 0);
  assert.ok(Math.abs(r.cash - control.cash - r.cashDividends) < 1e-7);
  assert.equal(r.contributed, control.contributed);
  assert.match(html, /累计现金分红/); assert.doesNotMatch(html, /已减浮盈预留税/);
  const reportText = textOf(Pdf.layout(report, measure));
  assert.match(reportText, /分红计入账户现金/); assert.match(reportText, /累计税后现金分红/);
  await f.action('export-holdings');
  const [head, first] = f.downloads.at(-1)[1].split(/\r?\n/).slice(0, 2).map(line => line.split('","').map(field => field.replace(/^\uFEFF?"|"$|^"/g, '')));
  assert.equal(Number(first[head.indexOf('累计卖出净回款CNY')]), 0);
  assert.equal(Number(first[head.indexOf('累计税后现金分红CNY')]), r.cashDividends);
});

test('changing the chart benchmark preserves the simulated ledger, dirty draft and zoom; missing evidence affects only the comparison', async () => {
  let runs = 0, account, modal;
  const model = { ...P, simulate(input) { runs++; account = P.simulate(input); return account; } };
  const f = uiFixture(input => {
    input.config.tax = { ...P.taxConfig(), usDividend: 0 };
    for (const a of input.catalog.assets) a.market = a.id === 'fund:ZERO' ? 'cn' : 'us';
    input.catalog.assets[1].performance = { annual: { 3: { value: 12.34 } }, risk5: { mdd: -27.8 } };
    const history = input.histories['fund:ZERO'];
    history.series = history.series.slice(90); history.first = history.series[0][0];
    input.catalog.assets[2].first = history.first;
  }, model);
  f.helpers.openModal = html => { modal = html; }; f.helpers.modalTitle = title => '<h2>' + title + '</h2>';
  const view = () => f.ui.view(f.helpers);
  await f.action('run'); assert.equal(runs, 1);
  await f.action('chart-zoom', { value: '3' });
  const saved = JSON.stringify([account.curve, account.transactions, account.value, account.start, account.end]);
  const zoomRow = view().match(/data-portfolio-field="chart-from"[^>]+value="([^"]+)"/)[1];
  await f.action('tab', {value:'settings'}); f.monthly(4001);
  await f.action('tab', {value:'results'}); await f.action('benchmark');
  assert.match(modal, /搜索对照标的/); assert.match(modal, /取消并返回/); assert.match(modal, /不设对照/);
  assert.equal(account.config.benchmarkId, 'us:TWO', 'opening the picker must not change the active benchmark');
  const options = { innerHTML: '', scrollTop: 0 };
  f.context.document.getElementById = id => id === 'portfolio-benchmark-options' ? options : null;
  const filter = (field, value) => f.ui.handleInput({ dataset: { portfolioField: 'benchmark-' + field }, value });
  filter('kind', 'stock'); filter('market', 'us');
  assert.match(options.innerHTML, /测试公司/); assert.doesNotMatch(options.innerHTML, /两倍测试ETF|零权重仍应完整收录的基金/);
  assert.match(options.innerHTML, /3年年化[\s\S]*?12\.34/); assert.match(options.innerHTML, /5年内最大回撤[\s\S]*?-27\.8/);
  filter('market', 'cn');
  assert.match(options.innerHTML, /没有匹配的对照标的/);
  filter('market', 'us');
  await f.action('select-benchmark', { value: 'stock:TEST' });
  assert.equal(account.benchmark.id, 'stock:TEST');
  assert.deepEqual(account.benchmark, P.simulate({ ...f.input, config: { ...f.input.config, benchmarkId: 'stock:TEST' } }).benchmark);
  assert.equal(account.config.monthly, 3000);
  assert.ok(account.snapshots.filter(w => !w.error).every(w => w.config.benchmarkId === 'stock:TEST' && w.benchmark.id === 'stock:TEST'));
  assert.match(view(), /上次模拟结果/);
  assert.equal(view().match(/data-portfolio-field="chart-from"[^>]+value="([^"]+)"/)[1], zoomRow);
  assert.match(view(), /对照：测试公司/);
  await f.action('select-benchmark', {value:'fund:ZERO'});
  assert.equal(account.benchmark, null); assert.match(account.benchmarkError, /不覆盖组合区间/);
  assert.ok(account.snapshots.find(w => w.years === 1).benchmark, 'a covered short snapshot can still compare');
  await f.action('no-benchmark'); assert.equal(account.benchmarkError, null);
  assert.match(view(), /添加对照标的/);
  assert.ok(account.snapshots.filter(w => !w.error).every(w => !w.config.benchmarkId && !w.benchmark && !w.benchmarkError));
  assert.equal(JSON.stringify([account.curve, account.transactions, account.value, account.start, account.end]), saved);
  await f.action('save'); const draft = JSON.parse(f.downloads.at(-1)[1]);
  assert.equal(draft.monthly, 4001); assert.equal(draft.benchmarkId, '');
  assert.equal(runs, 1, 'comparison changes must not execute account strategies again');
});

test('clearing a benchmark during a slow history download keeps the chart and exported report cleared', async () => {
  const f = uiFixture(), fetch = f.context.fetch;
  await f.action('run');
  let release;
  f.context.fetch = async (url, ...args) => {
    if (url.endsWith('ZERO.json')) await new Promise(resolve => { release = resolve; });
    return fetch(url, ...args);
  };
  const pending = f.action('select-benchmark', {value:'fund:ZERO'});
  assert.match(f.ui.view(f.helpers), /正在读取 ZERO/);
  await f.action('no-benchmark');
  release(); await pending;
  assert.match(f.ui.view(f.helpers), /添加对照标的/);
  assert.doesNotMatch(f.ui.view(f.helpers), /正在读取 ZERO|上次模拟结果/);
  await f.action('export-pdf');
  const result = f.reports.at(-1).result;
  assert.equal(result.config.benchmarkId, '');
  assert.equal(result.benchmark, null);
  assert.ok(result.snapshots.filter(w => !w.error).every(w => !w.benchmark));
});

function clearDialog(f) {
  let apply, html;
  const dialog = { open: false, close() { this.open = false; } };
  const get = f.context.document.getElementById;
  f.context.document.getElementById = id => id === 'dialog' ? dialog :
    id === 'portfolio-selection-apply' ? { addEventListener(_, fn) { apply = fn; } } :
    id === 'portfolio-selection-cancel' ? { focus() {} } : get(id);
  f.helpers.modalTitle = title => '<h2>' + title + '</h2>';
  f.helpers.openModal = value => { html = value; dialog.open = true; };
  return { cancel: () => dialog.close(), confirm: () => apply(), text: () => html };
}

test('workspace tabs isolate settings, asset editing and results while preserving drafts and the last run', async () => {
  const f = uiFixture(input => { input.config.positions = []; });
  const view = () => f.ui.view(f.helpers), tab = value => f.action('tab', { value });
  const selected = name => assert.match(view(), new RegExp('data-value="' + name + '" role="tab"[^>]*aria-selected="true"'));
  selected('settings');
  assert.doesNotMatch(view(), /id="portfolio-search"|class="portfolio-results"/);
  f.monthly(777);
  await tab('holdings');
  assert.match(view(), /<h2>我的组合<\/h2>/);
  assert.match(view(), /<h2>添加标的<\/h2>/);
  assert.doesNotMatch(view(), /id="portfolio-monthly"/);
  const [asset, benchmark] = f.input.catalog.assets;
  f.ui.handleInput({ id: 'portfolio-search', value: asset.code, dataset: {} });
  await f.action('add', { value: asset.id });
  assert.match(view(), /data-portfolio-weight=/);
  await tab('settings');
  assert.match(view(), /id="portfolio-monthly"[^>]*value="777"/);
  await tab('results');
  assert.match(view(), /portfolio-result-placeholder/);
  await tab('holdings');
  assert.match(view(), new RegExp('id="portfolio-search"[^>]*value="' + asset.code + '"'));
  assert.doesNotMatch(view(), new RegExp('data-portfolio-weight="' + benchmark.id + '"'));
  await f.action('run');
  selected('results');
  assert.match(view(), /class="portfolio-results"/);
  assert.doesNotMatch(view(), /id="portfolio-monthly"|id="portfolio-search"/);
  const html = view();
  assert.ok(html.indexOf('data-portfolio-plot') > html.indexOf('portfolio-result-summary'));
  assert.doesNotMatch(html, /<h2>区间快照<\/h2>/);
  assert.match(html, /一次性投入 ＋ 每月定投/);
  assert.doesNotMatch(html, /role="tabpanel"[^>]*tabindex=/);
  await tab('settings'); f.monthly(222);
  await tab('results');
  assert.match(view(), /上次模拟结果/);
  await tab('settings');
  assert.match(view(), /id="portfolio-monthly"[^>]*value="222"/);
  f.monthly(-1); await f.action('run');
  selected('settings');
  assert.match(view(), /role="alert"/);
  await f.action('save'); // Invalid draft cannot replace or export the previous simulation.
  assert.equal(f.downloads.length, 0);
});

test('result tabs keep the run and global tools visible while isolating each section and its export', async () => {
  const f = uiFixture(input => Object.assign(input.config, { initial: 0, monthly: 400, contributionMethod: 'dca_quarter' }));
  const view = () => f.ui.view(f.helpers);
  await f.action('run');
  assert.ok(resultTabButton(view(), 'chart').includes('aria-selected="true"'));
  assert.equal(resultTabButton(view(), 'daily'), undefined, 'no daily signals for ordinary contributions');
  assert.equal(resultTabButton(view(), 'comparison'), undefined, 'no initial strategy for the lump-sum comparison');
  const sections = { chart: ['组合走势'], periods: ['区间快照', '年度表现'], risk: ['过程风险', '相对本金', '前5次回撤', '持仓相关性'], holdings: ['持仓贡献'] };
  assert.equal(resultTabButton(view(), 'annual'), undefined);
  assert.equal(resultTabButton(view(), 'snapshots'), undefined);
  for (const [key, titles] of Object.entries(sections)) {
    const html = await f.resultTab(key);
    const context = html.match(/<dl class="portfolio-run-context">([\s\S]*?)<\/dl>/)[1];
    for (const item of ['每季度定投', 'TWO', 'TEST', '现金', '2026-01-08']) assert.ok(context.includes(item), item);
    assert.doesNotMatch(context, /每月预算|初始入金|再平衡/);
    assert.doesNotMatch(context, /一次性投入|零权重仍应完整收录的基金|数据来源|逐项来源|example\.org|含分红复权收盘价/);
    for (const control of ['portfolio-result-summary', 'aria-label="收益口径"', 'data-action="portfolio-export-pdf"']) {
      assert.equal(html.split(control).length - 1, 1, 'one global ' + control);
    }
    assert.ok(html.indexOf('data-action="portfolio-result-tab"') < html.indexOf('aria-label="收益口径"'));
    for (const heading of Object.values(sections).flat()) assert.equal(html.includes('<h2>' + heading + '</h2>'), titles.includes(heading));
    for (const [action, tab] of [['export-result', 'chart'], ['export-holdings', 'holdings'], ['sources', 'holdings']]) {
      assert.equal(html.includes('data-action="portfolio-' + action + '"'), key === tab);
    }
    if (key === 'periods') {
      assert.match(html, /区间快照<\/h2>[\s\S]*各区间独立建仓[\s\S]*近1年/);
      assert.match(html, /年度表现<\/h2>[\s\S]*自然年累计收益[\s\S]*2025/);
    }
  }
  // Draft edits preserve the previous run and its reading tab. A new simulation starts on the chart.
  await f.action('tab', { value: 'settings' });
  await f.action('select', { field: 'contributionMethod', value: 'dca_month' });
  await f.action('tab', { value: 'results' });
  const stale = view();
  assert.match(stale, /上次模拟结果/);
  assert.ok(resultTabButton(stale, 'holdings').includes('aria-selected="true"'));
  assert.match(stale, /每季度定投/);
  await f.action('run');
  assert.ok(resultTabButton(view(), 'chart').includes('aria-selected="true"'));
  assert.doesNotMatch(view(), /每季度定投|上次模拟结果/);
});

test('risk tab shows the model’s episodes, principal risk and correlation without recomputing them', async () => {
  const runs = [];
  const f = uiFixture(input => {
    Object.assign(input.config, { monthly: 0, rebalance: 'none', transactionFee: 0, tax: { ...P.taxConfig(), cnStockCapitalGains: 20 } });
    for (const h of Object.values(input.histories)) h.dividendEvidence = { status: 'recorded', first: h.first, through: h.asOf, fractions: {} };
  }, { ...P, simulate(input) { const result = P.simulate(input); runs.push(result); return result; } });
  await f.action('run');
  const html = await f.resultTab('risk'), risk = P.riskAnalysis(runs[0]), c = P.holdingCorrelation(runs[0]);
  assert.ok(risk.maxDrawdown && risk.marketDrawdown && c.matrix, 'fixture must exercise every card');
  for (const label of ['年化波动', '收益回撤比', '收益波动比', '最大回撤', '最长回撤期', '当前回撤', '相对本金最深亏损', '最长连续低于本金']) assert.ok(html.includes('<span>' + label + '</span>'), label);
  assert.ok(html.includes('峰值 ' + risk.maxDrawdown.peakDay + ' · 低点 ' + risk.maxDrawdown.troughDay));
  assert.ok(html.includes('市值口径 ' + String(risk.marketDrawdown.depth) + '（未减浮盈预留税）'));
  assert.ok(html.includes(risk.returnToDrawdown.value.toFixed(2)) && html.includes(risk.returnToVolatility.value.toFixed(2)));
  const table = html.split('<h2>前5次回撤</h2>')[1].split('</section>')[0];
  assert.equal(table.split('<tr><td>').length - 1, risk.drawdowns.length);
  for (const e of risk.drawdowns) assert.ok(table.includes('<td>' + e.peakDay + '</td><td>' + e.troughDay + '</td>'), e.peakDay);
  const matrix = html.split('<h2>持仓相关性</h2>')[1].split('</section>')[0];
  assert.ok(matrix.includes('周收益 ' + c.observations + '个') && matrix.includes(c.first + ' — ' + c.last));
  assert.ok(matrix.includes('>' + c.matrix[0][1].toFixed(2) + '</td>'));
  assert.doesNotMatch(html, /NaN|undefined|Infinity/);
});

test('risk tab hides correlation for one holding and the market-value line without gains tax', async () => {
  const f = uiFixture(input => {
    Object.assign(input.config, { monthly: 0, rebalance: 'none', transactionFee: 0, tax: P.taxConfig() });
    input.config.positions[1].weight = 0;
  });
  await f.action('run');
  const html = await f.resultTab('risk');
  assert.ok(html.includes('<h2>过程风险</h2>') && html.includes('<h2>前5次回撤</h2>'));
  assert.doesNotMatch(html, /持仓相关性|市值口径/);
});

test('threshold rebalancing is chosen in settings, reaches the ledger and is named in the report', async () => {
  const runs = [];
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }),
    { ...P, simulate(input) { const result = P.simulate(input); runs.push(result); return result; } });
  let html = f.ui.view(f.helpers);
  assert.ok(html.includes('再平衡方式') && html.includes('data-value="band"'));
  assert.doesNotMatch(html, /data-portfolio-field="rebalanceBand"|再平衡周期/);
  await f.action('select', { field: 'rebalance', value: 'band' });
  html = f.ui.view(f.helpers);
  assert.match(html, /data-portfolio-field="rebalanceBand"/);
  assert.ok(html.includes('任一持仓占比偏离目标达到阈值，下一共同交易日再平衡。'));
  f.ui.handleInput({ id: 'portfolio-rebalanceBand', value: '3', dataset: { portfolioField: 'rebalanceBand' } });
  await f.action('run');
  assert.equal(runs[0].config.rebalance, 'band'); assert.equal(runs[0].config.rebalanceBand, 3);
  assert.ok(runs[0].rebalances > 0, 'the fixture drifts more than three points');
  await f.action('export-pdf');
  assert.ok(textOf(Pdf.layout(f.reports.at(-1), measure)).includes('偏离3个百分点'));
  f.ui.handleInput({ id: 'portfolio-rebalanceBand', value: '', dataset: { portfolioField: 'rebalanceBand' } });
  await f.action('run');
  assert.match(f.ui.view(f.helpers), /偏离阈值须大于0且不超过50个百分点/);
});

test('where new money goes is chosen beside the contribution method and explained in one sentence', async () => {
  const runs = [];
  const f = uiFixture(input => Object.assign(input.config, { monthly: 500, rebalance: 'none' }),
    { ...P, simulate(input) { const result = P.simulate(input); runs.push(result); return result; } });
  let html = f.ui.view(f.helpers);
  assert.ok(html.includes('追加资金去向') && html.includes('按目标比例') && html.includes('优先补低配'));
  assert.ok(html.includes('<div class="portfolio-field portfolio-inline-choice"><span id="portfolio-allocation-label">追加资金去向</span>'), 'label and buttons share one line');
  assert.match(html, /data-action="portfolio-contribution-allocation" data-value="target" aria-pressed="true"/);
  await f.action('contribution-allocation', { value: 'underweight' });
  html = f.ui.view(f.helpers);
  assert.match(html, /data-action="portfolio-contribution-allocation" data-value="underweight" aria-pressed="true"/);
  assert.ok(html.includes('每笔追加按各持仓低于目标的缺口分配，不卖出已有持仓。'));
  await f.action('run');
  assert.equal(runs[0].config.contributionAllocation, 'underweight');
  await f.action('export-pdf');
  assert.ok(textOf(Pdf.layout(f.reports.at(-1), measure)).includes('优先补低配'));
  await f.action('tab', { value: 'settings' });
  await f.action('select', { field: 'initialMethod', value: 'ma200_hold' });
  await f.action('run');
  assert.match(f.ui.view(f.helpers), /优先补低配只能与一次性、分批或回撤阶梯投入同时使用/);
  await f.action('contribution-allocation', { value: 'momentum' });
  assert.match(f.ui.view(f.helpers), /data-value="underweight" aria-pressed="true"/, 'an unknown value is ignored');
});

test('the cash rate is set with the backtest conditions and its interest is shown, exported and reported', async () => {
  const runs = [];
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none', transactionFee: 0 }),
    { ...P, simulate(input) { const result = P.simulate(input); runs.push(result); return result; } });
  assert.match(f.ui.view(f.helpers), /现金年利率[\s\S]*data-portfolio-field="cashRate"/);
  f.ui.handleInput({ id: 'portfolio-cashRate', value: '2.5', dataset: { portfolioField: 'cashRate' } });
  await f.action('run');
  const r = runs[0];
  assert.equal(r.config.cashRate, 2.5); assert.ok(r.cashInterest > 0);
  const html = await f.resultTab('holdings');
  assert.ok(html.includes('现金利息 ' + String(r.cashInterest)), 'the notes name the interest');
  assert.ok(html.includes('<td class="num">' + String(r.cashInterest) + '</td>'), 'the cash row carries it as its contribution');
  await f.action('export-holdings');
  assert.ok(f.downloads.at(-1)[1].split(/\r?\n/).find(line => line.startsWith('"cash:CNY"')).includes('"' + r.cashInterest + '"'));
  await f.action('export-result');
  assert.ok(f.downloads.at(-1)[1].split(/\r?\n/)[0].includes('累计现金利息CNY'));
  assert.ok(f.downloads.at(-1)[1].split(/\r?\n/).at(-1).endsWith('"' + r.cashInterest + '"'));
  await f.action('export-pdf');
  const text = textOf(Pdf.layout(f.reports.at(-1), measure));
  assert.ok(text.includes('现金年利率') && text.includes('2.5%') && text.includes('累计现金利息'));
  f.ui.handleInput({ id: 'portfolio-cashRate', value: '', dataset: { portfolioField: 'cashRate' }, validity: { badInput: false } });
  await f.action('save');
  assert.equal(JSON.parse(f.downloads.at(-1)[1]).cashRate, 0, 'an emptied rate means zero, like the monthly budget');
});

test('funding, strategy rules and settlement settings are grouped by what the investor changes', async () => {
  const f = uiFixture(input => {
    input.catalog.assets[0].market = 'us';
    input.config.tax = {...P.taxConfig(), usCapitalGains: 20, usDividend: 20};
  });
  const view = () => f.ui.view(f.helpers);
  f.helpers.card = (title, sub, body, right = '', foot = '') => '<section><h2>' + title + '</h2>' + sub + right + body + foot + '</section>';
  const first = view();
  const order = selectors => {
    const indices = selectors.map(text => first.indexOf(text));
    assert.ok(indices.every((at, i) => at >= 0 && (!i || at > indices[i - 1])), selectors.join(' → '));
  };
  order(['id="portfolio-initialMethod"', 'id="portfolio-initial"', 'id="portfolio-contributionMethod"', 'id="portfolio-monthly"', 'id="portfolio-rebalance"', 'id="portfolio-years"']);
  assert.doesNotMatch(first, /id="portfolio-benchmark"/);
  order(['aria-label="税务情景"', 'id="portfolio-transactionFee"', 'aria-label="期末处理"']);
  const section = id => first.split('aria-labelledby="' + id + '">')[1]?.split('</section>')[0] || '';
  const conditions = section('portfolio-conditions-title'), fees = section('portfolio-tax-title');
  assert.match(conditions, /id="portfolio-years"/);
  assert.doesNotMatch(conditions, /id="portfolio-transactionFee"|aria-label="期末处理"/);
  assert.match(fees, /id="portfolio-transactionFee"/);
  assert.match(fees, /aria-label="期末处理"/);
  const directPlan = first.replace(/<details\b[^>]*>[\s\S]*?<\/details>/g, '');
  assert.match(directPlan, /id="portfolio-purchase-plan"/);
  assert.match(directPlan, /id="portfolio-contribution-plan"/);
  assert.doesNotMatch(first, /<summary[^>]*>查看投入金额与执行规则/);
  assert.doesNotMatch(first, /收益已含年费|境内ETF净值|人民币 · 分红再投/);
  await f.action('tax-zero');
  assert.match(view(), /id="portfolio-transactionFee"/);
  assert.doesNotMatch(view(), /自定义税率|浮盈预留|portfolio-tax-usDividend|portfolio-tax-assumption/);
  await f.action('settle-sell'); assert.match(view(), /扣除卖出手续费后结为现金/);
  await f.action('save'); const free = JSON.parse(f.downloads.at(-1)[1]);
  assert.equal(free.tax.liquidate, true); assert.equal(free.tax.usCapitalGains, 0);
  assert.equal(free.transactionFee, f.input.config.transactionFee);
  await f.action('tax-custom'); assert.match(view(), /id="portfolio-tax-usCapitalGains"/);
  assert.ok(view().indexOf('id="portfolio-tax-usCapitalGains"') < view().indexOf('id="portfolio-transactionFee"'));
  f.ui.handleInput({dataset:{portfolioField:'tax-usCapitalGains'},value:'15'});
  assert.match(view(), /扣除卖出手续费和适用的盈利税/);
  await f.action('settle-hold'); assert.match(view(), /估值扣除浮盈预留税，持股和现金不变/);
  await f.action('save'); const manual = JSON.parse(f.downloads.at(-1)[1]);
  assert.equal(manual.tax.liquidate, false); assert.equal(manual.tax.usCapitalGains, 15);
  await f.action('tab', {value:'holdings'});
  assert.doesNotMatch(view(), /id="portfolio-(?:initial|monthly)"|组合含每日杠杆ETF/);
  assert.match(view(), /历史收益已扣产品年费/);

});

test('switching tabs resumes each reading position and a new simulation opens at the result summary', async () => {
  const f = uiFixture(), win = f.context.window, workspaceTop = 180;
  win.scrollY = 0;
  win.scrollTo = ({ top }) => { win.scrollY = top; };
  f.context.document.getElementById = id => id === 'portfolio-workspace' ? { getBoundingClientRect: () => ({ top: workspaceTop - win.scrollY }) } : null;
  const tab = value => f.action('tab', { value });
  await f.action('run');
  win.scrollY = 2500;
  await tab('settings'); assert.equal(win.scrollY, workspaceTop);
  win.scrollY = 650;
  await tab('results'); assert.equal(win.scrollY, 2500);
  await tab('settings'); assert.equal(win.scrollY, 650);
  await f.action('run'); assert.equal(win.scrollY, workspaceTop);
});

function systematicUiFixture(method, state = {}) {
  const calls = [], fetches = [], methods = ['vix_panic_reentry', 'relative_strength_rotation', 'dual_risk_guard'];
  // Keep account rendering real while isolating the UI's data-loading and new
  // result contract from the independently tested trading controllers.
  const model = { ...P,
    validateConfig: (config, ids) => P.validateConfig({ ...config, initialMethod: methods.includes(config.initialMethod) ? 'lump_sum' : config.initialMethod }, ids),
    simulate(input) {
      calls.push(input);
      const systematic = methods.includes(input.config.initialMethod);
      const computed = P.simulate({ ...input, config: { ...input.config, initialMethod: systematic ? 'lump_sum' : input.config.initialMethod } });
      if (systematic && !computed.error) {
        computed.config.initialMethod = input.config.initialMethod;
        computed.systematic = { method: input.config.initialMethod, signalDay: computed.end,
          executedTargets: [.3, .3], nextPlan: null, state: { missing: null, warmingUp: false, metadata: {} }, ...state };
      }
      return computed;
    },
    simulateWindows: () => []
  };
  const f = uiFixture(input => {
    Object.assign(input.config, { initialMethod: method, monthly: 0, rebalance: 'none', benchmarkId: '', tax: P.taxConfig() });
    for (const [i, id] of ['us:USD', 'us:TQQQ'].entries()) {
      const a = input.catalog.assets[i], old = a.id, h = input.histories[old];
      Object.assign(a, { id, code: id.slice(3), name: id.slice(3), kind: 'etf' });
      h.id = id; delete input.histories[old]; input.histories[id] = h;
      input.config.positions[i] = { id, weight: 30 };
    }
    const first = input.catalog.assets[0], history = input.histories[first.id];
    input.catalog.assets.push({ ...first, id: 'us:QQQ', code: 'QQQ', name: 'QQQ', historyUrl: 'data/portfolio/etf/QQQ.json' });
    input.histories['us:QQQ'] = { ...history, id: 'us:QQQ' };
  }, model);
  f.helpers.pct = value => M.finite(value) ? value.toFixed(2) + '%' : '—';
  f.marketContext = { schemaVersion: 1, status: 'available', first: '2026-01-07', asOf: '2026-01-08', series: [['2026-01-07', 18, 21], ['2026-01-08', 19, 22]] };
  const originalFetch = f.context.fetch;
  f.context.fetch = async (url, options) => {
    fetches.push({ url, options });
    if (url === 'data/portfolio/entry-context.json') return { ok: true, text: async () => JSON.stringify(f.marketContext) };
    return originalFetch(url, options);
  };
  return Object.assign(f, { calls, fetches });
}

test('systematic UI refreshes VIX evidence on every applicable run and isolates other methods', async () => {
  for (const method of ['lump_sum', 'cash_topup', 'relative_strength_rotation', 'vix_panic_reentry', 'dual_risk_guard']) {
    const f = systematicUiFixture(method);
    await f.action('run');
    const first = f.calls.find(call => call.config.initialMethod === method);
    assert.ok(first, f.ui.view(f.helpers));
    const needsVix = ['vix_panic_reentry', 'dual_risk_guard'].includes(method);
    assert.equal(Boolean(first.marketContext), needsVix);
    f.marketContext = { ...f.marketContext, asOf: '2026-01-09', series: [...f.marketContext.series, ['2026-01-09', 20, 23]] };
    await f.action('run');
    const vixFetches = f.fetches.filter(x => x.url === 'data/portfolio/entry-context.json');
    assert.equal(vixFetches.length, needsVix ? 2 : 0);
    assert.ok(vixFetches.every(x => x.options.cache === 'no-store'));
    assert.equal(f.fetches.filter(x => x.url === 'data/portfolio/etf/QQQ.json').length, method === 'dual_risk_guard' ? 1 : 0);
    if (needsVix) assert.equal(f.calls.filter(call => call.config.initialMethod === method).at(-1).marketContext.asOf, '2026-01-09');
  }
});

test('incompatible strategy weights point to the draft strategy without displacing the previous result', async () => {
  const f = uiFixture(), view = () => f.ui.view(f.helpers);
  await f.action('run');
  const prior = summaryOf(view());
  await f.action('tab', { value: 'settings' });
  await f.action('select', { field: 'initialMethod', value: 'relative_strength_rotation' });
  await f.action('tab', { value: 'results' });
  await f.action('run');
  const failed = view();
  assert.match(failed, /id="portfolio-initialMethod" aria-describedby="portfolio-strategy-error"/);
  assert.match(failed, /id="portfolio-strategy-error"[^>]*role="alert">本次模拟未完成：三批相对强弱轮动需要USD与TQQQ均有正权重。仍显示上次成功模拟结果/);
  assert.ok(failed.indexOf('id="portfolio-initialMethod"') < failed.indexOf('id="portfolio-strategy-error"'));
  assert.ok(failed.indexOf('id="portfolio-strategy-error"') < failed.indexOf('id="portfolio-contributionMethod"'));
  assert.doesNotMatch(failed, /portfolio-workspace-error/);
  await f.action('tab', { value: 'results' });
  assert.equal(summaryOf(view()), prior);
  assert.doesNotMatch(view(), /role="alert"/);
  await f.action('tab', { value: 'settings' });
  await f.action('select', { field: 'initialMethod', value: 'lump_sum' });
  assert.doesNotMatch(view(), /portfolio-strategy-error/);
});

test('systematic UI retains the prior account and blocks recomputation when VIX refresh fails', async () => {
  for (const method of ['vix_panic_reentry', 'dual_risk_guard']) {
    const f = systematicUiFixture(method), fetch = f.context.fetch;
    await f.action('run'); await f.action('export-pdf');
    assert.equal(f.reports.length, 1);
    const previousSummary = summaryOf(f.ui.view(f.helpers)), before = f.calls.length;
    f.context.fetch = async (url, options) => url === 'data/portfolio/entry-context.json' ? { ok: false, status: 503 } : fetch(url, options);
    await f.action('run');
    assert.equal(f.calls.length, before);
    const html = f.ui.view(f.helpers);
    assert.match(html, /最新VIX\/VIX3M配对数据请求失败（503）/);
    assert.match(html, /仍显示上次成功模拟结果/);
    assert.equal(summaryOf(html), previousSummary);
    await f.action('export-pdf'); assert.equal(f.reports.length, 1);
    f.context.fetch = fetch; f.marketContext.series = [['2026-01-08', 19, 22], ['2026-01-07', 18, 21]];
    await f.action('run'); assert.equal(f.calls.length, before);
    assert.match(f.ui.view(f.helpers), /配对数据不完整或日期无效/);
  }
});

test('systematic next-day orders show fixed money and signal-day sale proportions, never normalized units', async () => {
  const f = systematicUiFixture('relative_strength_rotation', { nextPlan: { signalDay: '2026-01-08',
    orders: [{ id: 'us:TQQQ', side: 'sell', sellFraction: .25, units: .123456789 }, { id: 'us:USD', side: 'buy', amount: 1234.56 }],
    buyAmount: 1234.56, buyFee: 1.23, desiredTargets: [.4, .2], parkedWeights: [0, 0], metadata: {} } });
  await f.action('run');
  const html = await f.resultTab('comparison');
  assert.match(html, /待执行/); assert.match(html, /卖出 TQQQ/); assert.match(html, /信号日持仓的 25\.00%/);
  assert.match(html, /买入 USD/); assert.match(html, /固定买入金额 1234\.56 元，另预留交易费 1\.23 元/);
  assert.match(html, /最近执行目标：USD ETF 30\.00% · TQQQ 30\.00%/);
  assert.doesNotMatch(html, /0\.123456789|<strong>[^<]*\d+(?:\.\d+)?\s*股<\/strong>/);
  assert.match(html, /轮动可能集中于单只ETF，最大回撤可能增大/);
});

test('systematic no-order states distinguish missing evidence, warmup and an unchanged allocation', async () => {
  for (const [state, expected] of [[{ missing: '缺同日VIX/VIX3M', metadata: {} }, /暂不生成新计划.*信号缺项：缺同日VIX\/VIX3M/],
    [{ warmingUp: true, metadata: { reason: 'USD/TQQQ不足505个共同实际收盘' } }, /等待信号历史积累/], [{ metadata: {} }, /暂无调仓计划/]]) {
    const f = systematicUiFixture('dual_risk_guard', { state });
    await f.action('run');
    const html = await f.resultTab('comparison');
    assert.match(html, expected); assert.doesNotMatch(html, /class="badge">待执行/);
    assert.match(html, /2020和2022两个历史事件/);
  }
});

function dailyUiFixture(method = 'vix_panic_reentry') {
  const daily = ['2026-01-06', '2026-01-07', '2026-01-08'].map((day, i) => ({ day, method, status: 'ready', missing: null,
    warmingUp: false, trackingStart: '2024-01-01', currency: 'CNY', fee: .001,
    indicator: i === 1 ? 0 : 100,
    indicators: [{ id: 'us:TQQQ', label: 'TQQQ新增预算投入率', value: i === 1 ? 0 : 100, unit: '%', kind: 'execution_rate', basis: 'assigned_asset_budget' }],
    positions: [{ id: 'us:USD', code: 'USD', name: 'USD ETF', weight: .3 }, { id: 'us:TQQQ', code: 'TQQQ', name: 'TQQQ', weight: .3 }],
    desiredTargets: [.3, i === 1 ? 0 : .3], executedTargets: [.3, i === 1 ? 0 : .3], executedParked: [0, i === 1 ? .3 : 0], nextPlan: null,
    metadata: { vixDay: '2026-01-0' + (5 + i), vixOn: i !== 1, vixRatio: 1.012 + i * .1, vixExitRun: i,
      vixCalmRun: 0, vixArmed: true, vixPeakDrop: .25, vixHeld: 7 }
  }));
  return { ...systematicUiFixture(method, { daily }), daily };
}

test('daily UI selects historical indicators and budgets without changing the simulated account', async () => {
  const f = dailyUiFixture();
  await f.action('run');
  let html = await f.resultTab('daily');
  assert.match(html, /<h2>每日策略状态/); assert.doesNotMatch(html, /<h2>与一次性投入比较/);
  assert.match(html, /TQQQ策略状态.*持有状态/);
  assert.match(html, /预算试算，不计入回测年化/);
  assert.match(html, /规则调仓买入 0笔、卖出 0笔/);
  assert.match(html, /状态天数不等于买入次数/);
  assert.doesNotMatch(html, /TQQQ新增预算投入率|每日加仓指标/);
  for (const field of ['indicator-index', 'indicator-date', 'indicator-budget']) assert.ok(html.includes('data-portfolio-field="' + field + '"'), 'root event routing: ' + field);
  assert.equal((html.match(/规则说明与历史检验/g) || []).length, 1);
  assert.ok(html.includes('docs/portfolio-entry-research.html#vix_panic_reentry'));
  assert.match(html, /2026-01-08.*来源 VIX\/VIX3M 2026-01-07/);
  const calls = f.calls.length;
  await f.action('daily-prev');
  f.ui.handleInput({ id: 'portfolio-addition-budget', value: '4321', dataset: {} });
  html = f.ui.view(f.helpers);
  assert.match(html, /value="2026-01-07"/);
  assert.match(html, /TQQQ策略状态.*退出状态/);
  assert.match(html, /TQQQ对应预算暂存现金/);
  assert.match(html, /原有账户 · 下一共同交易日/);
  assert.match(html, /实际持仓见组合走势中的“实际仓位”/);
  const allocation = P.additionAllocation(f.daily[1], 4321);
  assert.ok(html.includes(String(allocation.parkedCash)));
  assert.equal(f.calls.length, calls, 'date and trial budget must not rerun the account');
  await f.action('export-pdf');
  const report = f.reports.at(-1), value = report.result.value;
  assert.equal(report.dailyIndicator.row.day, '2026-01-07');
  assert.equal(report.dailyIndicator.budget, 4321);
  assert.equal(report.dailyIndicator.allocation.total, allocation.total);
  await f.action('daily-next'); await f.action('export-pdf');
  assert.equal(f.reports.at(-1).dailyIndicator.row.day, '2026-01-08');
  assert.equal(f.reports.at(-1).result.value, value);
  assert.equal(report.dailyIndicator.row.day, '2026-01-07', 'prior exported snapshot stays frozen');
  await f.ui.handleChange({ id: 'portfolio-daily-date', value: '2026-01-06', dataset: {} });
  assert.match(f.ui.view(f.helpers), /value="2026-01-06"/);
  await f.action('export-daily');
  const csv = f.downloads.at(-1);
  assert.match(csv[0], /逐日策略状态/);
  for (const field of ['metadata.vixRatio', 'budgetAllocation.parkedCash', 'executedTargets', '2026-01-06', '2026-01-07', '2026-01-08', '4321']) assert.ok(csv[1].includes(field), field);
  assert.match(csv[1], /不是券商实际股数/);
});

test('daily explanation uses pre-reset trigger counts and separates state from the pending order', () => {
  const row = dailyUiFixture().daily[1];
  Object.assign(row.metadata, { vixValue: 24, vix3mValue: 20, vixRatio: 1.2, vixExitRun: 0,
    vixDecision: { previousOn: true, previousArmed: true, armedForExit: true, stressed: true,
      exitCountTested: 10, exitTriggered: true, on: false, lastTransitionDay: '2026-01-06' } });
  row.nextPlan = { orders: [{ id: 'us:TQQQ', side: 'sell', sellFraction: 1 }] };
  const text = Pdf.explainDaily(row).flat().join('\n');
  assert.match(text, /24 ÷ 20 = 1\.2/);
  assert.match(text, /本次连续 10 \/ 10 次/);
  assert.match(text, /来源日状态从持有切换为退出/);
  assert.match(text, /下一共同收盘卖出TQQQ的信号日持仓 100%/);
  assert.equal(Pdf.dailyDisplay(row.indicators[0]).value, '退出状态');
  row.nextPlan = null;
  assert.match(Pdf.explainDaily(row).flat().join('\n'), /没有新调仓订单；保持状态不会每天重复买入/);
});

test('rotation explanation exposes price substitution and retains three phase memories between reviews', () => {
  const row = { status: 'ready', method: 'relative_strength_rotation', metadata: {
    relativeInputs: { startDay: '2024-01-02', endDay: '2026-01-06', usdStart: 100, usdEnd: 150, tqqqStart: 100, tqqqEnd: 100, ratio: 1.5 },
    originalShares: [1/3, 2/3], leaders: [0, null, 1], reviewedToday: false,
    phaseReviews: [{ day: '2025-10-01', sourceDay: '2025-10-01', ratio: 1.3, leader: 0 }, null,
      { day: '2025-12-01', sourceDay: '2025-12-01', ratio: .7, leader: 1 }] }, nextPlan: null };
  const text = Pdf.explainDaily(row).flat().join('\n');
  assert.match(text, /\(150 ÷ 100\) ÷ \(100 ÷ 100\) = 1\.5/);
  assert.match(text, /本日没有复核/);
  assert.match(text, /\(100% \+ 33\.333333% \+ 0%\) ÷ 3 = 44\.444444%/);
  assert.match(text, /2025-12-01复核；来源 2025-12-01，相对增长 0\.7；保留方向：TQQQ/);
});

test('daily indicators preserve missing and warmup semantics and freeze the same selection in PDF', async () => {
  const f = dailyUiFixture();
  Object.assign(f.daily[0], { status: 'missing', missing: 'VIX记录缺连续日线', indicator: null,
    indicators: [{ ...f.daily[0].indicators[0], value: null }] });
  Object.assign(f.daily[1], { status: 'warming-up', warmingUp: true, metadata: { reason: '不足505个共同收盘', sourceDay: '2026-01-07' },
    executedTargets: [.3, .3], executedParked: [0, 0] });
  f.daily[2].nextPlan = { signalDay: f.daily[2].day, desiredTargets: [.3, 0], parkedWeights: [0, .3],
    orders: [{ id: 'us:TQQQ', side: 'sell', sellFraction: .25, units: .123456789 }], buyAmount: 0, buyFee: 0 };
  await f.action('run'); await f.resultTab('daily'); await f.action('export-pdf');
  let text = textOf(Pdf.layout(f.reports.at(-1), measure));
  assert.match(text, /Cboe VIX\/VIX3M/); assert.match(text, /每日策略状态/);
  assert.match(text, /信号日持仓的 25\.00%/); assert.doesNotMatch(text, /0\.123456789/);
  await f.action('daily-prev'); await f.action('export-pdf');
  assert.equal(f.reports.at(-1).dailyIndicator.allocation.status, 'fallback');
  assert.match(f.ui.view(f.helpers), /预热期间沿用原配置/);
  await f.action('daily-prev'); await f.action('export-pdf');
  const html = f.ui.view(f.helpers);
  assert.match(html, /TQQQ策略状态<\/span><strong>—/);
  assert.match(html, /VIX记录缺连续日线/);
  assert.equal(f.reports.at(-1).dailyIndicator.allocation, null);
  f.ui.handleInput({ id: 'portfolio-addition-budget', value: '-1', dataset: {} });
  const count = f.reports.length;
  await f.action('export-pdf');
  assert.equal(f.reports.length, count);
  assert.match(f.notices.at(-1), /请输入有效新增预算/);
});

test('a fresh systematic simulation keeps the chosen end date when newer history is available', async () => {
  const f = dailyUiFixture('relative_strength_rotation');
  await f.action('select', { field: 'years', value: 'custom' });
  f.ui.handleInput({ id: 'portfolio-start', value: '2024-06-03', dataset: { portfolioField: 'start' } });
  f.ui.handleInput({ id: 'portfolio-end', value: '2025-06-03', dataset: { portfolioField: 'end' } });
  await f.action('run');
  const html = await f.resultTab('daily');
  assert.match(html, /2024-06-03 至 2025-06-03/);
  assert.doesNotMatch(html, /延续到最新行情/);
  await f.action('export-pdf');
  const account = f.reports.at(-1).result;
  assert.equal(account.start, '2024-06-03');
  assert.equal(account.end, '2025-06-03');
});

test('custom dates can be typed, picked and swapped without running a different date range', async () => {
  const f = uiFixture();
  await f.action('select', { field: 'years', value: 'custom' });
  const edit = (key, value) => f.ui.handleChange({ id: 'portfolio-' + key, dataset: { portfolioField: key }, value });
  await edit('start', '20250230');
  await edit('end', '2024/6/3');
  await f.action('run');
  assert.match(f.ui.view(f.helpers), /有效且先后有序的起止日期/);
  await edit('calendar-start', '2025-06-03');
  await f.action('swap-dates');
  const settings = f.ui.view(f.helpers);
  assert.match(settings, /id="portfolio-start"[^>]*value="2024-06-03"/);
  assert.match(settings, /id="portfolio-calendar-end"[^>]*value="2025-06-03"/);
  await f.action('run');
  assert.match(f.ui.view(f.helpers), /2024-06-03 至 2025-06-03/);
});

test('an early custom start stays in settings while the result displays the actual simulated period', async () => {
  const f = uiFixture(input => Object.assign(input.config, { years: 'custom', start: '2023-09-01', end: '2025-06-03' }));
  await f.action('run');
  assert.match(f.ui.view(f.helpers), /实际回测区间<\/dt><dd><span>2024-01-01 至 2025-06-03/);
  await f.action('tab', { value: 'settings' });
  assert.match(f.ui.view(f.helpers), /id="portfolio-start"[^>]*value="2023-09-01"/);
});

function accountUiFixture(configure) {
  const f = uiFixture(input => {
    Object.assign(input.config, { monthly: 0, rebalance: 'none', transactionFee: 0 });
    input.config.positions.forEach((position, index) => { position.weight = index < 2 ? 30 : 0; });
    // Sustained asset growth makes the difference between contribution weights
    // and the account's actual exposure material, without stubbing the account.
    input.histories[input.config.positions[0].id].series.forEach((row, index) => { row[1] = 100 * Math.exp(index * .004); });
    if (configure) configure(input);
  });
  f.helpers.pct = value => M.finite(value) ? value.toFixed(2) + '%' : '—';
  f.helpers.card = (title, subtitle, html) => '<section><h2>' + title + '</h2><p>' + subtitle + '</p>' + html + '</section>';
  return f;
}

const scoreUi = /买点历史分|加仓评分/;

function nextPlanFixture(endIndex, mixedCalendar = false) {
  return accountUiFixture(input => {
    const asset = input.catalog.assets[0], oldId = asset.id, history = input.histories[oldId];
    asset.id = 'us:TQQQ'; asset.code = 'TQQQ'; history.id = asset.id;
    delete input.histories[oldId]; input.histories[asset.id] = history;
    input.config.positions[0].id = asset.id;
    const days = history.series.map(row => row[0]);
    input.catalog.assets.push({ id: 'us:QQQ', code: 'QQQ', kind: 'etf', currency: 'USD', status: 'available', historyUrl: 'data/portfolio/etf/QQQ.json' });
    input.histories['us:QQQ'] = { schemaVersion: 1, id: 'us:QQQ', currency: 'USD', basis: 'provider_adjusted_close', dividends: 'reinvested',
      first: days[0], asOf: days.at(-1), series: days.map((day, i) => [day, i < 300 || i >= 320 ? 100 : 60]) };
    Object.assign(input.config, { initialMethod: 'qqq_bear_confirm', years: 'custom', start: days[280], end: days[endIndex], benchmarkId: '', tax: { usCapitalGains: 0, usDividend: 0, cnStockDividend: 0 } });
    if (mixedCalendar) input.histories[input.config.positions[1].id].series = input.histories[input.config.positions[1].id].series.filter(([day]) => day !== days[endIndex]);
  });
}

test('next-trade panel distinguishes pending QQQ exits and entries from executed holdings', async () => {
  for (const [endIndex, action, held] of [[319, '退出TQQQ对应仓位', '持有TQQQ'], [322, '买回TQQQ对应仓位', '持有对应现金']]) {
    const f = nextPlanFixture(endIndex);
    await f.action('run');
    assert.equal(f.notices.length, 0, f.notices.join('; '));
    const html = await f.resultTab('comparison');
    assert.equal(html.match(/role="alert">([^<]*)/)?.[1], undefined);
    assert.match(html, /下一共同交易日/);
    assert.ok(html.includes(action)); assert.match(html, /待执行/);
    assert.ok(html.includes('模拟账户当前' + held));
  }
});

test('a newer QQQ-only close is shown as observation, not the next common-day order', async () => {
  const f = nextPlanFixture(319, true);
  await f.action('run');
  assert.equal(f.notices.length, 0, f.notices.join('; '));
  const html = await f.resultTab('comparison');
  assert.equal(html.match(/role="alert">([^<]*)/)?.[1], undefined);
  assert.match(html, /继续持有TQQQ/); assert.match(html, /较新观察：QQQ .*收盘为持有现金状态/);
  assert.match(html, /暂不改变上述计划/);
  assert.doesNotMatch(html, /退出TQQQ对应仓位|class="badge">待执行/);
});

test('cash-topup panel exposes predeclared per-asset order amounts and fees', async () => {
  const f = accountUiFixture(input => {
    const days = input.histories[input.config.positions[0].id].series.map(row => row[0]);
    for (const p of input.config.positions.filter(p => p.weight)) input.histories[p.id].series.forEach((row, i) => { row[1] = i ? 80 : 100; });
    Object.assign(input.config, { initialMethod: 'cash_topup', years: 'custom', start: days[0], end: days[1], benchmarkId: '', transactionFee: .1, tax: { usCapitalGains: 0, usDividend: 0, cnStockDividend: 0 } });
  });
  await f.action('run'); await f.action('export-pdf');
  const html = await f.resultTab('comparison');
  assert.equal(html.match(/role="alert">([^<]*)/)?.[1], undefined);
  const plan = f.reports[0].result.nextTopupPlan;
  assert.ok(plan && plan.orders.length === 2);
  for (const order of plan.orders) assert.ok(html.includes(String(order.amount)));
  assert.ok(html.includes(String(plan.fee))); assert.ok(html.includes(plan.signalDay + '收盘确定'));
  assert.match(html, /金额已确定；成交价格变化会使实际仓位偏离目标/);
  assert.match(html, /区间收益差/);
  assert.doesNotMatch(html, /年化收益差/);
  f.helpers.annual = false;
  const cumulative = f.ui.view(f.helpers);
  assert.match(cumulative, /累计收益差/);
  assert.doesNotMatch(cumulative, /年化收益差/);
});

test('normal and historical results retain holdings and drawdown without the retired terminal risk section', async () => {
  for (const historical of [false, true]) {
    const f = accountUiFixture(input => { if (historical) Object.assign(input.config, { years: 'custom', start: '2024-01-01', end: '2025-01-08' }); });
    await f.action('run'); await f.action('export-pdf');
    assert.equal(f.reports.length, 1);
    const report = f.reports[0], html = await f.resultTab('holdings');
    assert.equal(report.result.timing, undefined);
    const pdf = textOf(Pdf.layout(report, measure));

    assert.match(html, /最大回撤/); assert.match(html, /持仓贡献/);
    assert.match(pdf, /最大回撤/); assert.match(pdf, /持仓贡献/);
    for (const surface of [html, pdf]) {
      assert.doesNotMatch(surface, /模拟账户的期末风险|实际现金低于目标至少5个百分点/);
      assert.ok(surface.includes(report.result.end));
    }
    assert.doesNotMatch(html, scoreUi);
  }
});

test('mixed-market reports use the actual simulation valuation date', async () => {
  const f = accountUiFixture(input => {
    const asset = input.catalog.assets[1], history = input.histories[asset.id];
    history.series = history.series.filter(([day]) => day !== '2026-01-08');
    history.series.push(['2026-01-09', history.series.at(-1)[1] * 1.01]);
    history.asOf = asset.asOf = '2026-01-09';
  });
  await f.action('run'); await f.action('export-pdf');
  const report = f.reports[0], html = f.ui.view(f.helpers);
  assert.equal(report.result.end, '2026-01-08');
  for (const [field, day] of [['from', report.result.start], ['to', report.result.end]]) {
    assert.match(html, new RegExp('data-portfolio-field="chart-' + field + '"[^>]*value="' + day + '"'));
  }
  assert.ok(textOf(Pdf.layout(report, measure)).includes(report.result.end));
  assert.equal(report.result.timing, undefined);
});

function longHistoryUiFixture() {
  return uiFixture(input => {
    Object.assign(input.config, { monthly: 0, rebalance: 'none', transactionFee: 0 });
    input.config.positions.forEach((p, i) => { p.weight = i < 2 ? 30 : 0; });
    for (const [k, a] of input.catalog.assets.entries()) {
      const series = [];
      for (let t = Date.parse('2010-01-01'), i = 0; t <= Date.parse('2026-01-08'); t += 86400000, i++) {
        if ([0, 6].includes(new Date(t).getUTCDay())) continue;
        series.push([new Date(t).toISOString().slice(0, 10), 100 * Math.exp(i / 5000 + .2 * Math.sin(i / (90 + k * 20)))]);
      }
      Object.assign(input.histories[a.id], { series, first: series[0][0], asOf: series.at(-1)[0] });
      Object.assign(a, { first: series[0][0], asOf: series.at(-1)[0], sha256: 'v1-' + a.id });
    }
  });
}

test('a page kept open refreshes the manifest and actual simulation from histories added 100 days later', async () => {
  const f = longHistoryUiFixture(), fetches = [], originalFetch = f.context.fetch;
  f.context.fetch = async (url, options) => { fetches.push({ url, options }); return originalFetch(url); };
  await f.action('run'); await f.action('export-pdf');
  const original = f.reports.at(-1).result;
  await f.action('run');
  assert.equal(fetches.filter(r => r.url.endsWith('.json')).length, 2);
  assert.equal(fetches.filter(r => r.url === 'data/portfolio/catalog.js').length, 2);
  assert.ok(fetches.filter(r => r.url === 'data/portfolio/catalog.js').every(r => r.options.cache === 'no-store'));
  for (const [k, a] of f.input.catalog.assets.entries()) {
    const h = f.input.histories[a.id], base = h.series.at(-1)[1];
    for (let t = Date.parse('2026-01-09'), i = 1; t <= Date.parse('2026-04-18'); t += 86400000, i++) {
      if ([0, 6].includes(new Date(t).getUTCDay())) continue;
      h.series.push([new Date(t).toISOString().slice(0, 10), base * Math.exp(-i * .009 - .02 * Math.sin(i * (1 + k)))]);
    }
    h.asOf = a.asOf = h.series.at(-1)[0]; a.sha256 = 'v2-' + a.id;
    a.historyUrl = a.historyUrl.replace('.json', '-v2.json');
  }
  await f.action('run'); await f.action('export-pdf');
  const current = f.reports.at(-1).result;
  assert.equal(fetches.filter(r => r.url.endsWith('.json')).length, 4);
  assert.equal(current.end, '2026-04-17'); assert.notEqual(current.value, original.value);
  assert.equal(current.catalogRefresh.available, true); assert.equal(current.timing, undefined);
  assert.doesNotMatch(f.ui.view(f.helpers), scoreUi);
  await f.action('export-result');
  const csv = f.downloads.at(-1);
  assert.match(csv[0], /组合逐日走势.*2026-04-17/); assert.match(csv[1], /税后估值/);
  assert.doesNotMatch(csv[1], scoreUi);
});

test('failed freshness checks retain dated simulation results and name the missing update in page and PDF', async () => {
  const f = longHistoryUiFixture(), originalFetch = f.context.fetch;
  await f.action('run'); await f.action('export-pdf');
  const original = f.reports.at(-1).result;
  f.context.fetch = async url => url === 'data/portfolio/catalog.js' ? { ok: false, status: 503 } : originalFetch(url);
  await f.action('run'); await f.action('export-pdf');
  const current = f.reports.at(-1).result;
  assert.equal(current.value, original.value); assert.equal(current.end, original.end);
  assert.equal(current.catalogRefresh.available, false); assert.match(current.catalogRefresh.missing, /未能确认最新行情.*503/);
  const html = f.ui.view(f.helpers), pdfText = textOf(Pdf.layout(f.reports.at(-1), measure));
  for (const text of [html, pdfText]) { assert.match(text, /本次模拟使用已保存的历史数据/); assert.doesNotMatch(text, scoreUi); }
  assert.equal(current.timing, undefined);
});

test('ordinary account exports include the result and holdings', async () => {
  const f = accountUiFixture(); await f.action('run'); const before = f.downloads.length;
  await f.action('export-result'); assert.equal(f.downloads.length, before + 1); assert.match(f.downloads.at(-1)[0], /组合逐日走势/);
  await f.resultTab('holdings'); await f.action('export-holdings'); assert.equal(f.downloads.length, before + 2); assert.match(f.downloads.at(-1)[0], /持仓收益明细/);
});

test('a new history download failure preserves account facts and blocks export until a successful rerun', async () => {
  const f = longHistoryUiFixture(), originalFetch = f.context.fetch;
  await f.action('run'); await f.action('export-pdf'); const count = f.downloads.length;
  f.input.catalog.assets[0].sha256 = 'updated-content';
  f.context.fetch = async url => url === f.input.catalog.assets[0].historyUrl ? { ok: false, status: 503 } : originalFetch(url);
  await f.action('run');
  const html = f.ui.view(f.helpers);
  assert.match(html, /本次行情更新失败：两倍测试ETF：历史文件请求失败（503）/);
  assert.match(html, /data-portfolio-plot/); assert.doesNotMatch(html, scoreUi);
  await f.action('export-pdf'); assert.equal(f.downloads.length, count);
  assert.match(f.notices.at(-1), /PDF 导出失败/);
  f.context.fetch = originalFetch;
  await f.action('run'); await f.action('export-pdf');
  assert.equal(f.reports.at(-1).result.catalogRefresh.available, true); assert.equal(f.reports.at(-1).result.timing, undefined);
});

test('running with a cleared or saved blank allocation fills zero and preserves the 40% cash budget', async () => {
  for (const mode of ['weight', 'amount', 'saved']) {
    const f = uiFixture(input => {
      input.config.monthly = 0;
      input.config.positions.forEach((p, i) => { p.weight = i < 2 ? 30 : mode === 'saved' ? null : 0; });
    });
    const id = f.input.config.positions[2].id;
    if (mode !== 'saved') f.ui.handleInput({ id: '', value: '', validity: { badInput: false },
      dataset: mode === 'amount' ? { portfolioAmount: id } : { portfolioWeight: id } });
    await f.action('run');
    await f.action('tab', { value: 'holdings' });
    const html = f.ui.view(f.helpers);
    assert.doesNotMatch(html, /请修正无效权重|每项权重须/);
    assert.ok(html.includes('value="0" data-portfolio-weight="' + id + '"'));
    await f.action('export-pdf');
    assert.equal(f.reports.length, 1, mode);
    assert.equal(f.reports[0].result.config.positions[2].weight, 0);
    assert.equal(f.reports[0].result.cashWeight, 40);
    assert.equal(f.reports[0].result.holdings.length, 2);
  }
});

test('blank allocation defaults never hide malformed, negative or excessive weights', async () => {
  for (const [value, badInput, message] of [['', true, /每项权重须/], ['-1', false, /每项权重须/],
    ['101', false, /每项权重须/], ['80', false, /权重合计超过100/]]) {
    const f = uiFixture();
    f.ui.handleInput({ id: '', value, validity: { badInput }, dataset: { portfolioWeight: f.input.config.positions[2].id } });
    await f.action('run');
    assert.match(f.ui.view(f.helpers), message);
  }
});

const summaryOf = html => html.match(/<section class="portfolio-result-summary"[^>]*>([\s\S]*?)<\/section>/)[1];

test('one deposit with staggered purchases shows the account outcome and one headline return', async () => {
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, initialMethod: 'tranche_12', tax: { ...P.taxConfig(), liquidate: true } }));
  await f.action('run');
  const r = P.simulate(f.input), summary = summaryOf(f.ui.view(f.helpers));
  assert.equal(r.deposits, 1);
  assert.ok(r.plan.initial.length > 1);
  assert.deepEqual([...summary.matchAll(/<h2>([^<]+)<\/h2>/g)].map(m => m[1]),
    ['总投入本金', '组合年化收益', '清仓盈亏', '最大回撤']);
  assert.ok(summary.includes('总投入本金</h2><p class="portfolio-summary-value">100000 元</p>'));
  assert.ok(summary.includes('清仓盈亏</h2><p class="portfolio-summary-value">+' + r.profit));
  assert.match(await f.resultTab('holdings'), /清仓后现金/);
  assert.ok(summary.includes('组合年化收益</h2><p class="portfolio-summary-value">' + r.annualReturn));
  assert.doesNotMatch(summary, /XIRR|累计投入|浮盈预留税/);
  const periods = await f.resultTab('periods');
  assert.doesNotMatch(periods, /XIRR/, 'one deposit: XIRR equals the portfolio return and is not repeated');
  assert.match(periods, /累计投入 \/ 元/);
});

test('funding XIRR stays annualized beside portfolio returns in both display modes and exports', async () => {
  const f = uiFixture();
  await f.action('run');
  const expected = P.simulate(f.input);
  const annual = summaryOf(f.ui.view(f.helpers));
  // Initial 100,000 plus 24 actual monthly deposits of 3,000.
  assert.ok(annual.includes('总投入本金</h2><p class="portfolio-summary-value">172000 元</p>'));
  const headings = html => [...html.matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map(m => m[1]);
  assert.deepEqual(headings(annual).slice(1, 3), ['组合年化收益', '资金年化 XIRR'], 'XIRR is a metric of its own beside the portfolio return');
  assert.ok(annual.includes('资金年化 XIRR</h2><p class="portfolio-summary-value">' + expected.xirr + '</p>'));
  assert.doesNotMatch(annual, /<details/);
  assert.ok(annual.includes('组合年化收益</h2><p class="portfolio-summary-value">' + expected.annualReturn));
  assert.notEqual(expected.xirr, expected.annualReturn, 'different contribution dates change XIRR without changing the portfolio’s return basis');
  f.helpers.annual = false;
  const cumulative = summaryOf(f.ui.view(f.helpers));
  assert.deepEqual(headings(cumulative).slice(1, 3), ['组合累计收益', '资金年化 XIRR']);
  assert.ok(cumulative.includes('资金年化 XIRR</h2><p class="portfolio-summary-value">' + expected.xirr + '</p>'));
  assert.ok(cumulative.includes('组合累计收益</h2><p class="portfolio-summary-value">' + expected.totalReturn));
  assert.doesNotMatch(cumulative, /资金累计|组合年化收益|累计投入/);
  const periods = await f.resultTab('periods');
  assert.doesNotMatch(periods, /<td>资金年化 XIRR<\/td>/, 'XIRR has no row of its own');
  const returnRow = periods.split('<td>组合累计收益')[1].split('</tr>')[0];
  const windows = P.simulateWindows(f.input, expected.end);
  assert.ok(windows.some(w => !w.error && w.deposits > 1), 'the fixture adds money inside a snapshot window');
  for (const [cell, w] of returnRow.split('<td class="num">').slice(1).map((cell, i) => [cell, windows[i]])) {
    if (w.error || w.deposits <= 1) assert.doesNotMatch(cell, /XIRR/, '近' + w.years + '年 has one deposit');
    else assert.ok(cell.includes(String(w.totalReturn) + '<span class="sub">XIRR ' + (Number.isFinite(w.xirr) ? String(w.xirr) : w.xirrMissing) + '</span>'), '近' + w.years + '年');
  }
  await f.resultTab('chart');
  await f.action('export-result');
  assert.match(f.downloads[0][1], /组合累计收益%（现金流中性）/);
  assert.match(f.downloads[0][1], /全区间资金年化XIRR%/);
  assert.ok(f.downloads[0][1].includes(String(expected.xirr)));
  await f.action('export-pdf');
  const document = Pdf.layout(f.reports[0], measure), text = textOf(document);
  assert.ok(text.indexOf('资金年化 XIRR') < text.indexOf('组合年化收益'));
  assert.equal(f.reports[0].result.xirr, expected.xirr);
  assert.match(text, /资金年化 XIRR 使用实际投入日期与金额/);
});

test('short periods explain unavailable funding XIRR and snapshots retain exact benchmark failures', async () => {
  const short = uiFixture(input => Object.assign(input.config, { years: 'custom', start: '2025-08-01', end: '2026-01-08' }));
  await short.action('run');
  const html = short.ui.view(short.helpers);
  const summary = summaryOf(html);
  assert.match(summary, /组合区间收益[\s\S]*不足一年/);
  assert.doesNotMatch(summary, /资金年化 XIRR|组合年化收益/);
  const r = P.simulate(short.input);
  assert.ok(summary.includes(String(r.totalReturn)));
  await short.action('export-pdf');
  assert.match(textOf(Pdf.layout(short.reports[0], measure)), /模拟不足一年，不外推资金年化/);
  const missing = uiFixture(input => {
    const benchmarkId = input.catalog.assets[0].id;
    input.config.positions = [{ id: input.catalog.assets[1].id, weight: 100 }];
    Object.assign(input.config, { years: 'custom', start: '2025-08-01', end: '2026-01-08', benchmarkId });
    const history = input.histories[benchmarkId];
    history.series = history.series.filter(([day]) => day >= '2025-07-01'); history.first = history.series[0][0];
  });
  await missing.action('run');
  const missingHtml = await missing.resultTab('periods');
  assert.match(missingHtml, /近1年对照：对照标的的历史不覆盖组合区间/);
  assert.doesNotMatch(missingHtml, />无覆盖</);
});

test('changed settings are resimulated before export; failures never download old results', async () => {
  const f = uiFixture();
  await f.action('run');
  f.monthly(6500);
  await f.action('export-pdf');
  assert.equal(f.reports.length, 1);
  assert.equal(f.reports[0].result.config.monthly, 6500);
  assert.ok(f.reports[0].result.contributed > 100000 + 24 * 6000);
  assert.equal(f.downloads[0][2], 'application/pdf');
  assert.match(f.renderStates.find(s => s.includes('正在生成模拟报告')), /portfolio-export-pdf" disabled/);
  f.monthly(1e11);
  await f.action('export-pdf');
  assert.equal(f.downloads.length, 1);
  assert.match(f.notices.at(-1), /PDF 导出失败/);
});

test('editing during generation leaves the report frozen and duplicate exports suppressed', async () => {
  const f = uiFixture();
  await f.action('run');
  let release;
  f.context.window.ChanghengPortfolioPdf.create = report => { f.reports.push(report); return new Promise(resolve => { release = resolve; }); };
  const pending = f.action('export-pdf');
  await f.action('export-pdf');
  assert.equal(f.reports.length, 1);
  f.monthly(7000);
  release(new Blob(['PDF'])); await pending;
  assert.equal(f.reports[0].result.config.monthly, 3000);
  assert.equal(f.downloads.length, 1);
  assert.match(f.ui.view(f.helpers), /上次模拟结果/);
});

test('editing during the export rerun stops the download instead of silently exporting different settings', async () => {
  const f = uiFixture();
  await f.action('run');
  f.monthly(6500);
  const pending = f.action('export-pdf');
  f.monthly(7000);
  await pending;
  assert.equal(f.downloads.length, 0);
  assert.match(f.notices.at(-1), /参数在模拟期间发生改动/);
  await f.action('export-pdf');
  assert.equal(f.downloads.length, 1);
  assert.equal(f.reports[0].result.config.monthly, 7000);
});

test('USD settings, tax reserve, PDF and CSV keep the same result currency after draft edits', async () => {
  const f = uiFixture(input => {
    input.config.currency = 'USD';
    input.config.tax = { ...P.taxConfig(), usCapitalGains: 20, usDividend: 20 };
    input.catalog.assets.forEach(a => { a.currency = 'USD'; a.market = 'us'; });
    Object.values(input.histories).forEach(h => {
      h.currency = 'USD';
      h.dividendEvidence = { status: 'recorded', first: h.first, through: h.asOf, fractions: {} };
    });
  });
  assert.match(f.ui.view(f.helpers), /投入与计价币种：美元 USD/);
  await f.action('tab', { value: 'holdings' });
  assert.doesNotMatch(f.ui.view(f.helpers), /id="portfolio-(?:initial|monthly)"/);
  assert.match(f.ui.view(f.helpers), /data-portfolio-amount="us:TWO"[^<]*><span>USD<\/span>/);
  await f.action('run');
  const html = await f.resultTab('holdings'), expected = P.simulate(f.input);
  assert.ok(expected.taxReserve > 0);
  assert.match(html, /期末税后估值/); assert.match(html, /浮盈预留税/);
  assert.doesNotMatch(html, /浮盈未征税|期末市值 \/ 元/);
  assert.match(f.ui.view(f.helpers), /税后估值 \/ USD/);
  await f.action('export-pdf');
  const report = f.reports[0], text = textOf(Pdf.layout(report, measure));
  assert.equal(report.result.currency, 'USD');
  assert.equal(report.result.taxReserve, expected.taxReserve);
  assert.match(text, /初始投入 \/ USD/); assert.match(text, /浮盈预留税 \/ USD/);
  assert.match(text, /税后估值与持仓本金 \/ 美元/);
  assert.doesNotMatch(text, /人民币现金|\/ 元|NaN|undefined/);
  await f.action('tab', { value: 'settings' });
  await f.action('select', { field: 'currency', value: 'CNY' });
  assert.match(f.ui.view(f.helpers), /投入与计价币种：人民币 CNY/);
  await f.action('tab', { value: 'results' });
  const stale = f.ui.view(f.helpers);
  assert.match(stale, /上次模拟结果/);
  assert.match(stale, /税后估值 \/ USD/);
  await f.resultTab('chart'); await f.action('export-result');
  const curveCsv = f.downloads.at(-1)[1];
  assert.match(curveCsv, /税后估值USD/); assert.match(curveCsv, /当前浮盈预留税USD/);
  assert.doesNotMatch(curveCsv.split('\n')[0], /CNY/);
  await f.resultTab('holdings'); await f.action('export-holdings');
  const holdingsCsv = f.downloads.at(-1)[1];
  assert.match(holdingsCsv, /当前浮盈预留税USD/); assert.match(holdingsCsv, /cash:USD/);
  assert.doesNotMatch(holdingsCsv.split('\n')[0], /CNY/);
  await f.action('save');
  assert.equal(JSON.parse(f.downloads.at(-1)[1]).currency, 'CNY');
  await f.action('select', { field: 'currency', value: 'USD' });
  await f.action('save');
  assert.equal(JSON.parse(f.downloads.at(-1)[1]).currency, 'USD');
});

test('scenarios are saved, listed, compared, loaded and deleted without touching one another', async () => {
  const compared = [];
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }),
    { ...P, simulateScenarios(input, list) { const run = P.simulateScenarios(input, list); compared.push({ run, input, list }); return run; } });
  const modals = [], view = () => f.ui.view(f.helpers);
  Object.assign(f.helpers, { openModal: html => modals.push(html), modalTitle: title => '<h2>' + title + '</h2>' });
  const rename = value => f.ui.handleInput({ id: 'portfolio-scenario-name', value, dataset: { portfolioField: 'scenario-name' } });
  await f.action('tab', { value: 'scenarios' });
  let html = view();
  assert.ok(html.includes('还没有保存方案') && html.includes('value="方案A"') && html.includes('0 / 8'));
  assert.match(html, /<button data-action="portfolio-run" disabled>开始对比<\/button>/);
  await f.action('scenario-save');
  await f.action('select', { field: 'rebalance', value: 'year' });
  rename(' 每年再平衡 ');
  await f.action('scenario-save');
  html = view();
  assert.ok(html.includes('2 / 8') && html.includes('<strong>方案A</strong>') && html.includes('<strong>每年再平衡</strong>'));
  assert.ok(html.includes('一次性投入 · 不再平衡') && html.includes('一次性投入 · 每年再平衡') && html.includes('TWO 47.12% · TEST 42.88% · 现金 10%'));
  assert.ok(html.includes('value="方案B"'), 'the next free name is offered');
  rename('方案A'); await f.action('scenario-save');
  assert.match(f.notices.at(-1), /已有同名方案/); assert.ok(view().includes('2 / 8'));
  await f.action('run');
  const { run, input, list } = compared.at(-1);
  html = view();
  assert.equal(list.length, 2);
  for (const [i, row] of run.scenarios.entries()) {
    assert.equal(row.result.value, P.simulate({ ...input, config: { ...list[i].config, ...run.config, benchmarkId: '' } }).value);
    assert.ok(html.includes('data-comparison-line="' + row.id + '"') && html.includes('<td class="num">' + String(row.result.value) + '</td>'), row.label);
  }
  assert.notEqual(run.scenarios[0].result.value, run.scenarios[1].result.value);
  assert.ok(html.includes('共同历史') && html.includes('区间与币种取当前设置'));
  assert.doesNotMatch(html, /各方案实际区间不同|NaN|undefined/);
  await f.action('scenario-metric', { value: 'drawdown' });
  assert.match(view(), /data-action="portfolio-scenario-metric" data-value="drawdown" aria-pressed="true"/);
  await f.action('scenario-toggle', { value: run.scenarios[0].id });
  assert.ok(!view().includes('data-comparison-line="' + run.scenarios[0].id + '"') && view().includes('data-comparison-line="' + run.scenarios[1].id + '"'));
  await f.action('scenario-export');
  assert.match(f.downloads.at(-1)[0], /方案对比/); assert.equal(f.downloads.at(-1)[1].split(/\r?\n/).length, 3);
  await f.action('scenario-load', { value: list[0].id });
  assert.ok(modals.at(-1).includes('载入方案“方案A”') && modals.at(-1).includes('data-action="portfolio-scenario-load-confirm"'));
  await f.action('save'); assert.equal(JSON.parse(f.downloads.at(-1)[1]).rebalance, 'year', 'nothing changes before confirmation');
  await f.action('scenario-load-confirm', { value: list[0].id });
  await f.action('save'); assert.equal(JSON.parse(f.downloads.at(-1)[1]).rebalance, 'none');
  assert.doesNotMatch(view(), /方案或区间已改动/, 'loading a scenario changes neither the list nor the window');
  await f.action('select', { field: 'years', value: '1' });
  assert.ok(view().includes('方案或区间已改动，当前显示上次对比结果。'));
  await f.action('scenario-delete', { value: list[1].id });
  assert.ok(modals.at(-1).includes('删除方案“每年再平衡”') && view().includes('2 / 8'));
  await f.action('scenario-delete-confirm', { value: list[1].id });
  // The last comparison stays on screen as a stale result; only the saved list loses the entry.
  const saved = view().split('portfolio-compare-context')[0];
  assert.ok(saved.includes('1 / 8') && saved.includes('<strong>方案A</strong>') && !saved.includes('<strong>每年再平衡</strong>'));
  assert.ok(view().includes('方案或区间已改动，当前显示上次对比结果。'));
});

test('a scenario with a younger asset keeps its own dates and the comparison says so', async () => {
  let first = '';
  const f = uiFixture(input => {
    Object.assign(input.config, { monthly: 0, rebalance: 'none' });
    const young = input.histories['stock:TEST']; young.series = young.series.slice(100); first = young.first = young.series[0][0];
    input.catalog.assets.find(a => a.id === 'stock:TEST').first = first;
  });
  const weight = (id, value) => f.ui.handleInput({ value: String(value), dataset: { portfolioWeight: id } });
  await f.action('tab', { value: 'scenarios' });
  weight('stock:TEST', 0); await f.action('scenario-save');
  weight('us:TWO', 0); weight('stock:TEST', 50); await f.action('scenario-save');
  await f.action('run');
  const html = f.ui.view(f.helpers);
  assert.ok(html.includes('各方案实际区间不同，收益不能直接比较。'));
  assert.ok(html.includes('<span class="portfolio-compare-period">' + first + ' 至 2026-01-08</span>'));
  assert.equal(html.split('portfolio-compare-period').length - 1, 1, 'only the row that differs carries its dates');
});

test('the start-date test reruns every monthly start and reports the spread as counts', async () => {
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }));
  const view = () => f.ui.view(f.helpers);
  await f.action('tab', { value: 'rolling' });
  let html = view();
  assert.match(html, /data-action="portfolio-rolling-years" data-value="5" aria-pressed="true"/);
  assert.match(html, /data-action="portfolio-run" ?>开始检验</);
  await f.action('rolling-years', { value: '1' });
  await f.action('run');
  html = view();
  await f.action('save');
  const config = JSON.parse(f.downloads.at(-1)[1]); delete config.schemaVersion;
  const input = { catalog: f.input.catalog, histories: f.input.histories, config };
  const calendar = P.rollingStarts(input, 1), s = P.rollingSummary(calendar.starts.map(start => P.rollingWindow(input, start, 1)));
  assert.equal(calendar.starts.length, 13); assert.equal(s.count, 13);
  assert.ok(html.includes('13 个') && html.includes('相邻起点的区间大部分重叠，不是 13 次独立检验。'));
  for (const value of [s.annual.min, s.annual.q1, s.annual.median, s.annual.q3, s.annual.max, s.drawdown.worst, s.drawdown.median]) assert.ok(html.includes('>' + String(value) + '<'), String(value));
  assert.ok(html.includes('胜过对照 TWO') && html.includes(s.beatBenchmark.wins + ' / ' + s.beatBenchmark.of) && html.includes(s.losses + ' / 13'));
  assert.doesNotMatch(html, /胜过一次性投入|data-rolling-line="lumpSum"|NaN|undefined/);
  assert.ok(html.includes('data-rolling-line="setup"') && html.includes('data-rolling-line="benchmark"'));
  for (const title of ['最差5个起点', '最好5个起点']) assert.equal(html.split('<h2>' + title + '</h2>')[1].split('</section>')[0].split('<tr><td>').length - 1, 5, title);
  assert.ok(html.includes('<tr><td>' + s.worst[0].start + '</td>') && html.includes('<tr><td>' + s.best[0].start + '</td>'));
  await f.action('rolling-export');
  assert.match(f.downloads.at(-1)[0], /起点检验/); assert.equal(f.downloads.at(-1)[1].split(/\r?\n/).length, 14);
  await f.action('rolling-years', { value: '3' });
  assert.ok(view().includes('设置或持有期已改动，当前显示上次检验结果。'));
  await f.action('run');
  html = view();
  assert.ok(html.includes('共同历史不足 3 年，没有可检验的起点。') && html.includes('不是 13 次独立检验'), 'a failed test keeps the previous result');
  await f.action('rolling-years', { value: '7' });
  assert.match(view(), /data-action="portfolio-rolling-years" data-value="3" aria-pressed="true"/, 'an unsupported period is ignored');
});

test('a principal strategy other than lump sum is also compared with lump sum at every start', async () => {
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none', initialMethod: 'tranche_6', benchmarkId: '' }));
  await f.action('tab', { value: 'rolling' }); await f.action('rolling-years', { value: '1' }); await f.action('run');
  const html = f.ui.view(f.helpers);
  assert.ok(html.includes('胜过一次性投入') && html.includes('data-rolling-line="lumpSum"'));
  assert.doesNotMatch(html, /胜过对照|data-rolling-line="benchmark"/);
});

test('stopping a start-date test leaves no progress and no partial result', async () => {
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }));
  await f.action('tab', { value: 'rolling' }); await f.action('rolling-years', { value: '1' });
  const pending = f.action('run');
  assert.ok(f.ui.view(f.helpers).includes('data-action="portfolio-rolling-stop"'));
  await f.action('rolling-stop'); await pending;
  assert.doesNotMatch(f.ui.view(f.helpers), /已完成|正在读取|portfolio-rolling-stop|独立检验/);
  await f.action('run');
  assert.ok(f.ui.view(f.helpers).includes('独立检验'), 'a later run still works');
});

test('production entrypoint loads the account model, PDF and simulator', () => {
  const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
  const assets = [...html.matchAll(/src="assets\/(portfolio[^"?]*)/g)].map(match => match[1]);
  assert.deepEqual(assets, ['portfolio-opportunity.js', 'portfolio-systematic.js', 'portfolio-model.js', 'portfolio-pdf.js', 'portfolio-comparison.js', 'portfolio-scenarios.js', 'portfolio-rolling.js', 'portfolio-search.js', 'portfolio.js']);
});


test('retired saved entry methods retain allocations and require an explicit replacement before simulation', async () => {
  for (const method of ['entry_option', 'entry_volatility', 'entry_breadth', 'entry_composite']) {
    const f = uiFixture(input => { input.config.initialMethod = method; });
    const fetches = [], originalFetch = f.context.fetch;
    f.context.fetch = async (url, options) => { fetches.push(url); return originalFetch(url, options); };
    let html = f.ui.view(f.helpers);
    assert.match(html, /本金投入方式：已撤回，请重新选择/);
    assert.match(html, /未证明优于一次性投入，请重新选择本金投入方式/);
    assert.doesNotMatch(html, /data-value="entry_/);
    await f.action('run'); await f.action('export-pdf');
    assert.equal(fetches.length, 0); assert.equal(f.reports.length, 0);
    assert.match(f.ui.view(f.helpers), /原研究投入方式已撤回/);
    await f.action('select', { field: 'initialMethod', value: 'tranche_6' });
    await f.action('run'); await f.action('export-pdf');
    const result = f.reports.at(-1).result;
    assert.equal(result.config.initialMethod, 'tranche_6');
    assert.deepEqual(result.config.positions, f.input.config.positions);
    assert.equal(result.config.initial, f.input.config.initial);
    assert.equal(result.config.monthly, f.input.config.monthly);
    assert.equal(result.entryOpportunity, undefined);
    assert.equal(result.entryPlan, undefined);
    assert.equal(fetches.some(url => url.includes('entry-context')), false);
    html = f.ui.view(f.helpers);
    assert.doesNotMatch(html, /综合加仓分数|回撤与期权恐慌|历史研究分数|data-value="entry_/);
  }
});

test('only a confirmed clear removes the draft holdings; cancel preserves the allocation and the last run', async () => {
  const f = uiFixture(), dialog = clearDialog(f);
  await f.action('run');
  const oldSummary = summaryOf(f.ui.view(f.helpers));
  await f.action('tab', { value: 'holdings' });
  const before = f.ui.view(f.helpers);
  await f.action('clear');
  assert.match(dialog.text(), /清空我的组合/);
  assert.ok(dialog.text().includes('全部 ' + f.input.config.positions.length + ' 只标的'));
  dialog.cancel();
  assert.equal(f.ui.view(f.helpers), before);
  await f.action('clear'); dialog.confirm();
  assert.doesNotMatch(f.ui.view(f.helpers), /data-portfolio-weight=/);
  await f.action('tab', { value: 'results' });
  assert.equal(summaryOf(f.ui.view(f.helpers)), oldSummary);
});

test('importing a valid saved composition applies it immediately and keeps the prior result until rerun', async () => {
  const f = uiFixture();
  await f.action('run');
  const oldSummary = summaryOf(f.ui.view(f.helpers));
  await f.action('tab', { value: 'holdings' });
  const next = { ...f.input.config, schemaVersion: 1, positions: [{ id: 'us:TWO', weight: 30 }], initial: 80000 };
  const file = { name: '组合.json', size: 1000, text: async () => JSON.stringify(next) };
  await f.ui.handleChange({ id: 'portfolio-import', files: [file] });
  await f.action('save');
  const applied = JSON.parse(f.downloads.at(-1)[1]);
  assert.deepEqual(applied.positions, next.positions);
  assert.equal(applied.initial, next.initial);
  await f.action('tab', { value: 'results' });
  assert.equal(summaryOf(f.ui.view(f.helpers)), oldSummary);
  assert.match(f.ui.view(f.helpers), /上次模拟策略/);
});

test('retired imported methods fail explicitly without replacing the current allocation or method', async () => {
  const f = uiFixture();
  const imported = { schemaVersion: 1, ...f.input.config, initialMethod: 'entry_composite', initial: 999,
    positions: f.input.config.positions.map((p, i) => ({ ...p, weight: i === 0 ? 100 : 0 })) };
  const text = JSON.stringify(imported);
  await f.ui.handleChange({ id: 'portfolio-import', files: [{ size: text.length, text: async () => text }] });
  assert.match(f.ui.view(f.helpers), /配置导入失败：原研究投入方式已撤回/);
  await f.action('save');
  const retained = JSON.parse(f.downloads.at(-1)[1]);
  assert.deepEqual(retained.positions, f.input.config.positions);
  assert.equal(retained.initial, f.input.config.initial);
  assert.notEqual(retained.initialMethod, 'entry_composite');
});

function comparisonUiFixture() {
  const comparisons = [], singleRuns = [], fetches = [];
  const model = { ...P,
    simulate(input) { const result = P.simulate(input); singleRuns.push(result); return result; },
    simulateStrategies(...args) { const result = P.simulateStrategies(...args); comparisons.push(result); return result; }
  };
  const f = uiFixture(input => {
    Object.assign(input.config, { currency: 'USD', initialMethod: 'lump_sum', monthly: 0, rebalance: 'none', transactionFee: 0,
      years: 'custom', start: '2025-06-03', end: '2026-01-08', benchmarkId: '', tax: P.taxConfig() });
    for (const [i, id] of ['us:USD', 'us:TQQQ'].entries()) {
      const asset = input.catalog.assets[i], old = asset.id, history = input.histories[old];
      Object.assign(asset, { id, code: id.slice(3), name: id.slice(3), kind: 'etf', currency: 'USD' });
      Object.assign(history, { id, currency: 'USD' }); delete input.histories[old]; input.histories[id] = history;
      input.config.positions[i] = { id, weight: 30 };
    }
    for (const [id, basis] of [['us:QQQ', 'us:TQQQ'], ['us:SOXX', 'us:USD']]) {
      const asset = input.catalog.assets.find(a => a.id === basis), history = input.histories[basis];
      input.catalog.assets.push({ ...asset, id, code: id.slice(3), name: id.slice(3), historyUrl: 'data/portfolio/etf/' + id.slice(3) + '.json' });
      input.histories[id] = { ...history, id };
    }
  }, model);
  const series = f.input.histories['us:TQQQ'].series.map(([day]) => [day, 18, 21]);
  const context = { schemaVersion: 1, status: 'available', first: series[0][0], asOf: series.at(-1)[0], series,
    sources: Object.fromEntries(['VIX', 'VIX3M'].map(id => [id, {
      url: 'https://cdn.cboe.com/api/global/us_indices/daily_prices/' + id + '_History.csv',
      first: series[0][0], asOf: series.at(-1)[0], sha256: 'a'.repeat(64), retrievedAt: '2026-01-09T00:00:00Z'
    }])) };
  const fetch = f.context.fetch;
  f.context.fetch = async (url, options) => {
    fetches.push(url);
    if (url === 'data/portfolio/entry-context.json') return { ok: true, text: async () => JSON.stringify(context) };
    return fetch(url, options);
  };
  return { ...f, comparisons, singleRuns, fetches };
}

test('old 投入策略 links open 多策略对比, and an unknown tab leaves the workspace where it was', () => {
  const f = uiFixture();
  const selected = (html, id) => new RegExp('id="portfolio-tab-' + id + '"[^>]*aria-selected="true"').test(html);
  assert.ok(selected(f.ui.view(f.helpers), 'settings'));
  f.ui.selectTab('strategy');
  assert.ok(selected(f.ui.view(f.helpers), 'settings'));
  f.ui.selectTab('strategies');
  const html = f.ui.view(f.helpers);
  assert.ok(selected(html, 'strategies'));
  assert.match(html, /data-action="portfolio-compare-dimension"[^>]*>本金投入方式/);
});

test('advanced strategy comparison loads all rule evidence and displays independent funded results', async () => {
  const f = comparisonUiFixture();
  await f.action('tab', { value: 'strategies' });
  assert.match(f.ui.view(f.helpers), /开始对比/);
  await f.action('run');
  const compared = f.comparisons.at(-1);
  assert.equal(compared.error, undefined);
  assert.equal(compared.strategies.length, 13);
  assert.ok(compared.strategies.every(row => row.result && !row.error), JSON.stringify(compared.strategies.filter(row => row.error)));
  assert.ok(compared.strategies.every(row => row.id !== 'lump_sum'));
  for (const id of ['tranche_6', 'tranche_12', 'tranche_24']) assert.ok(compared.strategies.some(row => row.id === id), id);
  assert.ok(compared.strategies.every(row => row.result.config.initial === 100000 && row.result.config.monthly === 0));
  assert.ok(compared.strategies.every(row => row.result.start === '2025-06-03' && row.result.end === '2026-01-08'));
  const branch10 = compared.strategies.find(row => row.id === 'opportunity_discount_10');
  const branch20 = compared.strategies.find(row => row.id === 'opportunity_discount_20');
  assert.ok(Math.abs(branch10.result.curve[0].positionPrincipal - 54000) < 1e-7);
  assert.ok(Math.abs(branch20.result.curve[0].positionPrincipal - 48000) < 1e-7);
  const html = f.ui.view(f.helpers);
  for (const row of compared.strategies) assert.ok(html.includes(row.label), row.label);
  assert.doesNotMatch(html, /NaN|undefined|本次对比未完成/);
  const base = compared.baseline.result;
  assert.ok(base && compared.baseline.id === 'lump_sum');
  for (const heading of ['较一次性投入', '相对本金最深亏损', '年化波动', '收益回撤比']) assert.ok(html.includes('<th scope="col">' + heading + '</th>'), heading);
  assert.ok(html.indexOf('portfolio-compare-baseline') < html.indexOf(compared.strategies[0].label), 'the baseline row comes first');
  assert.match(html, /portfolio-compare-baseline[\s\S]*?<td class="num">基准<\/td>/);
  assert.ok(html.includes('一次性投入（基准）'), 'the chart legend names the baseline');
  assert.ok(html.includes('data-comparison-line="lump_sum"'));
  const gap = branch10.result.totalReturn - base.totalReturn;
  assert.ok(html.includes((gap > .005 ? '+' : '') + (Math.abs(gap) < .005 ? 0 : gap).toFixed(2) + ' 个百分点'));
  assert.ok(html.includes('不足一年'), 'a run under one year names the missing ratio');
  assert.ok(f.fetches.includes('data/portfolio/etf/QQQ.json'));
  assert.ok(f.fetches.includes('data/portfolio/etf/SOXX.json'));
  assert.equal(f.fetches.filter(url => url === 'data/portfolio/entry-context.json').length, 1);
  await f.action('compare-export');
  const exported = f.downloads.at(-1);
  assert.match(exported[0], /多策略对比/);
  assert.match(exported[1], /低位评分加仓·10%预留/);
  assert.match(exported[1], /低位评分加仓·20%预留/);
  assert.ok(exported[1].includes(String(branch10.result.value)));
  assert.ok(exported[1].includes(String(branch20.result.value)));
  const shortRow = exported[1].split(/\r?\n/).find(line => line.startsWith('"opportunity_discount_10",')).split('","');
  assert.equal(shortRow[8], '', 'a period under one year must not be exported as annualized return');
  assert.equal(Number(shortRow[9]), branch10.result.totalReturn);
  // The configuration JSON column contains `","` itself, so the appended columns are read from the end of each line.
  const lines = exported[1].split(/\r?\n/), tail = line => line.split('","').slice(-5).map(cell => cell.replace(/"$/, ''));
  assert.deepEqual(tail(lines[0]), ['年化波动%', '收益回撤比', '较一次性投入年化差（百分点）', '较一次性投入累计差（百分点）', '相对本金最深亏损%']);
  assert.ok(lines[1].startsWith('"lump_sum","一次性投入（基准）","已完成"'));
  const added = tail(lines.find(line => line.startsWith('"opportunity_discount_10",')));
  assert.equal(Number(added[0]), branch10.result.volatility);
  assert.equal(added[1], '', 'no ratio under one year'); assert.equal(added[2], '', 'no annualized difference under one year');
  assert.equal(Number(added[3]), branch10.result.totalReturn - base.totalReturn);
  assert.equal(Number(added[4]), P.principalRisk(branch10.result.curve).deepestLoss);
  await f.action('compare-toggle', { value: 'lump_sum' });
  assert.doesNotMatch(f.ui.view(f.helpers), /data-comparison-line="lump_sum"/);
});

test('comparison dates and controls leave the draft and single account intact; dirty comparisons persist until rerun', async () => {
  const f = comparisonUiFixture();
  await f.action('run'); await f.action('export-result');
  const singleCsv = f.downloads.at(-1)[1], singleRuns = f.singleRuns.length;
  await f.action('tab', { value: 'strategies' }); await f.action('run'); await f.action('compare-export');
  const oldComparisonCsv = f.downloads.at(-1)[1], comparisonRuns = f.comparisons.length;
  await f.action('save'); const before = JSON.parse(f.downloads.at(-1)[1]);
  await f.action('compare-tab', { value: 'states' });
  await f.ui.handleChange({ id: 'portfolio-compare-date', dataset: { portfolioField: 'compare-date' }, value: '2025-07-04' });
  assert.match(f.ui.view(f.helpers), /value="2025-07-04"/);
  await f.action('compare-prev'); assert.match(f.ui.view(f.helpers), /value="2025-07-03"/);
  await f.action('compare-next');
  await f.action('compare-export-states');
  assert.match(f.downloads.at(-1)[0], /2025-07-04/);
  assert.match(f.downloads.at(-1)[1], /2025-07-04/);
  assert.match(f.downloads.at(-1)[1], /"状态日期","策略观察日"/);
  await f.action('compare-tab', { value: 'performance' });
  await f.action('compare-toggle', { value: 'opportunity_discount_20' });
  await f.action('compare-metric', { value: 'drawdown' });
  await f.action('save');
  assert.deepEqual(JSON.parse(f.downloads.at(-1)[1]), before);
  assert.equal(f.comparisons.length, comparisonRuns);
  assert.equal(f.singleRuns.length, singleRuns);
  await f.action('tab', { value: 'results' }); await f.action('export-result');
  assert.equal(f.downloads.at(-1)[1], singleCsv, 'comparison must not replace the successful single-strategy ledger');
  await f.action('select', { field: 'initialMethod', value: 'cash_topup' });
  await f.action('tab', { value: 'strategies' });
  assert.doesNotMatch(f.ui.view(f.helpers), /参数已改动/);
  f.monthly(1234);
  assert.match(f.ui.view(f.helpers), /参数已改动/);
  await f.action('compare-export');
  assert.equal(f.downloads.at(-1)[1], oldComparisonCsv);
  await f.action('tab', { value: 'results' }); await f.action('run');
  await f.action('tab', { value: 'strategies' }); await f.action('compare-export');
  assert.equal(f.downloads.at(-1)[1], oldComparisonCsv, 'a fresh single simulation must not replace or recompute the comparison');
  await f.action('run');
  assert.equal(f.comparisons.length, comparisonRuns + 1);
  assert.ok(f.comparisons.at(-1).strategies.filter(row => row.result).every(row => row.result.config.monthly === 1234));
  assert.doesNotMatch(f.ui.view(f.helpers), /参数已改动/);
  await f.action('compare-export');
  const newComparisonCsv = f.downloads.at(-1)[1];
  assert.notEqual(newComparisonCsv, oldComparisonCsv);
  f.monthly(-1); await f.action('run'); await f.action('compare-export');
  assert.equal(f.downloads.at(-1)[1], newComparisonCsv, 'invalid shared settings must retain the previous comparison');
  assert.match(f.ui.view(f.helpers), /仍显示上次对比结果/);
});

test('a missing VIX source stays local to dependent comparison rows and does not hide other advanced strategies', async () => {
  const f = comparisonUiFixture(), fetch = f.context.fetch;
  f.context.fetch = async (url, options) => url === 'data/portfolio/entry-context.json' ? { ok: false, status: 503 } : fetch(url, options);
  await f.action('tab', { value: 'strategies' }); await f.action('run');
  const compared = f.comparisons.at(-1);
  assert.equal(compared.strategies.length, 13);
  for (const id of ['drawdown_ladder', 'ma200_hold', 'cash_topup', 'qqq_bear_confirm', 'relative_strength_rotation']) {
    const row = compared.strategies.find(row => row.id === id);
    assert.ok(row.result && !row.error, id + ': ' + row.error);
  }
  assert.match(compared.strategies.find(row => row.id === 'vix_panic_reentry').error, /VIX/);
  assert.ok(compared.missingSources.some(source => /VIX/.test(source.id) && /503/.test(source.error)));
  const html = f.ui.view(f.helpers);
  for (const row of compared.strategies) assert.ok(html.includes(row.label), row.label);
  assert.doesNotMatch(html, /本次对比未完成|NaN|undefined/);
  await f.action('compare-export');
  assert.match(f.downloads.at(-1)[1], /VIX/);
  assert.match(f.downloads.at(-1)[1], /回撤阶梯投入/);
});

test('an unavailable shared period renders every comparison failure and cannot replace an existing comparison', async () => {
  const f = comparisonUiFixture();
  const setEnd = value => f.ui.handleChange({ id: 'portfolio-end', dataset: { portfolioField: 'end' }, value });
  await setEnd('2026-02-01');
  await f.action('tab', { value: 'strategies' }); await f.action('run');
  const failed = f.comparisons.at(-1);
  assert.equal(failed.start, null); assert.equal(failed.end, null);
  assert.equal(failed.strategies.length, 13);
  assert.ok(failed.strategies.every(row => !row.result && /结束日超过共同历史末日/.test(row.error)));
  let html = f.ui.view(f.helpers);
  for (const row of failed.strategies) assert.ok(html.includes(row.label), row.label);
  assert.doesNotMatch(html, /RangeError|Invalid time|NaN|undefined/);
  await f.action('compare-tab', { value: 'states' });
  html = f.ui.view(f.helpers);
  for (const row of failed.strategies) assert.ok(html.includes(row.label), row.label);
  await setEnd('2026-01-08'); await f.action('run'); await f.action('compare-export');
  const successfulCsv = f.downloads.at(-1)[1];
  assert.ok(f.comparisons.at(-1).strategies.every(row => row.result));
  await setEnd('2026-02-01'); await f.action('run'); await f.action('compare-export');
  assert.equal(f.downloads.at(-1)[1], successfulCsv);
  assert.match(f.ui.view(f.helpers), /仍显示上次对比结果/);
  assert.match(f.ui.view(f.helpers), /结束日超过共同历史末日/);
});

test('多策略对比 adds a start-date stability column only on request, each row read against 一次性投入 at the same start', async () => {
  const calls = [], captured = [];
  const model = { ...P,
    rollingWindow(input, start, years, options) { calls.push({ config: input.config, start, years, options }); return P.rollingWindow(input, start, years, options); },
    rollingStability(windows) { const out = P.rollingStability(windows); captured.push({ windows, out }); return out; } };
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }), model);
  const view = () => f.ui.view(f.helpers);
  await f.action('tab', { value: 'strategies' });
  await f.action('run');
  let html = view();
  assert.ok(html.includes('data-action="portfolio-compare-stability"'));
  assert.doesNotMatch(html, /<th scope="col">起点稳定性/, 'no column until it is measured');
  await f.action('rolling-years', { value: '1' });
  await f.action('compare-stability');
  html = view();
  assert.match(html, /<th scope="col">起点稳定性<small>持有1年 · 年化<\/small><\/th>/);
  const { windows, out } = captured.at(-1), ids = Object.keys(windows);
  assert.equal(ids[0], 'lump_sum', '一次性投入 runs first');
  assert.ok(ids.length >= 3, 'every comparison row with a result: ' + ids.join(','));
  assert.ok(calls.every(c => c.options?.reference === false && c.config.benchmarkId === '' && c.years === 1));
  for (const id of ids) assert.ok(calls.some(c => c.config.initialMethod === id));
  const starts = P.rollingStarts({ ...f.input, config: calls[0].config }, 1).starts;
  assert.equal(calls.length, ids.length * starts.length);
  for (const id of ids) {
    const s = out[id], cell = html.split('data-stability="' + id + '"')[1].split('</td>')[0];
    assert.ok(cell.includes('中位 ' + String(s.annual.median)) && cell.includes('最差 ' + String(s.annual.min)), id);
    if (id === 'lump_sum') assert.ok(cell.includes('基准'));
    else assert.ok(cell.includes('胜过一次性投入 ' + s.beatLumpSum.wins + ' / ' + s.beatLumpSum.of), id);
  }
  assert.ok(html.includes('持有1年 · ' + starts.length + ' 个起点'));
  await f.action('compare-export');
  const csv = f.downloads.at(-1)[1].split(/\r?\n/);
  assert.ok(csv[0].endsWith(['起点稳定性持有年数', '起点个数', '起点中位年化%', '最差起点年化%', '胜过一次性投入起点数', '可比起点数'].map(v => '"' + v + '"').join(',')));
  const base = csv.find(line => line.startsWith('"lump_sum"')).split('","');
  assert.equal(base.at(-4), String(out.lump_sum.annual.median));
  await f.action('rolling-years', { value: '3' });
  assert.ok(view().includes('data-action="portfolio-compare-stability"'), 'a different period can be measured again');
  await f.action('run');
  assert.doesNotMatch(view(), /<th scope="col">起点稳定性/, 'a new comparison drops the old column');
});

test('多策略对比 compares ongoing methods against 每月定投 by money-weighted return and keeps the principal comparison', async () => {
  const dimensions = [], runs = [];
  const model = { ...P, simulateStrategies(...args) { dimensions.push(args[1]); const run = P.simulateStrategies(...args); runs.push(run); return run; } };
  const f = uiFixture(input => Object.assign(input.config, { rebalance: 'none' }), model);
  const view = () => f.ui.view(f.helpers);
  await f.action('tab', { value: 'strategies' });
  assert.match(view(), /data-action="portfolio-compare-dimension" data-value="initial" aria-pressed="true"/);
  await f.action('run');
  assert.deepEqual(dimensions, ['initial']);
  await f.action('compare-dimension', { value: 'contribution' });
  let html = view();
  assert.match(html, /data-value="contribution" aria-pressed="true"/);
  assert.match(html, /分别运行各持续投入方式，与每月定投对照/);
  assert.doesNotMatch(html, /portfolio-compare-table/, 'the principal result waits until that comparison is chosen again');
  await f.action('run');
  assert.deepEqual(dimensions, ['initial', 'contribution']);
  html = view();
  for (const heading of ['资金年化 XIRR', '较每月定投', '相对本金最深亏损', '最大回撤']) assert.ok(html.includes('<th scope="col">' + heading + '</th>'), heading);
  for (const hidden of ['年化波动', '收益回撤比']) assert.ok(!html.includes('<th scope="col">' + hidden + '</th>'), hidden);
  assert.doesNotMatch(html, /data-action="portfolio-compare-stability"|data-value="states"|role="tablist" aria-label="多策略对比分区"/);
  assert.match(html, /每月定投（基准）/);
  assert.match(html, /data-action="portfolio-compare-metric" data-value="amount" aria-pressed="true"/);
  assert.match(html, /data-value="principal"/); assert.doesNotMatch(html, /data-action="portfolio-compare-metric" data-value="return"/);
  const comparison = runs.at(-1), base = comparison.baseline.result, yearly = comparison.strategies.find(row => row.id === 'dca_year').result;
  assert.ok([base, ...comparison.strategies.map(row => row.result)].every(r => r.config.initialMethod === 'lump_sum' && r.config.monthly === 3000));
  // The same money paid in on other dates: only the money-weighted return can tell the two apart.
  assert.equal(yearly.contributed, base.contributed);
  const gap = yearly.xirr - base.xirr;
  assert.ok(Math.abs(gap) > .005, 'the fixture must separate the yearly timing');
  assert.ok(html.includes((gap > .005 ? '+' : '') + (Math.abs(gap) < .005 ? 0 : gap).toFixed(2) + ' 个百分点'));
  await f.action('compare-export');
  const lines = f.downloads.at(-1)[1].split(/\r?\n/), tail = line => line.split('","').slice(-3).map(cell => cell.replace(/"$/, ''));
  assert.deepEqual(tail(lines[0]), ['较每月定投资金年化差（百分点）', '较每月定投累计投入收益差（百分点）', '相对本金最深亏损%']);
  assert.ok(lines[1].startsWith('"dca_month","每月定投（基准）","已完成"'));
  assert.equal(Number(tail(lines.find(line => line.startsWith('"dca_year",')))[0]), gap);
  await f.action('compare-dimension', { value: 'initial' });
  html = view();
  assert.ok(html.includes('<th scope="col">较一次性投入</th>'), 'the principal comparison returns without rerunning');
  assert.equal(dimensions.length, 2);
  f.monthly(0);
  await f.action('compare-dimension', { value: 'contribution' }); await f.action('run');
  assert.match(view(), /每月追加预算为0，没有持续投入可比较。仍显示上次对比结果。/);
});

test('stopping the stability run leaves the comparison as it was', async () => {
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }));
  await f.action('tab', { value: 'strategies' }); await f.action('run'); await f.action('rolling-years', { value: '1' });
  const pending = f.action('compare-stability');
  assert.ok(f.ui.view(f.helpers).includes('data-action="portfolio-compare-stability-stop"'));
  await f.action('compare-stability-stop'); await pending;
  const html = f.ui.view(f.helpers);
  assert.doesNotMatch(html, /已完成 \d+ \/ \d+ 次模拟|portfolio-compare-stability-stop|<th scope="col">起点稳定性/);
  assert.ok(html.includes('data-action="portfolio-compare-stability"'));
});

test('the account chart, comparison chart and PDF chart label their value axis on round steps', async () => {
  const round = (labels, name) => {
    const values = labels.map(label => Number(label.replace(/[%万,]/g, '')));
    assert.ok(values.length >= 3, name + ' has ticks: ' + labels.join(' '));
    const step = values[1] - values[0];
    assert.ok([1, 2, 2.5, 5].includes(+(step / 10 ** Math.floor(Math.log10(step))).toFixed(6)), name + ' step ' + step + ' in ' + labels.join(' '));
    for (let i = 1; i < values.length; i++) assert.ok(Math.abs(values[i] - values[i - 1] - step) < 1e-6, name + ' even steps: ' + labels.join(' '));
    assert.ok(values.every(v => Math.abs(v / step - Math.round(v / step)) < 1e-6), name + ' on the step: ' + labels.join(' '));
  };
  const f = uiFixture();
  await f.action('run');
  for (const metric of ['return', 'drawdown', 'amount']) {
    await f.action('metric', { value: metric });
    const html = f.ui.view(f.helpers);
    round([...html.matchAll(/data-axis-tick="[^"]*"[^>]*>([^<]+)</g)].map(m => m[1]), 'account ' + metric);
  }
  await f.action('tab', { value: 'strategies' }); await f.action('run');
  round([...f.ui.view(f.helpers).matchAll(/data-axis-tick="[^"]*"[^>]*>([^<]+)</g)].map(m => m[1]), 'comparison');
  await f.action('tab', { value: 'results' }); await f.action('export-pdf');
  const ticks = Pdf.layout(f.reports.at(-1), measure).ops.filter(op => op.type === 'text' && op.axis), charts = [];
  // Each chart lists its ticks strictly from the top value down, so any value not below the last starts the next chart.
  const value = op => Number(op.value.replace(/[%万,]/g, ''));
  for (const op of ticks) { if (!charts.length || value(op) >= value(charts.at(-1).at(-1))) charts.push([]); charts.at(-1).push(op); }
  assert.ok(charts.length >= 2, 'PDF charts: ' + charts.length);
  charts.forEach((chart, i) => round(chart.map(op => op.value).reverse(), 'PDF chart ' + i));
});


test('the wheel zooms the account chart around the date under the pointer, pans sideways, and leaves the page alone at full range', async () => {
  const f = uiFixture();
  await f.action('run');
  const wheel = f.listeners.wheel?.[0];
  assert.ok(wheel, 'a wheel listener is registered'); assert.equal(wheel.options?.passive, false, 'it may cancel page scrolling');
  const range = () => { const html = f.ui.view(f.helpers); return ['from', 'to'].map(side => html.match(new RegExp('data-portfolio-field="chart-' + side + '"[^>]*value="([^"]+)"'))[1]); };
  const days = P.simulate(f.input).curve.map(p => p.day), index = day => days.indexOf(day);
  const plot = { getBoundingClientRect: () => ({ left: 0, width: 1000 }) };
  const send = (deltaY, clientX, deltaX = 0) => {
    const event = { deltaY, deltaX, deltaMode: 0, clientX, target: { closest: selector => selector === '[data-portfolio-plot]' ? plot : null }, prevented: false, preventDefault() { this.prevented = true; } };
    wheel.fn(event); return event;
  };
  const [first, last] = range();
  assert.deepEqual([first, last], [days[0], days.at(-1)]);
  assert.equal(send(100, 500).prevented, false, 'wheel down at full range scrolls the page');
  assert.deepEqual(range(), [first, last]);
  // Pointer at the left edge: the first visible date stays put while the span shrinks.
  assert.equal(send(-100, -50).prevented, true);
  let [from, to] = range();
  assert.equal(from, first); assert.ok(index(to) < days.length - 1 && index(to) > days.length * .6, 'zoomed in by about a fifth: ' + to);
  // Pointer at the right edge: the last visible date stays put.
  send(-100, 5000);
  const [from2, to2] = range();
  assert.equal(to2, to); assert.ok(index(from2) > index(from));
  // Sideways swipe pans without changing the span.
  const span = index(to2) - index(from2);
  send(0, 500, -200);
  const [from3, to3] = range();
  assert.ok(index(from3) < index(from2)); assert.equal(index(to3) - index(from3), span);
  // Zooming in stops at 20 trading days; zooming out returns to the whole run.
  for (let i = 0; i < 60; i++) send(-100, 500);
  const [a, b] = range(); assert.equal(index(b) - index(a), 20);
  assert.equal(send(-100, 500).prevented, true, 'still over the chart: the page does not jump');
  for (let i = 0; i < 80; i++) send(100, 500);
  assert.deepEqual(range(), [first, last]);
  assert.match(f.ui.view(f.helpers), /data-action="portfolio-chart-zoom" data-value="all"[^>]*aria-pressed="true"|aria-pressed="true"[^>]*data-value="all"/);
});


test('策略寻优 scores every rule and blend from every start and names the one that ranks well in both halves', async () => {
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }));
  const view = () => f.ui.view(f.helpers);
  await f.action('tab', { value: 'search' });
  assert.match(view(), /data-action="portfolio-run" ?>开始寻优</);
  await f.action('rolling-years', { value: '1' });
  await f.action('run');
  let html = view();
  await f.action('save');
  const config = JSON.parse(f.downloads.at(-1)[1]); delete config.schemaVersion;
  const input = { catalog: f.input.catalog, histories: f.input.histories, config };
  const ids = P.initialMethods.map(([id]) => id), names = Object.fromEntries(P.initialMethods), candidates = P.searchCandidates(ids), starts = P.rollingStarts(input, 1).starts;
  const evaluated = starts.map(start => P.searchEvaluate(P.searchWindow(start, ids.map(id => P.rollingPath(input, start, 1, id))), candidates));
  const label = c => c.legs.map(l => names[l.id] + (c.legs.length > 1 ? ' ' + Math.round(l.weight * 100) + '%' : '')).join(' + ');
  let pick = P.searchPick(P.searchSummary(evaluated, candidates), 'median');
  assert.ok(pick.ranked.length > 20 && pick.ranked.length < candidates.length, 'rules that cannot run here leave their blends out');
  assert.ok(html.includes(pick.ranked.length + ' 个方案') && html.includes(starts.length + ' 个起点'));
  const panel = html.split('class="portfolio-search-pick"')[1].split('</section>')[0];
  assert.ok(panel.includes('<strong>' + label(pick.robust) + '</strong>'), 'the both-halves pick is named');
  assert.ok(panel.includes(String(pick.robust.all.median)) && panel.includes('前半第 ' + pick.ranks[pick.robust.id].early) && panel.includes('后半第 ' + pick.ranks[pick.robust.id].late));
  assert.match(html, /无法模拟[\s\S]*TQQQ/, 'the rules that never ran say why');
  const rows = html.split('<tbody>')[1].split('</tbody>')[0].split('<tr').slice(1);
  const lumpRank = pick.ranks.lump_sum.all;
  assert.equal(rows.length, 20 + (lumpRank > 20 ? 1 : 0), 'twenty leaders, plus 一次性投入 when it is not among them');
  pick.ranked.slice(0, 20).forEach((r, i) => assert.ok(rows[i].includes(label(r)), 'row ' + (i + 1)));
  assert.ok(rows.some(row => row.includes('<th scope="row">一次性投入</th>')));
  await f.action('search-criterion', { value: 'worst' });
  pick = P.searchPick(P.searchSummary(evaluated, candidates), 'worst');
  assert.ok(view().split('<tbody>')[1].split('<tr')[1].includes(label(pick.ranked[0])), 'the order follows the chosen criterion');
  await f.action('search-export');
  const csv = f.downloads.at(-1);
  assert.match(csv[0], /策略寻优/);
  assert.equal(csv[1].trim().split(/\r?\n/).length, 1 + candidates.length, 'every candidate, ranked or not');
  await f.action('rolling-years', { value: '3' });
  assert.ok(view().includes('设置或持有期已改动，当前显示上次寻优结果。'));
});

test('stopping a search leaves no progress and no partial result', async () => {
  const f = uiFixture(input => Object.assign(input.config, { monthly: 0, rebalance: 'none' }));
  await f.action('tab', { value: 'search' }); await f.action('rolling-years', { value: '1' });
  const pending = f.action('run');
  assert.ok(f.ui.view(f.helpers).includes('data-action="portfolio-search-stop"'));
  await f.action('search-stop'); await pending;
  const html = f.ui.view(f.helpers);
  assert.doesNotMatch(html, /已完成 \d+ \/ \d+ 次模拟|portfolio-search-stop|portfolio-search-pick/);
});
