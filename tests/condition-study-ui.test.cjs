const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const M = require('../assets/model.js');
const C = require('../assets/condition-study-model.js');

function sessions(closes, start = '2001-01-02') {
  const day = new Date(start + 'T00:00:00Z');
  return closes.map(close => {
    while ([0, 6].includes(day.getUTCDay())) day.setUTCDate(day.getUTCDate() + 1);
    const row = [day.toISOString().slice(0, 10), close];
    day.setUTCDate(day.getUTCDate() + 1);
    return row;
  });
}
// A seeded random walk: realistic enough that the automatic match keeps some conditions and drops others.
function walk(n, seed, drift = .0003) {
  let s = seed >>> 0;
  const u = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) + .5) / 4294967296;
  let close = 100;
  return Array.from({ length:n }, (_, i) => {
    if (i) close *= Math.exp(drift + .012 * Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()));
    return Number(close.toFixed(2));
  });
}
// Cboe-style VIX closes on the same sessions, plus one session without a published close.
const vixFor = (series, skip = 40) => series.filter((_, i) => i !== skip).map(([date], i) => [date, Number((14 + 14 * Math.abs(Math.sin(i / 23)) + (i % 7)).toFixed(2))]);
const element = tag => ({ tag, className:'', textContent:'', children:[], append(...nodes) { this.children.push(...nodes); } });
const text = node => node.textContent || node.children.map(text).filter(Boolean).join(' ');
const pct = v => v == null ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + '%';
const short ={ dd252:'距252日高点', r21:'近21日', r5:'近5日', r1:'当日', ma200:'距200日线', vix:'VIX', vol21:'波动率', r3:'近3日', r63:'近63日' };

function fixture({ hash = '#condition-study', seed = 2, series = sessions(walk(2600, seed)), badIdentity = false, dividends = 'excluded', fail = false,
  vix = vixFor(series), vixMode = 'ok', highsMode = 'ok', slow = false, peerFail = false } = {}) {
  const assets = ['NDX', 'GSPC'].map(code => ({ id:'index:^' + code, code:'^' + code, kind:'index', currency:'USD', basis:'price_index' }));
  if (badIdentity) assets[0].basis = 'etf_price';
  let ticks = 0;
  const location = { hash }, listeners = {}, downloads = [], modals = [], renders = [], toasts = [], state = { fail, fetches:[] }, nodes = {}, paints = [];
  const vixRow = { id:'index:^VIX', code:'^VIX', basis:'implied_volatility_index', status:'available', first:vix[0][0], asOf:vix.at(-1)[0],
    historyUrl:'data/condition-study/0123456789abcdef-VIX.json', sha256:'0'.repeat(64), ...(vixMode === 'stale' ? { refreshMissing:'source timed out' } : {}) };
  const vixHistory = { schemaVersion:1, id:vixRow.id, basis:vixRow.basis, field:'CLOSE', closedSessionsOnly:true, first:vixRow.first, asOf:vixRow.asOf,
    series:vixMode === 'unordered' ? [...vix.slice(0, 5), vix[6], vix[5], ...vix.slice(7)] : vix };
  // Daily highs 0.6% above each close; "mismatch" publishes one close that disagrees with the index file.
  const highs = series.map(([date, close]) => [date, Number((close * 1.006).toFixed(2))]);
  const highCloses = series.map(([date, close], i) => [date, highsMode === 'mismatch' && i === series.length - 300 ? close + .01 : close]);
  // Files published before the hash moved to the front keep their name until their next new day.
  const highRows = ['NDX', 'GSPC'].map(code => ({ id:'index:^' + code, code:'^' + code, currency:'USD', basis:'price_index_high', status:'available',
    first:series[0][0], asOf:series.at(-1)[0], historyUrl:'data/drop-study/' + (code === 'NDX' ? '0123456789abcdef-NDX' : 'GSPC-0123456789abcdef') + '.json', sha256:'0'.repeat(64),
    ...(highsMode === 'stale' ? { refreshMissing:'source timed out' } : {}) }));
  async function fetch(url) {
    state.fetches.push(url);
    if (url.startsWith('data/condition-study/catalog.json'))
      return vixMode === 'down' ? { ok:false, status:503 } : { ok:true, json:async () => ({ schemaVersion:1, assets:[vixRow] }) };
    if (url === vixRow.historyUrl) return { ok:true, text:async () => JSON.stringify(vixHistory) };
    if (url.startsWith('data/drop-study/catalog.json'))
      return highsMode === 'down' ? { ok:false, status:503 } : { ok:true, json:async () => ({ schemaVersion:1, assets:highRows }) };
    const row = highRows.find(r => r.historyUrl === url);
    if (row) return { ok:true, text:async () => JSON.stringify({ schemaVersion:1, id:row.id, currency:'USD', basis:row.basis, dividends:'excluded',
      closedSessionsOnly:true, dateConvention:'exchange_local_date', field:'indicators.quote[0].high', first:row.first, asOf:row.asOf, series:highs, closes:highCloses }) };
    return { ok:false, status:404 };
  }
  const sources = { '#condition-vix-source':'data/condition-study/catalog.json?v=test', '#drop-high-source':'data/drop-study/catalog.json?v=test' };
  const context = {
    window:{ Changheng:M, ChanghengConditionStudyModel:C, ChanghengResearchHistory:{
      indexCatalog:async () => assets,
      // `peerFail`: only the S&P 500 file fails, so the Nasdaq-100 study runs without its other index.
      history:async row => { if (state.fail || (peerFail && row?.code === '^GSPC')) throw new Error('缺少日线 <503>'); return { dividends, series }; } } },
    document:{ addEventListener:(type, listener) => { listeners[type] = listener; }, createElement:element,
      querySelector:selector => sources[selector] ? { dataset:{ src:sources[selector] } } : nodes[selector] || null },
    // The card on the reference date's situations starts its run after the page has drawn; here only a test that waits for it lets it start.
    requestAnimationFrame:run => paints.push(run),
    // `slow`: a clock that moves on 30 ms each time it is read, so every slice of a run takes one step.
    ...(slow ? { Date:class extends Date { static now() { return ticks += 30; } } } : {}),
    location, URLSearchParams, setTimeout, fetch, innerWidth:1600, innerHeight:900, scrollX:0, scrollY:1000,
    history:{ replaceState:(_, __, next) => { location.hash = next; } } };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(require.resolve('../assets/condition-study.js'), 'utf8'), context);
  const ui = context.window.ChanghengConditionStudy;
  const H = { head:(_, title, desc) => '<h1>' + title + '</h1><p>' + desc + '</p>',
    menu:(id, label, choices, value) => '<div id="' + id + '">' + label + '：' + choices.find(x => x[0] === value)?.[1] + '</div>',
    render:() => renders.push(ui.view(H)), openModal:html => modals.push(html), modalTitle:(title, subtitle) => '<h2>' + title + '</h2><p>' + subtitle + '</p>',
    download:(...args) => downloads.push(args), toast:message => toasts.push(message) };
  // Each control is found by the attribute the page listens for.
  function press(selector, target) { listeners.click({ target:{ closest:s => s === selector ? target : null } }); }
  const click = (kind, value) => kind === 'event' ? press('[data-cs-event]', { dataset:{ csEvent:value } }) : press('[data-cs-action]', { dataset:{ csAction:value }, disabled:false });
  const chip = (h, disabled = false) => press('[data-cs-horizon]', { dataset:{ csHorizon:String(h) }, disabled });
  const choice = (id, value) => press('[data-cs-choice]', { dataset:{ csChoice:id, value } });
  const spacing = gap => press('[data-cs-gap]', { dataset:{ csGap:String(gap) } });
  function toggle(id, checked) { listeners.change({ target:{ dataset:{ csToggle:id }, checked } }); }
  // Typed values apply on the next timer tick, after focus has moved on.
  async function enter(id, side, value) {
    const input = { dataset:{ csMetric:id, csBound:side }, value, error:'', setCustomValidity(v) { this.error = v; }, reportValidity() { return !this.error; } };
    listeners.change({ target:input });
    await settle();
    return input;
  }
  async function param(key, value) {
    const input = { dataset:{ csParam:key }, value, error:'', setCustomValidity(v) { this.error = v; }, reportValidity() { return !this.error; } };
    listeners.change({ target:input });
    await settle();
    return input;
  }
  async function setDate(value) {
    listeners.change({ target:{ id:'cs-ref', value, dataset:{} } });
    return settle();
  }
  function submitWait(wait) {
    let closed = false;
    listeners.submit({ target:{ id:'cs-wait-form', elements:{ wait:{ valueAsNumber:wait } }, closest:() => ({ close() { closed = true; } }) }, preventDefault() {} });
    return closed;
  }
  async function settle() {
    await new Promise(resolve => setTimeout(resolve, 2));
    for (let i = 0; i < 6; i++) await new Promise(setImmediate);
    return ui.view(H);
  }
  const flush = () => { for (const run of paints.splice(0)) run(); };
  // The card's run goes in slices after each draw: this lets it run until the card is filled in, and shows `seen` every
  // page drawn on the way.
  async function done(seen = () => {}) {
    for (let i = 0; i < 5000; i++) {
      flush();
      const html = await settle();
      seen(html);
      if (!html.includes('aria-busy="true"')) return html;
      await new Promise(resolve => setTimeout(resolve, 3));
    }
    throw new Error('the run did not finish');
  }
  const first = ui.view(H);
  const data = C.compute(series, ['ok', 'stale'].includes(vixMode) ? { vix } : {});
  // Both index files are the same walk here, so the other index's move equals the index's own.
  const frameFor = (options = {}) => C.frame(data, { peer:series, ...options });
  return { ui, H, series, vix, highs, data, view:frameFor(), frameFor, first, location, listeners, downloads, modals, renders, toasts, state, nodes,
    click, chip, choice, spacing, toggle, enter, param, setDate, submitWait, settle, flush, done };
}
const checked = (html, id) => new RegExp('id="cs-' + id + '-on"[^>]*\\schecked').test(html);
const inputValue = (html, id, side) => html.match(new RegExp('id="cs-' + id + '-' + side + '"[^>]*value="([^"]*)"'))?.[1];
// One condition row, from its opening tag to the next row.
function rowOf(html, id) {
  const at = html.indexOf('id="cs-' + id + '-on"'), end = html.indexOf('<div class="cs-row', at);
  return html.slice(html.lastIndexOf('<div class="cs-row', at), end < 0 ? undefined : end);
}
const nameOf = m => ({ rN:'近 10 日涨跌', ddN:'距近 63 日最高收盘', drops:'近 21 日跌超 5% 的天数', sinceDrop:'距上次跌超 5% 的交易日数', recovery:'跌超 5% 后的收复比例',
  sinceOpen:'距未收复的跌超 5% 的交易日数', openRecovery:'未收复的跌超 5% 的收复比例', backAge:'当日收复的跌超 5% 距今交易日数',
  pairAge:'距连续两次跌超 5% 的交易日数', peer1:'标普500当日涨跌', relN:'近 21 日相对标普500', maN:'收盘相对 20 日均线', runN:'20 日均线上方连续天数', maSlope:'20 日均线近 21 日变化',
  runNp:'前一日 20 日均线上方连续天数' })[m.id] || m.label;
// A row of a combo at the lookback the combo used.
const itemName = it => ({ rN:'近 ' + it.lookback + ' 日涨跌', ddN:'距近 ' + it.lookback + ' 日最高收盘', drops:'近 21 日跌超 ' + it.lookback + '% 的天数',
  sinceDrop:'距上次跌超 ' + it.lookback + '% 的交易日数', recovery:'跌超 ' + it.lookback + '% 后的收复比例',
  sinceOpen:'距未收复的跌超 ' + it.lookback + '% 的交易日数', openRecovery:'未收复的跌超 ' + it.lookback + '% 的收复比例',
  backAge:'当日收复的跌超 ' + it.lookback + '% 距今交易日数', pairAge:'距连续两次跌超 ' + it.lookback + '% 的交易日数', relN:'近 ' + it.lookback + ' 日相对标普500',
  maN:'收盘相对 ' + it.lookback + ' 日均线', runN:it.lookback + ' 日均线上方连续天数', maSlope:it.lookback + ' 日均线近 21 日变化',
  runNp:'前一日 ' + it.lookback + ' 日均线上方连续天数' })[it.id] || nameOf(C.byId[it.id]);
// The lookbacks an address carries: those that differ from the defaults, in the page's order.
const lookbacks = params => Object.entries(C.params).filter(([k, spec]) => params[k] !== undefined && params[k] !== spec.fallback).map(([k]) => k + '=' + params[k] + '&').join('');

