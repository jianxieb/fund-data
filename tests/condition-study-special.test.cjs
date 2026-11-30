const test = require('node:test');
const assert = require('node:assert/strict');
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
// A seeded random walk with Cboe-style VIX closes on the same sessions.
function walk(n, seed, drift = () => .0003) {
  let s = seed >>> 0;
  const u = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) + .5) / 4294967296;
  let close = 100;
  return Array.from({ length:n }, (_, i) => {
    if (i) close *= Math.exp(drift(i) + .012 * Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u()));
    return Number(close.toFixed(2));
  });
}
const vixOf = rows => rows.map(([date], i) => [date, Number((14 + 14 * Math.abs(Math.sin(i / 23)) + (i % 7)).toFixed(2))]);
// The other index is a second walk on the same sessions.
const series = sessions(walk(2600, 7)), peer = sessions(walk(2600, 11)), data = C.compute(series, { vix:vixOf(series) }), view = C.frame(data, { peer });
const inside = (v, { lo, hi }) => Number.isFinite(v) && (lo === null || v >= lo - 1e-9) && (hi === null || v <= hi + 1e-9);
const dotcom = date => date >= '2000-01-01' && date <= '2002-12-31';
const round6 = v => Number(v.toFixed(6)) + 0;
const floorStep = (v, step) => round6(Math.floor(v / step + 1e-9) * step);
const ceilStep = (v, step) => round6(Math.ceil(v / step - 1e-9) * step);
const stepOf = (id, lookback) => id === 'rN' ? (lookback <= 5 ? .5 : lookback <= 21 ? 1 : lookback <= 63 ? 2 : 5)
  : id === 'relN' ? (lookback <= 10 ? .5 : lookback <= 63 ? 1 : 2) : C.byId[id].step;
const deepest = values => { let at = 1300; for (let i = 1300; i < 2300; i++) if (values[i] < values[at]) at = i; return at; };
// The days the one-month fall was deepest, and the one-month rise largest, in the later half of the history (before its
// last year): many readings stand out there.
const extreme = deepest(view.values.r21), rally = deepest(view.values.r21.map(v => -v));

