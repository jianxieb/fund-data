const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../assets/condition-study-model.js');

// Weekday sessions from a start date; `skip` inserts calendar days before a given row.
function sessions(closes, start = '2001-01-02', skip = {}) {
  const day = new Date(start + 'T00:00:00Z');
  return closes.map((close, i) => {
    if (skip[i]) day.setUTCDate(day.getUTCDate() + skip[i]);
    while ([0, 6].includes(day.getUTCDay())) day.setUTCDate(day.getUTCDate() + 1);
    const row = [day.toISOString().slice(0, 10), close];
    day.setUTCDate(day.getUTCDate() + 1);
    return row;
  });
}
const near = (actual, expected, tolerance = 1e-9) => assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' is not ' + expected);
const wave = n => Array.from({ length:n }, (_, i) => 100 * (1 + .002 * i) * (1 + .08 * Math.sin(i / 9)) * (1 + .03 * Math.sin(i / 2.3)));
// A seeded random walk: big one-day falls, and runs above and below an average of every length, happen often enough to check.
function walk(n, seed) {
  let s = seed >>> 0, close = 100;
  const u = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) + .5) / 4294967296;
  return Array.from({ length:n }, (_, i) => {
    if (i) close *= Math.exp(.0003 + .015 * Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()));
    return Number(close.toFixed(2));
  });
}
const same = (actual, expected, name) => assert.ok(Object.is(actual, expected) || (Number.isNaN(actual) && Number.isNaN(expected)), name + ': ' + actual + ' is not ' + expected);

test('returns, extremes and averages use the signal close and earlier closes only', () => {
  const closes = wave(320), d = C.compute(sessions(closes)), i = 300;
  near(d.values.r1[i], (closes[i] / closes[i - 1] - 1) * 100);
  near(d.values.r3[i], (closes[i] / closes[i - 3] - 1) * 100);
  near(d.values.r21[i], (closes[i] / closes[i - 21] - 1) * 100);
  near(d.values.r252[i], (closes[i] / closes[i - 252] - 1) * 100);
  const window = closes.slice(i - 251, i + 1), high = Math.max(...window), low = Math.min(...window);
  near(d.values.dd252[i], (1 - closes[i] / high) * 100);
  near(d.values.rise252[i], (closes[i] / low - 1) * 100);
  assert.equal(d.values.since252[i], i - (i - 251 + window.lastIndexOf(high)));
  near(d.values.ddMax[i], (1 - closes[i] / Math.max(...closes.slice(0, i + 1))) * 100);
  const mean = k => closes.slice(i - k + 1, i + 1).reduce((a, b) => a + b, 0) / k;
  near(d.values.ma50[i], (closes[i] / mean(50) - 1) * 100, 1e-8);
  near(d.values.ma200[i], (closes[i] / mean(200) - 1) * 100, 1e-8);
  near(d.values.cross[i], (mean(50) / mean(200) - 1) * 100, 1e-8);
  const daily = closes.slice(i - 20, i + 1).map((c, j) => (c / closes[i - 20 + j - 1] - 1) * 100);
  near(d.values.worst21[i], Math.min(...daily));
  const logs = closes.slice(i - 20, i + 1).map((c, j) => Math.log(c / closes[i - 20 + j - 1])), m = logs.reduce((a, b) => a + b) / 21;
  near(d.values.vol21[i], Math.sqrt(logs.reduce((s, v) => s + (v - m) ** 2, 0) / 20 * 252) * 100, 1e-9);
  // Appending later closes must not change any signal-day reading, adjustable windows included.
  const before = C.frame(d).values, longer = C.frame(C.compute(sessions([...closes, 1, 500, 2]))).values;
  for (const metric of C.metrics) if (metric.source !== 'obs') for (let j = 0; j < closes.length; j++)
    assert.ok(Object.is(longer[metric.id][j], before[metric.id][j]), metric.id + ' changed at ' + j);
});

test('warm-up lengths are exact and a long outage starts a fresh history', () => {
  const d = C.compute(sessions(wave(300)));
  const first = id => d.values[id].findIndex(Number.isFinite);
  assert.deepEqual(['r1', 'r3', 'r5', 'r21', 'r63', 'worst21', 'vol21', 'rsi14', 'ma50', 'ma200', 'cross', 'dd252', 'ddMax', 'rise252', 'since252'].map(first),
    [1, 3, 5, 21, 63, 21, 21, 14, 49, 199, 199, 251, 251, 251, 251]);
  assert.equal(d.stats.dd252.first, d.dates[251]);
  const split = C.compute(sessions([...wave(260), ...wave(30)], '2001-01-02', { 260:12 }));
  assert.equal(split.starts[259], 0); assert.equal(split.starts[260], 260);
  for (const id of ['r1', 'r5', 'dd252', 'ma50', 'vol21', 'rsi14', 'down']) assert.ok(Number.isNaN(split.values[id][260]), id);
  near(split.values.r5[265], (split.closes[265] / split.closes[260] - 1) * 100);
  assert.ok(Number.isNaN(split.values.r21[280]));
  assert.equal(split.outcomes[5].pct.slice(255, 260).every(Number.isNaN), true, 'forward windows never bridge the outage');
  const cut = C.study(split, { conditions:{ r1:{ lo:-100, hi:100 } }, gap:5 });
  assert.equal(cut.uncounted.find(e => e.index > 254 && e.index < 260).outcomes[5].status, 'gap', 'a sample the outage cuts short is not counted');
  assert.ok(cut.episodes.every(e => e.index < 255 || e.index >= 260));
});

test('RSI follows Wilder smoothing; streaks reset on flat closes and stay unknown at the start', () => {
  const closes = [100, 101, 102, 101, 103, 104, 103, 103, 102, 101, 100, 102, 104, 105, 104, 106, 107, 105, 104, 103];
  const d = C.compute(sessions(closes));
  let gain = 0, loss = 0;
  const reference = [];
  for (let i = 1; i < closes.length; i++) {
    const change = closes[i] - closes[i - 1], up = Math.max(change, 0), down = Math.max(-change, 0);
    if (i <= 14) { gain += up; loss += down; if (i === 14) { gain /= 14; loss /= 14; } }
    else { gain = (gain * 13 + up) / 14; loss = (loss * 13 + down) / 14; }
    reference[i] = i >= 14 ? 100 - 100 / (1 + gain / loss) : NaN;
  }
  for (let i = 14; i < closes.length; i++) near(d.values.rsi14[i], reference[i], 1e-9);
  assert.equal(C.compute(sessions(Array.from({ length:20 }, (_, i) => 100 + i))).values.rsi14[19], 100);
  assert.equal(C.compute(sessions(Array(20).fill(100))).values.rsi14[19], 50);
  assert.deepEqual(Array.from(d.values.down.slice(0, 12)), [NaN, 0, 0, 1, 0, 0, 1, 0, 1, 2, 3, 0]);
  assert.deepEqual(Array.from(d.values.up.slice(0, 8)), [NaN, NaN, NaN, 0, 1, 2, 0, 0]);
});