test('the page starts with no reference date or condition, and one or two typed ranges are a complete study', async () => {
  const f = fixture();
  let html = await f.settle();
  assert.equal(f.location.hash, '#condition-study');
  assert.ok(html.includes('<input id="cs-ref" type="date" min="' + f.data.first + '" max="' + f.data.asOf + '" value="">' +
    '<button type="button" class="text-link" data-cs-action="latest">用最新收盘</button>'));
  assert.match(html, /data-cs-action="fit" aria-pressed="false">按参照日匹配/);
  assert.ok(html.includes('未选择条件') && html.includes('<section class="cs-conditions cs-no-ref"'));
  assert.doesNotMatch(html, /class="cs-now|class="cs-match"|class="cs-key-now"|信号前后的走势/, 'no reading column, no count, no chart');
  assert.ok(html.includes('<span>指标</span><span>历史分布</span>'));
  assert.ok(html.includes('在上方任一指标填写范围后显示匹配的历史样本。'));
  for (const m of C.metrics) if (!m.choice) assert.equal(checked(html, m.id), false, m.id);

  // One condition: a one-day fall of at least 2%.
  await f.enter('r1', 'hi', '-2');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?r1=~-2');
  const one = C.study(f.view, { conditions:{ r1:{ lo:null, hi:-2 } }, ref:null });
  assert.ok(html.includes('自选 1 项条件') && html.includes('匹配 <b>' + one.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.doesNotMatch(html, /cs-now-status|>手动填写<|>随参照日<|cs-tag|cs-line-now|最近 63 个交易日/);
  assert.ok(html.includes('<figcaption>每条路径以信号日收盘为 100。'));
  assert.ok(rowOf(html, 'r1').includes('<small>取消勾选后</small>'));
  assert.doesNotMatch(rowOf(html, 'vix'), /勾选后/, 'no reading to take a range from, so no preview');
  f.click('action', 'csv');
  const row = f.downloads.at(-1)[1].replace(/^﻿/, '').split('\r\n')[1];
  assert.ok(row.startsWith('"^NDX","美元价格指数，不含分红","' + f.data.asOf + '","","自选","当日涨跌 ≤ −2%"'), 'no reference date in the export');

  // Two conditions: add VIX at 25 or above.
  await f.enter('vix', 'lo', '25');
  assert.equal(f.location.hash, '#condition-study?r1=~-2&vix=25~');
  html = await f.settle();
  const two = C.study(f.view, { conditions:{ r1:{ lo:null, hi:-2 }, vix:{ lo:25, hi:null } }, ref:null });
  assert.ok(two.episodes.length > 0 && two.episodes.length < one.episodes.length);
  assert.ok(html.includes('自选 2 项条件') && html.includes('匹配 <b>' + two.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
});

test('without a reference date a ticked row waits for numbers; a date can be set, matched and cleared again', async () => {
  const f = fixture();
  await f.settle();
  f.toggle('vix', true);
  let html = await f.settle();
  assert.equal(f.location.hash, '#condition-study', 'nothing to apply until a number is typed');
  assert.ok(checked(html, 'vix') && rowOf(html, 'vix').includes('<div class="cs-row is-idle">') && rowOf(html, 'vix').includes('<small class="cs-mode">填写范围后生效</small>'));
  f.toggle('vix', false);
  assert.equal(checked(await f.settle(), 'vix'), false);
  f.toggle('vix', true);
  await f.enter('vix', 'lo', '30');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?vix=30~');
  assert.ok(rowOf(html, 'vix').includes('<div class="cs-row is-active">') && !rowOf(html, 'vix').includes('cs-mode'));

  // A date shows its readings and takes the typed range again from its own reading; it adds no condition by itself.
  f.click('action', 'latest');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&vix=ref');
  const vixBand = C.suggest(f.view, 'vix');
  assert.ok(html.includes('自选 1 项条件') && html.includes('<span class="cs-now">') && rowOf(html, 'vix').includes('>随参照日</small>'));
  assert.deepEqual([inputValue(html, 'vix', 'lo'), inputValue(html, 'vix', 'hi')], [String(vixBand.lo ?? ''), String(vixBand.hi ?? '')]);
  assert.ok(html.includes(f.data.asOf + ' 收盘满足全部 1 项条件'));
  const blank = fixture(), day = blank.data.dates[blank.data.n - 400];
  await blank.settle();
  await blank.setDate(day);
  assert.equal(blank.location.hash, '#condition-study?date=' + day + '&mode=manual');
  // A row left waiting for numbers takes its range as soon as a date is set.
  const d = fixture();
  await d.settle();
  d.toggle('r5', true);
  await d.settle();
  d.click('action', 'latest');
  html = await d.settle();
  assert.equal(d.location.hash, '#condition-study?date=latest&r5=ref');
  assert.ok(rowOf(html, 'r5').includes('>随参照日</small>') && !rowOf(html, 'r5').includes('填写范围后生效'));

  // The match reads the date; clearing the date keeps the matched ranges as typed numbers.
  f.click('action', 'fit');
  await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest');
  const fit = C.fit(f.view);
  f.click('action', 'no-date');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?' + C.metrics.filter(m => fit.added.includes(m.id)).map(m => m.id + '=' + C.formatRange(fit.conditions[m.id])).join('&'));
  assert.ok(html.includes('匹配 <b>' + C.study(f.view, { conditions:fit.conditions, ref:null }).episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.ok(html.includes('value=""><button type="button" class="text-link" data-cs-action="latest">用最新收盘</button>'));
  // Emptying the field does the same; a following row with no reading has nothing to keep and is dropped.
  const g = fixture({ hash:'#condition-study?obs=2&r1=~-2&rebound=ref' });
  await g.settle();
  await g.setDate('');
  assert.equal(g.location.hash, '#condition-study?obs=2&r1=~-2');

  // A number typed past the other end of a range taken from the date replaces that end instead of being refused.
  const h = fixture({ hash:'#condition-study?date=latest&mode=manual' });
  await h.settle();
  h.toggle('r1', true);
  await h.settle();
  const band = C.suggest(h.view, 'r1'), side = band.hi !== null ? 'lo' : 'hi', past = side === 'lo' ? band.hi + 5 : band.lo - 5;
  const input = await h.enter('r1', side, String(past));
  assert.equal(input.error, '');
  assert.equal(h.location.hash, '#condition-study?date=latest&r1=' + C.formatRange(side === 'lo' ? { lo:past, hi:null } : { lo:null, hi:past }));

  // A row left waiting stays through the page's own changes, but not on another address.
  const w = fixture();
  await w.settle();
  w.toggle('vix', true);
  await w.settle();
  await w.enter('r1', 'hi', '-2');
  assert.ok(checked(await w.settle(), 'vix'), 'typing in another row keeps it waiting');
  w.location.hash = '#condition-study?r1=~-5';
  assert.equal(checked(await w.settle(), 'vix'), false);
});

test('with a reference date and no conditions, the page matches that close and says what it left out', async () => {
  const f = fixture({ hash:'#condition-study?date=latest' });
  assert.match(f.first, /正在读取纳斯达克100历史收盘/);
  const html = await f.settle();
  const fit = C.fit(f.view), r = C.study(f.view, { conditions:fit.conditions });
  assert.ok(fit.added.length >= 1 && fit.skipped.length >= 1, 'the fixture must exercise both kept and dropped conditions');
  assert.equal(f.location.hash, '#condition-study?date=latest');
  assert.match(html, /data-cs-action="fit" aria-pressed="true">✓ 已按参照日匹配/);
  const skipped = fit.steps.filter(s => s.band && !s.kept).map(s => short[s.id]);
  assert.ok(html.includes('已按 ' + f.data.asOf + ' 的读数选取 ' + fit.added.length + ' 项，保留至少 10 段历史；' + skipped.join('、') + ' 加入后不足 10 段，未勾选。改任一数字即转为自选。'));
  for (const m of C.metrics) if (!m.choice) assert.equal(checked(html, m.id), fit.added.includes(m.id), m.id);
  for (const id of fit.added) {
    assert.equal(inputValue(html, id, 'lo'), String(fit.conditions[id].lo ?? ''));
    assert.equal(inputValue(html, id, 'hi'), String(fit.conditions[id].hi ?? ''));
    assert.ok(rowOf(html, id).includes('>随参照日</small>'), id);
  }
  assert.ok(html.includes('<span>范围（含边界）</span><span>改选后匹配</span>'));
  assert.ok(html.includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.ok(html.includes(f.data.asOf + ' 收盘满足全部 ' + fit.added.length + ' 项条件'));
  // The latest close matches but has no result yet. Opening a segment of its own, it is named beside the count, not listed;
  // merged into an older segment that counts, that row is tagged.
  const home = r.reference.episode;
  if (r.uncounted.some(e => e.date === home)) assert.ok(html.includes('<small title="未计入的信号日：' + home) && !html.includes('cs-tag'));
  else assert.ok(html.includes('>' + home + '</button><small class="cs-tag">含参照日</small></th>') || html.includes('<small class="cs-tag">含参照日</small></th>'));
  for (const [g, title] of C.groups) assert.equal(html.includes('<legend>' + title + '</legend>'), g !== 'obs', g);
  assert.ok(html.includes('<input id="cs-ref" type="date" min="' + f.data.first + '" max="' + f.data.asOf + '" value="' + f.data.asOf + '"><small>最新收盘</small>' +
    '<button type="button" class="text-link" data-cs-action="no-date">清除</button>'));
  for (const [h, term] of [[1, '1日'], [4, '4日'], [5, '1周'], [252, '1年'], [504, '2年']])
    assert.match(html, new RegExp('data-cs-horizon="' + h + '" aria-pressed="' + C.defaultHorizons.includes(h) + '" title="' + h + ' 个交易日">' + term + '<'), term);
  for (const label of ['1周', '1个月', '3个月', '1年', '全部交易日', '期间最大回撤', '自信号日最大跌幅']) assert.ok(html.includes(label), label);
  assert.match(html, /<svg data-cs-chart="main"[^>]+role="img"/);
  assert.match(html, /最近 63 个交易日（/);
  assert.match(html, /历史中位数/);
  assert.doesNotMatch(html, /<line class="cs-mark"/, 'no observation period, no marker');
});

test('ticking or editing a condition switches to manual and keeps readable ranges in the address', async () => {
  const f = fixture({ hash:'#condition-study?date=latest' });
  await f.settle();
  const fit = C.fit(f.view), extra = C.metrics.find(m => !m.choice && !fit.added.includes(m.id) && C.suggest(f.view, m.id)).id;
  f.toggle(extra, true);
  let html = await f.settle();
  // Ranges taken from the reference date keep following it, so the address names the rows, not their numbers.
  const ticked = [...fit.added, extra];
  assert.equal(f.location.hash, '#condition-study?date=latest&' + C.metrics.filter(m => ticked.includes(m.id)).map(m => m.id + '=ref').join('&'));
  assert.match(html, /data-cs-action="fit" aria-pressed="false">按参照日匹配/);
  assert.ok(html.includes('自选 ' + ticked.length + ' 项条件'));
  assert.ok(checked(html, extra));
  const band = C.suggest(f.view, extra);
  assert.deepEqual([inputValue(html, extra, 'lo'), inputValue(html, extra, 'hi')], [String(band.lo ?? ''), String(band.hi ?? '')]);
  assert.ok(rowOf(html, extra).includes('>随参照日</small>'));
  const r = C.study(f.view, { conditions:{ ...fit.conditions, [extra]:band } });
  assert.ok(html.includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.ok(rowOf(html, extra).includes('<small>取消勾选后</small><b>' + r.previews[extra].episodes.toLocaleString('zh-CN') + '</b> 段'));

  // Typing a number fixes that row as shown, other bound included; the other rows still follow the date.
  const id = fit.added[0], { lo, hi } = fit.conditions[id];
  const wider = hi === null ? { lo:lo - 1, hi:null } : { lo, hi:hi + 1 };
  let input = await f.enter(id, hi === null ? 'lo' : 'hi', String(hi === null ? wider.lo : wider.hi));
  assert.equal(input.error, '');
  assert.ok(f.location.hash.includes(id + '=' + C.formatRange(wider)));
  assert.ok(f.location.hash.includes(extra + '=ref'));
  html = await f.settle();
  assert.ok(rowOf(html, id).includes('>手动填写</small>'));

  const before = f.location.hash;
  input = await f.enter(id, 'lo', '1000');
  if (wider.hi !== null) assert.equal(input.error, '下限不能高于上限');
  else assert.equal(input.error, '');
  if (wider.hi !== null) assert.equal(f.location.hash, before, 'an invalid range must not be applied');
  input = await f.enter('since252', 'lo', '2.5');
  assert.equal(input.error, '请输入整数');
  input = await f.enter('r1', 'hi', '-1.234');
  assert.equal(input.error, '最多两位小数');
  f.listeners.input({ target:input });
  assert.equal(input.error, '', 'typing again clears the earlier message');
  const kept = f.location.hash, unreadable = { dataset:{ csMetric:id, csBound:'lo' }, value:'', validity:{ badInput:true }, reported:false,
    setCustomValidity() {}, reportValidity() { this.reported = true; } };
  f.listeners.change({ target:unreadable });
  await f.settle();
  assert.equal(f.location.hash, kept, 'unreadable text must not clear the bound');
  assert.equal(unreadable.reported, true);

  f.toggle(extra, false);
  html = await f.settle();
  assert.doesNotMatch(f.location.hash, new RegExp('[?&]' + extra + '='));
  assert.equal(checked(html, extra), false);
});

test('a chosen reference date re-reads every row and the match, and returns to the latest close on request', async () => {
  const f = fixture({ hash:'#condition-study?date=latest' });
  await f.settle();
  const at = f.data.n - 400, date = f.data.dates[at];
  let html = await f.setDate(date);
  assert.equal(f.location.hash, '#condition-study?date=' + date);
  const fit = C.fit(f.view, { ref:at }), r = C.study(f.view, { conditions:fit.conditions, ref:at });
  assert.ok(html.includes('已按 ' + date + ' 的读数选取 ' + fit.added.length + ' 项'));
  assert.ok(html.includes('value="' + date + '"><button type="button" class="text-link" data-cs-action="latest">回到最新</button>' +
    '<button type="button" class="text-link" data-cs-action="no-date">清除</button>'));
  assert.ok(html.includes('<span>指标</span><span>' + date + '</span>'), 'the readings column is headed by the reference date');
  assert.ok(html.includes(date + ' 收盘满足全部 ' + fit.added.length + ' 项条件'));
  assert.ok(html.includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.ok(html.includes('参照日 ' + date + ' 前后'));
  // The reference close is tagged in the table: on its own row when it opens a segment, otherwise on the segment it joined.
  const home = r.episodes.find(e => e.date === r.reference.episode);
  assert.ok(home, 'the reference close belongs to a counted segment');
  if (r.episodes.slice(0, 15).includes(home)) assert.ok(html.includes(home.index === at ? '>' + date + '</button><small class="cs-tag">参照日</small></th>' : '<small class="cs-tag">含参照日</small></th>'));
  for (const id of fit.added) assert.equal(inputValue(html, id, 'lo'), String(fit.conditions[id].lo ?? ''), id);

  // A weekend resolves to the session before it; a hand-typed one says which session it used.
  const saturday = new Date(date + 'T00:00:00Z');
  while (saturday.getUTCDay() !== 6) saturday.setUTCDate(saturday.getUTCDate() + 1);
  const weekend = saturday.toISOString().slice(0, 10), friday = f.data.dates[C.sessionOn(f.data, weekend)];
  await f.setDate(weekend);
  assert.equal(f.location.hash, '#condition-study?date=' + friday);
  const typed = fixture({ hash:'#condition-study?date=' + weekend });
  assert.ok((await typed.settle()).includes(weekend + ' 无收盘，用 ' + friday));

  // A number typed by hand holds on its own date and is taken again from the next date chosen.
  await f.enter('r1', 'hi', '-2');
  const manual = f.location.hash;
  assert.match(manual, /date=[^&]+&.*\br1=[^&]*~-2(&|$)/);
  await f.setDate(weekend);
  assert.equal(f.location.hash, manual, 'a day that resolves to the same session is not a new date');
  html = await f.setDate(f.data.asOf);
  assert.equal(f.location.hash, manual.replace(/date=[^&]+/, 'date=latest').replace(/\br1=[^&]*/, 'r1=ref'));
  assert.ok(rowOf(html, 'r1').includes('>随参照日</small>'));
  f.click('action', 'fit');
  await f.settle();
  await f.setDate(date);
  f.click('action', 'latest');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest');
  assert.match(html, /<small>最新收盘<\/small>/);
});

test('a new reference date takes every chosen range again, typed ones included; a row without a reading waits or keeps its numbers', async () => {
  const f = fixture({ hash:'#condition-study?date=latest' });
  await f.settle();
  const at = f.data.n - 400, date = f.data.dates[at];
  const moves = id => C.suggest(f.view, id) && C.suggest(f.view, id, { ref:at }) &&
    C.formatRange(C.suggest(f.view, id)) !== C.formatRange(C.suggest(f.view, id, { ref:at }));
  const [a, b] = C.metrics.filter(m => !m.choice && m.id !== 'r1' && moves(m.id)).map(m => m.id);
  assert.ok(a && b, 'the fixture must move at least two suggested ranges between the dates');
  f.click('action', 'clear');
  await f.settle();
  f.toggle(a, true);
  await f.settle();
  f.toggle(b, true);
  await f.settle();
  await f.enter('r1', 'hi', '-2');
  const ids = C.metrics.filter(m => [a, b, 'r1'].includes(m.id)).map(m => m.id);
  const query = ids.map(id => id + '=' + (id === 'r1' ? '~-2' : 'ref')).join('&');
  assert.equal(f.location.hash, '#condition-study?date=latest&' + query);

  // The typed range is taken again too, so every range fits the new date and the date meets them all.
  let html = await f.setDate(date);
  const following = ids.map(id => id + '=ref').join('&');
  assert.equal(f.location.hash, '#condition-study?date=' + date + '&' + following);
  const conditions = Object.fromEntries(ids.map(id => [id, C.suggest(f.view, id, { ref:at })]));
  for (const id of ids) {
    assert.deepEqual([inputValue(html, id, 'lo'), inputValue(html, id, 'hi')], [String(conditions[id].lo ?? ''), String(conditions[id].hi ?? '')], id);
    assert.ok(rowOf(html, id).includes('>随参照日</small>'), id);
  }
  const r = C.study(f.view, { conditions, ref:at });
  assert.ok(html.includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.equal(r.reference.matches, true);
  assert.ok(html.includes(date + ' 收盘满足全部 3 项条件'));

  // Typing into a following row fixes it with the range shown, the other bound included, until the date changes again.
  const band = conditions[a], side = band.hi === null ? 'lo' : 'hi', moved = side === 'lo' ? band.lo - 1 : band.hi + 1;
  await f.enter(a, side, String(moved));
  assert.ok(f.location.hash.includes(a + '=' + C.formatRange({ ...band, [side]:moved })));
  assert.ok(rowOf(await f.settle(), a).includes('>手动填写</small>'));
  html = await f.setDate(f.data.asOf);
  assert.equal(f.location.hash, '#condition-study?date=latest&' + following);
  for (const id of ids) {
    assert.deepEqual([inputValue(html, id, 'lo'), inputValue(html, id, 'hi')].join(), [C.suggest(f.view, id).lo ?? '', C.suggest(f.view, id).hi ?? ''].join(), id);
    assert.ok(rowOf(html, id).includes('>随参照日</small>'), id);
  }

  // A day without a VIX close gives no VIX range, so the typed VIX numbers stay; a yes/no choice is not a reading and stays too.
  const k = fixture({ hash:'#condition-study?obs=2&r1=~-2&vix=30~&recov=no' }), gap = 40, gapDay = k.data.dates[gap];
  await k.settle();
  assert.equal(C.suggest(k.view, 'vix', { ref:gap }), null);
  html = await k.setDate(gapDay);
  assert.equal(k.location.hash, '#condition-study?date=' + gapDay + '&obs=2&r1=ref&vix=30~&recov=no');
  assert.ok(rowOf(html, 'vix').includes('>手动填写</small>') && inputValue(html, 'vix', 'lo') === '30');
  assert.ok(rowOf(html, 'r1').includes('>随参照日</small>'));
  // In the automatic match, a row left waiting on that day takes its range from the next date.
  const m = fixture({ hash:'#condition-study?date=' + gapDay });
  await m.settle();
  m.toggle('vix', true);
  assert.ok(rowOf(await m.settle(), 'vix').includes('填写范围后生效'));
  html = await m.setDate(m.data.dates[gap + 1]);
  assert.match(m.location.hash, new RegExp('^#condition-study\\?date=' + m.data.dates[gap + 1] + '&(.+&)?vix=ref(&|$)'));
  assert.ok(rowOf(html, 'vix').includes('>随参照日</small>'));

  // With an observation still running at the latest close, a followed observation reading has nothing to follow yet.
  const g = fixture({ hash:'#condition-study?obs=2&r1=~-2&rebound=ref' });
  html = await g.settle();
  const v = g.frameFor({ wait:2 });
  assert.equal(C.suggest(v, 'rebound'), null);
  assert.ok(html.includes('自选 1 项条件；收回比例 参照日无读数，暂不生效'));
  assert.ok(checked(html, 'rebound') && rowOf(html, 'rebound').includes('参照日无读数，暂不生效'));
  assert.ok(html.includes('匹配 <b>' + C.study(v, { conditions:{ r1:{ lo:null, hi:-2 } } }).episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  // On a day with a finished period and a down signal day, the same row applies, beside a one-day range taken from that day.
  let day = v.last;
  while (day > 0 && !C.suggest(v, 'rebound', { ref:day })) day--;
  html = await g.setDate(v.dates[day]);
  const rebound = C.suggest(v, 'rebound', { ref:day }), r1 = C.suggest(v, 'r1', { ref:day });
  assert.equal(g.location.hash, '#condition-study?date=' + v.dates[day] + '&obs=2&r1=ref&rebound=ref');
  assert.ok(html.includes('自选 2 项条件'));
  assert.equal(inputValue(html, 'rebound', 'lo'), String(rebound.lo ?? ''));
  assert.ok(html.includes('匹配 <b>' + C.study(v, { conditions:{ r1, rebound }, ref:day }).episodes.length.toLocaleString('zh-CN') + '</b> 段'));
});

test('a latest close that has just matched is not a sample: counts, records, chart and CSV leave it out and say so', async () => {
  // 12% falls at chosen sessions; the walk itself never falls 8% in a day.
  const crash = at => {
    const closes = walk(2601, 2);
    for (const i of at) for (let j = i; j < closes.length; j++) closes[j] = Number((closes[j] * .88).toFixed(2));
    return sessions(closes);
  };
  const f = fixture({ hash:'#condition-study?date=latest&r1=~-8', series:crash([1000, 2000, 2600]) });
  let html = await f.settle();
  const latest = f.data.asOf, r = C.study(f.view, { conditions:{ r1:{ lo:null, hi:-8 } } });
  assert.deepEqual(r.episodes.map(e => e.index), [2000, 1000]);
  assert.deepEqual(r.uncounted.map(e => e.date), [latest]);
  assert.ok(html.includes('匹配 <b>2</b> 段 · 2 个交易日满足条件<small title="未计入的信号日：' + latest + '">另有 1 段后续不足 5 个交易日，未计入</small>'));
  assert.ok(html.includes(latest + ' 收盘满足全部 1 项条件'));
  assert.ok(!html.includes('data-cs-event="' + latest + '"') && !html.includes('cs-tag'));
  assert.ok(html.includes('每段取首个满足条件的交易日为信号日 · 2 段'));
  assert.ok(html.includes(' 个交易日 · 2 段匹配样本'));
  // Two samples carry the median to the end of the chart; a middle-50% band needs three.
  const end = C.spread(f.data, [2000, 1000]).find(x => x.k === C.chartAfter);
  assert.equal(end.n, 2);
  assert.ok(html.includes('>中位数 ' + pct(end.median - 100) + '</text>'));
  assert.match(html, /历史中位数/);
  assert.doesNotMatch(html, /中间 50% 区间|class="cs-band"/);
  assert.doesNotMatch(html, /较新的样本尚未走完/);
  f.click('action', 'csv');
  const lines = f.downloads.at(-1)[1].replace(/^\uFEFF/, '').split('\r\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[1].includes('"' + r.episodes[0].date + '"') && lines[2].includes('"' + r.episodes[1].date + '"'));

  // With no earlier match, the empty table says the latest close matched but does not count yet, here counting each day.
  const only = fixture({ hash:'#condition-study?gap=1&r1=~-8', series:crash([2600]) });
  html = await only.settle();
  assert.ok(html.includes('匹配 <b>0</b> 个交易日<small title="未计入的信号日：' + only.data.asOf + '">另有 1 天后续不足 5 个交易日，未计入</small>'));
  assert.ok(html.includes('只有 1 天满足全部条件，后续不足 5 个交易日，未计入。可去掉或放宽一项：每行右侧显示去掉它之后的天数。'));
  assert.ok(html.includes(' 个交易日 · 0 个匹配日'));
});
test('an observation period adds the recovery rows, moves where results start and shows each period', async () => {
  const f = fixture({ hash:'#condition-study?obs=2&r1=~-2' });
  let html = await f.settle();
  const v = f.frameFor({ wait:2 }), r = C.study(v, { conditions:{ r1:{ lo:null, hi:-2 } } });
  assert.ok(html.includes('<legend>观察期 · 信号后 2 个交易日</legend>'));
  assert.ok(html.includes('<div id="cs-basis">收复判定：收盘</div>'));
  assert.match(html, /从信号后第 2 个交易日（观察期末）收盘起算/);
  assert.ok(html.includes('<th scope="col">观察 2 日结果</th><th scope="col">起算日</th>'));
  assert.ok(html.includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.match(html, /<line class="cs-mark"/);
  const p = r.previews.recov;
  assert.ok(html.includes('data-cs-choice="recov" data-value="no" aria-pressed="false">始终未收复<small>' + p.no + ' 段</small>'));
  assert.ok(html.includes('data-cs-choice="recov" data-value="any" aria-pressed="true">不限</button>'));
  assert.match(html, /先收复再跌回也算曾收复/);

  f.choice('recov', 'no');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?obs=2&r1=~-2&recov=no');
  const unrecovered = C.study(v, { conditions:{ r1:{ lo:null, hi:-2 }, recov:{ lo:0, hi:0 } } }), e = unrecovered.episodes[0];
  assert.equal(unrecovered.episodes.length, p.no, 'the count on the choice is the sample it leaves');
  assert.ok(html.includes('匹配 <b>' + unrecovered.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.ok(html.includes('<small>改为不限后</small><b>' + C.count(v, { r1:{ lo:null, hi:-2 } }) + '</b> 段'));
  assert.ok(html.includes('始终未收复<small>观察期 ' + pct(e.observation.move)));
  assert.ok(html.includes('<td>' + e.observation.anchorDate + '</td>'));
  f.click('event', e.date);
  const modal = f.modals.at(-1);
  assert.match(modal, /<h3>观察期 · 2 个交易日<\/h3>/);
  assert.ok(modal.includes('后续收益从 ' + e.observation.anchorDate + ' 收盘'));
  assert.ok(modal.includes('<th scope="row">第 2 日</th><td>' + e.observation.anchorDate + '</td>'));
  f.click('action', 'csv');
  const header = f.downloads.at(-1)[1].replace(/^﻿/, '').split('\r\n')[0];
  for (const name of ['观察期内收复前一日收盘', '首次收复日', '起算日', '期末收回比例%']) assert.ok(header.includes('"' + name + '"'), name);

  // Without an observation period its conditions leave the address too.
  f.ui.choose('wait', '0');
  assert.equal(f.location.hash, '#condition-study?r1=~-2');
  f.ui.choose('wait', 'custom');
  assert.match(f.modals.at(-1), /id="cs-wait-form"/);
  assert.equal(f.submitWait(0), false);
  assert.equal(f.submitWait(253), false);
  assert.equal(f.submitWait(7), true);
  assert.equal(f.location.hash, '#condition-study?obs=7&r1=~-2');
  assert.match(await f.settle(), /<div id="cs-wait">信号后观察期：7 个交易日<\/div>/);
});

test('a reference close still inside its observation period says how many sessions remain', async () => {
  const closes = walk(2599, 2);
  closes.push(Number((closes.at(-1) * .93).toFixed(2)));
  const f = fixture({ hash:'#condition-study?date=latest&obs=5&r1=~-5', series:sessions(closes) });
  const html = await f.settle();
  assert.ok(html.includes(f.data.asOf + ' 收盘满足信号日条件，观察期还差 5 个交易日'));
  assert.match(html, /cs-now-status is-wait/);
  assert.doesNotMatch(html, /另有 \d+ 个交易日满足信号日条件/);
  assert.ok(html.includes('<b>—</b><small>观察期还差 5 个交易日</small>'));
});

test('the intraday-high basis uses closed-session highs that agree with the published closes', async () => {
  const f = fixture({ hash:'#condition-study?obs=2&basis=high&r1=~-2' });
  let html = await f.settle();
  assert.ok(f.state.fetches.some(url => url.startsWith('data/drop-study/catalog.json')));
  const v = f.frameFor({ wait:2, basis:'high', highs:f.highs }), r = C.study(v, { conditions:{ r1:{ lo:null, hi:-2 } } });
  assert.ok(html.includes('<div id="cs-basis">收复判定：盘中最高价</div>'));
  assert.ok(html.includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.ok(html.includes('观察期 · 信号后 2 个交易日 · 按盘中最高价判定收复'));
  const touched = r.episodes.slice(0, 15).find(e => e.observation.recovered);
  if (touched) assert.match(html, /盘中曾触及，期末/);
  f.click('event', r.episodes[0].date);
  assert.match(f.modals.at(-1), /<th>盘中最高<\/th>/);

  const mismatch = fixture({ hash:'#condition-study?obs=2&basis=high&r1=-100~', highsMode:'mismatch' });
  html = await mismatch.settle();
  const odd = mismatch.series.length - 300, kept = mismatch.highs.filter((_, i) => i !== odd);
  const expected = C.study(mismatch.frameFor({ wait:2, basis:'high', highs:kept }), { conditions:{ r1:{ lo:-100, hi:null } } });
  assert.ok(html.includes('匹配 <b>' + expected.episodes.length.toLocaleString('zh-CN') + '</b> 段'), 'a high whose close disagrees is left out, not trusted');

  const down = fixture({ hash:'#condition-study?obs=2&basis=high&r1=~-2', highsMode:'down' });
  html = await down.settle();
  assert.match(html, /盘中最高价未能读取：最高价目录加载失败（503）/);
  assert.match(html, /data-cs-action="retry-high"/);
  assert.match(html, /匹配 <b>0<\/b> 段/);
  const stale = fixture({ hash:'#condition-study?obs=2&basis=high&r1=~-2', highsMode:'stale' });
  assert.ok((await stale.settle()).includes('最高价最近一次更新失败，沿用截至 ' + stale.data.asOf + ' 的数据。'));
});

test('chosen horizons drive the summary, the record columns, the fall window and the export', async () => {
  const f = fixture({ hash:'#condition-study?r1=~-2' });
  await f.settle();
  f.chip(1);
  let html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?h=1,5,21,63,252&r1=~-2');
  assert.ok(html.includes('<th scope="row">1日<small>1 个交易日</small></th>'));
  assert.ok(html.includes('<th scope="col">1日后</th>'));
  for (const h of [5, 21, 63, 252]) { f.chip(h); await f.settle(); }
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?h=1&r1=~-2');
  assert.match(html, /data-cs-horizon="1" aria-pressed="true" title="1 个交易日" disabled>1日</);
  f.chip(1, true);
  assert.equal(f.location.hash, '#condition-study?h=1&r1=~-2', 'the last horizon stays selected');
  const r = C.study(f.view, { conditions:{ r1:{ lo:null, hi:-2 } }, horizons:[1] }), e = r.episodes[0];
  assert.ok(html.includes('自信号日最大跌幅<small>1日内</small>'));
  const where = e.fall.pct === 0 ? '未再跌破' : '第 ' + e.fall.days + ' 日 · ' + e.fall.date;
  assert.ok(html.includes(pct(e.fall.pct) + '</span><small>' + where));
  assert.doesNotMatch(html, /<th scope="col">1周后<\/th>/);
  f.click('action', 'csv');
  const header = f.downloads.at(-1)[1].replace(/^﻿/, '').split('\r\n')[0];
  assert.ok(header.includes('"1日累计涨跌%"') && !header.includes('"1周累计涨跌%"'));
  assert.ok(header.includes('"自信号日最大跌幅%","最大跌幅日","距信号日交易日数"'));
});

test('look-back numbers typed into a row name re-read that row and keep its range', async () => {
  const f = fixture({ hash:'#condition-study?rN=~-3' });
  let html = await f.settle();
  assert.ok(html.includes('近 <input class="cs-param" type="number" inputmode="decimal" data-cs-param="rNDays" value="10"'));
  let input = await f.param('rNDays', '20');
  assert.equal(input.error, '');
  assert.equal(f.location.hash, '#condition-study?rNDays=20&rN=~-3');
  html = await f.settle();
  const v = f.frameFor({ params:{ rNDays:20 } });
  assert.ok(html.includes('匹配 <b>' + C.study(v, { conditions:{ rN:{ lo:null, hi:-3 } } }).episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  assert.ok(html.includes('aria-label="关于近 20 日涨跌"'));
  input = await f.param('rNDays', '0');
  assert.equal(input.error, '请输入 1–2520 的整数');
  input = await f.param('dropsPct', '5.125');
  assert.equal(input.error, '请输入 0.01–99.99，最多两位小数');
  assert.equal(f.location.hash, '#condition-study?rNDays=20&rN=~-3');
  // While the match is automatic, a new look-back keeps it automatic.
  const g = fixture({ hash:'#condition-study?date=latest' });
  await g.settle();
  await g.param('ddNDays', '126');
  assert.equal(g.location.hash, '#condition-study?date=latest&ddNDays=126');
  assert.match(await g.settle(), /✓ 已按参照日匹配[\s\S]*距近 <input class="cs-param"[^>]*value="126"/);
});

test('clearing leaves an honest empty state, and the match button restores the fit with the market kept', async () => {
  const f = fixture({ hash:'#condition-study?market=spx&r1=~-1' });
  let html = await f.settle();
  assert.match(html, /标普500/);
  assert.match(html, /data-cs-action="fit" aria-pressed="false"/);
  assert.equal(inputValue(html, 'r1', 'hi'), '-1');
  f.click('action', 'clear');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?market=spx');
  assert.match(html, /尚未选择条件/);
  assert.doesNotMatch(html, /信号前后的走势|data-cs-action="clear"|class="cs-match"/, 'with no condition there is no count to show');
  f.ui.choose('market', 'nope');
  assert.equal(f.location.hash, '#condition-study?market=spx');
  // Without a reference date the match reads the latest close.
  f.click('action', 'fit');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?market=spx&date=latest');
  assert.match(html, /✓ 已按参照日匹配/);
  const fit = C.fit(f.view);
  assert.ok(html.includes('选取 ' + fit.added.length + ' 项'));
  assert.ok(html.includes('匹配 <b>' + C.study(f.view, { conditions:fit.conditions }).episodes.length.toLocaleString('zh-CN') + '</b> 段'));
});

test('unknown address values fall back to the defaults instead of half-applying', async () => {
  const f = fixture({ hash:'#condition-study?market=foo&gap=7&r1=abc&dd252=30~10&since252=2.5~&obs=300&h=7&date=2001-13-01&rNDays=0&recov=yes' });
  const html = await f.settle();
  assert.match(html, /纳斯达克100/);
  assert.match(html, /data-cs-action="fit" aria-pressed="false"/);
  assert.match(html, /信号后观察期：不设/);
  assert.match(html, /value=""><button type="button" class="text-link" data-cs-action="latest">用最新收盘<\/button>/);
  assert.match(html, /尚未选择条件/);
  assert.ok(html.includes('data-cs-param="rNDays" value="10"'));
  assert.doesNotMatch(html, /data-cs-choice/, 'observation rows need an observation period');
});

test('when nothing matches, each row shows what removing it would leave and export is off', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&r1=50~&dd252=0~' });
  const html = await f.settle();
  assert.match(html, /匹配 <b>0<\/b> 段/);
  assert.match(html, /没有同时满足全部条件的交易日/);
  assert.match(html, /data-cs-action="csv" disabled/);
  assert.match(html, /不满足：当日涨跌/);
  assert.ok(html.includes('<small>取消勾选后</small><b>' + C.count(f.view, { dd252:{ lo:0, hi:null } }).toLocaleString('zh-CN') + '</b> 段'));
  assert.match(html, /<small>勾选后<\/small><b>0<\/b> 段/);
  assert.ok(rowOf(html, 'r1').includes('>手动填写</small>'), 'ranges from the address are typed ones');
  f.click('action', 'csv');
  assert.equal(f.downloads.length, 0);
});

test('CSV holds every episode and the condition source; paging reaches the rest of the table', async () => {
  // Without VIX this walk keeps more than one page of samples; it also shows a VIX outage leaves the study usable.
  const f = fixture({ seed:4, vixMode:'down', hash:'#condition-study?date=latest' });
  let html = await f.settle();
  const fit = C.fit(f.view), r = C.study(f.view, { conditions:fit.conditions });
  assert.ok(r.episodes.length > 15, 'the fixture needs more than one page');
  f.click('action', 'csv');
  const [name, csv] = f.downloads.at(-1), lines = csv.replace(/^﻿/, '').split('\r\n');
  assert.equal(name, '行情条件后表现-纳斯达克100-' + f.data.asOf + '.csv');
  assert.equal(lines.length, r.episodes.length + 1);
  for (const column of ['条件来源', '参照日', '1年自信号日最大跌幅%', 'VIX 收盘', '自信号日最大跌幅%', '最大跌幅窗口']) assert.ok(lines[0].includes('"' + column + '"'), column);
  assert.ok(lines[1].includes('"按 ' + f.data.asOf + ' 读数自动选取"'));
  for (const id of fit.added) assert.ok(lines[1].includes(C.byId[id].label), id);
  assert.ok(lines.at(-1).includes('"' + r.episodes.at(-1).date + '"'));
  const row = date => 'data-cs-event="' + date + '"';
  assert.ok(html.includes(row(r.episodes[0].date)));
  assert.ok(!html.includes(row(r.episodes[15].date)));
  f.click('action', 'next');
  html = await f.settle();
  assert.match(html, /第 2 \/ \d+ 页/);
  assert.ok(html.includes(row(r.episodes[15].date)));
  f.click('action', 'csv');
  assert.equal(f.downloads.at(-1)[1], csv);
  f.click('action', 'prev');
  assert.match(await f.settle(), /第 1 \/ \d+ 页/);
});

test('nearby matching days merge into one segment by default, shown in the count, the table, the detail and the CSV; each day can count on its own', async () => {
  const f = fixture({ hash:'#condition-study?h=1,2,5,21&r1=~-2' });
  let html = await f.settle();
  const r = C.study(f.view, { conditions:{ r1:{ lo:null, hi:-2 } }, gap:21, horizons:[1, 2, 5, 21] }), merged = r.matchingDays - r.episodes.length;
  const e = r.episodes.slice(0, 15).find(x => x.merged.length);
  assert.ok(e, 'the first page needs a segment with merged days');
  assert.ok(html.includes('<span id="cs-gap-label">相近满足日</span><div class="segmented" role="group" aria-labelledby="cs-gap-label">' +
    '<button type="button" id="cs-gap-each" class="" data-cs-gap="1" aria-pressed="false">每天单独计</button><button type="button" id="cs-gap-merge" class="active" data-cs-gap="21" aria-pressed="true">合并为一段</button></div>' +
    '<span class="cs-gap-menu"><div id="cs-gap">合并范围：21 个交易日内 · 约1个月</div></span>'));
  assert.ok(html.includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段 · ' + r.matchingDays.toLocaleString('zh-CN') + ' 个交易日满足条件<small>其中 ' + merged.toLocaleString('zh-CN') + ' 天并入所在段</small>'));
  const last = e.merged.at(-1), until = last.slice(0, 4) === e.date.slice(0, 4) ? last.slice(5) : last;
  assert.ok(html.includes('<small title="并入的满足日：' + e.merged.join('、') + '">并入 ' + e.merged.length + ' 天 · 至 ' + until + '</small>'));
  assert.ok(html.includes('<h2>逐段记录</h2><p>每段取首个满足条件的交易日为信号日 · ' + r.episodes.length + ' 段</p>'));
  assert.ok(html.includes('每段只从首个满足日起算，另 ' + merged.toLocaleString('zh-CN') + ' 个满足日不计入；后续区间仍可能重叠'));
  assert.ok(html.includes(' 段匹配样本</p>') && html.includes('各段实际走势'));
  f.click('event', e.date);
  assert.ok(f.modals.at(-1).includes('并入本段的 ' + e.merged.length + ' 个满足日：'));
  f.click('action', 'csv');
  let lines = f.downloads.at(-1)[1].replace(/^﻿/, '').split('\r\n');
  assert.equal(lines.length, r.episodes.length + 1);
  assert.ok(lines[0].includes('"条件","相近满足日","观察期交易日"') && lines[0].includes('"信号收盘","并入的满足日"'));
  assert.ok(lines.find(line => line.includes('"' + e.date + '"')).includes('"合并 21 个交易日内"'));
  assert.ok(lines.some(line => line.includes('"' + e.date + '"') && line.includes('"' + e.merged.join(' ') + '"')));

  // Each day on its own: the window stays in place, greyed out, and the page reads days again.
  f.spacing(1);
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?gap=1&h=1,2,5,21&r1=~-2');
  const days = C.study(f.view, { conditions:{ r1:{ lo:null, hi:-2 } }, gap:1, horizons:[1, 2, 5, 21] });
  assert.equal(days.episodes.length, r.matchingDays, 'every merged day becomes a sample of its own');
  assert.ok(html.includes('data-cs-gap="1" aria-pressed="true">每天单独计</button><button type="button" id="cs-gap-merge" class="" data-cs-gap="21" aria-pressed="false">合并为一段</button></div>' +
    '<span class="cs-gap-menu is-idle" title="选择后改为合并为一段"><div id="cs-gap">合并范围：21 个交易日内 · 约1个月</div></span>'));
  assert.ok(html.includes('匹配 <b>' + days.episodes.length.toLocaleString('zh-CN') + '</b> 个交易日'));
  assert.ok(html.includes('<h2>逐日记录</h2><p>每个满足条件的交易日都是信号日 · ' + days.episodes.length + ' 天</p>'));
  assert.ok(html.includes('每个满足日单独计；相近日期的较长期限结果大量重叠'));
  assert.doesNotMatch(html, /天并入所在段|并入 \d+ 天 · 至/);
  assert.equal(days.summary[1].n + days.summary[1].pending + days.summary[1].gap, days.episodes.length, 'every counted day has a 1-day result or a status');
  f.click('event', days.episodes[0].date);
  assert.doesNotMatch(f.modals.at(-1), /并入本段/);
  f.click('action', 'csv');
  lines = f.downloads.at(-1)[1].replace(/^﻿/, '').split('\r\n');
  assert.equal(lines.length, days.episodes.length + 1);
  assert.ok(lines[1].includes('"每天单独计"'));

  // Picking a window while each day counts merges again with that window; merging again returns to the last one.
  f.ui.choose('gap', '63');
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?gap=63&h=1,2,5,21&r1=~-2');
  assert.ok(html.includes('匹配 <b>' + C.study(f.view, { conditions:{ r1:{ lo:null, hi:-2 } }, gap:63, horizons:[1, 2, 5, 21] }).episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  f.spacing(1);
  html = await f.settle();
  assert.ok(html.includes('data-cs-gap="63" aria-pressed="false">合并为一段') && html.includes('合并范围：63 个交易日内 · 约3个月'));
  f.spacing(63);
  await f.settle();
  assert.equal(f.location.hash, '#condition-study?gap=63&h=1,2,5,21&r1=~-2');
  f.ui.choose('gap', '21');
  await f.settle();
  assert.equal(f.location.hash, '#condition-study?h=1,2,5,21&r1=~-2', 'the default window stays out of the address');
  // An address with a window the page does not offer falls back to the default.
  const odd = fixture({ hash:'#condition-study?gap=7&h=1,2,5,21&r1=~-2' });
  assert.ok((await odd.settle()).includes('匹配 <b>' + r.episodes.length.toLocaleString('zh-CN') + '</b> 段'));
});

test('an episode opens its own path, outcomes, fall and readings', async () => {
  const f = fixture({ seed:4, hash:'#condition-study?date=latest' });
  await f.settle();
  const fit = C.fit(f.view), r = C.study(f.view, { conditions:fit.conditions });
  const old = r.episodes.at(-1), latest = r.episodes[0];
  f.click('event', old.date);
  let modal = f.modals.at(-1);
  assert.match(modal, /<svg data-cs-chart="event"[^>]+role="img"/);
  assert.ok(modal.includes(old.date + ' · 纳斯达克100'));
  assert.match(modal, /已走完 252 个交易日/);
  assert.ok(modal.includes(old.outcomes[252].date));
  assert.match(modal, /实际期末日/);
  assert.ok(modal.includes('自信号日最大跌幅 <b>' + pct(old.fall.pct) + '</b>'));
  for (const [g, title] of C.groups) assert.equal(modal.includes('<h3>' + title + '</h3>'), g !== 'obs', g);
  assert.equal((modal.match(/class="is-active"/g) || []).length, fit.added.length);
  f.click('event', latest.date);
  modal = f.modals.at(-1);
  assert.match(modal, /已观察 \d+ \/ 252 个交易日/);
  assert.match(modal, /未到期/);
  f.click('event', '1900-01-01');
  assert.equal(f.modals.length, 2);
});

test('the chart tooltip follows the keyboard and the pointer, and hides when focus leaves', async () => {
  const f = fixture({ seed:4, hash:'#condition-study?date=latest' });
  await f.settle();
  const fit = C.fit(f.view), r = C.study(f.view, { conditions:fit.conditions });
  const spread = new Map(C.spread(f.data, r.episodes.map(e => e.index)).map(x => [x.k, x]));
  const now = new Map(C.path(f.data, f.data.last, C.lookback, 0));
  const tip = { hidden:true, style:{}, offsetWidth:200, children:[], replaceChildren(...nodes) { this.children = nodes; }, setAttribute(k) { if (k === 'hidden') this.hidden = true; } };
  const cross = { attrs:{}, setAttribute(k, v) { this.attrs[k] = v; } };
  const svg = { dataset:{ csChart:'main' }, matches:s => s === 'svg[data-cs-chart]', closest:s => s === 'svg[data-cs-chart]' ? svg : null,
    querySelector:s => s === '.cs-crosshair' ? cross : null, parentElement:{ querySelector:s => s === '.cs-tooltip' ? tip : null },
    getBoundingClientRect:() => ({ left:0, width:1200 }) };
  const lines = () => tip.children.map(text);
  const key = (k, shiftKey = false) => f.listeners.keydown({ target:svg, key:k, shiftKey, preventDefault() {} });
  f.listeners.focusin({ target:svg });
  assert.equal(tip.hidden, false);
  assert.equal(lines()[0], '信号日');
  assert.ok(lines().includes('0.00% 最新'));
  assert.equal(cross.attrs.visibility, 'visible');
  key('ArrowRight', true);
  assert.equal(lines()[0], '信号后 21 个交易日');
  assert.ok(lines().includes(pct(spread.get(21).median - 100) + ' 中位数'));
  assert.ok(lines().includes(spread.get(21).n + ' 段 有数据的样本'));
  assert.ok(!lines().some(x => x.endsWith('最新')));
  key('Home');
  assert.equal(lines()[0], '信号前 63 个交易日');
  assert.ok(lines().includes(pct(now.get(-63) - 100) + ' 最新'));
  key('End');
  assert.equal(lines()[0], '信号后 252 个交易日');
  key('a');
  assert.equal(lines()[0], '信号后 252 个交易日');
  f.listeners.pointermove({ target:svg, clientX:58 + (126 + 63) / 315 * 1022 });
  assert.equal(lines()[0], '信号后 126 个交易日');
  f.listeners.pointermove({ target:{ closest:() => null } });
  assert.equal(tip.hidden, true);
  f.listeners.focusin({ target:svg });
  f.listeners.focusout({ target:svg });
  assert.equal(tip.hidden, true);
  assert.equal(cross.attrs.visibility, 'hidden');
});

test('wrong source identity and load failures are explicit, and retry reloads', async () => {
  const wrong = fixture({ badIdentity:true, hash:'#condition-study?date=latest' });
  let html = await wrong.settle();
  assert.match(html, /缺少 \^NDX 的美元价格指数日线/);
  assert.doesNotMatch(html, /信号前后的走势/);
  wrong.ui.choose('market', 'spx');
  html = await wrong.settle();
  assert.match(html, /cs-conditions-title/);
  assert.ok(html.includes('<b>—</b><small>缺纳斯达克100日线</small>'), 'the other index names what is missing');
  const total = fixture({ dividends:'included' });
  assert.match(await total.settle(), /\^NDX 缺少不含分红的价格指数口径/);
  const failed = fixture({ fail:true });
  html = await failed.settle();
  assert.match(html, /缺少日线 &lt;503&gt;/);
  assert.match(html, /data-cs-action="retry"/);
  failed.state.fail = false;
  failed.click('action', 'retry');
  html = await failed.settle();
  assert.match(html, /cs-conditions-title/);
});

test('VIX loads once for both indices, names its exact gaps, and a VIX outage leaves the index study intact', async () => {
  const f = fixture({ hash:'#condition-study?date=latest' });
  let html = await f.settle();
  const now = id => html.match(new RegExp('id="cs-' + id + '-on"[\\s\\S]*?<span class="cs-now"><b>([^<]*)</b><small>([^<]*)</small>'))?.slice(1);
  assert.ok(f.data.vix && f.data.vix.missing.length === 1, 'the fixture has one session without a Cboe close');
  assert.equal(now('vix')[0], f.vix.at(-1)[1].toFixed(2));
  assert.match(now('vix')[1], /^分位 /);
  assert.ok(html.includes('缺 ' + f.data.vix.missing[0] + ' 的读数，当日按未知处理'));
  f.ui.choose('market', 'spx');
  await f.settle();
  assert.equal(f.state.fetches.filter(url => url.startsWith('data/condition-study/catalog.json')).length, 1, 'both indices share one VIX download');

  const lagging = fixture({ vix:vixFor(sessions(walk(2600, 2))).slice(0, -1), hash:'#condition-study?date=latest' });
  html = await lagging.settle();
  const asOf = lagging.data.asOf;
  const lagNow = id => html.match(new RegExp('id="cs-' + id + '-on"[\\s\\S]*?<span class="cs-now"><b>([^<]*)</b><small>([^<]*)</small>'))?.slice(1);
  assert.deepEqual(lagNow('vix'), ['—', '缺 ' + asOf + ' VIX'], 'a VIX file that stops a day early names the missing date');
  assert.deepEqual(lagNow('vix5'), ['—', '缺 ' + asOf + ' VIX']);
  // VIX still has history, so the row can be ticked; with no reading to take a range from it waits for typed numbers.
  assert.doesNotMatch(html, /id="cs-vix-on"[^>]*disabled/);
  lagging.toggle('vix', true);
  html = await lagging.settle();
  assert.equal(lagging.location.hash, '#condition-study?date=latest');
  assert.ok(checked(html, 'vix') && rowOf(html, 'vix').includes('<small class="cs-mode">填写范围后生效</small>'));

  const down = fixture({ vixMode:'down', hash:'#condition-study?date=latest' });
  html = await down.settle();
  assert.match(html, /缺 VIX 日线：VIX 目录加载失败（503）/);
  assert.match(html, /id="cs-vix-on"[^>]*disabled/, 'no VIX history at all, nothing to tick');
  // Without a reference date there is no reading column, so the row itself names the gap.
  const plain = fixture({ vixMode:'down' });
  assert.ok(rowOf(await plain.settle(), 'vix').includes('<small class="cs-gap">缺 VIX 日线</small>'));
  assert.match(html, /cs-conditions-title/);
  assert.ok(!html.includes('ds-loading'), 'the index study still renders');

  const unordered = fixture({ vixMode:'unordered' });
  assert.match(await unordered.settle(), /缺 VIX 日线：VIX 日线的日期、顺序或读数有误/);

  const stale = fixture({ vixMode:'stale' });
  assert.match(await stale.settle(), /最近一次更新失败，保留原读数/);
});

test('each indicator explains itself, and the match explains why it ticked or skipped it', async () => {
  const f = fixture({ hash:'#condition-study?date=latest' });
  const html = await f.settle();
  const fit = C.fit(f.view), r = C.study(f.view, { conditions:fit.conditions });
  const pop = id => html.match(new RegExp('<div id="cs-info-' + id + '" class="cs-info-pop" popover>(.*?)</div>'))?.[1] || '';
  for (const m of C.metrics) if (m.source !== 'obs') {
    assert.ok(html.includes('<button type="button" class="cs-info" popovertarget="cs-info-' + m.id + '" aria-label="关于' + nameOf(m) + '">i</button>'), m.id);
    assert.ok(pop(m.id).startsWith('<b>' + nameOf(m) + '</b><p>'), m.id);
  }
  assert.doesNotMatch(html, /<label[^>]*>(?:(?!<\/label>).)*<button/, 'an info button is never nested inside a label');
  // A place in the calendar has no percentile; the distance from the midterm still has one.
  const note = id => html.match(new RegExp('id="cs-' + id + '-on"[\\s\\S]*?<span class="cs-now"><b>[^<]*</b><small>([^<]*)</small>'))?.[1];
  for (const id of ['term', 'month', 'weekday']) assert.equal(note(id), '', id);
  assert.match(note('midterm'), /^分位 /);
  const rule = pop('fit');
  assert.ok(rule.includes('依次尝试 ' + C.fitOrder.length + ' 项：距252日高点、近21日、近5日、当日、距200日线、VIX、波动率、近3日、近63日。'));
  assert.ok(rule.includes('其余项目不自动尝试，可手动勾选或填写。'));
  const kept = fit.steps.find(s => s.kept), keptAt = C.fitOrder.indexOf(kept.id) + 1;
  assert.ok(pop(kept.id).includes('按参照日匹配第 ' + keptAt + ' 项：') && pop(kept.id).includes('加入时仍有 ' + kept.episodes + ' 段，已勾选。'), kept.id);
  const skipped = fit.steps.find(s => s.band && !s.kept);
  assert.ok(pop(skipped.id).includes('加入时只剩 ' + skipped.episodes + ' 段，少于 10 段，未勾选'), skipped.id);
  const now = r.previews[skipped.id].episodes;
  if (now !== skipped.episodes) assert.ok(pop(skipped.id).includes('按现有条件勾选会剩 ' + now + ' 段'));
  assert.ok(pop('rsi14').includes('按参照日匹配不尝试此项。勾选后按参照日读数取 '), 'a reading outside the automatic list says so');
  assert.match(pop('ddMax'), /收盘比 2001 年数据起点以来的最高收盘低多少/);
  assert.match(pop('vix'), /研究纳斯达克100时也用它/);
  assert.match(pop('vix'), /数据：Cboe 官方日收盘，2001-01-02 至 /);
  assert.match(pop('drops'), /不含信号日/);

  f.toggle('rsi14', true);
  const manual = await f.settle();
  const after = id => manual.match(new RegExp('<div id="cs-info-' + id + '" class="cs-info-pop" popover>(.*?)</div>'))?.[1] || '';
  assert.match(after('rsi14'), /已勾选 (?:[≥≤] \d+|\d+ 至 \d+)，范围随参照日；取消勾选后匹配 \d+ 段。/);
  assert.match(after('up'), /勾选后按参照日读数取 |参照日读数未知/);
});

test('an info popover opens under its button, inside the window, and upward near the bottom edge', async () => {
  const f = fixture();
  await f.settle();
  const style = {}, pop = { id:'cs-info-vix', classList:{ contains:name => name === 'cs-info-pop' }, style, offsetHeight:180 };
  f.nodes['[popovertarget="cs-info-vix"]'] = { getBoundingClientRect:() => ({ left:1500, top:300, bottom:318 }) };
  f.listeners.beforetoggle({ target:pop, newState:'open' });
  assert.deepEqual(style, { width:'360px', left:String(1600 - 360 - 16) + 'px', top:String(1000 + 318 + 6) + 'px' });
  f.listeners.toggle({ target:pop, newState:'open' });
  assert.equal(style.top, String(1000 + 318 + 6) + 'px', 'enough room below keeps it under the button');
  f.nodes['[popovertarget="cs-info-vix"]'] = { getBoundingClientRect:() => ({ left:20, top:820, bottom:838 }) };
  f.listeners.beforetoggle({ target:pop, newState:'open' });
  f.listeners.toggle({ target:pop, newState:'open' });
  assert.equal(style.top, String(1000 + 820 - 6 - 180) + 'px');
  assert.equal(style.left, '20px');
  const untouched = { ...style };
  f.listeners.beforetoggle({ target:{ ...pop, classList:{ contains:() => false } }, newState:'open' });
  f.listeners.beforetoggle({ target:pop, newState:'closed' });
  assert.deepEqual(style, untouched);
});

test('old 指数大跌 links open here with the same settings', async () => {
  const f = fixture();
  await f.settle();
  assert.equal(f.ui.legacy('#drop-study'), '#condition-study?obs=2&gap=1&r1=~-5&recov=no');
  assert.equal(f.ui.legacy('#drop-study?threshold=7&wait=5&group=recovered&recovery=high&trend=below&market=spx'),
    '#condition-study?market=spx&obs=5&basis=high&gap=1&dropsPct=7&r1=~-7&ma200p=~0&recov=yes');
  const g = fixture({ hash:f.ui.legacy('#drop-study?threshold=3&repeat=first') });
  const html = await g.settle();
  assert.ok(html.includes('<div id="cs-wait">信号后观察期：2 个交易日</div>'));
  assert.ok(html.includes('data-cs-gap="1" aria-pressed="true">每天单独计'));
  assert.ok(html.includes('data-cs-choice="recov" data-value="no" aria-pressed="true"'));
  assert.ok(html.includes('近 21 日跌超 <input class="cs-param" type="number" inputmode="decimal" data-cs-param="dropsPct" value="3"'));
  const expected = C.study(g.frameFor({ wait:2, params:{ dropsPct:3 } }), { conditions:{ r1:{ lo:null, hi:-3 }, drops:{ lo:0, hi:0 }, recov:{ lo:0, hi:0 } }, gap:1 });
  assert.ok(html.includes('匹配 <b>' + expected.episodes.length.toLocaleString('zh-CN') + '</b> 个交易日'));
});

// The card on the reference date's rare situations, from its opening tag to the conditions.
const cardOf = html => html.slice(html.indexOf('<section class="cs-ev'), html.indexOf('<section class="cs-conditions'));
const typed = list => C.metrics.filter(m => list[m.id]).map(m => m.id + '=' + C.formatRange(list[m.id])).join('&');
const keysOf = html => [...cardOf(html).matchAll(/data-cs-situation="([^"]+)"/g)].map(x => x[1]);
// What the card shows, written out from the model's result: the names, the summary, and each situation's two rows.
const terms = { 1:'1日', 2:'2日', 3:'3日', 4:'4日', 5:'1周', 10:'2周', 21:'1个月', 63:'3个月', 126:'半年', 252:'1年', 504:'2年' };
const H4 = [5, 21, 63, 252];
function situationName(e, peer = '标普500') {
  const t = e.tier, c = e.conditions, line = e.params.maNDays, slope = c.maSlope, minus = v => String(v).replace('-', '−');
  // A followed situation with the ranges around the day's readings.
  if (e.family === 'zone') return '在' + (slope ? (slope.lo === 0 ? '上升的 ' : '下降的 ') : ' ') + line + ' 日均线下方' +
    (c.maN.hi === 0 ? '不到 ' + -c.maN.lo + '%' : ' ' + -c.maN.hi + '% 至 ' + -c.maN.lo + '%');
  if (e.family === 'open') return '单日跌超 ' + t + '% 后第 ' + c.sinceOpen.lo + ' 至 ' + c.sinceOpen.hi + ' 个交易日收复比例 ' + minus(c.openRecovery.lo) + '%' +
    (c.openRecovery.hi === null ? ' 以上' : ' 至 ' + minus(c.openRecovery.hi) + '%');
  if (e.family === 'pair') return '21 个交易日内第二次单日跌超 ' + t + '% 后第 ' + c.pairAge.lo + ' 至 ' + c.pairAge.hi + ' 个交易日';
  if (e.family === 'ddZone') return '距 252 日最高收盘回撤 ' + c.dd252.lo + '% 至 ' + c.dd252.hi + '%';
  if (e.family === 'vixZone') return 'VIX ' + c.vix.lo + ' 至 ' + c.vix.hi;
  if (e.family === 'rsiZone') return '14 日 RSI ' + c.rsi14.lo + ' 至 ' + c.rsi14.hi;
  return {
    up1:'当日涨 ' + t + '% 以上', down1:'当日跌 ' + t + '% 以上', repeatDrop:'21 个交易日内再次单日跌 ' + t + '% 以上',
    dropRally:'前一日跌 ' + t + '% 以上后当日涨 ' + t + '% 以上', rallyDrop:'前一日涨 ' + t + '% 以上后当日跌 ' + t + '% 以上',
    up3:'近 3 日涨 ' + t + '% 以上', down3:'近 3 日跌 ' + t + '% 以上', up5:'近 5 日涨 ' + t + '% 以上', down5:'近 5 日跌 ' + t + '% 以上',
    up21:'近 21 日涨 ' + t + '% 以上', down21:'近 21 日跌 ' + t + '% 以上',
    upDays:'连续收涨 ' + t + ' 天以上', downDays:'连续收跌 ' + t + ' 天以上', upWeeks:'连续收涨 ' + t + ' 周以上', downWeeks:'连续收跌 ' + t + ' 周以上',
    upMonths:'连续收涨 ' + t + ' 个月以上', downMonths:'连续收跌 ' + t + ' 个月以上',
    quickRecovery:'单日跌超 ' + t + '% 后 5 个交易日内已收复跌前收盘', wonBack:'单日跌超 ' + t + '% 后 5 个交易日内未收复而当日收复跌前收盘',
    drawdown:'距 252 日最高收盘的回撤首次达到 ' + t + '%', newHigh:'距历史最高收盘回撤 ' + t + '% 以上后当日再创新高',
    newLow:'相隔 ' + t + ' 个交易日以上后当日再创 252 日新低',
    ['crossUp' + line]:'在 ' + line + ' 日均线下方 ' + t + ' 个交易日以上后当日升破', ['crossDown' + line]:'在 ' + line + ' 日均线上方 ' + t + ' 个交易日以上后当日跌破',
    golden:'50 日线当日升破 200 日线', death:'50 日线当日跌破 200 日线',
    above200:'高于 200 日均线 ' + t + '% 以上',
    vixSpike:'VIX 前 63 个交易日都低于 ' + t + ' 后当日收于 ' + t + ' 以上',
    vixLow:'VIX ' + t + ' 以下', vixJump:'VIX 当日升 ' + t + '% 以上', vixDrop:'VIX 当日降 ' + t + '% 以上',
    vixSurge:'VIX 近 5 日升 ' + t + '% 以上', vixEase:'VIX 距近 21 日最高回落 ' + t + '% 以上',
    rsiHigh:'14 日 RSI ' + t + ' 以上',
    beatPeerDay:'当日比' + peer + '强 ' + t + ' 个百分点以上', lagPeerDay:'当日比' + peer + '弱 ' + t + ' 个百分点以上',
    beatPeerWeek:'近 5 日比' + peer + '强 ' + t + ' 个百分点以上', lagPeerWeek:'近 5 日比' + peer + '弱 ' + t + ' 个百分点以上',
    beatPeer:'近 21 日比' + peer + '强 ' + t + ' 个百分点以上', lagPeer:'近 21 日比' + peer + '弱 ' + t + ' 个百分点以上',
    ytdUp:'年初至今涨 ' + t + '% 以上', ytdDown:'年初至今跌 ' + t + '% 以上',
    beforeMidterm:'中期选举前一周内', midtermDay:'中期选举当天', afterMidterm:'中期选举后一周内',
    beforeElection:'总统大选前一周内', electionDay:'总统大选当天', afterElection:'总统大选后一周内'
  }[e.family];
}
const pct1 = v => v == null ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + '%';
const verdictTags = { ret:{ higher:['更高', 'is-good'], lower:['更低', 'is-bad'], same:['差不多', 'is-same'], unclear:['看不清', 'is-unclear'] },
  dip:{ higher:['更浅', 'is-good'], lower:['更深', 'is-bad'], same:['差不多', 'is-same'], unclear:['看不清', 'is-unclear'] } };
// A horizon is two columns: the number, right aligned under the horizon's heading with the up share below it, then the
// verdict with the number of separate periods below it when there are too few to tell.
function cellHtml(c, kind) {
  const j = c[kind];
  if (!c.n) return '<td class="cs-ev-num">' + (kind === 'ret' ? '—' : '') + '</td><td class="cs-ev-mark">' + (kind === 'ret' ? '<small>无历史</small>' : '') + '</td>';
  const few = j?.verdict === 'unclear' && (kind === 'ret' || c.ret.verdict !== 'unclear') ? '<small>不重叠 ' + c.periods + ' 段</small>' : '';
  const up = kind === 'ret' ? '<small>上涨 ' + Math.round(c.upPct) + '%</small>' : '';
  const tag = j ? '<span class="cs-ev-tag ' + verdictTags[kind][j.verdict][1] + '">' + verdictTags[kind][j.verdict][0] + '</span>' : '';
  return '<td class="cs-ev-num">' + pct1(kind === 'ret' ? c.median : c.low) + up + '</td><td class="cs-ev-mark">' + tag + few + '</td>';
}
// The big drop a situation follows on the reference date: its date, its fall and how much of it has come back.
const fallHtml = f => f ? '<small class="cs-ev-fall">' + f.date + ' 跌 ' + Math.abs(f.move).toFixed(2) + '%，收复比例 ' + f.share.toFixed(1).replace('-', '−') + '%</small>' : '';
// The stay under the 200-day line a zone situation follows: since when, how long, and how far below now and at its deepest.
const stayHtml = s => !s ? '' : '<small class="cs-ev-stay">' + (s.days === 1 ? '当日跌破，低于均线 ' + Math.abs(s.gap).toFixed(2) + '%' :
  s.date + ' 跌破，已在下方 ' + s.days + ' 个交易日，低于均线 ' + Math.abs(s.gap).toFixed(2) + '%，最深时 ' + Math.abs(s.deepest).toFixed(2) + '%') + '</small>';
// How long a followed level has lasted: since the 252-day high close and how far below it, or since VIX rose to 22 or the
// RSI fell to 30, with the reading now and at its extreme.
const spellHtml = e => {
  const s = e.spell;
  if (!s) return '';
  return '<small class="cs-ev-stay">' + (e.family === 'ddZone' ? s.date + ' 为最高收盘，已过 ' + s.days + ' 个交易日，回撤 ' + s.value.toFixed(2) + '%，最深时 ' + s.extreme.toFixed(2) + '%' :
    e.family === 'vixZone' ? (s.days === 1 ? '当日升到 22 以上，VIX ' + s.value.toFixed(2) : s.date + ' 起在 22 以上，已 ' + s.days + ' 个交易日，VIX ' + s.value.toFixed(2) + '，最高时 ' + s.extreme.toFixed(2)) :
    (s.days === 1 ? '当日跌到 30 以下，RSI ' + s.value.toFixed(1) : s.date + ' 起在 30 以下，已 ' + s.days + ' 个交易日，RSI ' + s.value.toFixed(1) + '，最低时 ' + s.extreme.toFixed(1))) + '</small>';
};
// The two big drops a pair situation follows.
const pairHtml = p => !p ? '' : '<small class="cs-ev-fall">' + p.first.date + ' 跌 ' + Math.abs(p.first.move).toFixed(2) + '%，' + p.second.date + ' 跌 ' +
  Math.abs(p.second.move).toFixed(2) + '%</small>';
// Under the name: the days compared, or with nearby days merged the segments and the days they hold.
function rowsHtml(name, cells, use, hs = H4, anchor = '信号日', fall = null, stay = null, pair = null, spell = '', gap = 21) {
  const most = Math.max(...hs.map(h => cells[h].n)), held = cells[hs.find(h => cells[h].n === most)].days, base = use ? '' : ' is-base';
  const n = use && gap > 1 && most ? most.toLocaleString('zh-CN') + ' 段 · ' + held.toLocaleString('zh-CN') : most.toLocaleString('zh-CN');
  return '<tr class="cs-ev-first' + base + '"><th scope="row" rowspan="2" class="cs-ev-name">' + name + fallHtml(fall) + stayHtml(stay) + spell + pairHtml(pair) + '<small>' + n + ' 天</small>' + (use || '') + '</th>' +
    '<td class="cs-ev-what">涨跌中位数</td>' + hs.map(h => cellHtml(cells[h], 'ret')).join('') + '</tr><tr class="cs-ev-second' + base + '"><td class="cs-ev-what">自' + anchor +
    '最大跌幅</td>' + hs.map(h => cellHtml(cells[h], 'dip')).join('') + '</tr>';
}
const headHtml = hs => '<thead><tr><th scope="col">情形</th><th scope="col"><span class="cs-ev-hidden">比较</span></th>' +
  hs.map(h => '<th scope="col" class="cs-ev-num">' + terms[h] + '</th><th scope="col" class="cs-ev-mark"><span class="cs-ev-hidden">判断</span></th>').join('') + '</tr></thead>';
// What the card follows every day, and the words for a close where none of it applies; with VIX unknown on the day,
// nothing is said about it.
const followText = t => '收在 ' + t.line + ' 日均线下方、距 252 日最高收盘回撤 ' + t.dip + '% 以上、VIX ' + t.vix + ' 以上、14 日 RSI ' + t.rsi + ' 以下' +
  (t.drop === null ? '' : '、单日跌超 ' + t.drop + '% 尚未收复') + '时每天列出';
const unfollowedText = (t, vix = true) => '不在 ' + t.line + ' 日均线下方，距 252 日最高收盘回撤不到 ' + t.dip + '%，' + (vix ? 'VIX 低于 ' + t.vix + '，' : '') + '14 日 RSI 高于 ' + t.rsi +
  (t.drop === null ? '' : '，没有尚未收复的单日跌超 ' + t.drop + '% 的大跌');
const vixKnown = s => !s.unknown.some(u => u.family === 'vixZone');
// Every trading day, then the situations followed every day and the rare ones, each group under its heading.
function groupHtml(s, title, note, list, none) {
  const span = 2 + 2 * s.horizons.length;
  return '<tbody><tr class="cs-ev-group"><th scope="rowgroup" colspan="' + span + '">' + title + '<small>' + note + '</small></th></tr>' + (list.length ?
    list.map(e => rowsHtml(situationName(e), e.cells, useButton(e.key, false), s.horizons, '信号日', e.fall, e.stay, e.pair, spellHtml(e), s.gap)).join('') :
    '<tr class="cs-ev-none"><td colspan="' + span + '">' + none + '</td></tr>') + '</tbody>';
}
const bodyHtml = s => '<tbody>' + rowsHtml('全部交易日', s.normal, null, s.horizons) + '</tbody>' +
  groupHtml(s, '持续跟踪', followText(s.track), s.tracked, unfollowedText(s.track, vixKnown(s)) + '。') + groupHtml(s, '少见情形', '历史上不到 1% 的交易日才有', s.events, '没有碰上历史上少见的情形。');
// The situations the card lists, in its order.
const listed = s => [...s.tracked, ...s.events];
// A situation's two buttons, both always there with both labels: use it in place of the page's conditions, and add it to
// them. `add` is 'add', 'within' (the conditions already meet it) or why it cannot be added; with none given the page has
// no condition, or is the situation itself when it is in use. Pressed, either takes the situation out again.
const OFF = '再点一次，从条件中去掉这一情形';
const useTag = (key, used, title) => '<button type="button" class="btn cs-ev-use" data-cs-situation="' + key + '" aria-pressed="' + used + '"' +
  (title ? ' title="' + title + '"' : '') + '><span class="cs-ev-on">✓ 已用作条件</span><span class="cs-ev-off">用作条件</span></button>';
const addTag = (key, add) => '<button type="button" class="btn cs-ev-add" data-cs-add="' + key + '"' + (['add', 'within'].includes(add) ? '' : ' aria-disabled="true"') +
  ' aria-pressed="' + (add === 'within') + '" title="' + (add === 'within' ? OFF : add === 'add' ? '保留现有条件，再加上这一情形' : add) + '">' +
  '<span class="cs-ev-on">✓ 已在条件中</span><span class="cs-ev-off">＋ 叠加条件</span></button>';
const useButton = (key, used, add = null) => '<span class="cs-ev-actions">' +
  (used ? useTag(key, true, OFF) + addTag(key, '当前条件就是这一情形') : add ? useTag(key, false, '以这一情形替换现有条件') + addTag(key, add) :
    useTag(key, false, '') + addTag(key, '当前没有条件可叠加')) + '</span>';
const subtitle = date => '<p>' + date + ' 收盘需要持续跟踪的情形和少见情形，与全部交易日比较之后的表现</p>';
// Horizons in a row read as one stretch.
function stretch(list, all) {
  const runs = [];
  for (const h of list) if (runs.length && all.indexOf(h) === all.indexOf(runs.at(-1).at(-1)) + 1) runs.at(-1).push(h); else runs.push([h]);
  return runs.map(r => r.length > 1 ? terms[r[0]] + '至' + terms[r.at(-1)] : terms[r[0]]).join('、');
}
function summaryHtml(s) {
  const words = { ret:{ higher:'涨得更多', lower:'涨得更少' }, dip:{ lower:'跌得更深', higher:'回落更浅' } }, items = [], same = [], unclear = [], hs = s.horizons;
  for (const e of listed(s)) {
    const parts = [];
    for (const kind of ['ret', 'dip']) for (const v of Object.keys(words[kind])) {
      const list = hs.filter(h => e.cells[h][kind].verdict === v);
      if (list.length) parts.push(words[kind][v] + '（' + stretch(list, hs) + '）');
    }
    if (parts.length) { items.push('<li><b>' + situationName(e) + '</b>：' + parts.join('，') + '</li>'); continue; }
    const blind = hs.filter(h => e.cells[h].ret.verdict === 'unclear' || e.cells[h].dip.verdict === 'unclear');
    if (blind.length === hs.length) unclear.push(situationName(e));
    else same.push(situationName(e) + (blind.length ? '（' + stretch(blind, hs) + '看不清）' : ''));
  }
  return '<div class="cs-ev-summary">' + (items.length ? '<p>历史上之后与平常明显不同：</p><ul>' + items.join('') + '</ul>' : '<p>历史上之后没有一项与平常明显不同。</p>') +
    (same.length ? '<p class="cs-ev-rest"><b>与平常差不多：</b>' + same.join('、') + '</p>' : '') +
    (unclear.length ? '<p class="cs-ev-rest"><b>历史太少，看不清：</b>' + unclear.join('、') + '</p>' : '') + '</div>';
}
// The latest close a fixed number of sessions after a crash, for a card with several rare situations.
function crashed(fall = .92) {
  const closes = walk(2600, 2), n = closes.length;
  closes[n - 1] = Number((closes[n - 2] * fall).toFixed(2));
  return sessions(closes);
}
// English for every piece of Chinese text the card shows, as the page's language layer finds it.
const I18n = require('../assets/i18n.js');
const dictionaryDir = require('node:path').join(__dirname, '..', 'assets', 'i18n');
for (const name of fs.readdirSync(dictionaryDir).filter(x => /^en-.*\.js$/.test(x))) I18n.add('en', require(require('node:path').join(dictionaryDir, name)));
const CJK = /[㐀-鿿]/;
const untranslated = html => [...html.replace(/<[^>]*>/g, '\u0000').split('\u0000'), ...[...html.matchAll(/aria-label="([^"]*)"/g)].map(m => m[1])]
  .map(t => t.trim()).filter(t => CJK.test(t)).filter(t => { const en = I18n.translate(t, { lang:'en' }); return en == null || CJK.test(en); });

test('a reference date lists the situations of that close followed every day and the rare ones, beside every trading day; using one types its ranges and lookbacks', async () => {
  const f = fixture();
  let html = await f.settle();
  assert.ok(!html.includes('<section class="cs-ev'), 'no card without a reference date');
  f.click('action', 'latest');
  // The page draws first and says the run is going; the card fills in after it.
  const pending = f.renders.at(-1);
  assert.ok(pending.includes('<section class="cs-ev is-pending" aria-labelledby="cs-ev-title" aria-busy="true">'));
  assert.ok(pending.includes('<p class="cs-ev-wait" role="status">正在查找 ' + f.data.asOf + ' 收盘的持续跟踪与少见情形…</p>' +
    '<div class="cs-ev-progress" aria-hidden="true"><span id="cs-events-bar" style="width:0.0%"></span></div>'));
  assert.ok(pending.includes('cs-conditions'), 'the rest of the page is already there');
  const drawn = f.renders.length;
  html = await f.done();
  assert.equal(f.renders.length - drawn, 1, 'the page is drawn again once, when the result is ready');
  const s = C.events(f.view, { ref:f.data.last });
  assert.ok(s.tracked.length >= 2 && s.events.length >= 2 && s.common.length >= 1, 'the fixture has situations followed every day, rare ones and a common one');
  assert.ok(s.tracked.some(e => e.family === 'zone') && s.tracked.some(e => e.family === 'open'), 'under the 200-day line, after a big drop');
  assert.equal(f.location.hash, '#condition-study?date=latest&mode=manual', 'showing the card changes no condition');
  const card = cardOf(html);
  assert.ok(card.startsWith('<section class="cs-ev" aria-labelledby="cs-ev-title" aria-busy="false"><div class="cs-ev-head"><div class="cs-ev-title"><h2 id="cs-ev-title">这一天的持续跟踪与少见情形</h2>'));
  assert.ok(card.includes(subtitle(f.data.asOf)));
  assert.ok(card.includes(summaryHtml(s)), 'the summary names each clear difference and the rest');
  assert.ok(card.includes(headHtml(H4)), 'each horizon heads its number column, with the verdict beside it');
  // Every trading day first, then each situation with its two rows, in the model's order: those followed every day, then
  // the rare ones.
  assert.ok(card.includes(bodyHtml(s)), 'the rows are the model\'s');
  assert.deepEqual(keysOf(html), listed(s).map(e => e.key));
  assert.ok(card.includes('<tr class="cs-ev-group"><th scope="rowgroup" colspan="10">持续跟踪<small>收在 200 日均线下方、距 252 日最高收盘回撤 10% 以上、VIX 22 以上、14 日 RSI 30 以下、单日跌超 ' +
    s.track.drop + '% 尚未收复时每天列出</small></th></tr>'));
  const zone = s.tracked.find(e => e.family === 'zone');
  assert.ok(card.includes(stayHtml(zone.stay)) && zone.stay.days > 1, 'the stay under the line is named under its name');
  for (const e of s.common) assert.ok(!card.includes(situationName(e)), e.key + ' is shared by too many days to be listed');
  assert.ok(card.includes('popovertarget="cs-info-events" aria-label="这些情形如何挑选和比较"'));
  assert.ok(card.includes('<p>持续跟踪的六类不论多常见都列出：收盘在 200 日均线下方、距 252 日最高收盘回撤 10% 以上、VIX 22 以上或 14 日 RSI 30 以下的每一天；' +
    '单日跌幅大到历史上不到 1% 的交易日才有的大跌，收盘回到跌前收盘之前每天列出，最多 252 个交易日；21 个交易日内接连两次这样的大跌，两次都收复之前每天列出。' +
    '回撤和 RSI 在平常的读数上、VIX 在 20 至 22 时，之后都与全部交易日几乎一样，所以从回调（10%）、VIX 22 和超卖（30）起才列出。</p>'));
  assert.ok(card.includes('<p>持续跟踪的情形与读数相近的历史交易日比较：交易日数、低于均线的幅度、回撤、VIX 高于 20 的部分、RSI 低于 50 的部分和尚未收复的部分（100% 减收复比例）' +
    '各取这一天读数的 0.6 至 1.5 倍并取整，例如大跌后第 20 个交易日与第 12 至 30 个交易日比较，VIX 30 与 26 至 35 比较；均线另分上升和下降。这些范围随这一天的读数而定，只跟踪，不再判断是否少见。</p>'));
  assert.ok(card.includes('<p>少见情形只列这一天碰上的、历史上不到 1% 的交易日才有的情形。更常见的情形，例如回撤 5%–10%、总统任期第 2 年，占了历史的一大块，之后的表现本就接近全部交易日，不列出。</p>'));
  assert.ok(card.includes('把这些交易日整体平移到历史上别处 1,000 次（彼此间隔不变），差别这么大的不到 5 次才算明显不同；'));
  assert.doesNotMatch(card, /特别之处|最少见|胜率|最佳组合|最接近的历史情形|碰上的情形|常见情形/, 'nothing of the earlier cards is left');

  // Using a situation: its ranges become the typed conditions, with its lookbacks, and the results count the same days.
  const e = s.events.find(x => Object.keys(x.params).length && x.cells[21].n) || s.events.find(x => x.cells[21].n);
  f.ui.view(f.H);
  const press = target => f.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? target : null } });
  press({ dataset:{ csSituation:e.key } });
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&' + lookbacks(e.params) + typed(e.conditions));
  assert.ok(cardOf(html).includes(useButton(e.key, true)), 'the card stays and knows which situation is in use');
  assert.ok(listed(s).filter(x => x.key !== e.key).every(x => cardOf(html).includes('<span class="cs-ev-actions">' + useTag(x.key, false, '以这一情形替换现有条件') +
    '<button type="button" class="btn cs-ev-add" data-cs-add="' + x.key + '"')));
  for (const id of Object.keys(e.conditions)) assert.ok(checked(html, id) && rowOf(html, id).includes('>手动填写<'), id);
  for (const id of Object.keys(e.conditions).filter(id => C.byId[id].param))
    assert.ok(rowOf(html, id).includes('data-cs-param="' + C.byId[id].param + '" value="' + e.params[C.byId[id].param] + '"'), id + ' at its lookback');
  const month = html.match(/<tr><th scope="row">1个月<small>21 个交易日<\/small><\/th><td>([\d,]+)(?:<small>[^<]*<\/small>)?<\/td><td><strong><span[^>]*>[^<]*<\/span><\/strong><\/td><td><span[^>]*>[^<]*<\/span><\/td><td>([\d.]+%)<\/td>/);
  assert.deepEqual([month[1], month[2]], [e.cells[21].n.toLocaleString('zh-CN'), e.cells[21].upPct.toFixed(1) + '%'], 'the results table shows the same days and share');
  // Typed ranges and lookbacks leave the card as it was: it does not depend on them.
  assert.ok(cardOf(html).includes(summaryHtml(s)));
  // The zone under the 200-day line types its depth, the close under the line and the line's direction, at 200 days.
  press({ dataset:{ csSituation:zone.key } });
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&maNDays=200&' + typed(zone.conditions));
  assert.match(f.location.hash, /&maN=[-\d~]+&runN=~-1&maSlope=(?:0~|~0)$/);
  for (const id of ['maN', 'runN', 'maSlope']) assert.ok(checked(html, id) && rowOf(html, id).includes('data-cs-param="maNDays" value="200"'), id);
  const inZone = C.study(f.frameFor({ params:{ maNDays:200 } }), { conditions:zone.conditions }).episodes.length;
  assert.ok(html.includes('匹配 <b>' + inZone.toLocaleString('zh-CN') + '</b> 段') && cardOf(html).includes(useButton(zone.key, true)));
});

test('the card counts nearby days the way the results do, and the choice sits on the card: what it shows is what using a situation gives', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual' });
  let html = await f.done();
  const control = (id, gap, last = 21) => '<div class="cs-spacing"><span id="' + id + '-label">相近满足日</span><div class="segmented" role="group" aria-labelledby="' + id + '-label">' +
    '<button type="button" id="' + id + '-each" class="' + (gap > 1 ? '' : 'active') + '" data-cs-gap="1" aria-pressed="' + (gap === 1) + '">每天单独计</button>' +
    '<button type="button" id="' + id + '-merge" class="' + (gap > 1 ? 'active' : '') + '" data-cs-gap="' + (gap > 1 ? gap : last) + '" aria-pressed="' + (gap > 1) + '">合并为一段</button></div>';
  // One setting, offered on the card and beside the match count.
  const both = (html, gap, last) => cardOf(html).includes(control('cs-ev-gap', gap, last)) && html.slice(html.indexOf('<section class="cs-conditions')).includes(control('cs-gap', gap, last));
  const at = gap => C.events(f.view, { ref:f.data.last, gap });
  assert.ok(both(html, 21) && cardOf(html).includes(bodyHtml(at(21))) && cardOf(html).includes(summaryHtml(at(21))));
  assert.ok(cardOf(html).includes('按「相近满足日」合并：21 个交易日内的并为一段，只从首日起算，再与全部交易日比较：'));
  assert.deepEqual(untranslated(cardOf(html)), []);

  // Changing it keeps the card on screen, marked busy, until the new count is ready; the setting itself changes at once.
  f.ui.view(f.H);
  f.spacing(1);
  const held = cardOf(f.renders.at(-1));
  assert.equal(f.location.hash, '#condition-study?date=latest&gap=1&mode=manual');
  assert.ok(held.startsWith('<section class="cs-ev is-stale" aria-labelledby="cs-ev-title" aria-busy="true">') && held.includes(control('cs-ev-gap', 1)));
  assert.ok(held.includes(bodyHtml(at(21))) && !held.includes('正在查找 '), 'the card before the change is still there');
  html = await f.done();
  assert.ok(both(html, 1) && cardOf(html).includes(bodyHtml(at(1))) && cardOf(html).includes(summaryHtml(at(1))) && !html.includes('is-stale'));
  assert.ok(cardOf(html).includes('<p>每项把历史上处在同样情形的每个交易日与全部交易日比较：'));
  assert.notEqual(bodyHtml(at(1)), bodyHtml(at(21)));
  assert.deepEqual(untranslated(cardOf(html)), []);
  // The merge window on the card sets the same one.
  f.ui.choose('ev-gap', '63');
  html = await f.done();
  assert.equal(f.location.hash, '#condition-study?date=latest&gap=63&mode=manual');
  assert.ok(both(html, 63) && cardOf(html).includes(bodyHtml(at(63))));

  // Using a situation: at every horizon the results table shows the card's count, median, share up and deepest close.
  const row = (html, h) => html.slice(html.indexOf('id="cs-summary-title"')).match(new RegExp('<th scope="row">' + terms[h] + '<small>.*?</tr>'))[0].replace(/<small>[^<]*<\/small>/g, '').replace(/<[^>]*>/g, ' ');
  for (const gap of [21, 1]) {
    f.ui.choose('gap', String(gap));
    await f.done();
    const s = at(gap), e = s.tracked.find(x => x.family === 'open');
    f.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? { dataset:{ csSituation:e.key } } : null } });
    html = await f.done();
    assert.ok(cardOf(html).includes(useButton(e.key, true)) && cardOf(html).includes(summaryHtml(s)));
    for (const h of H4) {
      const c = e.cells[h], cells = row(html, h);
      for (const shown of [c.n.toLocaleString('zh-CN'), pct(c.median), c.upPct.toFixed(1) + '%', pct(c.low)]) assert.ok(cells.includes(' ' + shown + ' '), gap + ' ' + h + ': ' + shown + ' in ' + cells);
    }
    // Pressed again it is taken out, for the next round.
    f.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? { dataset:{ csSituation:e.key } } : null } });
    await f.done();
  }
});

test('adding a situation keeps the conditions on the page, narrows a row both name to the overlap, says why when the two cannot hold together, and either button pressed again takes it out', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual' });
  let html = await f.done();
  const s = C.events(f.view, { ref:f.data.last }), en = t => I18n.translate(t, { lang:'en' });
  const [zone, dd, open] = ['zone', 'ddZone', 'open'].map(family => s.tracked.find(e => e.family === family));
  assert.ok(zone && dd && open, 'the latest close is under the 200-day line, below its high and after a big drop not yet won back');
  const use = key => f.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? { dataset:{ csSituation:key } } : null } });
  const add = key => f.listeners.click({ target:{ closest:sel => sel === '[data-cs-add]' ? { dataset:{ csAdd:key } } : null } });
  const go = hash => { f.location.hash = hash; return f.done(); };
  const count = html => html.match(/匹配 <b>([\d,]+)<\/b> 段/)?.[1];
  // With no condition on the page there is nothing to add to: the button stays, greyed out, and says so when pressed.
  assert.ok(listed(s).every(e => cardOf(html).includes(useButton(e.key, false))));
  add(zone.key);
  await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&mode=manual');
  // Used, the zone under the 200-day line is the page's conditions, so it cannot be added to itself, and the big drop adds
  // to it: the page counts the days both hold on, each at its lookback, and both are then in the conditions.
  use(zone.key);
  html = await f.settle();
  assert.ok(cardOf(html).includes(useButton(zone.key, true)) && cardOf(html).includes(useButton(open.key, false, 'add')));
  add(zone.key);
  add(open.key);
  html = await f.settle();
  const both = { ...zone.conditions, ...open.conditions }, params = { ...zone.params, ...open.params };
  assert.equal(f.location.hash, '#condition-study?date=latest&' + lookbacks(params) + typed(both));
  const matched = C.study(f.frameFor({ params }), { conditions:both }).episodes.length;
  assert.equal(count(html), matched.toLocaleString('zh-CN'));
  assert.ok(matched < C.study(f.frameFor({ params }), { conditions:zone.conditions }).episodes.length, 'adding narrows the match');
  for (const e of [zone, open]) assert.ok(cardOf(html).includes(useButton(e.key, false, 'within')), e.key);
  assert.ok(cardOf(html).includes(useButton(dd.key, false, 'add')));
  // Pressed again, a situation is taken out and the rest stays; the zone alone is then in use, and pressed again leaves no
  // condition. The lookbacks stay as typed.
  add(open.key);
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&' + lookbacks(params) + typed(zone.conditions));
  assert.ok(cardOf(html).includes(useButton(zone.key, true)) && cardOf(html).includes(useButton(open.key, false, 'add')));
  use(zone.key);
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&' + lookbacks(params) + 'mode=manual');
  assert.ok(listed(s).every(e => cardOf(html).includes(useButton(e.key, false))));
  // A row both name keeps only the overlap, typed; a row that follows the reference date keeps following it.
  const { lo, hi } = dd.conditions.dd252;
  await go('#condition-study?date=latest&r21=ref&dd252=' + (lo - 3) + '~' + (lo + 2));
  add(dd.key);
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&r21=ref&dd252=' + lo + '~' + Math.min(lo + 2, hi));
  assert.ok(cardOf(html).includes(useButton(dd.key, false, 'within')));
  // Added to the automatic match, the matched rows keep following the reference date.
  const fit = C.fit(f.view, { ref:f.data.last });
  assert.ok(Object.keys(zone.conditions).every(id => !fit.conditions[id]));
  await go('#condition-study?date=latest');
  add(zone.key);
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&maNDays=200&' + C.metrics.filter(m => fit.conditions[m.id] || zone.conditions[m.id])
    .map(m => m.id + '=' + (zone.conditions[m.id] ? C.formatRange(zone.conditions[m.id]) : 'ref')).join('&'));
  assert.equal(count(html), C.study(f.frameFor({ params:zone.params }), { conditions:{ ...fit.conditions, ...zone.conditions } }).episodes.length.toLocaleString('zh-CN'));
  // A lookback has one length on the page, so the 200-day zone cannot join a row read at 50 days, and ranges with no
  // overlap match no day: the button says why, pressing it says so again, and the page stays as it was.
  const clash = '当前条件用「收盘相对 50 日均线」，这一情形用「收盘相对 200 日均线」，无法叠加';
  html = await go('#condition-study?date=latest&maNDays=50&maN=-5~5');
  assert.ok(cardOf(html).includes(useButton(zone.key, false, clash)));
  add(zone.key);
  await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&maNDays=50&maN=-5~5');
  const apart = '「距 252 日最高收盘」的范围与当前条件没有重叠，无法叠加', below = '#condition-study?date=latest&dd252=' + (lo - 5) + '~' + (lo - 1);
  html = await go(below);
  assert.ok(cardOf(html).includes(useButton(dd.key, false, apart)));
  add(dd.key);
  await f.settle();
  assert.equal(f.location.hash, below);
  assert.deepEqual(f.toasts, ['当前没有条件可叠加', '当前条件就是这一情形', clash, apart]);
  assert.deepEqual([clash, apart, '＋ 叠加条件', '✓ 已在条件中', '以这一情形替换现有条件', '保留现有条件，再加上这一情形', OFF, ...f.toasts.slice(0, 2)].map(en), [
    'The current conditions use “Close versus the 50-day average” and this situation uses “Close versus the 200-day average”, so it cannot be added',
    'The range for “Below the 252-day high close” does not overlap the current conditions, so it cannot be added',
    '+ Add to conditions', '✓ Already in the conditions', 'Replace the current conditions with this situation', 'Keep the current conditions and add this situation',
    'Click again to take this situation out of the conditions', 'There are no conditions to add to yet', 'The conditions are already exactly this situation']);
});

test('the line under the reference match reads in English whether every condition was kept or some were left out', async () => {
  // With every condition kept, in the plural and the singular.
  const en = t => I18n.translate(t, { lang:'en' });
  assert.equal(en('已按 2026-11-16 的读数选取 9 项，保留至少 10 天历史。改任一数字即转为自选。'),
    'Selected 9 conditions from the readings of 2026-11-16, keeping at least 10 days of history. Changing any number switches to manual choice.');
  assert.equal(en('已按 2026-11-16 的读数选取 1 项，保留至少 10 天历史。改任一数字即转为自选。'),
    'Selected 1 condition from the readings of 2026-11-16, keeping at least 10 days of history. Changing any number switches to manual choice.');
  // The page's own line on a close where some readings were left out, and on one where none were.
  const f = fixture({ hash:'#condition-study?date=latest' });
  let html = await f.settle();
  const line = html => html.match(/已按 [^<]*改任一数字即转为自选。/)?.[0];
  assert.ok(C.fit(f.view).skipped.length && line(html).includes('未勾选'));
  assert.deepEqual(untranslated(line(html)), []);
  let ref = f.data.last;
  while (C.fit(f.view, { ref }).skipped.length) ref--;
  await f.setDate(f.data.dates[ref]);
  html = await f.settle();
  assert.ok(!line(html).includes('未勾选'), f.data.dates[ref]);
  assert.deepEqual(untranslated(line(html)), [], f.data.dates[ref]);
});

test('a close with nothing to follow or no rare situation says so, and a crash lists each one it set, a first ever without history', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual' });
  await f.done();
  let quiet = f.data.last;
  while (listed(C.events(f.view, { ref:quiet })).length) quiet--;
  const date = f.data.dates[quiet], q = C.events(f.view, { ref:quiet });
  await f.setDate(date);
  let card = cardOf(await f.done());
  assert.ok(card.includes(subtitle(date)));
  assert.ok(card.includes('<p class="cs-ev-wait" role="status">' + date + ' 收盘不在 200 日均线下方，距 252 日最高收盘回撤不到 10%，VIX 低于 22，14 日 RSI 高于 30，' +
    '没有尚未收复的单日跌超 ' + q.track.drop + '% 的大跌，也没有碰上历史上少见的情形。</p>'));
  assert.equal(unfollowedText(q.track, vixKnown(q)), '不在 200 日均线下方，距 252 日最高收盘回撤不到 10%，VIX 低于 22，14 日 RSI 高于 30，没有尚未收复的单日跌超 3% 的大跌');
  assert.ok(!card.includes('<table') && !card.includes('cs-ev-summary'), 'no table and no summary');
  // Followed situations without a rare one, and a rare one with nothing to follow: the empty group says so.
  const find = test => { let ref = f.data.last - 1; while (!test(C.events(f.view, { ref }))) ref--; return ref; };
  for (const ref of [find(x => x.tracked.length && !x.events.length), find(x => !x.tracked.length && x.events.length)]) {
    const x = C.events(f.view, { ref });
    await f.setDate(f.data.dates[ref]);
    card = cardOf(await f.done());
    assert.ok(card.includes(bodyHtml(x)), f.data.dates[ref]);
    assert.ok(card.includes(x.tracked.length ? '<tr class="cs-ev-none"><td colspan="10">没有碰上历史上少见的情形。</td></tr>' :
      '<tr class="cs-ev-none"><td colspan="10">' + unfollowedText(x.track) + '。</td></tr>'), f.data.dates[ref]);
    assert.deepEqual(untranslated(card), []);
  }
  // A fall of 8% on the latest close: deeper than any day before it, and other rare readings at once. It comes in a decline
  // already more than 25% deep, ten sessions after the latest 252-day low, so neither the depth nor the low is new.
  const g = fixture({ hash:'#condition-study?date=latest&mode=manual', series:crashed() });
  card = cardOf(await g.done());
  const s = C.events(g.view, { ref:g.data.last }), first = s.events.find(e => e.family === 'down1');
  assert.deepEqual(s.events.map(e => e.key), ['down1:7', 'down3:5', 'ytdDown:20']);
  assert.ok(!s.events.some(e => ['drawdown', 'newLow'].includes(e.family)) && g.view.values.deep252p[g.data.last] > 25 && g.view.values.lowGap[g.data.last] === 10);
  assert.deepEqual([first.key, first.days], ['down1:7', 0]);
  assert.ok(card.includes(rowsHtml('当日跌 7% 以上', first.cells, useButton(first.key, false))), 'a situation no earlier day shared has no history');
  assert.ok(card.includes('<td class="cs-ev-num">—</td><td class="cs-ev-mark"><small>无历史</small></td>'));
  assert.ok(card.includes('<b>历史太少，看不清：</b>') && card.includes(summaryHtml(s)));
  assert.ok(card.includes(bodyHtml(s)));
});

test('a fall from the 252-day high, VIX at 22 or above and an oversold RSI each say how long they have lasted, read in English and type their range when used', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual' });
  await f.done();
  const press = target => f.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? target : null } });
  const levels = ['ddZone', 'vixZone', 'rsiZone'], en = t => I18n.translate(t, { lang:'en' });
  // The first day VIX closed at 22 or above, its range kept at 22 or more (22.51 is 2.51 above 20: 2 to 4, not 1 to 4);
  // three sessions later, VIX still up and eight sessions into an oversold RSI; and the latest close, past its deepest fall
  // from the high.
  const notes = {
    '2010-10-01':{ vixZone:['VIX 22 至 24', '当日升到 22 以上，VIX 22.51', 'VIX at 22 to 24', 'Rose to 22 or above today; VIX 22.51'] },
    '2010-10-05':{
      vixZone:['VIX 23 至 29', '2010-10-01 起在 22 以上，已 3 个交易日，VIX 25.51，最高时 25.51', 'VIX at 23 to 29',
        'At 22 or above since 2010-10-01, 3 trading days; VIX 25.51, 25.51 at the highest'],
      rsiZone:['14 日 RSI 14 至 30', '2010-09-24 起在 30 以下，已 8 个交易日，RSI 26.2，最低时 21.2', '14-day RSI at 14 to 30',
        'At 30 or below since 2010-09-24, 8 trading days; RSI 26.2, 21.2 at the lowest'] },
    [f.data.asOf]:{ ddZone:['距 252 日最高收盘回撤 11% 至 29%', '2010-01-15 为最高收盘，已过 241 个交易日，回撤 18.96%，最深时 25.44%', '11% to 29% below the 252-day high close',
      'High close on 2010-01-15, 241 trading days ago; 18.96% below it, 25.44% at the deepest'] }
  };
  for (const [date, expected] of Object.entries(notes)) {
    const ref = f.data.dates.indexOf(date), s = C.events(f.view, { ref });
    await f.setDate(date);
    const html = await f.done(), card = cardOf(html);
    assert.ok(card.includes(bodyHtml(s)), date);
    for (const [family, [name, note, enName, enNote]] of Object.entries(expected)) {
      const e = s.tracked.find(x => x.family === family);
      assert.ok(card.includes('<th scope="row" rowspan="2" class="cs-ev-name">' + name + '<small class="cs-ev-stay">' + note + '</small><small>'), date + ' ' + family);
      assert.deepEqual([situationName(e), en(name), en(note)], [name, enName, enNote]);
    }
    assert.ok(s.tracked.filter(x => levels.includes(x.family)).every(x => card.includes(spellHtml(x))), 'every followed level says how long it has lasted');
    assert.deepEqual(untranslated(card), [], date);
    // Used as a condition, each types its one range, and the results count the days the page counts with it.
    for (const e of s.tracked.filter(x => levels.includes(x.family))) {
      press({ dataset:{ csSituation:e.key } });
      const typedHtml = await f.settle();
      assert.equal(f.location.hash, '#condition-study?date=' + (date === f.data.asOf ? 'latest' : date) + '&' + typed(e.conditions));
      const matched = C.study(f.frameFor(), { conditions:e.conditions }).episodes.length;
      assert.ok(typedHtml.includes('匹配 <b>' + matched.toLocaleString('zh-CN') + '</b> 段') && cardOf(typedHtml).includes(useButton(e.key, true)), e.key);
      press({ dataset:{ csSituation:e.key } });
      await f.settle();
    }
    // The next close starts with no condition, so its situations offer only to be used.
    f.click('action', 'clear');
    await f.settle();
  }
  // Without VIX the quiet close says nothing about it; the note names the missing VIX history.
  const g = fixture({ hash:'#condition-study?date=latest&mode=manual', vixMode:'down' });
  await g.done();
  let quiet = g.data.last;
  while (listed(C.events(g.view, { ref:quiet })).length) quiet--;
  const q = C.events(g.view, { ref:quiet }), date = g.data.dates[quiet];
  assert.ok(!vixKnown(q));
  await g.setDate(date);
  const card = cardOf(await g.done());
  assert.ok(card.includes('<p class="cs-ev-wait" role="status">' + date + ' 收盘不在 200 日均线下方，距 252 日最高收盘回撤不到 10%，14 日 RSI 高于 30，没有尚未收复的单日跌超 ' + q.track.drop +
    '% 的大跌，也没有碰上历史上少见的情形。</p><p class="cs-ev-note">缺 VIX 日线，VIX 相关的 '), date);
  assert.deepEqual(untranslated(card), []);
});

test('the card follows the chosen horizons, the one- to four-day ones included, and reads in English', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual&h=1,2,3,4,5', series:crashed() });
  let card = cardOf(await f.done()), s = C.events(f.view, { ref:f.data.last, horizons:[1, 2, 3, 4, 5] });
  assert.ok(card.includes(headHtml([1, 2, 3, 4, 5])), 'a column pair for each horizon chosen');
  assert.ok(card.includes(bodyHtml(s)) && card.includes(summaryHtml(s)));
  assert.equal((card.match(/<th scope="col" class="cs-ev-num">/g) || []).length, 5);
  assert.deepEqual(untranslated(card), []);
  // Adding a horizon on the page adds its columns to the card.
  f.chip(21);
  card = cardOf(await f.done());
  s = C.events(f.view, { ref:f.data.last, horizons:[1, 2, 3, 4, 5, 21] });
  assert.equal(f.location.hash, '#condition-study?date=latest&h=1,2,3,4,5,21&mode=manual');
  assert.ok(card.includes(headHtml([1, 2, 3, 4, 5, 21])) && card.includes(bodyHtml(s)) && card.includes(summaryHtml(s)));
  assert.deepEqual(untranslated(card), []);
  // The default horizons and the empty card read in English too.
  const g = fixture({ hash:'#condition-study?date=latest&mode=manual' });
  assert.deepEqual(untranslated(cardOf(await g.done())), []);
  let quiet = g.data.last;
  while (listed(C.events(g.view, { ref:quiet })).length) quiet--;
  await g.setDate(g.data.dates[quiet]);
  assert.deepEqual(untranslated(cardOf(await g.done())), []);
});

test('every situation has one plain name, without commas or brackets, that translates whole', () => {
  // A followed family is named with the ranges around the day's readings: a few such ranges stand in for them.
  const ranges = {
    zone:[{ maN:{ lo:-7, hi:-2 }, maSlope:{ lo:0, hi:null } }, { maN:{ lo:-2, hi:0 }, maSlope:{ lo:null, hi:0 } }, { maN:{ lo:-29, hi:-11 } }, { maN:{ lo:-1, hi:0 } }],
    open:[{ sinceOpen:{ lo:12, hi:30 }, openRecovery:{ lo:-28, hi:49 } }, { sinceOpen:{ lo:1, hi:2 }, openRecovery:{ lo:42, hi:null } }, { sinceOpen:{ lo:120, hi:252 }, openRecovery:{ lo:-335, hi:-73 } }],
    pair:[{ pairAge:{ lo:5, hi:14 } }, { pairAge:{ lo:1, hi:2 } }],
    ddZone:[{ dd252:{ lo:10, hi:21 } }, { dd252:{ lo:33, hi:83 } }], vixZone:[{ vix:{ lo:21, hi:23 } }, { vix:{ lo:32, hi:50 } }],
    rsiZone:[{ rsi14:{ lo:17, hi:30 } }, { rsi14:{ lo:0, hi:20 } }]
  };
  for (const fam of C.eventFamilies) for (const t of fam.tiers) for (const extra of ranges[fam.key] || [{}]) {
    const base = C.eventOf(fam.key, t), e = { ...base, conditions:{ ...base.conditions, ...extra } }, name = situationName(e);
    assert.ok(name, e.key);
    assert.doesNotMatch(name, /[，；：、·/（）()]/, e.key + ' ' + name);
    const en = I18n.translate(name, { lang:'en' });
    assert.ok(en && !CJK.test(en), e.key + ': ' + name + ' → ' + en);
    if (e.conditions.relN) {
      const other = situationName(e, '纳斯达克100'), out = I18n.translate(other, { lang:'en' });
      assert.ok(out && !CJK.test(out), other + ' → ' + out);
    }
  }
});

test('in a falling market every share up is shown as it is', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual', series:sessions(walk(2600, 2, -.0015)) });
  const card = cardOf(await f.done()), s = C.events(f.view, { ref:f.data.last });
  assert.ok(s.normal[21].upPct < 50, 'most months fell');
  assert.ok(card.includes(rowsHtml('全部交易日', s.normal, null)));
  assert.ok(!card.includes('下跌占比') && !card.includes('胜率'), 'no share is turned around');
});

test('a two-day reversal and a quick recovery are named in full', async () => {
  // A fall of 3.5% the day before the latest close, then a rise of 4% back above the close before the fall.
  const closes = walk(2600, 2), n = closes.length;
  closes[n - 2] = Number((closes[n - 3] * .965).toFixed(2));
  closes[n - 1] = Number((closes[n - 2] * 1.04).toFixed(2));
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual', series:sessions(closes) });
  const card = cardOf(await f.done()), s = C.events(f.view, { ref:f.data.last });
  for (const key of ['dropRally:3', 'quickRecovery:3']) {
    const e = s.events.find(x => x.key === key);
    assert.ok(e, key + ' is one of the situations');
    assert.ok(card.includes(rowsHtml(situationName(e), e.cells, useButton(e.key, false), H4, '信号日', e.fall)), key + ' reads ' + situationName(e));
  }
  // The recovery names the fall it follows: the day before the latest close.
  const quick = s.events.find(x => x.key === 'quickRecovery:3');
  assert.deepEqual([quick.fall.date, quick.fall.move.toFixed(2), quick.fall.share > 100], [f.data.dates[n - 2], (closes[n - 2] / closes[n - 3] * 100 - 100).toFixed(2), true]);
  assert.equal(s.events.find(x => x.key === 'dropRally:3').fall, null, 'a two-day reversal follows no earlier drop');
});

test('a big drop not yet won back stays on the card every day, by how long ago it was and how much has come back', async () => {
  // A fall of 6.4% twelve sessions before the latest close and a rebound short of the close before it; a later fall of
  // 5.6% is won back the next day. The card follows the first fall, not the later one.
  const closes = walk(2600, 2), n = closes.length, a = n - 13, b = n - 6, r = v => Number(v.toFixed(2));
  closes[a] = r(closes[a - 1] * .936);
  const back = share => r(closes[a] + (closes[a - 1] - closes[a]) * share);
  for (let i = a + 1; i < b; i++) closes[i] = back(.6);
  closes[b] = r(closes[b - 1] * .944);
  closes[b + 1] = r(closes[b - 1] * 1.005);
  for (let i = b + 2; i < n; i++) closes[i] = back(.3);
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual', series:sessions(closes) });
  let html = await f.done();
  const s = C.events(f.view, { ref:f.data.last }), e = listed(s).find(x => x.family === 'open');
  // Twelve sessions after the fall, with 30% of it won back: days 7 to 18 after such a fall, with −5% to 59% won back. A
  // one-day fall of 3% is already rare here, so it is set beside every such fall of more than 3%.
  assert.deepEqual([s.track.drop, e.key], [3, 'open:3@sinceOpen=7~18,openRecovery=-5~59']);
  assert.ok(s.tracked.includes(e), 'followed every day');
  assert.equal(situationName(e), '单日跌超 3% 后第 7 至 18 个交易日收复比例 −5% 至 59%');
  assert.deepEqual([e.fall.date, e.fall.move.toFixed(1), e.fall.share.toFixed(0)], [f.data.dates[a], '-6.4', '30']);
  assert.ok(cardOf(html).includes(rowsHtml(situationName(e), e.cells, useButton(e.key, false), H4, '信号日', e.fall)));
  assert.ok(cardOf(html).includes('<small class="cs-ev-fall">' + f.data.dates[a] + ' 跌 6.40%，收复比例 30.0%</small>'));
  assert.ok(!listed(s).some(x => x.fall && x.fall.date === f.data.dates[b] && x.family === 'open'), 'the fall won back is not followed');
  // The two falls seven sessions apart are a pair that stays until the first is won back too, counted from the second.
  const pair = s.tracked.find(x => x.family === 'pair');
  assert.deepEqual([pair.key, situationName(pair)], ['pair:3@pairAge=3~8', '21 个交易日内第二次单日跌超 3% 后第 3 至 8 个交易日']);
  assert.ok(cardOf(html).includes(rowsHtml(situationName(pair), pair.cells, useButton(pair.key, false), H4, '信号日', null, null, pair.pair)));
  assert.ok(cardOf(html).includes('<small class="cs-ev-fall">' + f.data.dates[a] + ' 跌 6.40%，' + f.data.dates[b] + ' 跌 5.60%</small>'));
  assert.ok(rowOf(html, 'pairAge').includes('<b>5 个交易日</b>'), 'the row reads the sessions since the second fall');
  // The page reads the same fall on its two rows, and applying the situation types them in.
  assert.ok(rowOf(html, 'sinceOpen').includes('<b>12 个交易日</b>') && rowOf(html, 'openRecovery').includes('<b>' + e.fall.share.toFixed(2) + '%</b>'));
  f.ui.view(f.H);
  f.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? { dataset:{ csSituation:e.key } } : null } });
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&dropsPct=3&sinceOpen=7~18&openRecovery=-5~59');
  assert.ok(html.includes('匹配 <b>' + C.study(f.frameFor({ params:{ dropsPct:3 } }), { conditions:e.conditions }).episodes.length.toLocaleString('zh-CN') + '</b> 段'));
  // In English the name, the fall and both rows read in full.
  assert.deepEqual(untranslated(cardOf(html)), []);
  assert.equal(I18n.translate(f.data.dates[a] + ' 跌 6.40%，收复比例 30.0%', { lang:'en' }), 'Fell 6.40% on ' + f.data.dates[a] + '; recovery 30.0%');
  assert.equal(I18n.translate(situationName(e), { lang:'en' }), '7 to 18 trading days after a one-day fall of more than 3%, with −5% to 59% of it won back');
  assert.equal(I18n.translate(situationName(pair), { lang:'en' }), '3 to 8 trading days after a second one-day fall of more than 3% within 21 trading days');
});