// The page's own frame at a set of lookbacks: applying a pick sets them, so its counts have to come out the same there.
const frames = new WeakMap();
function frameAt(source, params = {}, wait = source.wait || 0) {
  const base = source.framed ? source.data : source;
  let kept = frames.get(base);
  if (!kept) frames.set(base, kept = new Map());
  const key = JSON.stringify([params, wait]);
  if (!kept.has(key)) kept.set(key, C.frame(base, { params, wait, peer:source.peer ? peer : null }));
  return kept.get(key);
}
const paramsOf = items => Object.fromEntries(items.filter(it => it.param).map(it => [it.param, it.lookback]));
// Whether close `i` has a result that counts: inside the history range, past its observation period, not among the latest
// closes still waiting for one and with a result after `h` sessions.
function counted(frame, i, { era = 'all', h = 21 } = {}) {
  if ((era === 'exclude_dotcom' && dotcom(frame.dates[i])) || (frame.obs && frame.obs.status[i] !== 1)) return false;
  const end = i + frame.wait + 5;
  return end <= frame.last && frame.starts[end] === frame.starts[i] && Number.isFinite(frame.outcomes[h].pct[i + frame.wait]);
}
// The counted closes a set of ranges holds, close by close on the page's frame at the set's lookbacks, with their separate
// periods (each starting `h` sessions or more after the one before) and the way each moved.
function held(source, items, o = {}) {
  const { h = 21 } = o, frame = frameAt(source, paramsOf(items)), days = [];
  for (let i = 0; i < frame.n; i++) if (items.every(it => inside(frame.values[it.id][i], it.range)) && counted(frame, i, o)) days.push(i);
  let periods = 0, next = -1;
  for (const d of days) if (d >= next) { periods++; next = d + h; }
  const moves = days.map(d => frame.outcomes[h].pct[d + frame.wait]);
  return { days, n:days.length, periods, up:moves.filter(p => p > 0).length, down:moves.filter(p => p < 0).length };
}
// A reading by the stated rules. It stands out when no more than a tenth of its finite history is at or beyond it toward the
// nearer end; a run against a line, or a distance from a date, when no more than a tenth lies between its start (1 or −1 on
// the run's side, 0 for the distance) and the reading; sessions since an event only at the low end. Its ranges start at the
// reading on the row's step and widen a step at a time while they cover at most a tenth (a range from a start stops past
// the last reading); those with at least 10 counted days in 5 separate periods are kept, three at most: the narrowest, the
// middle and the widest.
function expected(source, id, lookback, ref, o = {}) {
  const m = C.byId[id], param = lookback === null ? null : m.param, values = frameAt(source, param ? { [param]:lookback } : {}).values[id], v = values[ref];
  const finite = [...values].filter(Number.isFinite), N = finite.length;
  if (!Number.isFinite(v)) return null;
  const share = range => finite.filter(x => inside(x, range)).length / N;
  const fromStart = m.mode === 'run' || m.mode === 'zero', base = m.mode === 'zero' ? 0 : Math.sign(v), up = v >= base;
  if (m.mode === 'run' && v === 0) return { side:null, rare:null, levels:null };
  let side, rare, widen;
  if (fromStart) {
    side = 'near';
    widen = t => up ? { lo:base, hi:t } : { lo:t, hi:base };
    rare = share(widen(v));
  } else {
    const low = share({ lo:null, hi:v }), high = share({ lo:v, hi:null });
    side = m.mode === 'since' || low <= high ? 'low' : 'high';
    rare = side === 'low' ? low : high;
    widen = t => side === 'low' ? { lo:null, hi:t } : { lo:t, hi:null };
  }
  if (N < 50 || rare > .1 + 1e-9) return { side, rare, levels:null };
  const step = stepOf(id, lookback), dir = side === 'low' || (side === 'near' && up) ? 1 : -1, top = Math.max(...finite), bottom = Math.min(...finite);
  const found = [];
  for (let t = dir > 0 ? ceilStep(v, step) : floorStep(v, step); ; t = round6(t + dir * step)) {
    const range = widen(t), s = share(range);
    if (s > .1 + 1e-9) break;
    const c = held(source, [{ id, param, lookback, range }], o);
    if (c.n >= 10 && c.periods >= 5) found.push({ range, share:s, n:c.n, periods:c.periods });
    if (side === 'near' && (dir > 0 ? t >= top : t <= bottom)) break;
  }
  const L = found.length;
  return { side, rare, base, levels:L <= 3 ? found : [0, Math.round((L - 1) / 2), L - 1].map(j => found[j]) };
}
const near = (actual, wanted) => assert.ok(Math.abs(actual - wanted) <= 1e-12, actual + ' is not ' + wanted);
const sameLevels = (actual, wanted, name) => {
  assert.deepEqual(actual.map(l => [l.range, l.n, l.periods]), wanted.map(l => [l.range, l.n, l.periods]), name);
  actual.forEach((l, k) => near(l.share, wanted[k].share));
};
const keyOf = r => r.lookback === null ? r.id : r.id + ':' + r.lookback;

