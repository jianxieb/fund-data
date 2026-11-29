const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../assets/portfolio-model.js');

function fixture(config = {}) {
  const days = Array.from({ length: 850 }, (_, i) => new Date(Date.UTC(2020, 0, 1 + i)).toISOString().slice(0, 10));
  const assets = ['USD', 'TQQQ', 'QQQ', 'SOXX'].map(code => ({ id: 'us:' + code, code, name: code,
    kind: 'etf', market: 'us', currency: 'USD', status: 'available' }));
  const histories = Object.fromEntries(assets.map(asset => [asset.id, {
    schemaVersion: 1, id: asset.id, currency: 'USD', basis: 'provider_adjusted_close', dividends: 'reinvested',
    first: days[0], asOf: days.at(-1), series: days.map((day, i) => [day,
      ['QQQ', 'SOXX'].includes(asset.code) ? i < 600 ? 100 : i < 640 ? 70 : 110 : 10 + i / 100]),
    dividendEvidence: { status: 'recorded', first: days[0], through: days.at(-1), fractions: {} }
  }]));
  const marketContext = { schemaVersion: 1, status: 'available', first: days[0], asOf: days.at(-1),
    series: days.map((day, i) => [day, i >= 630 && i < 660 ? 40 : 20, 30]),
    sources: Object.fromEntries(['VIX', 'VIX3M'].map(id => [id, {
      url: `https://cdn.cboe.com/api/global/us_indices/daily_prices/${id}_History.csv`, first: days[0], asOf: days.at(-1),
      sha256: 'a'.repeat(64), retrievedAt: '2024-01-01T00:00:00Z'
    }])) };
  return { days, catalog: { assets }, histories, marketContext, config: {
    positions: [{ id: 'us:USD', weight: 30 }, { id: 'us:TQQQ', weight: 30 }], initial: 100000, monthly: 2000,
    currency: 'USD', years: 'custom', start: days[590], end: days[730], initialMethod: 'lump_sum',
    contributionMethod: 'dca_ma_contrarian', rebalance: 'month', transactionFee: .1, feeBasis: 'net',
    tax: { usCapitalGains: 20, usDividend: 20 }, benchmarkId: 'us:QQQ', ...config
  } };
}

test('principal comparison runs every other principal method as an independent full-budget account with identical settings', () => {
  const input = fixture(), before = JSON.stringify(input), comparison = P.simulateStrategies(input);
  assert.equal(comparison.error, undefined);
  assert.equal(comparison.dimension, 'initial');
  assert.deepEqual(comparison.strategies.map(row => row.id), P.initialMethods.map(([id]) => id).filter(id => id !== 'lump_sum'));
  assert.equal(comparison.strategies.length, 13);
  assert.equal(comparison.start, input.config.start); assert.equal(comparison.end, input.config.end);
  assert.equal(JSON.stringify(input), before);
  for (const id of ['tranche_6', 'tranche_12', 'tranche_24']) assert.ok(comparison.strategies.some(row => row.id === id), id);
  for (const row of comparison.strategies) {
    assert.equal(row.error, undefined, row.label + ': ' + row.error);
    const expected = P.simulate({ ...input, config: { ...input.config, initialMethod: row.id, benchmarkId: '' } });
    assert.deepEqual(row.result, expected);
    assert.equal(row.result.config.initial, 100000);
    assert.equal(row.result.config.monthly, 2000);
    assert.equal(row.result.config.contributionMethod, 'dca_ma_contrarian');
    assert.equal(row.result.benchmark, null);
    assert.equal(row.result.snapshots, undefined);
    assert.deepEqual(row.result.curve.map(p => p.day), comparison.strategies[0].result.curve.map(p => p.day));
  }
  const low10 = comparison.strategies.find(row => row.id === 'opportunity_discount_10').result;
  const low20 = comparison.strategies.find(row => row.id === 'opportunity_discount_20').result;
  assert.ok(low10.curve[0].positionPrincipal > low20.curve[0].positionPrincipal);
  assert.notEqual(low10.value, low20.value);
});