test('flat decimal histories stay exactly on their averages; invalid series are rejected', () => {
  const d = C.compute(sessions(Array(260).fill(1234.56)));
  for (const id of ['ma50', 'ma200', 'cross', 'dd252', 'rise252', 'r252', 'vol21']) assert.equal(d.values[id][259], 0, id);
  assert.equal(d.values.since252[259], 0, 'the most recent equal high is the reference');
  for (const bad of [[], [['2020-01-02', 1]], [['2020-01-03', 1], ['2020-01-02', 1]], [['2020-01-02', 1], ['2020-01-03', 0]],
    [['2020-02-30', 1], ['2020-03-02', 1]], [['2020-01-02', 1], ['2020-01-03', 1, 2]]]) assert.throws(() => C.compute(bad), /序列/);
});

test('conditions include both bounds, need a known value, and samples keep the chosen spacing', () => {
  // Days 10..29 all drop 1%: every one matches "1-day ≤ −0.99%".
  const closes = Array(60).fill(100);
  for (let i = 10; i < 30; i++) closes[i] = closes[i - 1] * .99;
  for (let i = 30; i < 60; i++) closes[i] = closes[29];
  const d = C.compute(sessions(closes));
  const r = C.study(d, { conditions:{ r1:{ lo:null, hi:-1 } }, gap:5 });
  assert.equal(r.matchingDays, 20, 'exactly −1% equals the inclusive bound despite decimal residue');
  assert.deepEqual(r.episodes.map(e => e.index).reverse(), [10, 15, 20, 25]);
  assert.deepEqual(C.study(d, { conditions:{ r1:{ lo:null, hi:-1 } }, gap:21 }).episodes.map(e => e.index).reverse(), [10]);
  // Each sample lists the later matching closes inside its spacing; with the signal days they are every matching close.
  const merged = Object.fromEntries(r.episodes.map(e => [e.index, e.merged]));
  assert.deepEqual(merged[10], d.dates.slice(11, 15));
  assert.deepEqual(merged[25], d.dates.slice(26, 30));
  assert.equal(r.episodes.reduce((sum, e) => sum + 1 + e.merged.length, 0), r.matchingDays);
  assert.deepEqual(C.study(d, { conditions:{ r1:{ lo:null, hi:-1 } }, gap:21 }).episodes[0].merged, d.dates.slice(11, 30));
  const separate = C.study(d, { conditions:{ r1:{ lo:null, hi:-1 } }, gap:1 });
  assert.equal(separate.episodes.length, 20);
  assert.ok(separate.episodes.every(e => e.merged.length === 0));
  const flat = C.study(d, { conditions:{ r1:{ lo:0, hi:null } }, gap:21 });
  assert.deepEqual(flat.episodes.map(e => [e.index, e.merged.length]).reverse(), [[1, 8], [30, 20], [51, 8]], 'the last sample stops at the latest close');
  assert.equal(flat.matchingDays, 39);
  assert.equal(C.study(d, { conditions:{ r1:{ lo:-1, hi:-1 } }, gap:5 }).matchingDays, 20);
  assert.equal(C.study(d, { conditions:{ r1:{ lo:null, hi:-1.01 } }, gap:5 }).matchingDays, 0);
  // r21 is unknown before day 21: an active condition excludes those days, an inactive one keeps them.
  const known = C.study(d, { conditions:{ r1:{ lo:null, hi:-1 }, r21:{ lo:-100, hi:100 } }, gap:5 });
  assert.deepEqual(known.episodes.map(e => e.index).reverse(), [21, 26]);
  assert.throws(() => C.study(d, { conditions:{ nope:{ lo:1, hi:null } } }), /未知的行情条件/);
  assert.throws(() => C.study(d, { conditions:{ r1:{ lo:2, hi:1 } } }), /未知的行情条件/);
  assert.throws(() => C.study(d, { conditions:{}, gap:7 }), /样本间隔/);
  assert.throws(() => C.study(d, { conditions:{}, era:'nope' }), /历史范围/);
});

test('a sample counts once it has five sessions of results; newer matches, the latest close among them, stay out', () => {
  // Days 30, 40, 48 and the latest close (51) each fall 6%.
  const drops = [30, 40, 48, 51], closes = [100];
  for (let i = 1; i < 52; i++) closes.push(closes[i - 1] * (drops.includes(i) ? .94 : 1));
  const d = C.compute(sessions(closes)), conditions = { r1:{ lo:null, hi:-5 } };
  const separate = C.study(d, { conditions, gap:1, horizons:[1, 5] });
  assert.deepEqual(separate.episodes.map(e => e.index), [40, 30]);
  assert.deepEqual(separate.uncounted.map(e => e.index), [51, 48]);
  assert.equal(separate.uncounted[1].outcomes[1].status, 'complete');
  assert.equal(separate.summary[1].n, 2, 'a one-day result from a sample that does not count yet stays out of the summary');
  assert.equal(separate.matchingDays, 2);
  assert.equal(separate.reference.matches, true);
  assert.equal(separate.reference.episode, d.dates[51]);
  // Merged into a sample that started three sessions earlier, the latest close leaves that sample uncounted too.
  const merged = C.study(d, { conditions, gap:5 });
  assert.deepEqual(merged.episodes.map(e => e.index), [40, 30]);
  assert.deepEqual(merged.uncounted.map(e => [e.index, e.merged]), [[48, [d.dates[51]]]]);
  assert.equal(merged.matchingDays, 2);
  assert.equal(merged.reference.episode, d.dates[48]);
  // Days merged into an older sample count with it; the latest close opens its own sample, which does not.
  const long = C.study(d, { conditions, gap:21 });
  assert.deepEqual(long.episodes.map(e => [e.index, e.merged]), [[30, [d.dates[40], d.dates[48]]]]);
  assert.deepEqual(long.uncounted.map(e => e.index), [51]);
  assert.equal(long.matchingDays, 3);
  for (const [gap, r] of [[1, separate], [5, merged], [21, long]]) assert.equal(r.episodes.length, C.count(d, conditions, gap), 'the match count uses the unit of the previews');
});