test('a crossing names its line and how long the close stayed on the other side; a drop won back late names its fall', async () => {
  // One close 2% over the 200-day average, nine 2% under it, then the latest close 2% over it again.
  let closes = walk(2600, 2);
  const n = closes.length, r = v => Number(v.toFixed(2)), avg = closes.slice(n - 211, n - 11).reduce((a, b) => a + b, 0) / 200;
  closes[n - 11] = r(avg * 1.02);
  for (let i = n - 10; i < n - 1; i++) closes[i] = r(avg * .98);
  closes[n - 1] = r(avg * 1.02);
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual', series:sessions(closes) });
  let html = await f.done();
  const line = f.frameFor({ params:{ maNDays:200 } }).values;
  assert.deepEqual([line.runN[n - 1], line.runNp[n - 1]], [1, -9]);
  const s = C.events(f.view, { ref:f.data.last }), e = s.events.find(x => x.family === 'crossUp200');
  assert.equal(e.key, 'crossUp200:5', 'nine sessions under the line: five or more, not ten');
  assert.equal(situationName(e), '在 200 日均线下方 5 个交易日以上后当日升破');
  assert.ok(cardOf(html).includes(rowsHtml(situationName(e), e.cells, useButton(e.key, false), H4, '信号日', null)));
  assert.ok(!s.events.some(x => x.family === 'crossUp20'), 'the 20-day line was crossed earlier');
  f.ui.view(f.H);
  const press = key => f.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? { dataset:{ csSituation:key } } : null } });
  press(e.key);
  html = await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&maNDays=200&runN=1~1&runNp=~-5');
  for (const id of ['runN', 'runNp']) assert.ok(checked(html, id) && rowOf(html, id).includes('data-cs-param="maNDays" value="200"'), id);
  const typedIn = C.study(f.frameFor({ params:{ maNDays:200 } }), { conditions:e.conditions }).episodes.length;
  assert.ok(html.includes('匹配 <b>' + typedIn.toLocaleString('zh-CN') + '</b> 段'));
  assert.deepEqual(untranslated(cardOf(html)), []);
  // A fall of 6.4% nine sessions before the latest close, half won back, then won back in full on the latest close.
  closes = walk(2600, 2);
  const a = n - 10;
  closes[a] = r(closes[a - 1] * .936);
  for (let i = a + 1; i < n - 1; i++) closes[i] = r(closes[a] + (closes[a - 1] - closes[a]) * .5);
  closes[n - 1] = r(closes[a - 1] * 1.01);
  const g = fixture({ hash:'#condition-study?date=latest&mode=manual', series:sessions(closes) });
  html = await g.done();
  const late = C.events(g.view, { ref:g.data.last }).events.find(x => x.family === 'wonBack');
  assert.equal(late.key, 'wonBack:5');
  assert.equal(situationName(late), '单日跌超 5% 后 5 个交易日内未收复而当日收复跌前收盘');
  const share = (closes[n - 1] - closes[a]) / (closes[a - 1] - closes[a]) * 100;
  assert.deepEqual([late.fall.date, late.fall.move.toFixed(2), late.fall.share.toFixed(1)], [g.data.dates[a], '-6.40', share.toFixed(1)]);
  assert.ok(cardOf(html).includes('<small class="cs-ev-fall">' + g.data.dates[a] + ' 跌 6.40%，收复比例 ' + share.toFixed(1) + '%</small>'));
  assert.ok(cardOf(html).includes(rowsHtml(situationName(late), late.cells, useButton(late.key, false), H4, '信号日', late.fall)));
  assert.ok(rowOf(html, 'backAge').includes('<b>9 个交易日</b>'), 'the row reads the age of the fall won back');
  g.ui.view(g.H);
  g.listeners.click({ target:{ closest:sel => sel === '[data-cs-situation]' ? { dataset:{ csSituation:late.key } } : null } });
  html = await g.settle();
  assert.equal(g.location.hash, '#condition-study?date=latest&backAge=6~');
  assert.deepEqual(untranslated(cardOf(html)), []);
});