test('incompatible selections and missing reference data fail only affected comparison rows', () => {
  const input = fixture({ positions: [{ id: 'us:TQQQ', weight: 30 }], initialMethod: 'relative_strength_rotation' });
  input.marketContext = null;
  delete input.histories['us:QQQ'];
  const comparison = P.simulateStrategies(input);
  assert.equal(comparison.error, undefined);
  for (const id of ['drawdown_ladder', 'ma200_hold', 'cash_topup']) assert.ok(comparison.strategies.find(row => row.id === id).result);
  const rotation = comparison.strategies.find(row => row.id === 'relative_strength_rotation');
  assert.match(rotation.error, /均有正权重/); assert.equal(rotation.errorField, 'initialMethod');
  assert.match(comparison.strategies.find(row => row.id === 'qqq_bear_confirm').error, /QQQ/);
  assert.match(comparison.strategies.find(row => row.id === 'vix_panic_reentry').error, /VIX/);
  const invalid = P.simulateStrategies({ ...input, config: { ...input.config, initial: -1 } });
  assert.match(invalid.error, /初始投入/); assert.deepEqual(invalid.strategies, []);
});

test('both reserve variants execute their own first purchase instead of borrowing another strategy’s ledger', () => {
  const comparison = P.simulateStrategies(fixture({ monthly: 0, transactionFee: 0, rebalance: 'none', positions: [{ id: 'us:TQQQ', weight: 30 }] }));
  for (const [method, amount, reserved] of [['opportunity_discount_10', 27000, 3000], ['opportunity_discount_20', 24000, 6000]]) {
    const result = comparison.strategies.find(row => row.id === method).result;
    assert.ok(result);
    const first = result.curve[0], buys = result.transactions.filter(t => t.day === result.start && t.side === 'buy');
    assert.equal(buys.length, 1); assert.equal(buys[0].amount, amount);
    assert.equal(first.positionPrincipal, amount); assert.equal(first.systematicCash[1], reserved);
    assert.equal(first.cash, 100000 - amount); assert.equal(result.config.initialMethod, method);
  }
});

test('historical strategy status uses that date’s recorded signal and preserves missing evidence', () => {
  const input = fixture({ initialMethod: 'dual_risk_guard', rebalance: 'none', monthly: 0 });
  const result = P.simulate(input), day = input.days[642], status = P.strategyStatus(result, day);
  assert.equal(result.error, undefined);
  assert.equal(status.day, day);
  assert.strictEqual(status.observation, result.systematic.daily.find(row => row.day === day));
  assert.equal(status.signalDay, day);
  assert.ok(status.sourceDay < day);
  assert.deepEqual(status.nextPlan, status.observation.nextPlan);
  assert.equal(status.account.value, result.curve.find(row => row.day === day).value);
  assert.equal(status.nextPlanAvailable, true);
  assert.equal(P.strategyStatus(result, input.days[589]), null);
  assert.equal(P.strategyStatus(result, 'not-a-date'), null);
  assert.equal(P.strategyStatus(result, input.days[800]).day, result.end);

  const partial = fixture({ initialMethod: 'vix_panic_reentry', start: input.days[629], end: input.days[637] });
  partial.marketContext.series = partial.marketContext.series.slice(0, 630); partial.marketContext.asOf = input.days[629];
  const last = P.simulate(partial), unavailable = P.strategyStatus(last);
  assert.equal(last.error, undefined);
  assert.equal(unavailable.status, 'missing'); assert.match(unavailable.detail, /超过7日/);
  assert.equal(unavailable.nextPlan, null);
});