test('outcomes, risk and summaries use complete windows; previews keep every other condition', () => {
  const closes = wave(700), d = C.compute(sessions(closes));
  const conditions = { r5:{ lo:null, hi:-1 }, ma50:{ lo:null, hi:0 } }, r = C.study(d, { conditions, gap:21 });
  assert.ok(r.episodes.length > 3);
  const e = r.episodes.at(-1), i = e.index, h = 63, path = closes.slice(i, i + h + 1);
  near(e.outcomes[h].pct, (path.at(-1) / path[0] - 1) * 100);
  let top = path[0], worst = 0;
  for (const c of path) { top = Math.max(top, c); worst = Math.min(worst, (c / top - 1) * 100); }
  near(e.outcomes[h].drawdown, worst);
  near(e.outcomes[h].low, (Math.min(...path) / path[0] - 1) * 100);
  assert.equal(e.outcomes[h].date, d.dates[i + h]);
  for (const horizon of C.defaultHorizons) {
    const done = r.episodes.filter(x => x.outcomes[horizon].status === 'complete').map(x => x.outcomes[horizon].pct).sort((a, b) => a - b);
    const s = r.summary[horizon];
    assert.equal(s.n, done.length);
    assert.equal(s.pending, r.episodes.length - done.length);
    near(s.mean, done.reduce((a, b) => a + b, 0) / done.length);
    near(s.median, (done[(done.length - 1) >> 1] + done[done.length >> 1]) / 2);
    near(s.upPct, 100 * done.filter(v => v > 0).length / done.length);
    assert.equal(r.baseline[horizon].n, closes.length - horizon);
  }
  const recent = C.study(d, { conditions:{ r1:{ lo:-100, hi:100 } }, gap:252 }).episodes[0];
  assert.equal(recent.outcomes[252].status, 'pending');
  assert.equal(r.previews.r5.kind, 'without');
  assert.equal(r.previews.r5.episodes, C.count(d, { ma50:conditions.ma50 }, 21));
  const band = C.suggest(d, 'vol21');
  assert.deepEqual(r.previews.vol21, { kind:'with', range:band, episodes:C.count(d, { ...conditions, vol21:band }, 21) });
});

test('suggested ranges contain the latest value, snap outward to steps and open at historical extremes', () => {
  const closes = wave(700);
  closes.push(closes.at(-1) * .9);
  const d = C.frame(C.compute(sessions(closes)), { wait:2 });
  for (const m of C.metrics) {
    const band = C.suggest(d, m.id), v = d.values[m.id][d.last];
    if (!band || m.choice) continue;
    assert.ok(C.validRange(m.id, band), m.id);
    assert.ok((band.lo === null || band.lo <= v) && (band.hi === null || band.hi >= v), m.id + ' must contain ' + v);
    // A run's range may start at the first session on its side, 1 or −1, off the step grid.
    for (const side of ['lo', 'hi']) if (band[side] !== null && !((m.mode === 'run' || m.mode === 'streak') && Math.abs(band[side]) === 1))
      near(band[side] / m.step, Math.round(band[side] / m.step), 1e-9);
  }
  assert.equal(C.suggest(d, 'r1').lo, null, 'a record one-day fall keeps every larger fall');
  assert.ok(C.suggest(d, 'r1').hi < 0);
  const calm = C.compute(sessions(wave(700)));
  const ma = C.suggest(calm, 'ma50');
  assert.ok(ma.lo !== null && ma.hi !== null, 'an ordinary reading gets a two-sided range');
  const top = C.compute(sessions(Array.from({ length:400 }, (_, i) => 100 + i)));
  assert.equal(C.suggest(top, 'dd252'), null, 'a drawdown floor of 0% with no upper limit is not a condition');
});

test('the latest-close fit is greedy, deterministic and keeps enough separate samples', () => {
  const closes = wave(3000);
  closes.push(closes.at(-1) * .95, closes.at(-1) * .93);
  const d = C.compute(sessions(closes));
  const fit = C.fit(d, { gap:21 });
  assert.deepEqual(C.fit(d, { gap:21 }), fit);
  assert.deepEqual([...fit.added, ...fit.skipped.map(s => s.id)].sort(), [...C.fitOrder].sort());
  assert.deepEqual(fit.added, C.fitOrder.filter(id => fit.added.includes(id)), 'conditions keep the fixed order');
  assert.ok(fit.episodes >= fit.minEpisodes);
  for (const s of fit.skipped) if (s.episodes !== null) assert.ok(s.episodes < fit.minEpisodes);
  const r = C.study(d, { conditions:fit.conditions, gap:21 });
  assert.equal(r.reference.matches, true);
  assert.deepEqual(r.uncounted.map(e => e.date), [r.reference.episode], 'the latest close has no results yet, so its sample is not counted');
  assert.equal(r.episodes.length, fit.episodes);
  const strict = C.fit(d, { gap:21, minEpisodes:100000 });
  assert.deepEqual(strict.conditions, {});
  assert.throws(() => C.fit(d, { gap:4 }), /样本间隔/);
  assert.throws(() => C.fit(d, { era:'nope' }), /历史范围/);
});