test('a setting changed before the run finishes shows only the result for the new setting, and a run left part way resumes', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual', slow:true, series:crashed() });
  await f.settle();
  const bar = f.nodes['#cs-events-bar'] = { style:{} }, moved = () => parseFloat(bar.style.width) > 0;
  // The latest close's run gets part way first.
  for (let i = 0; i < 2000 && !moved(); i++) { f.flush(); await f.settle(); }
  assert.ok(moved(), 'the run has started');
  const [a, b] = [f.data.last - 300, f.data.last - 600].map(i => f.data.dates[i]);
  await f.setDate(a);
  await f.setDate(b);
  assert.ok(f.renders.at(-1).includes('正在查找 ' + b + ' 收盘的持续跟踪与少见情形…'), 'still running right after the change');
  let html = await f.done();
  assert.deepEqual(keysOf(html), listed(C.events(f.view, { ref:f.data.last - 600 })).map(e => e.key));
  assert.ok(cardOf(html).includes(subtitle(b)) && !html.includes('正在查找 '));
  // Back to the latest close: the run picks up where it stopped and gives the same card as a run from the start.
  f.click('action', 'latest');
  const kept = f.renders.at(-1).match(/id="cs-events-bar" style="width:([\d.]+)%"/);
  assert.ok(kept && Number(kept[1]) > 0, 'it kept its place');
  html = await f.done();
  const fresh = fixture({ hash:'#condition-study?date=latest&mode=manual', series:crashed() });
  assert.equal(cardOf(html), cardOf(await fresh.done()));
  // Leaving the page stops a run; coming back carries on.
  await f.setDate(a);
  for (let i = 0; i < 2000 && parseFloat(bar.style.width || '0') === 0; i++) { f.flush(); await f.settle(); }
  f.location.hash = '#overview';
  f.flush();
  await new Promise(resolve => setTimeout(resolve, 60));
  const stopped = bar.style.width;
  await new Promise(resolve => setTimeout(resolve, 60));
  assert.equal(bar.style.width, stopped, 'no progress while away');
  f.location.hash = '#condition-study?date=' + a + '&mode=manual';
  html = await f.done();
  assert.deepEqual(keysOf(html), listed(C.events(f.view, { ref:f.data.last - 300 })).map(e => e.key));
});