test('non-systematic rows show actual exposure and distinguish unrecorded historical orders from no pending order', () => {
  const input = fixture({ monthly: 0, initialMethod: 'cash_topup' }), result = P.simulate(input);
  const earlier = P.strategyStatus(result, input.days[600]), last = P.strategyStatus(result);
  assert.equal(result.error, undefined);
  assert.equal(earlier.nextPlanAvailable, false);
  assert.equal(earlier.nextPlan, null);
  assert.equal(last.nextPlanAvailable, true);
  assert.equal(last.account.securitiesValue, result.grossValue - result.cash);
  const ladder = P.simulate({ ...input, config: { ...input.config, initialMethod: 'drawdown_ladder' } });
  const first = P.strategyStatus(ladder, ladder.start);
  assert.equal(first.account.initialReserve, 75000);
  assert.equal(first.label, '等待阶梯加仓');
  const qqq = P.simulate({ ...input, config: { ...input.config, initialMethod: 'qqq_bear_confirm' } });
  assert.equal(P.strategyStatus(qqq, input.days[600]).nextSignal, null);
  assert.deepEqual(P.strategyStatus(qqq).nextSignal, qqq.qqqNextSignal);

  const closed = P.simulate({ ...input, config: { ...input.config, tax: { ...input.config.tax, liquidate: true } } });
  const state = P.strategyStatus(closed);
  assert.equal(state.status, 'liquidated'); assert.equal(state.nextPlanAvailable, true); assert.equal(state.nextPlan, null);
  assert.ok(Math.abs(state.account.securitiesValue) < 1e-7);
});

test('a valuation-only day cannot advance a moving-average strategy out of warmup', () => {
  const input = fixture({ initialMethod: 'ma200_hold', monthly: 0, rebalance: 'none' });
  input.config.start = input.days[199]; input.config.end = input.days[205];
  input.histories['us:TQQQ'].series = input.histories['us:TQQQ'].series.filter(([day]) => day !== input.days[200]);
  const result = P.simulate(input);
  assert.equal(result.error, undefined);
  assert.equal(result.strategy.warmupDays, 199);
  assert.equal(P.strategyStatus(result, input.days[199]).status, 'warming-up');
  assert.equal(P.strategyStatus(result, input.days[200]).status, 'warming-up');
  assert.equal(P.strategyStatus(result, input.days[200]).observationDay, input.days[199]);
  assert.equal(P.strategyStatus(result, input.days[201]).status, 'ready');
});

test('the comparison carries a lump-sum baseline beside the other principal methods, never among them', () => {
  const input = fixture(), comparison = P.simulateStrategies(input);
  assert.equal(comparison.strategies.length, 13);
  assert.ok(comparison.strategies.every(row => row.id !== 'lump_sum'));
  assert.equal(comparison.baseline.id, 'lump_sum'); assert.equal(comparison.baseline.label, '一次性投入');
  assert.deepEqual(comparison.baseline.result, P.simulate({ ...input, config: { ...input.config, initialMethod: 'lump_sum', benchmarkId: '' } }));
  assert.equal(comparison.baseline.result.start, comparison.start); assert.equal(comparison.baseline.result.end, comparison.end);
  const invalid = P.simulateStrategies({ ...input, config: { ...input.config, initial: -1 } });
  assert.equal(invalid.baseline, null);
  const unfunded = fixture({ positions: [{ id: 'us:TQQQ', weight: 30 }] }); delete unfunded.histories['us:TQQQ'];
  const failed = P.simulateStrategies(unfunded).baseline;
  assert.equal(failed.result, undefined); assert.ok(failed.error);
});