test('range text round-trips and invalid ranges are refused', () => {
  assert.deepEqual(C.parseRange('~-8'), { lo:null, hi:-8 });
  assert.deepEqual(C.parseRange('14~25'), { lo:14, hi:25 });
  assert.deepEqual(C.parseRange('-15.5~'), { lo:-15.5, hi:null });
  for (const bad of ['~', '', 'a~b', '1~2~3', '1', '--1~2']) assert.equal(C.parseRange(bad), null, bad);
  assert.equal(C.formatRange({ lo:null, hi:-8 }), '~-8');
  assert.equal(C.formatRange({ lo:14, hi:25 }), '14~25');
  assert.equal(C.validRange('r5', { lo:null, hi:-8 }), true);
  assert.equal(C.validRange('r5', { lo:-8, hi:-8 }), true);
  assert.equal(C.validRange('r5', { lo:-7, hi:-8 }), false);
  assert.equal(C.validRange('r5', { lo:null, hi:null }), false);
  assert.equal(C.validRange('r5', { lo:-8.125, hi:null }), false);
  assert.equal(C.validRange('down', { lo:2.5, hi:null }), false);
  assert.equal(C.validRange('down', { lo:2, hi:null }), true);
  assert.equal(C.validRange('missing', { lo:1, hi:null }), false);
  // A bad value is named before a reversed pair, so the message points at what was typed.
  assert.equal(C.rangeIssue('r5', { lo:2, hi:-1.234 }), 'decimals');
  assert.equal(C.rangeIssue('down', { lo:2.5, hi:1 }), 'integer');
  assert.equal(C.rangeIssue('r5', { lo:NaN, hi:null }), 'number');
  assert.equal(C.rangeIssue('r5', { lo:null, hi:100001 }), 'size');
  assert.equal(C.rangeIssue('r5', { lo:-7, hi:-8 }), 'order');
  assert.equal(C.rangeIssue('r5', { lo:null, hi:null }), 'empty');
  assert.equal(C.rangeIssue('missing', { lo:1, hi:null }), 'metric');
  assert.equal(C.rangeIssue('r5', { lo:-8, hi:-8 }), null);
  assert.equal(C.validGap(21), true); assert.equal(C.validGap(20), false);
});

test('paths and their spread are set to 100 at each signal and stop at the latest close', () => {
  const closes = wave(400), d = C.compute(sessions(closes));
  const p = C.path(d, 300);
  assert.equal(p[0][0], -63); assert.equal(p.at(-1)[0], 99);
  assert.deepEqual(p.find(([k]) => k === 0), [0, 100]);
  near(p.at(-1)[1], closes[399] / closes[300] * 100);
  const rows = C.spread(d, [100, 200, 300]);
  const at = k => rows.find(r => r.k === k);
  assert.equal(at(0).median, 100); assert.equal(at(99).n, 3); assert.equal(at(100).n, 2); assert.equal(at(252).n, 1);
  near(at(10).median, [100, 200, 300].map(i => closes[i + 10] / closes[i] * 100).sort((a, b) => a - b)[1]);
  near(C.percentile(d, 'r1', d.values.r1[d.last]), 100 * d.stats.r1.sorted.filter(v => v <= d.values.r1[d.last]).length / d.stats.r1.n);
});

test('VIX readings come only from same-date Cboe closes, ignore other dates and never fill gaps', () => {
  const closes = wave(320), rows = sessions(closes), dates = rows.map(r => r[0]);
  const level = i => 15 + 10 * Math.abs(Math.sin(i / 11));
  const vix = [];
  dates.forEach((date, i) => {
    if (i !== 100) vix.push([date, level(i)]); // Cboe has no close for session 100.
    // Cboe also publishes on some exchange holidays; those dates are off the index calendar and must not leak in.
    const day = new Date(date + 'T00:00:00Z');
    if (day.getUTCDay() === 5) { day.setUTCDate(day.getUTCDate() + 1); vix.push([day.toISOString().slice(0, 10), 99]); }
  });
  const clean = vix;
  const d = C.compute(rows, { vix:clean });
  assert.ok(!Array.from(d.values.vix).includes(99));
  near(d.values.vix[200], level(200));
  assert.ok(Number.isNaN(d.values.vix[100]));
  near(d.values.vix5[200], (level(200) / level(195) - 1) * 100);
  for (const i of [100, 105]) assert.ok(Number.isNaN(d.values.vix5[i]), 'a missing end of the 5-session window leaves the change unknown: ' + i);
  for (const i of [101, 104, 106]) assert.ok(Number.isFinite(d.values.vix5[i]), i);
  assert.ok(Number.isNaN(d.values.vix5[4]), 'the change needs five earlier sessions');
  assert.deepEqual(d.vix, { first:dates[0], asOf:vix.at(-1)[0], missing:[dates[100]] });
  assert.equal(d.stats.vix.n, closes.length - 1);
  const without = C.compute(rows);
  assert.equal(without.vix, null);
  assert.ok(without.values.vix.every(Number.isNaN) && without.values.vix5.every(Number.isNaN));
  assert.equal(C.suggest(without, 'vix'), null);
  for (const bad of [[[dates[1], 20], [dates[0], 20]], [[dates[0], 0], [dates[1], 20]], [[dates[0], 20]], [['2001-02-30', 20], [dates[1], 20]]])
    assert.throws(() => C.compute(rows, { vix:bad }), /VIX/);
  // Readings at the latest close stay unknown when Cboe has not published that date yet.
  const late = C.compute(rows, { vix:clean.filter(([date]) => date < dates.at(-1)) });
  assert.ok(Number.isNaN(late.values.vix[late.last]));
  assert.ok(late.vix.asOf < dates.at(-1));
  assert.equal(late.vix.missing.length, 1, 'the latest session is outside the VIX file and not counted as a gap inside it');
  assert.equal(C.suggest(late, 'vix'), null);
});

test('the latest-close fit records every attempt in order, with the sample count that decided it', () => {
  const closes = wave(1600), rows = sessions(closes);
  const vix = rows.map(([date], i) => [date, 14 + 12 * Math.abs(Math.sin(i / 17))]);
  const d = C.compute(rows, { vix }), fit = C.fit(d, { gap:21 });
  assert.deepEqual(fit.steps.map(s => s.id), C.fitOrder);
  assert.ok(C.fitOrder.includes('vix'));
  const kept = {};
  for (const step of fit.steps) {
    if (!step.band) { assert.equal(step.episodes, null); continue; }
    assert.deepEqual(step.band, C.suggest(d, step.id));
    assert.equal(step.episodes, C.count(d, { ...kept, [step.id]:step.band }, 21));
    assert.equal(step.kept, step.episodes >= 10);
    if (step.kept) kept[step.id] = step.band;
  }
  assert.deepEqual(fit.conditions, kept);
  assert.deepEqual(fit.added, fit.steps.filter(s => s.kept).map(s => s.id));
});