test('settings of earlier cards in an old address are ignored and dropped at the next change', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&best=5&scene=below200&mode=manual' });
  const html = await f.done();
  assert.ok(!html.includes('data-cs-scene') && !html.includes('id="cs-best"'));
  assert.deepEqual(keysOf(html), listed(C.events(f.view, { ref:f.data.last })).map(e => e.key), 'the same card as without them');
  f.ui.choose('era', 'exclude_dotcom');
  await f.settle();
  assert.equal(f.location.hash, '#condition-study?date=latest&era=exclude_dotcom&mode=manual');
});

test('the card names the missing VIX or other-index history that leaves situations undecided', async () => {
  const reads = ids => C.eventFamilies.filter(x => ids.some(id => id in C.eventOf(x.key, x.tiers[0]).conditions)).length;
  const vixFamilies = reads(['vix', 'vix1', 'vix5', 'vixdd']), peerFamilies = reads(['relN']);
  const f = fixture({ hash:'#condition-study?date=latest&mode=manual', vixMode:'down' });
  let card = cardOf(await f.done());
  assert.ok(card.includes('<p class="cs-ev-note">缺 VIX 日线，VIX 相关的 ' + vixFamilies + ' 项未判断。</p>'));
  assert.ok(!/data-cs-situation="vix/.test(card));
  // VIX missing on the reference date alone.
  const g = fixture({ hash:'#condition-study?date=latest&mode=manual', vix:vixFor(sessions(walk(2600, 2))).slice(0, -1) });
  card = cardOf(await g.done());
  assert.ok(card.includes('<p class="cs-ev-note">缺 ' + g.data.asOf + ' VIX，VIX 相关的 ' + vixFamilies + ' 项未判断。</p>'));
  const p = fixture({ hash:'#condition-study?date=latest&mode=manual', peerFail:true });
  card = cardOf(await p.done());
  assert.ok(card.includes('<p class="cs-ev-note">缺标普500日线，与标普500比较的 ' + peerFamilies + ' 项未判断。</p>'));
  assert.ok(!card.includes('cs-ev-note">缺 VIX'), 'VIX is there');
});

test('the conditions, chart, results and records read in English whether nearby days are merged or each day counts', async () => {
  const f = fixture({ hash:'#condition-study?date=latest&h=1,2,5,21' });
  // From the conditions to the end of the page: the toggle, the match line, the fit notes and previews, the chart, the
  // results and the records. Text cut around a row's inline inputs is translated as one sentence on the page, so only the
  // wording that names segments, days or merging is checked here.
  const counting = html => untranslated(html.slice(html.indexOf('<section class="cs-conditions')))
    .filter(t => /段|天|并入|合并|单独计|相近满足日|逐日/.test(t) && t !== '日均线上方连续天数');
  let html = await f.settle();
  assert.ok(html.includes('合并为一段') && html.includes('逐段记录') && html.includes('并入 '));
  assert.deepEqual(counting(html), []);
  f.spacing(1);
  html = await f.settle();
  assert.ok(html.includes('cs-gap-menu is-idle') && html.includes('逐日记录'));
  assert.deepEqual(counting(html), []);
  assert.equal(I18n.translate('选择后改为合并为一段', { lang:'en' }), 'Picking a window merges nearby days into one period');
});