test('ongoing methods are compared on the same principal plan, each read against 每月定投', () => {
  const input = fixture({ initialMethod: 'tranche_6', rebalance: 'none' });
  // A 40% slide puts the target mix in drawdown and under its 200-day line, so the multiplier methods pay in more.
  for (const id of ['us:USD', 'us:TQQQ']) input.histories[id].series = input.histories[id].series.map(([day, value], i) => [day, i >= 600 && i < 680 ? value * .6 : value]);
  const before = JSON.stringify(input), comparison = P.simulateStrategies(input, 'contribution');
  assert.equal(comparison.error, undefined);
  assert.equal(JSON.stringify(input), before);
  assert.equal(comparison.dimension, 'contribution');
  assert.deepEqual(comparison.strategies.map(row => row.id), ['dca_quarter', 'dca_year', 'dca_drawdown', 'dca_ma_trend', 'dca_ma_contrarian']);
  assert.equal(comparison.baseline.id, 'dca_month'); assert.equal(comparison.baseline.label, '每月定投');
  for (const row of [comparison.baseline, ...comparison.strategies]) {
    assert.equal(row.error, undefined, row.label + ': ' + row.error);
    assert.deepEqual(row.result, P.simulate({ ...input, config: { ...input.config, contributionMethod: row.id, benchmarkId: '' } }));
    assert.equal(row.result.config.initialMethod, 'tranche_6');
    assert.equal(row.result.start, comparison.start); assert.equal(row.result.end, comparison.end);
  }
  const paid = id => comparison.strategies.find(row => row.id === id).result.contributed, monthly = comparison.baseline.result.contributed;
  assert.ok(paid('dca_drawdown') > monthly && paid('dca_ma_contrarian') > monthly && paid('dca_ma_trend') < monthly);
  const unfunded = P.simulateStrategies(fixture({ monthly: 0 }), 'contribution');
  assert.match(unfunded.error, /每月追加预算为0/); assert.equal(unfunded.errorField, 'monthly');
  assert.deepEqual(unfunded.strategies, []); assert.equal(unfunded.baseline, null);
  assert.match(P.simulateStrategies(input, 'weights').error, /对比项目无效/);
});

test('every advanced strategy runs with a band and none rebuys a parked TQQQ sleeve through it', () => {
  const comparison = P.simulateStrategies(fixture({ rebalance: 'band', rebalanceBand: 5 }));
  for (const row of [comparison.baseline, ...comparison.strategies]) assert.equal(row.error, undefined, row.label + ': ' + row.error);
  const qqq = comparison.strategies.find(row => row.id === 'qqq_bear_confirm').result;
  const parked = new Set(qqq.curve.filter(p => p.qqqOn === false).map(p => p.day));
  assert.ok(parked.size > 5, 'the fixture must park TQQQ');
  assert.deepEqual(qqq.transactions.filter(t => t.id === 'us:TQQQ' && t.side === 'buy' && t.reason === 'rebalance' && parked.has(t.day)), []);
});

test('saved scenarios run as independent accounts on the shared window and currency', () => {
  const input = fixture(), before = JSON.stringify(input);
  const scenarios = [
    { id: 'a', name: '方案A', config: { ...input.config, rebalance: 'none', currency: 'CNY', years: 5, benchmarkId: 'us:QQQ' } },
    { id: 'b', name: '方案B', config: { ...input.config, positions: [{ id: 'us:USD', weight: 40 }], rebalance: 'band', rebalanceBand: 5 } },
    { id: 'c', name: '失效', config: { ...input.config, positions: [{ id: 'us:GONE', weight: 50 }] } }
  ];
  const run = P.simulateScenarios(input, scenarios);
  assert.equal(JSON.stringify(input), before);
  assert.deepEqual(run.config, { years: 'custom', start: input.config.start, end: input.config.end, currency: 'USD' });
  for (const [i, s] of scenarios.slice(0, 2).entries()) {
    assert.deepEqual(run.scenarios[i].result, P.simulate({ ...input, config: { ...s.config, ...run.config, benchmarkId: '' } }));
    assert.equal(run.scenarios[i].label, s.name); assert.equal(run.scenarios[i].id, s.id);
  }
  assert.equal(run.scenarios[0].result.currency, 'USD'); assert.equal(run.scenarios[0].result.benchmark, null);
  assert.notEqual(run.scenarios[0].result.value, run.scenarios[1].result.value);
  assert.match(run.scenarios[2].error, /未收录/); assert.equal(run.scenarios[2].result, undefined);
  assert.equal(run.start, input.config.start); assert.equal(run.end, input.config.end);
  assert.deepEqual(P.simulateScenarios(input, []), { config: run.config, start: null, end: null, scenarios: [] });
});