test('the day before, the best day, up days and the year so far use the signal close and earlier closes only', () => {
  const closes = walk(700, 3), rows = sessions(closes), d = C.compute(rows), r1 = i => (closes[i] / closes[i - 1] - 1) * 100;
  for (const i of [22, 300, 699]) {
    near(d.values.r1p[i], r1(i - 1));
    near(d.values.best21[i], Math.max(...Array.from({ length:21 }, (_, k) => r1(i - 20 + k))));
    assert.equal(d.values.ups10[i], Array.from({ length:10 }, (_, k) => closes[i - 9 + k] > closes[i - 10 + k]).filter(Boolean).length);
  }
  for (const i of [300, 520, 699]) {
    const year = rows[i][0].slice(0, 4), end = rows.findLastIndex(([date]) => date.slice(0, 4) < year);
    near(d.values.ytd[i], (closes[i] / closes[end] - 1) * 100);
  }
  assert.deepEqual(['r1p', 'best21', 'ups10'].map(id => d.values[id].findIndex(Number.isFinite)), [2, 21, 10]);
  const firstYear = d.values.ytd.findIndex(Number.isFinite);
  assert.equal(rows[firstYear][0], rows.find(([date]) => date >= '2002')[0], 'the year so far is unknown in the first calendar year');
});

test('moving-average readings: the gap to any average, runs on one side of it and the day before, the line\'s 21-day change, the averages below the close and the 50/200 run', () => {
  const closes = walk(900, 5), d = C.compute(sessions(closes));
  const mean = (i, k) => closes.slice(i - k + 1, i + 1).reduce((a, b) => a + b, 0) / k;
  const sign = (a, b) => Math.abs(a - b) <= Math.abs(a) * 1e-10 ? 0 : Math.sign(a - b);
  // A run counts back over sessions on the same side; one that reaches the first session with an average is unknown.
  const runOf = side => i => {
    const s = side(i);
    if (!Number.isFinite(s) || s === 0) return s;
    let j = i;
    while (side(j - 1) === s) j--;
    return Number.isFinite(side(j - 1)) ? s * (i - j + 1) : NaN;
  };
  for (const k of [5, 20, 100]) {
    const f = C.frame(d, { params:{ maNDays:k } }), side = i => i - k + 1 < 0 ? NaN : sign(closes[i], mean(i, k)), run = runOf(side);
    for (let i = 0; i < closes.length; i += 7) {
      if (i - k + 1 < 0) { assert.ok(Number.isNaN(f.values.maN[i]) && Number.isNaN(f.values.runN[i]), k + '@' + i); continue; }
      near(f.values.maN[i], (closes[i] / mean(i, k) - 1) * 100, 1e-8);
      same(f.values.runN[i], run(i), 'runN ' + k + '@' + i);
      // The run as it stood at the close before, so a crossing after a long stay on the other side can be told apart.
      same(f.values.runNp[i], run(i - 1), 'runNp ' + k + '@' + i);
      // The line against itself 21 sessions earlier, known once both averages are.
      if (i - 21 - k + 1 < 0) assert.ok(Number.isNaN(f.values.maSlope[i]), 'maSlope ' + k + '@' + i);
      else near(f.values.maSlope[i], (mean(i, k) / mean(i - 21, k) - 1) * 100, 1e-8);
    }
    assert.ok(f.values.runN.some(v => v >= 10) && f.values.runN.some(v => v <= -10), 'long runs on both sides at ' + k);
    assert.ok(f.values.maSlope.some(v => v > 1) && f.values.maSlope.some(v => v < -1), 'the line rises and falls at ' + k);
  }
  const crossSide = i => i < 199 ? NaN : sign(mean(i, 50), mean(i, 200)), crossRun = runOf(crossSide);
  for (let i = 199; i < closes.length; i += 5) {
    assert.equal(d.values.maCount[i] ?? NaN, i < 249 ? d.values.maCount[i] : [5, 10, 20, 60, 120, 250].filter(k => sign(closes[i], mean(i, k)) > 0).length, 'maCount@' + i);
    same(d.values.crossRun[i], crossRun(i), 'crossRun@' + i);
  }
  assert.equal(d.values.maCount.findIndex(Number.isFinite), 249);
  // A flat history sits on every average: no run, no average below the close.
  const flat = C.frame(C.compute(sessions(Array(300).fill(1234.56))), { params:{ maNDays:20 } });
  assert.deepEqual(['maN', 'runN', 'runNp', 'maSlope', 'maCount', 'crossRun'].map(id => flat.values[id][299]), [0, 0, 0, 0, 0, 0]);
  // The first close of a fresh history has no close before it in that history.
  const broken = sessions(walk(400, 9)), gapAt = 300;
  for (let i = gapAt; i < broken.length; i++) broken[i][0] = new Date(Date.parse(broken[i][0] + 'T00:00:00Z') + 60 * 86400000).toISOString().slice(0, 10);
  const split = C.frame(C.compute(broken), { params:{ maNDays:5 } });
  assert.equal(split.data.starts[gapAt], gapAt);
  assert.ok(Number.isNaN(split.values.runNp[gapAt]) && Number.isFinite(split.values.runNp[gapAt - 1]));
  // The line's change needs 21 sessions after its first average inside the same history.
  assert.ok(Number.isFinite(split.values.maSlope[gapAt - 1]) && split.values.maSlope.slice(gapAt, gapAt + 25).every(Number.isNaN) && Number.isFinite(split.values.maSlope[gapAt + 25]));
});

test('big-drop readings: sessions since the latest big drop, and how much of it the close has won back within 252 sessions', () => {
  const closes = walk(1400, 9), d = C.compute(sessions(closes)), seen = { before:0, recovering:0, old:0 };
  for (const pct of [1, 2.5, 4]) {
    const f = C.frame(d, { params:{ dropsPct:pct } }), drop = j => j > 0 && C.isDrop(closes[j - 1], closes[j], pct);
    for (let i = 0; i < closes.length; i++) {
      let j = i;
      while (j >= 0 && !drop(j)) j--;
      if (j < 0) { assert.ok(Number.isNaN(f.values.sinceDrop[i]) && Number.isNaN(f.values.recovery[i]), pct + '@' + i); seen.before++; continue; }
      assert.equal(f.values.sinceDrop[i], i - j);
      if (i - j >= 252) { assert.ok(Number.isNaN(f.values.recovery[i]), 'no drop among the latest 252 sessions: ' + i); seen.old++; continue; }
      near(f.values.recovery[i], (closes[i] - closes[j]) / (closes[j - 1] - closes[j]) * 100, 1e-8);
      seen.recovering++;
    }
    assert.equal(f.values.sinceDrop.filter(v => v === 0).length, closes.filter((_, j) => drop(j)).length, 'a drop day is 0');
  }
  assert.ok(seen.before && seen.recovering && seen.old, JSON.stringify(seen));
});