test('a reading stands out when a tenth of its history or less is as far toward its end (a run or a distance: as close to its start), and its ranges reach only that way', () => {
  const rows = [...C.specialIds.map(id => [id, null]), ['rN', 2], ['rN', 10], ['rN', 126], ['ddN', 5], ['ddN', 30], ['drops', 1], ['drops', 2.5],
    ['sinceDrop', 1], ['sinceDrop', 2.5], ['recovery', 1], ['recovery', 2.5], ['relN', 1], ['relN', 21], ['maN', 20], ['maN', 100], ['runN', 10], ['runN', 60]];
  let standing = 0, quiet = 0;
  const sides = new Set();
  for (const ref of [view.last, extreme, rally]) for (const [id, lookback] of rows) {
    const name = id + ':' + lookback + '@' + view.dates[ref], want = expected(view, id, lookback, ref);
    const s = C.special(view, { ref, rows:[lookback === null ? id : id + ':' + lookback], items:1 });
    if (!want?.levels?.length) {
      assert.equal(s.list.length, 0, name);
      assert.equal(s.pick, null, name);
      // A calendar reading is always known, so on its own it never makes the market readings known.
      assert.equal(s.reason, !want ? 'readings' : want.levels ? 'samples' : C.byId[id].group === 'calendar' ? 'readings' : 'common', name);
      quiet++;
      continue;
    }
    standing++;
    sides.add(want.side);
    const [r] = s.list;
    assert.equal(s.list.length, 1, name);
    assert.equal(r.side, want.side, name);
    near(r.rare, want.rare);
    sameLevels(r.levels, want.levels, name);
    // Each range holds the reading itself and reaches toward the end it sits at, or from the start of the run or distance.
    for (const l of r.levels) assert.ok(inside(r.value, l.range) && (want.side === 'low' ? l.range.lo === null : want.side === 'high' ? l.range.hi === null
      : l.range.lo === want.base || l.range.hi === want.base), name);
    // On its own the narrowest range is the pick: it has the fewest days.
    assert.deepEqual([s.pick.items[0].range, s.pick.n, s.pick.periods], [want.levels[0].range, want.levels[0].n, want.levels[0].periods], name);
  }
  assert.ok(standing >= 12 && quiet >= 12 && ['low', 'high', 'near'].every(x => sides.has(x)),
    standing + ' readings stand out, at both ends and close to a start, and ' + quiet + ' do not');
});

test('the pick is the set of up to four ranges of different rows that the fewest counted days meet, as brute force finds it', () => {
  const fixed = ['r1', 'r21', 'ma50', 'cross', 'vol21', 'rsi14', 'vix', 'vix5', 'down', 'since252', 'rN:8', 'ddN:20'];
  // Rows that share a lookback (the big-drop size, the average) take the same one in a set.
  const shared = ['r1p', 'ups10', 'weeks', 'drops:1', 'drops:2.5', 'sinceDrop:1', 'recovery:1', 'recovery:2.5', 'maN:20', 'maN:100', 'runN:20', 'runN:60', 'relN:21', 'midterm'];
  let split = 0;
  for (const [ref, h, rows] of [[extreme, 21, fixed], [extreme, 5, fixed], [rally, 21, fixed], [rally, 63, fixed], [rally, 21, shared], [extreme, 21, shared], [view.last, 21, shared]]) {
    const s = C.special(view, { ref, horizon:h, rows }), cands = [];
    assert.ok(s.list.length >= 3, 'several readings stand out on ' + view.dates[ref]);
    for (const r of s.list) for (const l of r.levels) {
      const item = { id:r.id, param:r.param, lookback:r.lookback, range:l.range }, frame = frameAt(view, paramsOf([item]));
      const mask = Uint8Array.from(frame.values[r.id], (v, i) => inside(v, l.range) && counted(frame, i, { h }) ? 1 : 0);
      cands.push({ item, mask, log:Math.log(l.share) });
    }
    let best = null, sets = 0;
    const walkSets = (from, chosen, mask) => {
      for (let k = from; k < cands.length; k++) {
        const c = cands[k];
        if (chosen.some(x => x.item.id === c.item.id)) continue;
        if (chosen.some(x => x.item.param && x.item.param === c.item.param && x.item.lookback !== c.item.lookback)) { split++; continue; }
        const both = mask ? mask.map((x, i) => x & c.mask[i]) : c.mask, set = [...chosen, c], days = [];
        both.forEach((x, i) => { if (x) days.push(i); });
        let periods = 0, next = -1;
        for (const d of days) if (d >= next) { periods++; next = d + h; }
        sets++;
        if (days.length >= 10 && periods >= 5) {
          const x = { set, n:days.length, periods, rare:set.reduce((a, b) => a + b.log, 0) };
          if (!best || x.n < best.n || (x.n === best.n && (x.periods > best.periods || (x.periods === best.periods &&
              (set.length < best.set.length || (set.length === best.set.length && x.rare < best.rare - 1e-12)))))) best = x;
        }
        if (set.length < 4) walkSets(k + 1, set, both);
      }
    };
    walkSets(0, [], null);
    const name = view.dates[ref] + ' h' + h + ' over ' + sets + ' sets';
    const order = it => C.metrics.findIndex(m => m.id === it.id);
    assert.deepEqual(s.pick.items.map(it => [it.id, it.lookback, it.range]), best.set.map(c => c.item).sort((a, b) => order(a) - order(b)).map(it => [it.id, it.lookback, it.range]), name);
    assert.deepEqual([s.pick.n, s.pick.periods], [best.n, best.periods], name);
    // The page counts the same days once it applies the set.
    const c = held(view, s.pick.items, { h });
    assert.deepEqual([c.n, c.periods, c.up, c.down], [s.pick.n, s.pick.periods, s.pick.up, s.pick.down], name);
    const starts = [];
    for (let k = 0, next = -1; k < c.days.length; k++) if (c.days[k] >= next) { starts.push(view.dates[c.days[k]]); next = c.days[k] + h; }
    assert.deepEqual(s.pick.starts, starts, name);
    assert.ok(s.pick.items.every(a => s.pick.items.every(b => a.param !== b.param || !a.param || a.lookback === b.lookback)), name);
  }
  assert.ok(split > 0, 'some sets join two lookbacks of one setting and are left out');
});

