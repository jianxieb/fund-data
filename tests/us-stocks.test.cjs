const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const M = require('../assets/model.js');

function page(frozenRows) {
  const ctx = { Changheng: M };
  ctx.window = ctx;
  vm.createContext(ctx);
  if (frozenRows) ctx.OVERSEAS_STOCKS=structuredClone(frozenRows);
  else vm.runInContext(fs.readFileSync('data/overseas-stocks.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('assets/overseas-stocks.js', 'utf8'), ctx);
  let symbols = [], modal = '', resets = 0;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, x => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[x]);
  const number = x => typeof x === 'number' ? x.toFixed(1) : '—';
  const helpers = { esc, money:number, pct:number, pc:number,
    action:(label, action, cls, attrs='') => `<button data-action="${action}" class="${cls || ''}" ${attrs}>${label}</button>`,
    stockRows:(rows, render) => { symbols=rows.map(s => s.symbol); return rows.map(render).join(''); },
    returnControls:() => '<div>收益周期</div>',
    periods:[1,3,5], periodHead:y => `${y}年`, ret:x => x,
    modalTitle:(name, description) => `<h2>${name}</h2><p>${description}</p>`,
    detailGrid:rows => rows.map(r => r.join(':')).join(' '),
    openModal:html => { modal=html; }, resetList:() => { resets++; }, render:() => {} };
  const app=ctx.ChanghengOverseasStocks;
  const view=() => app.view(helpers);
  const click=(action, value) => app.handleAction({dataset:{action:'os-stock-'+action, value}});
  return { ctx, app, view, click, symbols:() => symbols, modal:() => modal, resets:() => resets };
}

const historicalPage = () => page(require('./fixtures/stock-view-20261020.json').us);

test('US companies open on the rightmost all-companies tab, after the unselected tab', () => {
  const p=page(), html=p.view(), rows=p.ctx.OVERSEAS_STOCKS;
  const names=['长期优质企业','盈利成长企业','业绩爆发股','红利价值','潜力研究','其他已收录','全部公司'];
  let previous=-1;
  for (const name of names) { const i=html.indexOf(name); assert.ok(i>previous, name); previous=i; }
  const tabs=html.slice(0, html.indexOf('</div>'));
  assert.match(tabs, /class="active" data-value="all" role="tab" aria-selected="true">全部公司<span class="tab-count">(\d+)<\/span><\/button>$/);
  assert.equal(+tabs.match(/全部公司<span class="tab-count">(\d+)/)[1], rows.length);
  assert.deepEqual([...p.symbols()], Array.from(rows, s => s.symbol));
  // Every company carries its groups or the specific reason it is in none, whatever the view.
  for (const view of ['financials','valuation','returns']) {
    p.click('view',view);
    assert.equal(p.view().match(/class="stock-decision (selected|excluded)"/g).length, rows.length);
  }
  p.click('view','financials');
  assert.match(p.view(), /入选 \/ 未入选理由/);
  assert.doesNotMatch(html, /stock-scope|全部相关公司/, 'the all tab already includes every company');
  assert.equal(html.includes('stock-overlap-company'), rows.some(s =>
    s.screening.groups.includes('quality') && s.screening.groups.includes('growth')));
  p.click('group','quality');
  assert.match(p.view(), /全部相关公司/);
  for (const group of ['quality','growth','breakout','dividend']) {
    p.click('group',group); p.view();
    assert.deepEqual([...p.symbols()], Array.from(rows.filter(s => s.screening.groups.includes(group)), s => s.symbol));
  }
  p.click('group','all'); p.view();
  assert.deepEqual([...p.symbols()], Array.from(rows, s => s.symbol));
});

test('the all-companies tab names each company’s groups, or the missing review, filing data or failed check', () => {
  const rows=structuredClone(require('./fixtures/stock-view-20261020.json').us);
  const [both, pending, missing, excluded]=rows;
  Object.assign(both.companySelection,{groups:['quality','growth'],status:'selected'}); both.screening.groups=['quality','growth'];
  Object.assign(pending.companySelection,{groups:['other'],status:'pending',rationale:'缺对应最新财报的公司入选复核：2026-09-30；现有复核仅覆盖2026-06-30'}); pending.screening.groups=['other'];
  Object.assign(missing.companySelection,{groups:['other'],status:'pending'}); missing.screening.groups=['other']; missing.financials={...missing.financials,missingFields:['NetIncome']};
  Object.assign(excluded.companySelection,{groups:['other'],status:'excluded'}); excluded.screening.groups=['other'];
  const p=page([both,pending,missing,excluded]), html=p.view();
  const badge=s => html.slice(html.indexOf('data-stock-row="'+s.symbol+'"')).match(/class="stock-decision (\w+)">([^<]+)</).slice(1);
  assert.deepEqual(badge(both),['selected','长期优质 · 盈利成长']);
  assert.deepEqual(badge(pending),['excluded','缺本期评审']);
  assert.deepEqual(badge(missing),['excluded','财报缺项']);
  assert.deepEqual(badge(excluded),['excluded','未入选']);
  assert.match(html, /缺对应最新财报的公司入选复核：2026-09-30；现有复核仅覆盖2026-06-30/);
  assert.match(html, new RegExp('data-stock-row="'+both.symbol+'"><td class="stock-identity overseas-company stock-overlap-company"'));
  assert.doesNotMatch(html, /NaN|undefined/);
});

test('the unselected tab shows the whole remaining roster regardless of the previous selection scope', () => {
  const p=page(); p.view();
  const selectedGroups=['quality','growth','breakout','dividend'];
  const excluded=p.ctx.OVERSEAS_STOCKS.filter(s => !selectedGroups.some(g => s.companySelection.groups.includes(g)));
  for (const scope of ['false','true']) {
    p.click('group','quality'); p.click('scope',scope); p.click('group','other');
    const html=p.view();
    assert.deepEqual([...p.symbols()],Array.from(excluded,s=>s.symbol));
    assert.match(html, /未入选原因/);
    assert.doesNotMatch(html, /stock-scope|stock-decision selected|stock-overlap-legend/);
  }
  const first=excluded[0];
  p.app.handleInput({value:first.symbol});
  for (const view of ['financials','valuation','returns']) {
    p.click('view',view); p.view();
    assert.ok(p.symbols().includes(first.symbol));
    assert.ok(p.symbols().every(symbol => excluded.some(s => s.symbol === symbol)));
  }
});

test('every company outside the four selected groups is classified as unselected', () => {
  const p=page();
  for (const s of p.ctx.OVERSEAS_STOCKS) {
    const selected=['quality','growth','breakout','dividend'].some(g=>s.companySelection.groups.includes(g));
    assert.equal(M.stockMatches(s,'other'),!selected,s.symbol);
  }
  // Empty pending decisions and stale 'other' tags cannot omit or duplicate a company.
  assert.equal(M.stockMatches({companySelection:{groups:[],status:'pending'}},'other'),true);
  assert.equal(M.stockMatches({companySelection:{groups:['other','dividend']}},'other'),false);
});

test('search persists across groups and mature quality no longer depends on ten percent growth', () => {
  const p=historicalPage(); p.view();
  p.app.handleInput({value:'AAPL'});
  p.click('group','growth');
  assert.match(p.view(), /value="AAPL"/); assert.equal(p.symbols().length,0);
  p.click('scope','true'); assert.match(p.view(), /入选 \/ 未入选理由/);
  assert.deepEqual([...p.symbols()],['AAPL']);
  assert.match(p.view(),/未入选/);
  p.click('group','breakout'); p.view(); assert.equal(p.symbols().length,0);
  p.click('group','quality');
  const html=p.view(); assert.deepEqual([...p.symbols()],['AAPL']);
  assert.match(html, /苹果/);
  assert.equal(p.ctx.OVERSEAS_STOCKS.find(s=>s.symbol==='AAPL').analysis.profitCagr3.value.toFixed(2),'3.92');
  p.click('view','valuation'); assert.match(p.view(), /value="AAPL"/);
  p.click('detail','AAPL'); assert.match(p.modal(), /分类依据与未入选原因/);
  assert.match(p.modal(), /软硬件生态.*重复服务收入/);
  assert.match(p.modal(), /重新评估的信号/);
});

test('new filings can withdraw every selection while preserving related-company research', () => {
  const rows=structuredClone(require('./fixtures/stock-view-20261020.json').us);
  for (const row of rows) {
    row.screening.groups=['other'];
    Object.assign(row.companySelection,{groups:['other'],status:'pending',rationale:'新财报待逐家公司复核'});
    for (const review of Object.values(row.screening.reviews)) review.qualified=false;
  }
  const p=page(rows);
  for (const group of ['quality','growth','breakout','dividend']) {
    p.view(); p.click('group',group);
    const html=p.view();
    assert.equal(p.symbols().length,0);
    assert.doesNotMatch(html,/stock-overlap-company|NaN|undefined/);
  }
  p.click('group','quality');p.click('scope','true');
  assert.match(p.view(),/缺本期评审/);
  assert.deepEqual([...p.symbols()],rows.filter(s=>M.stockResearchGroups(s).includes('quality')).map(s=>s.symbol));
  p.click('detail','AAPL');assert.match(p.modal(),/新财报待逐家公司复核/);
});

test('an EPS-only quarter names missing income while prices and prior quarters remain visible', () => {
  const row=structuredClone(require('./fixtures/stock-view-20261020.json').us.find(s=>s.symbol==='AAPL'));
  const missing='2026-09财季来源缺营业收入、净利润';
  row.financialHistory.quarterly['2026-09']={period:'2026-09',reportDate:'2026-09-30',dateBasis:'provider_month_end',currency:'USD',DilutedEPS:1};
  row.financials={...row.financialHistory.quarterly['2026-09'],dataStatus:'partial',missingFields:['TotalRevenue','NetIncome'],missingEvidence:missing,
    revenueGrowth:{value:null,label:'缺本季营业收入'},profitGrowth:{value:null,label:'缺本季净利润'},operatingGrowth:{value:null,label:'缺本季营业利润'},
    roeTTM:null,roeMissing:'缺连续四季利润',ttmRevenue:null,ttmProfit:null,ttmCash:null,operatingMargin:null};
  Object.assign(row.analysis,{ttmNetMargin:null,cashConversion:null});
  Object.assign(row.companySelection,{groups:['other'],status:'pending',rationale:missing});
  row.screening.groups=['other'];
  for (const verdict of Object.values(row.screening.reviews)) verdict.qualified=false;
  const p=page([row]);p.view();p.click('group','other');
  const html=p.view();
  assert.match(html,/缺本季营业收入/);assert.match(html,/缺本季净利润/);
  assert.match(html,/2026-09财季来源缺营业收入、净利润/);
  assert.doesNotMatch(html,/NaN|undefined/);
  p.click('detail','AAPL');
  assert.match(p.modal(),/<p class="notice warn">2026-09财季来源缺营业收入、净利润<\/p>/);
  assert.match(p.modal(),/2026-09季/);assert.match(p.modal(),/2026-06/);
  assert.doesNotMatch(p.modal(),/NaN|undefined/);
  p.click('view','valuation');assert.match(p.view(),new RegExp(row.price.toFixed(1)));
  p.click('group','quality');p.click('scope','true');
  assert.match(p.view(),/财报缺项/);assert.doesNotMatch(p.view(),/缺本期评审/);
});

test('dividend view and detail distinguish REIT AFFO from GAAP earnings', () => {
  const p=historicalPage(); p.view(); p.click('group','dividend');
  const html=p.view(); assert.match(html,/5年分红年数/); assert.match(html,/本季已付普通股股息 \/ AFFO/);
  assert.ok(p.symbols().includes('O'));
  p.click('detail','O'); assert.match(p.modal(), /74.5%/); assert.match(p.modal(), /5.4倍/);
  assert.doesNotMatch(p.modal(), /没有自动授予国内/);
});

test('quality and growth reasons stay separate without treating working capital as insolvency', () => {
  const p=historicalPage(); p.view(); p.click('detail','AMZN');
  assert.match(p.modal(),/负76亿美元/);
  const stale={companySelection:{groups:['growth'],status:'pending',rationale:'缺新报告业务评审',groupReasons:{growth:'旧评审增长理由'}}};
  assert.equal(M.stockSelectionReason(stale,'growth'),'缺新报告业务评审');
});


test('switching financial views preserves both directions and loaded rows', () => {
  const p=page(); p.view(); p.click('scope','true'); p.click('view','valuation'); p.click('sort','pe');
  p.view(); const descending=[...p.symbols()], resets=p.resets();
  p.click('view','returns'); assert.match(p.view(), /按PE \/ TTM降序/);
  assert.deepEqual([...p.symbols()],descending); assert.equal(p.resets(),resets);
  p.click('view','valuation'); p.click('sort','pe'); p.view(); const ascending=[...p.symbols()];
  assert.notDeepEqual(ascending,descending);
  p.click('view','financials'); p.view(); assert.deepEqual([...p.symbols()],ascending);
  p.click('sort-reset'); assert.doesNotMatch(p.view(), /stock-sort-status/);
});

test('US table third header click restores the original companies and keeps the active filter', () => {
  const p=page(); p.view(); p.click('group','quality'); p.click('scope','true'); p.click('view','valuation'); p.view();
  const original=[...p.symbols()];
  p.click('sort','pe'); assert.match(p.view(), /按PE \/ TTM降序/);
  p.click('sort','pe'); assert.match(p.view(), /按PE \/ TTM升序/);
  p.click('sort','pe'); assert.doesNotMatch(p.view(), /stock-sort-status/);
  assert.deepEqual([...p.symbols()],original);
  assert.match(p.view(), /全部相关公司/);
});

test('related-company scope never duplicates mature firms into breakout or a breakout-only company into quality/growth', () => {
  const p=historicalPage();p.view();p.click('scope','true');p.click('group','growth');p.view();
  assert.ok(p.symbols().includes('AAPL'));assert.ok(p.symbols().includes('MSFT'));
  p.click('group','breakout');p.view();
  assert.ok(!p.symbols().includes('AAPL'));assert.ok(!p.symbols().includes('MSFT'));
  const ds={symbol:'TEST',companySelection:{groups:['other'],researchGroups:['breakout'],
    groupReasons:{breakout:'并表贡献尚未拆分，不据合并利润增速入选'}}};
  assert.equal(M.stockVisibleInGroup(ds,'breakout'),false);
  assert.equal(M.stockVisibleInGroup(ds,'breakout',true),true);
  assert.equal(M.stockVisibleInGroup(ds,'quality',true),false);
  assert.equal(M.stockVisibleInGroup(ds,'growth',true),false);
  assert.match(M.stockSelectionReason(ds,'breakout'),/并表/);
});

test('every currently published research track has a specific selection or exclusion reason', () => {
  const p=page();
  for(const s of p.ctx.OVERSEAS_STOCKS) {
    const groups=M.stockResearchGroups(s);
    // Dividend eligibility can change with the daily close without creating
    // quality/growth/breakout research coverage for an income-only company.
    if(!groups.length&&(s.group==='dividend'||s.companySelection.previousGroups?.includes('dividend')))continue;
    assert.ok(groups.length>0,s.symbol);
    for(const g of groups)assert.ok(M.stockSelectionReason(s,g).length>20,s.symbol+':'+g);
  }
});

test('losing dividend eligibility does not create unrelated research coverage', () => {
  for(const groups of [['dividend'],['other']]) {
    const s={companySelection:{researchGroups:[],previousGroups:['dividend'],groups}};
    assert.deepEqual(M.stockResearchGroups(s),[]);
    assert.equal(M.stockMatches(s,'dividend'),groups.includes('dividend'));
    for(const g of ['quality','growth','breakout']) {
      assert.equal(M.stockVisibleInGroup(s,g),false);
      assert.equal(M.stockVisibleInGroup(s,g,true),false);
    }
  }
});

test('a passing label in another group cannot hide newly failing checks in the compact reason', () => {
  const s={companySelection:{status:'selected',groups:['quality'],groupSummaries:{growth:'此前增长良好'},reviews:{growth:{qualified:false,checks:[{pass:false,reason:'最新单季营业利润下降'}]}}}};
  assert.equal(M.stockSelectionReason(s,'growth',true),'最新单季营业利润下降');
  s.companySelection.reviews.growth.checks.push({pass:false,reason:'尚缺下一期恢复证据'});
  assert.equal(M.stockSelectionReason(s,'growth',true),'最新单季营业利润下降');
  assert.match(M.stockSelectionReason(s,'growth'),/尚缺下一期恢复证据/);
});

test('profit labels distinguish tax basis and company details reconcile or name the missing evidence', () => {
  const rows=structuredClone(require('./fixtures/quality-reassessment-20261023.json').us);
  const missing=structuredClone(rows[0]); missing.symbol='MISSING'; delete missing.profitBridge;
  const p=page([...rows,missing]); p.view();
  p.click('scope','true');
  const html=p.view();
  assert.match(html,/单季净利润同比/);
  assert.match(html,/税后 · 含非经营损益/);
  assert.match(html,/税前 · 经营费用已扣/);
  assert.doesNotMatch(html,/最新单季报表利润/);
  for(const symbol of ['ADBE','QCOM']) {
    p.click('detail',symbol);
    assert.match(p.modal(),/营业利润与净利润的差异/);
    assert.match(p.modal(),/所得税费用/);
    assert.match(p.modal(),/营业利润率/);
    assert.match(p.modal(),/撤回长期优质入选/);
    assert.doesNotMatch(p.modal(),/NaN|undefined/);
  }
  p.click('detail','MISSING');
  assert.match(p.modal(),/缺本期利息、投资及其他损益、所得税与归属调整的逐项金额核对/);
});

test('issuers without an operating subtotal show labelled pre-tax profit instead of a blank operating line', () => {
  const p=page(), html=p.view(), row=html.slice(html.indexOf('data-stock-row="KLAC"'));
  assert.match(row.slice(0,row.indexOf('</tr>')),/税前利润 · 报表未列营业利润/);
  assert.match(row.slice(0,row.indexOf('</tr>')),/税前利润率 /);
  p.click('detail','KLAC');
  assert.match(p.modal(),/<th>税前利润<\/th><th>税前利润率<\/th>/);
  assert.match(p.modal(),/税前利润与净利润的差异/);
  assert.doesNotMatch(p.modal(),/营业利润（税前）|NaN|undefined/);
  p.click('detail','AAPL');
  assert.match(p.modal(),/<th>营业利润（税前）<\/th><th>营业利润率<\/th>/);
});

test('a link can open the table it names, showing every company in the default order', () => {
  const p=page(), all=Array.from(p.ctx.OVERSEAS_STOCKS, s => s.symbol);
  p.view();
  for (const name of ['valuation','returns','financials']) {
    p.click('group','quality');
    p.app.handleInput({ value:'NVDA' });
    p.app.show(name);
    assert.match(p.view(), new RegExp(`data-action="os-stock-view" class="active" data-value="${name}" aria-pressed="true"`));
    assert.deepEqual([...p.symbols()], all, name);
  }
  p.app.show('valuation'); p.view();
  p.click('group','growth');
  p.app.show('');
  assert.match(p.view(), /data-value="valuation" aria-pressed="true"/, 'a link that names no table changes nothing');
  assert.ok(p.symbols().length < all.length);
});