test('a big drop not yet won back is followed for 252 sessions, behind any later drop that was won back', () => {
  const closes = walk(1400, 9), n = closes.length, d = C.compute(sessions(closes)), seen = { none:0, followed:0, behind:0 };
  for (const pct of [1, 2.5, 4]) {
    const f = C.frame(d, { params:{ dropsPct:pct } }), drop = j => j > 0 && C.isDrop(closes[j - 1], closes[j], pct);
    // Forward: a drop is open from its day until the session before the first close at or above the close before it.
    const open = new Int32Array(n).fill(-1);
    for (let j = 1; j < n; j++) if (drop(j)) {
      let k = j + 1;
      while (k < n && closes[k] < closes[j - 1]) k++;
      for (let i = j; i < k && i <= j + 252; i++) open[i] = j;
    }
    for (let i = 0; i < n; i++) {
      const j = open[i];
      if (j < 0) { assert.ok(Number.isNaN(f.values.sinceOpen[i]) && Number.isNaN(f.values.openRecovery[i]), pct + '@' + i); seen.none++; continue; }
      assert.equal(f.values.sinceOpen[i], i - j, pct + '@' + i);
      near(f.values.openRecovery[i], (closes[i] - closes[j]) / (closes[j - 1] - closes[j]) * 100, 1e-8);
      assert.ok(f.values.openRecovery[i] < 100);
      seen.followed++;
      if (f.values.sinceDrop[i] < i - j) seen.behind++;
    }
  }
  assert.ok(seen.none && seen.followed && seen.behind, JSON.stringify(seen));
  // A drop of 6.4%, a rebound short of the close before it, then a drop of 5.6% won back the next day and lost again: the
  // latest drop is the second one, the one still followed is the first.
  const flat = Array(300).fill(100);
  flat.push(93.6, 96, 97, 97, 97, 91.6, 97.2, 95.52);
  const g = C.frame(C.compute(sessions(flat)), { params:{ dropsPct:5 } }), last = flat.length - 1;
  assert.deepEqual([g.values.sinceDrop[last], g.values.sinceOpen[last]], [2, 7]);
  near(g.values.recovery[last], (95.52 - 91.6) / (97 - 91.6) * 100);
  near(g.values.openRecovery[last], (95.52 - 93.6) / (100 - 93.6) * 100);
  assert.deepEqual([g.values.sinceOpen[300], g.values.openRecovery[300]], [0, 0], 'the day of the drop');
  // A drop is never followed across an outage.
  const broken = sessions(flat.map((v, i) => i < 302 ? v : v * .9));
  for (let i = 302; i < broken.length; i++) broken[i][0] = new Date(Date.parse(broken[i][0] + 'T00:00:00Z') + 60 * 86400000).toISOString().slice(0, 10);
  const split = C.frame(C.compute(broken), { params:{ dropsPct:5 } });
  assert.ok(Number.isFinite(split.values.sinceOpen[301]) && Number.isNaN(split.values.sinceOpen[302]) && Number.isNaN(split.values.openRecovery[302]));
});

test('two big drops at most 21 sessions apart are followed from the second until the close has won back both, for 252 sessions', () => {
  const closes = walk(1400, 9), n = closes.length, d = C.compute(sessions(closes)), seen = { none:0, followed:0, behind:0, apart:0 };
  for (const pct of [1, 2.5, 4]) {
    const f = C.frame(d, { params:{ dropsPct:pct } }), drops = [];
    for (let j = 1; j < n; j++) if (C.isDrop(closes[j - 1], closes[j], pct)) drops.push(j);
    // Forward: two drops in a row at most 21 sessions apart are open from the second until the session before the first
    // close at or above the higher of the two closes before them; a close reads the open pair whose second drop is latest.
    const second = new Int32Array(n).fill(-1);
    for (let k = 1; k < drops.length; k++) {
      const a = drops[k - 1], b = drops[k], mark = Math.max(closes[a - 1], closes[b - 1]);
      if (b - a > 21) { seen.apart++; continue; }
      for (let i = b; i < n && i <= b + 252 && closes[i] < mark; i++) second[i] = Math.max(second[i], b);
    }
    for (let i = 0; i < n; i++) {
      if (second[i] < 0) { assert.ok(Number.isNaN(f.values.pairAge[i]), pct + '@' + i); seen.none++; continue; }
      assert.equal(f.values.pairAge[i], i - second[i], pct + '@' + i);
      seen.followed++;
      if (f.values.sinceDrop[i] < i - second[i]) seen.behind++;
    }
  }
  assert.ok(seen.none && seen.followed && seen.behind && seen.apart, JSON.stringify(seen));
  // A drop of 6.4%, then one of 5.6% five sessions later that is won back the next day while the first is not: the pair
  // is followed from the second until a close is back at 100, the close before the first.
  const flat = [...Array(300).fill(100), 93.6, 96, 97, 97, 97, 91.6, 97.2, 95.52];
  const g = C.frame(C.compute(sessions([...flat, 100])), { params:{ dropsPct:5 } }).values.pairAge;
  assert.deepEqual([g[304], g[305], g[306], g[307], g[308]], [NaN, 0, 1, 2, NaN]);
  // Two drops 22 sessions apart are not a pair.
  const apart = [...Array(300).fill(100), 93.6, ...Array(21).fill(95), 89];
  assert.ok(C.frame(C.compute(sessions(apart)), { params:{ dropsPct:5 } }).values.pairAge.every(v => Number.isNaN(v)));
  // Nor is a pair followed across an outage.
  const broken = sessions(flat.map((v, i) => i < 306 ? v : v * .9));
  for (let i = 306; i < broken.length; i++) broken[i][0] = new Date(Date.parse(broken[i][0] + 'T00:00:00Z') + 60 * 86400000).toISOString().slice(0, 10);
  const split = C.frame(C.compute(broken), { params:{ dropsPct:5 } }).values.pairAge;
  assert.deepEqual([split[305], split[306], split[307]], [0, NaN, NaN]);
});