test('calendar positions and the year so far stay typed conditions; the card never reads them', () => {
  for (const id of ['term', 'month', 'weekday', 'ytd']) {
    assert.ok(!C.specialIds.includes(id), id);
    const s = C.special(view, { ref:view.last, rows:[id] });
    assert.deepEqual([s.readings, s.list, s.pick], [0, [], null], id);
  }
  assert.ok(C.specialIds.includes('midterm') && C.specialIds.includes('crossRun'));
});

test('the pick never sees the results: other results after the same readings leave it unchanged', () => {
  const s = C.special(view, { ref:extreme });
  // The same closes and readings with every one-month result turned around and shifted.
  const pct = view.outcomes[21].pct.map((p, i) => Number.isFinite(p) ? -p + (i % 7) - 3 : p);
  const twisted = { ...view, outcomes:{ ...view.outcomes, 21:{ ...view.outcomes[21], pct } }, cache:new Map() };
  const t = C.special(twisted, { ref:extreme });
  assert.deepEqual(t.pick.items, s.pick.items);
  assert.deepEqual([t.pick.n, t.pick.periods, t.pick.starts], [s.pick.n, s.pick.periods, s.pick.starts]);
  assert.deepEqual(t.list.map(r => [keyOf(r), r.range, r.n]), s.list.map(r => [keyOf(r), r.range, r.n]));
  assert.notDeepEqual([t.pick.up, t.pick.summary.median], [s.pick.up, s.pick.summary.median], 'only the results changed');
});

test('each kind offers its least common readings whose windows are at least twice apart, three at most', () => {
  const rows = ['r1', 'r3', 'r5', 'r21', 'r63', 'rN:2', 'rN:4', 'rN:8', 'rN:12', 'rN:16', 'rN:40', 'ma50', 'ma200', 'ma200p', 'vol21', 'vol21p', 'dd252', 'dd252p', 'ddN:10'];
  const kinds = { r1:'move', r3:'move', r5:'move', r21:'move', r63:'move', rN:'move', ma50:'average', ma200:'average', ma200p:'average', vol21:'vol', vol21p:'vol',
    dd252:'high', dd252p:'high', ddN:'high' };
  const windows = { r1:1, r3:3, r5:5, r21:21, r63:63, ma50:50, ma200:200, ma200p:200, vol21:21, vol21p:21, dd252:252, dd252p:252 };
  for (const ref of [extreme, view.last]) {
    const order = key => rows.indexOf(key), usable = [];
    for (const key of rows) {
      const [id, lb] = key.split(':'), lookback = lb === undefined ? null : Number(lb), want = expected(view, id, lookback, ref);
      if (want?.levels?.length) usable.push({ key, id, kind:kinds[id], window:windows[id] ?? lookback, rare:want.rare });
    }
    usable.sort((x, y) => x.rare - y.rare || order(x.key) - order(y.key));
    const taken = {}, offered = [];
    for (const r of usable) {
      const kept = taken[r.kind] ||= [];
      if (kept.length < 3 && kept.every(x => Math.max(x.window, r.window) >= 2 * Math.min(x.window, r.window))) { kept.push(r); offered.push(r.key); }
    }
    const s = C.special(view, { ref, rows });
    assert.deepEqual(s.list.map(keyOf).sort(), offered.sort(), view.dates[ref]);
    assert.ok(usable.length > offered.length, 'the rule leaves some readings out on ' + view.dates[ref]);
    assert.ok(!(s.list.some(r => r.id === 'ma200') && s.list.some(r => r.id === 'ma200p')), 'a reading and its copy from the day before are never both offered');
  }
});

