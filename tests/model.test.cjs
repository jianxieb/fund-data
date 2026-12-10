'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const M = require('../assets/model.js');

function close(actual, expected, tolerance = 1e-8) {
  assert.ok(Number.isFinite(actual), `Expected a finite number, received ${actual}`);
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} != ${expected}`);
}
function fund(patch = {}) {
  return { c: '000001', n: '沪深300指数基金A', ix: '沪深300指数', g: 'x3', t: '场外', d: '2010-01-01', navdate: '2026-09-21',
    r: [10, 20, 30, 50, 100], mdd5: -20, vol5: 15, mdd3: -15, v3: 12, fee: [0.15, 0.05, 0], ...patch };
}

test('current company decisions override legacy catalog labels in every group', () => {
  const income = {group:'dividend',companySelection:{groups:['other']},incomeReview:{qualified:false,checks:[{label:'现金派息覆盖',pass:false,reason:'缺同股本证据'}]}};
  assert.equal(M.stockMatches(income,'dividend'),false);
  assert.equal(M.stockMatches(income,'other'),true);
  const company={...income,companySelection:{groups:['quality','growth']}};
  assert.equal(M.stockMatches(company,'quality'),true);
  assert.equal(M.stockMatches(company,'growth'),true);
});

test('calendar coverage rejects impossible dates and handles leap anniversaries', () => {
  assert.equal(M.hasWindow('2021-02-28', '2024-02-29', 3), true);
  assert.equal(M.hasWindow('2021-03-01', '2024-02-29', 3), false);
  for (const invalid of ['2026-02-30', '2026-13-01', 'not-a-date', null]) {
    assert.doesNotThrow(() => M.hasWindow(invalid, '2026-09-21', 5));
    assert.equal(M.hasWindow(invalid, '2026-09-21', 5), false);
    assert.equal(M.hasWindow('2010-01-01', invalid, 5), false);
    assert.equal(M.yearsBetween('2010-01-01', invalid), null);
  }
  assert.equal(M.hasWindow('2027-01-01', '2026-01-01', 1), false);
  assert.equal(M.hasWindow('2010-01-01', '2026-01-01', 1.5), false);
  assert.equal(M.hasWindow('2010-01-01', '2026-01-01', 1e12), false);
});

test('unselected research keeps its business track visible only when excluded companies are shown', () => {
  const s = {symbol:'TEST',companySelection:{groups:['other'],researchGroups:['breakout']}};
  assert.equal(M.stockMatches(s, 'other'), true);
  assert.equal(M.stockMatches(s, 'breakout'), false);
  assert.equal(M.stockVisibleInGroup(s, 'breakout'), false);
  assert.equal(M.stockVisibleInGroup(s, 'breakout', true), true);
  assert.equal(M.stockVisibleInGroup(s, 'quality', true), false);
  assert.equal(M.stockMatches({companySelection:{groups:['dividend']}}, 'other'), false);
  assert.equal(M.stockMatches({}, 'quality'), false);
});

test('current stock filters follow published decisions as companies enter and leave groups', () => {
  const vm = require('node:vm'), context = {};
  vm.createContext(context); vm.runInContext(fs.readFileSync('data/overseas-stocks.js', 'utf8'), context);
  for (const stock of context.OVERSEAS_STOCKS) {
    const groups = stock.companySelection.groups.filter(g => g !== 'other');
    for (const group of ['quality', 'growth', 'breakout', 'dividend']) {
      assert.equal(M.stockMatches(stock, group), groups.includes(group), stock.symbol+' '+group);
    }
    assert.equal(M.stockMatches(stock, 'other'), groups.length === 0, stock.symbol);
  }
});

test('deduplication keeps NAV, return and risk observation dates independent', () => {
  const freshNAV = fund({ navdate: '2026-09-21', returnAsOf: '2026-09-10', riskAsOf: '2026-09-19', r: [1, 2, 3, 4, 5], mdd5: -25 });
  const freshReturns = fund({ navdate: '2026-09-18', returnAsOf: '2026-09-18', riskAsOf: '2026-09-18', r: [10, 20, 30, 40, 50], returnSource: 'verified-snapshot' });
  const [f] = M.dedupeFunds([freshNAV], [freshReturns]);
  assert.equal(f.navdate, '2026-09-21'); assert.equal(f.returnAsOf, '2026-09-18'); assert.equal(f.riskAsOf, '2026-09-19');
  assert.deepEqual(f.r, [10, 20, 30, 40, 50]); assert.equal(f.mdd5, -25);
  assert.equal(f.returnSource, 'verified-snapshot'); assert.equal(f.origin, 'overseas');
  assert.equal(f.returnDateInferred, false); assert.equal(f.riskDateInferred, false);
});

test('a newer NAV does not upgrade unknown return/risk dates or replace verified returns', () => {
  const legacy = fund({ navdate: '2026-09-21' });
  const verified = fund({ navdate: '2026-09-10', returnAsOf: '2026-09-10', riskAsOf: '2026-09-10', r: [1, 2, 3, 4, 5] });
  const [merged] = M.dedupeFunds([legacy], [verified]);
  assert.deepEqual(merged.r, [1, 2, 3, 4, 5]);
  const [old] = M.dedupeFunds([], [legacy]);
  assert.equal(old.returnAsOf, null); assert.equal(old.riskAsOf, null);
  assert.equal(old.returnDateInferred, true); assert.equal(old.riskDateInferred, true);
});

test('insufficient inception and history coverage leave the named window empty', () => {
  const [young] = M.dedupeFunds([], [fund({ d: '2023-09-20', returnAsOf: '2026-09-18', riskAsOf: '2026-09-18' })]);
  assert.deepEqual(young.r, [10, 20, null, null, null]);
  assert.equal(young.mdd3, null); assert.equal(young.mdd5, null);
  const [incomplete] = M.dedupeFunds([], [fund({ returnFirst: '2024-01-01', riskFirst: '2025-01-01', returnAsOf: '2026-09-18', riskAsOf: '2026-09-18' })]);
  assert.deepEqual(incomplete.r, [10, 20, null, null, null]);
  assert.equal(incomplete.mdd3, null); assert.equal(incomplete.vol5, null);
});

test('per-window source dates are retained and cannot substitute shorter histories', () => {
  const [f] = M.dedupeFunds([], [fund({ returnAsOf: '2026-09-18', returnFirst: '2010-01-01', returnPeriods: [
    { years: 1, start: '2025-09-18', end: '2026-09-18' },
    { years: 2, start: '2024-09-18', end: '2026-09-18' },
    { years: 3, start: '2024-09-18', end: '2026-09-18' },
    { years: 5, start: null, end: '2026-09-18' },
    { years: 10, start: '2016-09-18', end: '2026-09-10' }
  ] })]);
  assert.deepEqual(f.r, [10, 20, null, null, null]);
  close(f.returnYears[0], 365 / 365.2425);
});

test('short fund risk is displayed only with explicit valid window evidence; returns stay complete', () => {
  const p = { years:5, start:'2024-01-02', end:'2026-09-18', partial:true, status:'available', observations:650 };
  const raw = fund({ d:'2024-01-01', riskFirst:p.start, riskAsOf:p.end, returnAsOf:p.end, risk5Period:p });
  const [short] = M.dedupeFunds([], [raw]);
  assert.equal(short.mdd5, -20); assert.equal(short.vol5, 15); assert.equal(short.r[3], null);
  assert.equal(short.risk5Period.start, p.start);
  for (const patch of [{ end:'2026-09-17' }, { partial:false }, { start:'2023-01-01' }, { status:'incomplete_history' }, { observations:2 }]) {
    const [invalid] = M.dedupeFunds([], [{ ...raw, risk5Period:{ ...p, ...patch } }]);
    assert.equal(invalid.mdd5, null);
  }
  const actual = M.crossborderPerformance(short, { nav:{ riskAsOf:'2026-09-10', mdd5:null } });
  assert.equal(actual.mdd5, -20); assert.equal(actual.risk5Period.end, p.end);
  const missingMarket = M.crossborderPerformance({ ...short, exchange:true }, {}, 'market');
  assert.equal(missingMarket.risk5Period, null); assert.equal(missingMarket.mdd5, null);
});

test('a dated missing risk window keeps its evidence while rejecting stale numeric estimates', () => {
  const period = { years:5, status:'insufficient_history', end:'2026-10-13',
    reason:'日频风险观测不足', missingReason:'日频风险观测不足（11条，至少14条）',
    observations:11, requiredObservations:14, windowStart:'2026-09-16', windowPartial:true };
  const raw = fund({ d:'2026-09-16', riskAsOf:period.end, risk5Period:period, mdd5:-20, vol5:15 });
  const [normalized] = M.dedupeFunds([], [raw]);
  assert.equal(normalized.mdd5, null);
  assert.equal(normalized.vol5, null);
  assert.equal(normalized.risk5Period.missingReason, period.missingReason);
  assert.notEqual(normalized.risk5Period, period);
  const [mismatched] = M.dedupeFunds([], [{...raw,risk5Period:{...period,end:'2026-10-12'}}]);
  assert.equal(mismatched.risk5Period, null);
});

test('normalization ignores invalid identities and leaves raw snapshots unchanged', () => {
  const input = fund(); const before = M.copy(input);
  assert.deepEqual(M.dedupeFunds({}, null), []);
  assert.equal(M.dedupeFunds([null, false, { c: 'bad' }, input], []).length, 1);
  assert.deepEqual(input, before);
  const [normalized] = M.dedupeFunds([], [fund({ r: [10, '20', NaN, -101, null], vol5: -5, mdd5: 5 })]);
  assert.deepEqual(normalized.r, [10, null, null, null, null]);
  assert.equal(normalized.vol5, null); assert.equal(normalized.mdd5, null);
});

test('fee coverage distinguishes missing service charges from verified zero', () => {
  const input = [fund({ c: '000001', fee: [0.15, 0.05, null] }), fund({ c: '000002', fee: [0, 0, 0] }), fund({ c: '000003', fee: [null, null, null] }), fund({ c: '000004', fee: [-1, 0.1, 0] })];
  const [partial, zero, unknown, malformed] = M.dedupeFunds([], input);
  close(partial.annualFee, 0.2); assert.equal(partial.feeCoverage, 'partial'); assert.equal(partial.totalOngoingFee, null);
  close(partial.knownOngoingFee, 0.2);
  assert.equal(zero.feeCoverage, 'complete'); assert.equal(zero.totalOngoingFee, 0);
  assert.equal(unknown.annualFee, null); assert.equal(unknown.knownOngoingFee, null); assert.equal(unknown.feeCoverage, 'unknown');
  assert.equal(malformed.annualFee, null);
});

test('asset labels do not mistake mixed funds, gold miners or oil futures for defensive assets', () => {
  const cases = [
    [{ n: '稳健债券混合基金', ix: '混合型-偏债', g: 'x5' }, 'other'],
    [{ n: '灵活配置混合A', ix: '混合型-灵活', g: 'x1' }, 'other'],
    [{ n: '中证黄金产业股票ETF', ix: '中证黄金产业股票指数', g: 'x4' }, 'cn'],
    [{ n: '上海金ETF', ix: '上海金', g: 'x4' }, 'gold'],
    [{ n: '原油期货基金', ix: '原油期货指数', g: 'x2' }, 'other'],
    [{ n: '股票红利基金', ix: '中证红利指数', g: 'x3' }, 'cn']
  ];
  for (const [patch, expected] of cases) assert.equal(M.dedupeFunds([], [fund(patch)])[0].asset, expected);
  assert.equal(M.dedupeFunds([], [fund({ g: 'x7', n: '通信ETF' })])[0].active, false);
  assert.equal(M.dedupeFunds([], [fund({ g: 'x2', n: '海外指数基金' })])[0].active, false);
  assert.equal(M.dedupeFunds([], [fund({ n: '沪深300指数增强A' })])[0].active, true);
});

test('research labels follow the product exposure rather than which scraper supplied it', () => {
  const rows = M.dedupeFunds([], [
    fund({ c: '007280', n: '摩根日本精选股票(QDII)A', ix: 'QDII-普通股票', g: 'x2' }),
    fund({ c: '000002', n: '主动红利混合A', ix: '混合型-偏股', g: 'x1' }),
    fund({ c: '000003', n: '沪港深红利ETF', ix: '沪港深红利指数', g: 'x3' })
  ]);
  assert.equal(rows[0].overseasExposure, true);
  assert.equal(rows[1].dividend, true);
  assert.equal(rows[1].fixedIncomeOrMixed, true);
  assert.equal(rows[2].asset, 'other');
});

test('display text can be safely escaped without trusting imported names', () => {
  const payload = '<img src=x onerror="alert(1)"> & \'quoted\'';
  const escaped = M.escapeHtml(payload);
  assert.ok(!escaped.includes('<')); assert.ok(!escaped.includes('>'));
  assert.match(escaped, /&lt;img/); assert.match(escaped, /&quot;/); assert.match(escaped, /&#39;/); assert.match(escaped, /&amp;/);
  assert.equal(M.escapeHtml(null), '');
});

test('CSV neutralizes spreadsheet formulas while preserving numeric negatives and quotes', () => {
  const csv = M.csv([['=1+1', '+SUM(A1)', '-1', '@SUM(A1)', '\t=1', '\n=1', '  =1', -1, 'a"b', null]]);
  assert.ok(csv.startsWith('\ufeff'));
  for (const text of ['"\'=1+1"', '"\'+SUM(A1)"', '"\'-1"', '"\'@SUM(A1)"', '"\'  =1"', '"-1"', '"a""b"', '""']) assert.ok(csv.includes(text), text);
});

test('annualization does not turn invalid data or overflow into a displayed number', () => {
  close(M.annualized(21, 2), 10);
  assert.equal(M.annualized(-100, 10), -100);
  for (const args of [[-101, 2], [10, 0], [10, NaN], [null, 1], [Infinity, 1], [1e308, 0.001]]) assert.equal(M.annualized(...args), null);
});

test('multiple return periods keep canonical order and recover from empty or invalid preferences', () => {
  assert.deepEqual(M.visiblePeriods([10, 1, 5, 1, 7]), [1, 5, 10]);
  for (const invalid of [null, {}, [], ['5'], [7]]) assert.deepEqual(M.visiblePeriods(invalid), [3, 5, 10]);
});

test('research sorting keeps missing values last in either direction', () => {
  const input = [null, 10, 0, -3, NaN, 20];
  assert.deepEqual(input.toSorted ? input.toSorted((a, b) => M.compareNullable(a, b, true)).slice(0, 4) : input.slice().sort((a, b) => M.compareNullable(a, b, true)).slice(0, 4), [20, 10, 0, -3]);
  assert.deepEqual(input.slice().sort((a, b) => M.compareNullable(a, b, false)).slice(0, 4), [-3, 0, 10, 20]);
});

test('equity filter uses independent multiyear thresholds and exact current-manager tenure', () => {
  const limits = { minA3: 5, minA5: 8, minA10: null, minHistoryYears: 7, minScale: 1, minManagerYears: 5 };
  const rule = { equityEligible: true, thresholdInputs: { a3: 6, a5: 9, a10: null, historyYears: 10, scale: 2, managerYears: 5.1, passive: false } };
  assert.equal(M.equityQualifies(rule, limits), true);
  assert.equal(M.equityQualifies({ ...rule, equityEligible: false }, limits), false);
  for (const patch of [{ a3: 4.9 }, { a5: 7.9 }, { scale: 0.9 }, { historyYears: 6.9 }, { managerYears: 4.9999 }, { managerYears: null }]) {
    assert.equal(M.equityQualifies({ ...rule, thresholdInputs: { ...rule.thresholdInputs, ...patch } }, limits), false);
  }
  assert.equal(M.equityQualifies(rule, { ...limits, minA10: 0 }), false);
  assert.equal(M.equityQualifies({ ...rule, thresholdInputs: { ...rule.thresholdInputs, managerYears: null, passive: true } }, limits), true);
  assert.equal(M.equityQualifies(null, limits), false);
  assert.equal(M.equityQualifies(rule, { ...limits, minA3: 7 }), false);
});

function buyData(products, fx = [['2020-01-01', 1], ['2021-01-01', 1]]) {
  return { asOf: '2021-01-01', fx, products: products.map(p => ({ family: 'sp', name: p.code, channel: 'us', dividendFraction: {}, ...p })) };
}
const freeFees = { usCommission: 0, usMinimum: 0, fxSpread: 0, exchangeCommission: 0, exchangeMinimum: 0,
  subscription: 0, redemption: 0, usDividendTax: 10, cnDividendTax: 20, capitalGainsTax: 20 };
const buyConfig = { family: 'sp', years: 1, plan: 'lump', lumpAmount: 100, monthlyAmount: 100, fees: freeFees };

test('buy-location simulation taxes US realized gains but not domestic fund gains', () => {
  const series = [['2020-01-01', 100], ['2021-01-01', 120]];
  const data = buyData([{ code: 'SPY', series }, { code: 'CN', channel: 'off', series }]);
  const result = M.buyLocationResult(data, buyConfig);
  assert.equal(result.start, '2020-01-01'); assert.equal(result.end, '2021-01-01');
  close(result.rows[0].taxableGain, 20); close(result.rows[0].capitalTax, 4); close(result.rows[0].terminal, 116);
  close(result.rows[1].terminal, 120); close(result.rows[1].capitalTax, 0);
  close(result.rows[0].xirr, 16, 0.05);
});

test('US dividend withholding and China top-up reduce reinvestment without double-taxing the sale', () => {
  const data = buyData([{ code: 'SPY', series: [['2020-01-01', 100], ['2021-01-01', 110]],
    dividendFraction: { '2021-01-01': 10 / 110 } }]);
  const [row] = M.buyLocationResult(data, buyConfig).rows;
  close(row.usDividendTax, 1); close(row.cnDividendTax, 1);
  close(row.basis, 108); close(row.capitalTax, 0); close(row.terminal, 108);
  const overwithheld = M.buyLocationResult(data, { ...buyConfig, fees: { ...freeFees, usDividendTax: 30 } }).rows[0];
  close(overwithheld.usDividendTax, 3); close(overwithheld.cnDividendTax, 1); close(overwithheld.terminal, 106);
  close(overwithheld.basis, 106); close(overwithheld.capitalTax, 0);
  const noEvidence = M.buyLocationResult(data, { ...buyConfig, fees: { ...freeFees, usDividendCreditCap: 0 } }).rows[0];
  close(noEvidence.usDividendTax, 1); close(noEvidence.cnDividendTax, 2); close(noEvidence.terminal, 107);
  assert.match(M.buyLocationResult(data, { ...buyConfig, fees: { ...freeFees, usDividendCreditCap: 30 } }).error, /可抵免上限/);
});

test('monthly investing pays minimum commission each time and rejects unaffordable orders', () => {
  const series = [['2020-01-01', 100], ['2020-02-03', 100], ['2021-01-01', 100]];
  const data = buyData([{ code: 'CN', channel: 'exchange', series, navSeries: series }], series.map(([day]) => [day, 1]));
  const config = { ...buyConfig, plan: 'monthly', fees: { ...freeFees, exchangeMinimum: 5 } };
  const [row] = M.buyLocationResult(data, config).rows;
  assert.equal(row.purchases, 3); close(row.transactionCost, 20); close(row.terminal, 280);
  assert.match(M.buyLocationResult(data, { ...config, monthlyAmount: 5 }).rows[0].error, /最低手续费/);
});

test('domestic exchange liquidation rejects proceeds at or below minimum commission', () => {
  const series = [['2020-01-01', 100], ['2021-01-01', 100]];
  const data = buyData([{code:'CN',channel:'exchange',series,navSeries:series}]);
  const config = {...buyConfig,fees:{...freeFees,exchangeMinimum:5}};
  for (const lumpAmount of [6,10]) {
    const row=M.buyLocationResult(data,{...config,lumpAmount}).rows[0];
    assert.match(row.error,/卖出金额不足以支付最低手续费/);
    assert.equal(row.terminal,undefined);
    assert.equal(row.totalReturn,undefined);
  }
  const row=M.buyLocationResult(data,{...config,lumpAmount:10.01}).rows[0];
  assert.equal(row.error,undefined);
  close(row.terminal,0.01);
  close(row.transactionCost,10);
  assert.ok(row.totalReturn>-100);
});

test('already-net NAV and ETF returns are never charged annual expenses twice', () => {
  const p = { fee: [1, 0.2, 0.5], returnPeriods: [{ years: 1, start: '2020-01-01', end: '2021-01-01' }] };
  assert.equal(M.returnWithAnnualFees(10, p, 1), 10);
  const gross = M.returnWithAnnualFees(10, p, 1, 'gross_estimate');
  // Accrue 1.7% / year for 366 actual calendar days, then remove the drag.
  const expected = (1.1 / Math.pow(1 - 0.017 / 365.2425, 366) - 1) * 100;
  close(gross, expected);
  assert.equal(M.returnWithAnnualFees(10, { basis: 'price_index' }, 1, 'gross_estimate'), 10);
  assert.equal(M.returnWithAnnualFees(-100, p, 1, 'gross_estimate'), -100);
  assert.equal(M.returnWithAnnualFees(10, { ...p, returnPeriods: [] }, 1, 'gross_estimate'), null);
  assert.equal(M.annualFeeFactor(1, '2020-02-30', '2021-01-01'), null);
  assert.equal(M.annualFeeFactor(1, '2021-01-01', '2020-01-01'), null);
});

test('missing fees and feeder exemptions block estimates; explicit zero and custom effective rates work', () => {
  const p = { fee: [0.15, 0.05, null] };
  assert.match(M.annualFeeInfo(p).missing, /销售服务费/);
  assert.equal(M.annualFeeInfo({ fee: [0, 0, 0] }).rate, 0);
  const linked = { n: '广发纳指100ETF联接A', fee: [0.5, 0.15, 0] };
  assert.equal(M.annualFeeInfo(linked).rate, null);
  assert.match(M.annualFeeInfo(linked).missing, /实际计费资产比例/);
  assert.equal(M.annualFeeInfo(linked, 0.08).rate, 0.08);
  assert.equal(M.annualFeeInfo({ expenseRatio: 0.75, feeAddbackRate: 0.71 }).rate, 0.71);
  const market = M.crossborderPerformance({ ...p, exchange: true }, { market: { r: [20] } }, 'market');
  assert.deepEqual(market.fee, p.fee);
});

test('monthly fee addback follows each lot holding period rather than all contributed cash', () => {
  const days = ['2020-01-01', '2020-02-03', '2021-01-01'];
  const series = days.map(day => [day, 100]);
  const data = buyData([{ code: 'CN', channel: 'off', fee: [10, 0, 0], series }], days.map(day => [day, 1]));
  const config = { ...buyConfig, plan: 'monthly', annualFeeBasis: 'gross_estimate' };
  const row = M.buyLocationResult(data, config).rows[0];
  const factors = [366, 333, 0].map(days => Math.pow(1 - 0.1 / 365.2425, -days));
  close(row.terminal, 100 * (factors[0] + factors[1] + factors[2]));
  assert.ok(row.terminal < 300 * factors[0]);
  const net = M.buyLocationResult(data, { ...config, annualFeeBasis: 'net' }).rows[0];
  assert.equal(net.terminal, 300);
  const us = buyData([{ code: 'US', expenseRatio: 10, series }], days.map(day => [day, 1]));
  const taxed = M.buyLocationResult(us, config).rows[0];
  close(taxed.capitalTax, Math.max(0, row.terminal - 300) * 0.2);
  close(taxed.terminal, row.terminal - taxed.capitalTax);
});

test('unpriced fee assumptions retain per-product missing evidence instead of pretending zero cost', () => {
  const series = [['2020-01-01', 100], ['2021-01-01', 100]];
  const data = buyData([{ code: 'A', channel: 'off', fee: [0.5, null, 0], series },
    { code: 'B', channel: 'off', fee: [0.5, 0.1, 0], name: 'ETF联接基金', series }]);
  const result = M.buyLocationResult(data, { ...buyConfig, annualFeeBasis: 'gross_estimate' });
  assert.match(result.rows[0].error, /托管费/);
  assert.match(result.rows[1].error, /计费资产比例/);
  const custom = M.buyLocationResult(data, { ...buyConfig, annualFeeBasis: 'gross_estimate', annualFeeOverrides: { A: 0, B: 0.1 } });
  close(custom.rows[0].terminal, 100);
  assert.ok(custom.rows[1].terminal > 100);
});

test('Berkshire index reference retains stock identity, currencies, dates and no fund fee', () => {
  const catalog = JSON.parse(fs.readFileSync('data/overseas-stock-catalog.json', 'utf8')).stocks;
  assert.deepEqual(catalog.filter(s => s.indexReference).map(s => s.symbol), ['BRK-B']);
  const stocks = JSON.parse(fs.readFileSync('data/overseas-stocks.js', 'utf8').split('\n')[1].slice('var OVERSEAS_STOCKS='.length, -1));
  const original = stocks.find(s => s.symbol === 'BRK-B');
  const [reference] = M.overseasStockReferences(stocks);
  assert.equal(reference.symbol, 'BRK-B');
  assert.equal(reference.displaySymbol, 'BRK.B');
  assert.equal(reference.kind, 'stock');
  assert.equal(M.annualFeeInfo(reference).applicable, false);
  assert.equal(reference.usd, original.r);
  assert.equal(reference.cny, original.indexComparison.cny);
  assert.equal(reference.riskUSD5, original.risk5);
  assert.equal(reference.riskCNY5, original.indexComparison.riskCNY5);
  assert.equal(reference.riskUSD10, original.indexComparison.riskUSD10);
  assert.equal(reference.sourceUrl, original.returnSourceUrl);
  assert.equal(reference.asOf, original.returnAsOf);
  assert.equal(reference.periods.length, 5);
  assert.ok(reference.periods.every(p => p.end === reference.asOf));
  assert.deepEqual(M.overseasStockReferences([{ ...original, currency: 'CNY' }]), []);
  const [noFx] = M.overseasStockReferences([{ ...original, indexComparison: undefined }]);
  assert.equal(noFx.usd, original.r);
  assert.deepEqual(noFx.cny, []);
});

test('the 10-year index score weighs return 30, return per drawdown 35 and return per volatility 35', () => {
  const start = '2016-12-09', end = '2026-12-09', years = M.yearsBetween(start, end);
  const record = (annual, mdd, vol, extra = {}) => ({
    usd: [null, null, null, null, (Math.pow(1 + annual / 100, years) - 1) * 100],
    periods: [10].map(y => ({ years: y, start, end })),
    riskUSD10: { status: 'available', mdd, vol, start, end, years: 10 }, basis: 'provider_adjusted_close', ...extra
  });
  const spy = M.indexScore(record(14, -34, 18));
  assert.equal(spy.status, 'scored');
  assert.ok(Math.abs(spy.annual - 14) < 1e-9);
  assert.ok(Math.abs(spy.parts.return - 30 * 14 / 20) < 1e-9);
  assert.ok(Math.abs(spy.parts.drawdown - 35 * 14 / 34) < 1e-9);
  assert.ok(Math.abs(spy.parts.volatility - 35 * 14 / 18) < 1e-9);
  assert.ok(Math.abs(spy.score - (spy.parts.return + spy.parts.drawdown + spy.parts.volatility)) < 1e-9);
  assert.equal(spy.priceIndex, false);
  // Each part is capped at its full points; a fall in value scores nothing.
  assert.ok(Math.abs(M.indexScore(record(25, -20, 20)).score - 100) < 1e-9);
  assert.equal(M.indexScore(record(-2, -40, 20)).score, 0);
  // Doubling return and risk keeps both ratios, so it gains only return points below 20% a year;
  // real leverage loses return to daily resets and scores lower than its index fund.
  assert.ok(Math.abs(M.indexScore(record(30, -68, 36)).score - M.indexScore(record(15, -34, 18)).score - 30 * 5 / 20) < 1e-9);
  assert.ok(Math.abs(M.indexScore(record(40, -70, 46)).score - M.indexScore(record(20, -35, 23)).score) < 1e-9);
  assert.ok(M.indexScore(record(34, -82, 68)).score < M.indexScore(record(19, -35, 23)).score);
  assert.equal(M.indexScore(record(12, -34, 18, { basis: 'price_index' })).priceIndex, true);
  // Never-falling paths have unbounded ratios: full drawdown and volatility points when they grew.
  assert.ok(Math.abs(M.indexScore(record(10, 0, 0)).score - (15 + 35 + 35)) < 1e-9);
});

test('the index score names what is missing and leaves treasuries and cash management unscored', () => {
  const start = '2016-12-09', end = '2026-12-09';
  const base = { usd: [1, 2, 3, 4, 150], periods: [{ years: 10, start, end }], first: '2010-01-04',
    riskUSD10: { status: 'available', mdd: -30, vol: 20 } };
  assert.equal(M.indexScore(base).status, 'scored');
  const young = M.indexScore({ ...base, usd: [1, 2, 3, 4, null], periods: [{ years: 10, start: null, end }], first: '2022-05-04' });
  assert.deepEqual([young.status, young.reason, young.first], ['unscored', '缺完整10年行情', '2022-05-04']);
  const noRisk = M.indexScore({ ...base, riskUSD10: { status: 'incomplete_history', mdd: null, vol: null, reason: '窗口起点前21日内缺有效观测' } });
  assert.deepEqual([noRisk.status, noRisk.reason, noRisk.detail], ['unscored', '缺10年回撤与波动率', '窗口起点前21日内缺有效观测']);
  assert.equal(M.indexScore({ ...base, riskUSD10: undefined }).reason, '缺10年回撤与波动率');
  assert.deepEqual(M.indexScore({ ...base, section: 'treasury' }), { status: 'excluded', reason: '美债不评分' });
  assert.deepEqual(M.indexScore({ ...base, category: '短期现金管理' }), { status: 'excluded', reason: '现金管理不评分' });
  assert.equal(M.roundedIndexScore(M.indexScore({ ...base, section: 'treasury' })), null);
});

test('whole-point parts add up to the rounded index score', () => {
  const cases = [{ return: 28.4, drawdown: 12.4, volatility: 23.4 }, { return: 30, drawdown: 22.2, volatility: 30.5 }, { return: 0, drawdown: 0, volatility: 0 }, { return: 19.5, drawdown: 14.5, volatility: 26.5 }];
  for (const parts of cases) {
    const score = parts.return + parts.drawdown + parts.volatility;
    const shown = M.roundedIndexScore({ status: 'scored', score, parts });
    assert.equal(shown.score, Math.round(score));
    assert.equal(shown.parts.return + shown.parts.drawdown + shown.parts.volatility, shown.score);
    for (const key of Object.keys(parts)) assert.ok(Math.abs(shown.parts[key] - parts[key]) < 1);
  }
});

test('published index rows carry a full 10-year USD risk window for every score', () => {
  const block = fs.readFileSync('data/snapshot.js', 'utf8').split('/*__DATA_BM_BEGIN__*/')[1].split('/*__DATA_BM_END__*/')[0];
  const rows = block.split('\n').filter(line => line.startsWith('{')).map(line => JSON.parse(line.replace(/,$/, '')));
  const stocks = JSON.parse(fs.readFileSync('data/overseas-stocks.js', 'utf8').split('\n')[1].slice('var OVERSEAS_STOCKS='.length, -1));
  const all = [...rows, ...M.overseasStockReferences(stocks)];
  for (const row of all) {
    const score = M.indexScore(row), risk = row.riskUSD10;
    assert.equal(risk?.currency, 'USD', row.n);
    assert.equal(risk.years, 10, row.n);
    if (score.status === 'scored') {
      assert.equal(risk.status, 'available', row.n);
      assert.equal(risk.end, score.end, row.n);
      assert.ok(score.score > 0 && score.score <= 100, row.n);
    }
    if (risk.status === 'available' && row.section !== 'treasury' && row.category !== '短期现金管理') assert.equal(score.status, 'scored', row.n);
  }
  assert.ok(all.filter(row => M.indexScore(row).status === 'scored').length >= 20);
});

test('overseas ETF filters combine categories by union and product strategies by intersection', () => {
  const products = JSON.parse(fs.readFileSync('data/overseas-etf-catalog.json', 'utf8')).products;
  assert.equal(new Set(products.map(p => p.symbol)).size, products.length);
  assert.deepEqual(products.filter(p => M.overseasEtfMatches(p, { categories: ['纳斯达克100'], styles: ['指数跟踪'], query: 'qqqm' })).map(p => p.symbol), ['QQQM']);
  const other = products.filter(p => p.section === 'other');
  const selected = other.filter(p => M.overseasEtfMatches(p, { categories: ['信息科技', '半导体'], styles: ['行业指数'] }));
  assert.deepEqual(selected.map(p => p.symbol), ['VGT', 'XLK', 'SOXX', 'SMH']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { query: 'ndx' })).map(p => p.symbol), ['QQQI']);
  const qqqi = products.find(p => p.symbol === 'QQQI');
  assert.equal(qqqi.style, '主动期权');
  assert.equal(products.find(p => p.symbol === 'USD').underlying, 'Dow Jones U.S. Semiconductors Index');
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { categories: ['动量策略'], styles: ['动量指数'] })).map(p => p.symbol), ['SPMO', 'MTUM', 'XMMO', 'FDMO']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { query: 'momentum sr' })).map(p => p.symbol), ['MTUM']);
  assert.deepEqual(products.filter(p => p.section === 'main' && p.category === '标普500' && p.leverage === 1).map(p => p.symbol), ['SPY', 'VOO', 'IVV']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { categories: ['短期现金管理'], styles: ['箱式期权'], query: 'boxx' })).map(p => p.symbol), ['BOXX']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { categories: ['全市场宽基'] })).map(p => p.symbol), ['VTI', 'VXUS']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { categories: ['风格与因子'] })).map(p => p.symbol), ['SCHG', 'QUAL', 'SCHD']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { categories: ['全市场宽基', '风格与因子'], styles: ['股息指数'] })).map(p => p.symbol), ['SCHD']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { query: 'all cap ex us' })).map(p => p.symbol), ['VXUS']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { query: 'sector neutral' })).map(p => p.symbol), ['QUAL']);
  assert.deepEqual(other.filter(p => M.overseasEtfMatches(p, { query: 'box spread' })).map(p => p.symbol), ['BOXX']);
});

test('ETF returns flag actual windows before the current index, not a hardcoded ten-year period', () => {
  const product = { currentIndexSince: '2020-11-23', periods: [
    { years: 10, start: '2016-10-13', end: '2026-10-13' },
    { years: 5, start: '2021-10-13', end: '2026-10-13' },
    { years: 3, start: null, end: '2026-10-13' }
  ] };
  assert.equal(M.etfPeriodIncludesPriorIndex(product, 10), true);
  assert.equal(M.etfPeriodIncludesPriorIndex(product, 5), false);
  assert.equal(M.etfPeriodIncludesPriorIndex(product, 3), false);
  assert.equal(M.etfPeriodIncludesPriorIndex(product, 1), false);
  assert.equal(M.etfPeriodIncludesPriorIndex({ ...product, currentIndexSince: '2016-10-13' }, 10), false);
  assert.equal(M.etfPeriodIncludesPriorIndex({ ...product, currentIndexSince: '2026-02-30' }, 10), false);
  assert.equal(M.etfPeriodIncludesPriorIndex(undefined, 10), false);
  assert.equal(M.etfPeriodIncludesPriorIndex({ ...product, periods: [{ years: 10, start: '2026-10-13', end: '2036-10-13' }] }, 10), false);
});

test('off-exchange funds use their own subscription and redemption fees', () => {
  const series = [['2020-01-01', 100], ['2021-01-01', 100]];
  const data = buyData([{ code: 'A', channel: 'off', series }, { code: 'B', channel: 'off', series }]);
  const [a, b] = M.buyLocationResult(data, { ...buyConfig, fundFees: {
    A: { subscription: 0, redemption: 0 }, B: { subscription: 10, redemption: 10 }
  } }).rows;
  close(a.terminal, 100);
  close(b.terminal, 100 / 1.1 * 0.9);
  close(b.transactionCost, 100 - b.terminal);
});

test('comparison requires a full shared window rather than filling missing history', () => {
  const data = buyData([{ code: 'SPY', series: [['2020-06-01', 100], ['2021-01-01', 120]] }],
    [['2020-06-01', 1], ['2021-01-01', 1]]);
  assert.match(M.buyLocationResult(data, buyConfig).error, /完整共同历史/);
});

test('published buy-location snapshot supports both index families across every offered period', () => {
  const source = fs.readFileSync(require.resolve('../data/buy-location.js'), 'utf8');
  const data = JSON.parse(source.slice('window.BUY_LOCATION_DATA='.length).trim().replace(/;$/, ''));
  assert.equal(data.products.length, 8);
  for (const family of ['sp', 'nq']) for (const years of [1, 2, 3, 5, 10]) for (const plan of ['lump', 'monthly']) for (const exchangeBasis of ['nav', 'market']) {
    const result = M.buyLocationResult(data, { ...buyConfig, family, years, plan, exchangeBasis });
    assert.equal(result.error, undefined, `${family} ${years}年：${result.error}`);
    assert.equal(result.end, data.asOf);
    for (const row of result.rows) {
      assert.equal(row.error, undefined, `${row.code}：${row.error}`);
      assert.ok(Number.isFinite(row.terminal) && Number.isFinite(row.xirr));
      assert.ok(row.transactionCost >= 0 && row.capitalTax >= 0);
    }
  }
});

test('default NAV simulation excludes premium changes while retaining per-order costs and dividends once', () => {
  const navSeries = [['2020-01-01', 100], ['2021-01-01', 110]]; // Total return already includes the distribution.
  const series = [['2020-01-01', 120], ['2021-01-01', 110]]; // Initial premium of 20% disappears.
  const data = buyData([{ code: 'CN', channel: 'exchange', series, navSeries,
    actions: { cash: [{ date: '2021-01-01', perUnit: 10 }] } }]);
  const fees = { ...freeFees, exchangeMinimum: 5 };
  const nav = M.buyLocationResult(data, { ...buyConfig, fees }).rows[0];
  const market = M.buyLocationResult(data, { ...buyConfig, fees, exchangeBasis: 'market' }).rows[0];
  close(nav.terminal, 95 * 1.1 - 5);
  close(market.terminal, 95 * 110 / 120 - 5);
  close(nav.transactionCost, 10); close(market.transactionCost, 10);
  close(nav.premiumRatioChange, -100 / 6);
  assert.equal(nav.dividendsIncluded, true); assert.equal(nav.exchangeBasis, 'nav');
  delete data.products[0].navSeries;
  assert.match(M.buyLocationResult(data, buyConfig).error, /缺少历史序列/);
  assert.equal(M.buyLocationResult(data, { ...buyConfig, exchangeBasis: 'market' }).error, undefined);
});

test('NAV removes both entry and exit premiums even when neither premium is zero', () => {
  const navSeries = [['2020-01-01', 100], ['2021-01-01', 110]];
  const series = [['2020-01-01', 120], ['2021-01-01', 143]]; // 20% -> 30% premium.
  const data = buyData([{ code: 'CN', channel: 'exchange', series, navSeries, prem: 30 }]);
  const nav = M.buyLocationResult(data, { ...buyConfig, fees: freeFees }).rows[0];
  const market = M.buyLocationResult(data, { ...buyConfig, fees: freeFees, exchangeBasis: 'market' }).rows[0];
  close(nav.totalReturn, 10);
  close(market.totalReturn, (143 / 120 - 1) * 100);
  close((1 + market.totalReturn / 100) * 1.2 / 1.3 - 1, nav.totalReturn / 100);
  assert.notEqual(market.totalReturn - 30, nav.totalReturn);
  data.products[0].prem = -50; // A different latest quote must not rewrite history.
  close(M.buyLocationResult(data, { ...buyConfig, fees: freeFees }).rows[0].terminal, nav.terminal);
});

test('each monthly buy and the final sale use NAV while premiums move throughout the window', () => {
  const days = ['2020-01-01', '2020-02-03', '2021-01-01'];
  const navSeries = days.map((day, i) => [day, [100, 105, 110][i]]);
  const series = days.map((day, i) => [day, [120, 157.5, 143][i]]); // 20%, 50%, 30%.
  const data = buyData([{ code: 'CN', channel: 'exchange', series, navSeries }], days.map(day => [day, 1]));
  const config = { ...buyConfig, plan: 'monthly', fees: { ...freeFees, exchangeMinimum: 5 } };
  const nav = M.buyLocationResult(data, config).rows[0];
  const market = M.buyLocationResult(data, { ...config, exchangeBasis: 'market' }).rows[0];
  close(nav.terminal, (95 / 100 + 95 / 105 + 95 / 110) * 110 - 5);
  close(market.terminal, (95 / 120 + 95 / 157.5 + 95 / 143) * 143 - 5);
  close(nav.transactionCost, 20); close(nav.contributed, 300);
  assert.equal(nav.purchases, 3);
});

test('cross-border multiselect combines within each dimension and excludes unknown premiums only when capped', () => {
  const a = { c: 'A', n: '国泰纳指', ix: '纳斯达克100', exchange: true, prem: 4 };
  const b = { ...a, c: 'B', ix: '标普500', prem: null };
  const c = { ...a, c: 'C', exchange: false, prem: null, st: '开放申购' };
  const filters = { types: ['纳斯达克100', '标普500'], channels: ['exchange', 'off'] };
  assert.equal([a, b, c].filter(f => M.crossborderMatches(f, filters)).length, 3);
  assert.deepEqual([a, b, c].filter(f => M.crossborderMatches(f, { ...filters, premiumMax: 5 })).map(f => f.c), ['A', 'C']);
  assert.equal(M.crossborderMatches(a, { ...filters, channels: ['off'] }), false);
  assert.equal(M.crossborderMatches(c, { query: '国泰', purchasable: true }), true);
  assert.equal(M.crossborderMatches({ ...c, st: '暂停申购' }, { purchasable: true }), false);
  assert.equal(M.crossborderMatches({ ...c, st: '暂停大额申购' }, { purchasable: true }), false);
});

test('cross-border market returns never silently substitute NAV when missing', () => {
  const f = { exchange: true, r: [10], returnAsOf: '2026-09-24' };
  const evidence = { nav: { r: [10], returnAsOf: '2026-09-24' }, market: { r: [25], returnAsOf: '2026-09-24' } };
  assert.equal(M.crossborderPerformance(f, evidence).r[0], 10);
  assert.equal(M.crossborderPerformance(f, evidence, 'market').r[0], 25);
  assert.equal(M.crossborderPerformance(f, {}, 'market').r[0], null);
  assert.equal(M.crossborderPerformance({ ...f, exchange: false }, evidence, 'market').r[0], 10);
});

test('cross-border indices include research-source Japanese funds and keep equal weight separate', () => {
  const rows = M.dedupeFunds([], [
    fund({c:'513880', n:'日经225ETF华安', ix:'日经225', t:'场内ETF'}),
    fund({c:'096001', n:'大成标普500等权重指数(QDII)A人民币', ix:'标普500等权重', t:'场外A'}),
    fund({c:'161125', n:'易方达标普500指数人民币A', ix:'标普500', t:'场外A'}),
    fund({c:'000001', n:'全球股票主动基金', ix:'主动基金', t:'场外A'}),
    fund({c:'000002', n:'全球债券指数基金', ix:'全球债券指数', t:'场外A'})
  ]);
  assert.deepEqual(rows.filter(M.isCrossborderIndex).map(f=>f.c), ['513880','096001','161125']);
  assert.equal(M.crossborderRegion(rows[0]), '日本');
  assert.equal(M.crossborderMatches(rows[0], {regions:['美国']}), false);
  assert.deepEqual(rows.filter(f=>M.crossborderMatches(f, {types:['标普500等权重']})).map(f=>f.c), ['096001']);
  assert.equal(M.dedupeFunds([fund({n:'大成标普500等权重A', ix:'标普500等权重'})], [])[0].active, false);
  assert.equal(M.dedupeFunds([], [fund({n:'银华-道琼斯88指数', ix:'Dow Jones China 88 Index'})])[0].overseasExposure, false);
  assert.equal(M.isCrossborderIndex(M.dedupeFunds([], [fund({n:'汇丰晋信恒生龙头指数A',ix:'恒生A股行业龙头指数'})])[0]), false);
});

test('every available RMB overseas index catalog product is visible with its own dated return basis', () => {
  const vm = require('node:vm'), ctx = {};
  vm.runInNewContext(fs.readFileSync('data/snapshot.js', 'utf8'), ctx);
  const catalog = JSON.parse(fs.readFileSync('data/crossborder-fund-catalog.json', 'utf8'));
  const funds = new Map(M.dedupeFunds(ctx.FUNDS,ctx.EXTRA).filter(f=>M.isCrossborderIndex(f)&&f.returnAsOf).map(f=>[f.c,f]));
  for (const p of catalog.products) {
    if (Object.hasOwn(catalog.coverage.missingEvidence, p.code)) continue;
    assert.ok(funds.has(p.code), 'Missing cross-border fund '+p.code);
    assert.ok(funds.get(p.code).returnBasis, 'Missing return basis '+p.code);
  }
  assert.equal(funds.get('096001').ix, '标普500等权重');
  assert.equal(funds.get('008401').ix, '标普500等权重');
  assert.equal(funds.get('012864').ix, '标普500医疗保健等权重指数');
});


test('all fund facets include every individual selection and combine by union', () => {
  const vm = require('node:vm'), ctx = {};
  for (const path of ['data/snapshot.js', 'data/screening.js']) vm.runInNewContext(fs.readFileSync(path, 'utf8'), ctx);
  const funds = M.dedupeFunds(ctx.FUNDS, ctx.EXTRA), policy = ctx.SCREEN_POLICY;
  const pool = funds.filter(f => M.fundScopeMatches(f, policy.byCode[f.c], 'equity', policy.defaults));
  const codes = facets => new Set(pool.filter(f => M.fundFacetMatches(f, policy.byCode[f.c], 'equity', facets, policy.defaults)).map(f => f.c));
  const all = codes([]), broad = codes(['broad']), theme = codes(['theme']), both = codes(['broad', 'theme']);
  assert.ok(all.size > policy.shortlist.length);
  for (const code of [...broad, ...theme]) assert.ok(all.has(code));
  assert.deepEqual(both, all);
  assert.equal(broad.size + theme.size, all.size);
  assert.equal(pool.filter(f => f.exchange).length, 0);
});

test('index categories distinguish actual sectors, factors and broad exposure', () => {
  const kind = (n, ix = n) => M.indexFundKind(M.dedupeFunds([], [fund({n, ix})])[0], {});
  assert.equal(kind('中证A500ETF', '中证A500指数'), 'broad');
  assert.equal(kind('机器人ETF'), 'sector');
  assert.equal(kind('大数据ETF'), 'sector');
  assert.equal(kind('中证红利ETF'), 'factor');
  assert.equal(kind('国债ETF'), 'fixed');
  assert.equal(kind('豆粕ETF'), 'commodity');
  assert.equal(kind('标普500ETF'), 'overseas');
  assert.equal(M.indexSectorMatches(fund({n:'银行ETF', ix:'中证银行指数'}), ['medical']), false);
  assert.equal(M.indexSectorMatches(fund({n:'银行ETF', ix:'中证银行指数'}), ['medical', 'financial']), true);
  assert.equal(M.indexSectorMatches(fund(), []), true);
});

test('reviewed coverage products keep identity, real NAV dates and complete-window boundaries', () => {
  const vm = require('node:vm'), ctx = {};
  vm.runInNewContext(fs.readFileSync('data/snapshot.js', 'utf8'), ctx);
  const funds = new Map(M.dedupeFunds(ctx.FUNDS, ctx.EXTRA).map(f => [f.c, f]));
  const catalog = JSON.parse(fs.readFileSync('data/index-fund-catalog.json', 'utf8'));
  for (const item of catalog.products) {
    const f = funds.get(item.code);
    assert.ok(f, item.code);
    assert.equal(f.n, item.expectedName);
    assert.ok(f.ix && f.indexCode, item.code);
    assert.ok(M.validDate(f.returnAsOf), item.code);
    assert.ok(f.returnAsOf >= '2026-09-28', item.code);
    for (let i = 0; i < 5; i++) if (f.r[i] !== null) assert.ok(M.hasWindow(f.returnFirst, f.returnAsOf, [1,2,3,5,10][i]), item.code);
  }
  const young = funds.get('512450');
  for (let i = 0; i < 5; i++) if (!M.hasWindow(young.returnFirst, young.returnAsOf, [1,2,3,5,10][i])) assert.equal(young.r[i], null);
});

test('scroll batches cover all results once, including a partial final batch', () => {
  for (const total of [0, 2, 22, 45, 112, 1369]) {
    let shown = 0; const indices = [];
    do {
      const w = M.loadWindow(total, shown, 20);
      for (let i = w.start; i < w.end; i++) indices.push(i);
      shown = w.end;
      if (!w.hasMore) break;
    } while (shown < total);
    assert.deepEqual(indices, Array.from({length: total}, (_, i) => i));
    assert.equal(M.loadWindow(total, shown, 20).hasMore, false);
  }
});