test('turning points: how deep a decline went before the day, sessions since the last 252-day low, the drop won back that day and monthly runs', () => {
  const closes = walk(1400, 9), n = closes.length, rows = sessions(closes), d = C.compute(rows), v = d.values;
  // The deepest close below a high from the session after it to the session before the signal day: the latest 252-day
  // high and the highest close so far, ties keeping the latest.
  const depth = (from, to, high) => { let deep = 0; for (let j = from; j <= to; j++) deep = Math.max(deep, (1 - closes[j] / high) * 100); return deep; };
  const isLow = j => j >= 251 && closes[j] === Math.min(...closes.slice(j - 251, j + 1));
  const seen = { lows:0, gaps:0, deep:0 };
  for (let i = 0, lastLow = -1; i < n; i++) {
    if (i < 252) assert.ok(Number.isNaN(v.deep252p[i]) && Number.isNaN(v.deepMaxp[i]), 'warm-up@' + i);
    else {
      const window = closes.slice(i - 252, i), high = Math.max(...window), at = i - 252 + window.lastIndexOf(high);
      near(v.deep252p[i], depth(at + 1, i - 1, high));
      const before = closes.slice(0, i), peak = Math.max(...before);
      near(v.deepMaxp[i], depth(before.lastIndexOf(peak) + 1, i - 1, peak));
      if (v.deep252p[i] >= 20) seen.deep++;
    }
    same(v.lowGap[i], lastLow < 0 ? NaN : i - lastLow, 'lowGap@' + i);
    if (isLow(i)) { seen.lows++; if (lastLow >= 0 && i - lastLow >= 63) seen.gaps++; lastLow = i; }
  }
  assert.ok(seen.lows > 10 && seen.gaps && seen.deep, JSON.stringify(seen));
  // Monthly bars close on the month's last session, the current month at the signal close. The run stops at a month
  // that went the other way or stayed level, and is unknown when it reaches the first month, which has none before it.
  const month = rows.map(([date]) => date.slice(0, 7)), ends = [], index = [];
  for (let i = 0; i < n; i++) { if (i && month[i] !== month[i - 1]) ends.push(i - 1); index.push(ends.length); }
  const turn = k => Math.sign(closes[ends[k]] - closes[ends[k - 1]]), runs = new Set();
  for (let i = 0; i < n; i++) {
    const k = index[i];
    if (!k) { same(v.months[i], NaN, 'months@' + i); continue; }
    const now = Math.sign(closes[i] - closes[ends[k - 1]]);
    let j = k - 1, count = 1;
    while (now && j >= 1 && turn(j) === now) { count++; j--; }
    same(v.months[i], now === 0 ? 0 : j >= 1 ? now * count : NaN, 'months@' + i);
    runs.add(v.months[i]);
  }
  assert.ok([1, -1, 3, -3].every(r => runs.has(r)), [...runs].join(' '));
  // A drop is won back on the first later close at or above the close before it, at most 253 sessions on; the reading on
  // that day is the age of the oldest drop it wins back.
  let several = 0;
  for (const pct of [1, 2.5, 4]) {
    const f = C.frame(d, { params:{ dropsPct:pct } }), age = new Float64Array(n).fill(NaN), count = new Int32Array(n);
    for (let j = 1; j < n; j++) if (C.isDrop(closes[j - 1], closes[j], pct)) {
      let k = j + 1;
      while (k < n && closes[k] < closes[j - 1]) k++;
      if (k >= n || k - j > 253) continue;
      if (Number.isNaN(age[k])) age[k] = k - j;
      count[k]++;
    }
    for (let i = 0; i < n; i++) same(f.values.backAge[i], age[i], pct + '@' + i);
    several += count.filter(c => c > 1).length;
  }
  assert.ok(several, 'some closes win back more than one drop');
  // A drop of 6.4% and a later one of 5.6%: the later one is won back the next day, the first when the close passes 100.
  const flat = [...Array(300).fill(100), 93.6, 96, 97, 97, 97, 91.6, 97.2, 95.52, 99, 100.5];
  const back = C.frame(C.compute(sessions(flat)), { params:{ dropsPct:5 } }).values.backAge;
  assert.deepEqual(Array.from(back.slice(300)), [NaN, NaN, NaN, NaN, NaN, NaN, 1, NaN, NaN, 9]);
  // A long outage starts each of them afresh: a drop on the last close before it is not won back by the first close after.
  const first = walk(400, 9);
  first[399] = Number((first[398] * .95).toFixed(2));
  const split = C.frame(C.compute(sessions([...first, ...walk(300, 3).map(c => c * 3)], '2001-01-02', { 400:12 })), { params:{ dropsPct:5 } }).values;
  for (const id of ['deep252p', 'deepMaxp', 'lowGap', 'months', 'backAge']) assert.ok(Number.isNaN(split[id][400]) && Number.isNaN(split[id][401]), id);
  assert.deepEqual([split.deep252p.slice(400, 652).every(Number.isNaN), Number.isFinite(split.deep252p[652])], [true, true]);
  assert.ok(split.lowGap.slice(400, 652).every(Number.isNaN), 'no low of the new history before its first 252 sessions');
});

test('the move against the other index uses the same two dates and stays unknown where it has no close', () => {
  const rows = sessions(walk(400, 2)), other = sessions(walk(400, 4)).filter((_, i) => i !== 200), d = C.compute(rows);
  const f = C.frame(d, { peer:other, params:{ relNDays:5 } }), at = new Map(other);
  for (const i of [5, 120, 199, 200, 203, 205, 206, 399]) {
    const a = at.get(rows[i][0]), b = at.get(rows[i - 5][0]);
    if (a === undefined || b === undefined) assert.ok(Number.isNaN(f.values.relN[i]), 'unknown without both closes: ' + i);
    else near(f.values.relN[i], (rows[i][1] / rows[i - 5][1] - a / b) * 100);
  }
  assert.ok(Number.isNaN(f.values.relN[200]) && Number.isNaN(f.values.relN[205]) && Number.isFinite(f.values.relN[206]));
  assert.equal(f.values.relN.findIndex(Number.isFinite), 5);
  assert.ok(C.frame(d).values.relN.every(Number.isNaN), 'unknown without the other index');
});