test('the counts are the page\'s once it applies the set, for every history range and observation period', () => {
  const early = C.frame(C.compute(sessions(walk(2600, 7), '1999-01-04'), { vix:vixOf(sessions(walk(2600, 7), '1999-01-04')) }));
  for (const [source, era, wait] of [[view, 'all', 0], [early, 'exclude_dotcom', 0], [frameAt(view, {}, 2), 'all', 2]]) {
    const ref = Math.min(extreme, source.last), s = C.special(source, { ref, era });
    assert.ok(s.pick, era + ' ' + wait);
    const frame = frameAt(source, s.pick.params, wait), study = C.study(frame, { conditions:s.pick.conditions, era, horizons:[21], ref });
    const sum = study.summary[21];
    assert.deepEqual([sum.n, Math.round(sum.upPct * sum.n / 100)], [s.pick.n, s.pick.up], era + ' ' + wait);
    if (era === 'exclude_dotcom') assert.ok(s.pick.starts.every(d => !dotcom(d)), 'no excluded signal day');
    const base = C.study(frame, { conditions:{}, era, horizons:[21], ref:null }).baseline[21];
    assert.deepEqual([s.baseline.n, s.baseline.upPct], [base.n, base.upPct], 'the comparison is every close of the same range');
  }
});

test('without a reading, without an unusual one or without enough samples, the result says which is missing', () => {
  const bare = C.frame(C.compute(series));
  assert.equal(C.special(bare, { ref:0 }).reason, 'readings');
  // A one-day move near the middle of its history does not stand out.
  const r1 = view.values.r1, typical = view.values.r1.findIndex((v, i) => i > 300 && Math.abs(v) < .02);
  const common = C.special(view, { ref:typical, rows:['r1'] });
  assert.ok(Math.abs(r1[typical]) < .02);
  assert.deepEqual([common.reason, common.standing, common.list, common.pick], ['common', 0, [], null]);
  // Two-year results in about seven years leave fewer than five separate periods.
  const short = C.frame(C.compute(series.slice(0, 1800), { vix:vixOf(series.slice(0, 1800)) }));
  const few = C.special(short, { ref:short.last, horizon:504 });
  assert.ok(few.standing > 0);
  assert.deepEqual([few.reason, few.pick, few.list], ['samples', null, []]);
  assert.throws(() => C.special(view, { horizon:7 }), /未知的后续期限/);
  assert.throws(() => C.special(view, { era:'1990s' }), /未知的历史范围/);
});

test('the search runs in steps that report how far it has got, and gives the same result as one call', () => {
  const run = C.specialRun(view, { ref:extreme }), seen = [];
  let step;
  do { step = run.next(); if (!step.done) seen.push({ ...step.value }); } while (!step.done);
  assert.ok(seen.length > 500, 'one step per reading at least');
  assert.ok(seen.every((p, k) => p.done <= p.total && (!k || p.done >= seen[k - 1].done)), 'it only moves forward');
  assert.equal(seen.at(-1).done, seen.at(-1).total);
  assert.deepEqual(step.value, C.special(view, { ref:extreme }));
});