test('weekly runs count the weeks in a row that closed higher or lower, the current week up to the signal day', () => {
  // 2001-01-02 is a Tuesday: the first week has four sessions and no week before it.
  const weeks = [[100, 101, 100, 102], [103, 101, 104, 105, 106], [105, 107, 108, 107, 109], [108, 106, 105, 104, 103],
    [104, 103, 103, 102, 101], [102, 103, 100, 102, 101], [103, 99, 104, 105, 106]];
  const d = C.compute(sessions(weeks.flat())), at = k => weeks.slice(0, k).flat().length, all = Array.from(d.values.weeks);
  // The first week has no week before it. The second and third closed higher, but the run may reach back before the first
  // week, so its length is unknown; the third week's first session turned lower, a run of one week down.
  assert.deepEqual(all.slice(0, at(3)), [...Array(9).fill(NaN), -1, NaN, NaN, NaN, NaN]);
  assert.deepEqual(all.slice(at(3)), [
    -1, -1, -1, -1, -1, // below 109 all week: the first week down
    1, 0, 0, -2, -2,    // against 103: above, level, level, then below for a second week down
    1, 1, -3, 1, 0,     // against 101: above (up after two weeks down), above, below (a third week down), above, level
    1, -1, 1, 1, 1]);   // against 101 after a level week: above, below, above
});

test('calendar readings: days from the nearest midterm and presidential election, the year of the term, the month and the weekday', () => {
  const rows = sessions(Array(2300).fill(100)), d = C.compute(rows);
  // The Tuesday after the first Monday of November, found day by day.
  const election = year => { for (let day = 1; ; day++) { const t = Date.UTC(year, 10, day); if (new Date(t).getUTCDay() === 1) return t + 86400000; } };
  const elections = [1998, 2002, 2006, 2010].map(election), votes = [1996, 2000, 2004, 2008, 2012].map(election);
  const nearestOf = (t, list) => {
    let nearest = null;
    for (const e of list) {
      const days = Math.round((t - e) / 86400000);
      if (nearest === null || Math.abs(days) < Math.abs(nearest) || (Math.abs(days) === Math.abs(nearest) && days > 0)) nearest = days;
    }
    return nearest;
  };
  rows.forEach(([date], i) => {
    const t = Date.parse(date + 'T00:00:00Z'), year = Number(date.slice(0, 4));
    assert.equal(d.values.midterm[i], nearestOf(t, elections), date);
    assert.equal(d.values.election[i], nearestOf(t, votes), date);
    assert.equal(d.values.term[i], [4, 1, 2, 3][year % 4], date);
    assert.equal(d.values.month[i], Number(date.slice(5, 7)), date);
    assert.equal(d.values.weekday[i], new Date(t).getUTCDay(), date);
  });
  const on = date => d.values.midterm[rows.findIndex(r => r[0] === date)];
  assert.deepEqual(['2002-11-04', '2002-11-05', '2002-11-06', '2006-11-07', '2001-01-02'].map(on), [-1, 0, 1, 0, -672]);
  const vote = date => d.values.election[rows.findIndex(r => r[0] === date)];
  assert.deepEqual(['2004-10-26', '2004-11-01', '2004-11-02', '2004-11-03', '2001-01-02', '2008-11-04'].map(vote), [-7, -1, 0, 1, 56, 0]);
});

test('VIX against the session before, how far it sits below its highest close of the latest 21 sessions, and its highest close of the 63 before', () => {
  const rows = sessions(wave(320)), level = i => 15 + 10 * Math.abs(Math.sin(i / 11)), vix = [];
  rows.forEach(([date], i) => { if (i !== 100) vix.push([date, level(i)]); });
  const d = C.compute(rows, { vix });
  for (let i = 0; i < rows.length; i++) {
    if (i < 1 || i === 100 || i === 101) assert.ok(Number.isNaN(d.values.vix1[i]), 'vix1@' + i);
    else near(d.values.vix1[i], (level(i) / level(i - 1) - 1) * 100);
    if (i < 20 || i === 100) { assert.ok(Number.isNaN(d.values.vixdd[i]), 'vixdd@' + i); continue; }
    const top = Math.max(...Array.from({ length:21 }, (_, k) => i - 20 + k).filter(j => j !== 100).map(level));
    near(d.values.vixdd[i], (1 - level(i) / top) * 100);
  }
  assert.ok(d.values.vixdd.some(v => v === 0) && Math.max(...d.values.vixdd.filter(Number.isFinite)) > 20);
  // The highest close of the 63 sessions before the signal day, once that window lies inside the VIX history; missing
  // days are skipped and a window with none is unknown.
  const late = [], gap = i => i === 100 || (i >= 150 && i < 216);
  rows.forEach(([date], i) => { if (i >= 30 && !gap(i)) late.push([date, level(i)]); });
  const top = C.compute(rows, { vix:late }).values.vix63p, unknown = [];
  for (let i = 0; i < rows.length; i++) {
    const days = Array.from({ length:63 }, (_, k) => i - 63 + k).filter(j => j >= 30 && !gap(j));
    if (i < 93 || !days.length) { assert.ok(Number.isNaN(top[i]), 'vix63p@' + i); unknown.push(i); }
    else near(top[i], Math.max(...days.map(level)));
  }
  assert.deepEqual(unknown.slice(-4), [213, 214, 215, 216], 'a window of missing days only');
});

test('suggested ranges keep a run on its side, run from the election to the reading, and match calendar positions exactly', () => {
  const d = C.frame(C.compute(sessions(walk(1500, 21))), { params:{ maNDays:20 } }), runs = d.values.runN;
  const up = runs.findLastIndex(v => v >= 3), down = runs.findLastIndex(v => v <= -3);
  assert.ok(C.suggest(d, 'runN', { ref:up }).lo >= 1, 'a run above its average never matches one below it');
  assert.ok(C.suggest(d, 'runN', { ref:down }).hi <= -1);
  for (const ref of [up, down]) {
    for (const id of ['midterm', 'election']) {
      const v = d.values[id][ref], band = C.suggest(d, id, { ref });
      assert.deepEqual(band, v < 0 ? { lo:Math.floor(v / 5) * 5, hi:0 } : { lo:0, hi:Math.ceil(v / 5) * 5 }, id);
    }
    for (const id of ['term', 'month', 'weekday']) assert.deepEqual(C.suggest(d, id, { ref }), { lo:d.values[id][ref], hi:d.values[id][ref] }, id);
  }
});
