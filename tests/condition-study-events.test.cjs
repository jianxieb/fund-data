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
// A seeded random walk; `move(i, step)` may replace a day's log change to plant a pattern.
function walk(n, seed, { drift = .0003, vol = .012, move = null } = {}) {
  let s = seed >>> 0;
  const u = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) + .5) / 4294967296;
  let close = 100;
  return Array.from({ length:n }, (_, i) => {
    if (i) {
      const step = drift + vol * Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u());
      close *= Math.exp(move ? move(i, step) : step);
    }
    return Number(close.toFixed(2));
  });
}
const vixOf = rows => rows.map(([date], i) => [date, Number((14 + 14 * Math.abs(Math.sin(i / 23)) + (i % 7)).toFixed(2))]);
// Each history keeps the other index it was framed with, so a frame at other lookbacks reads the same one.
const peers = new WeakMap();
function framed(rows, other, options = {}) {
  const data = C.compute(rows, { vix:vixOf(rows) });
  peers.set(data, other);
  return C.frame(data, { peer:other, ...options });
}
const series = sessions(walk(2600, 7)), peer = sessions(walk(2600, 11)), view = framed(series, peer), data = view.data;
const inside = (v, { lo, hi }) => Number.isFinite(v) && (lo === null || v >= lo - 1e-9) && (hi === null || v <= hi + 1e-9);
const dotcom = date => date >= '2000-01-01' && date <= '2002-12-31';
const median = list => {
  const s = [...list].sort((a, b) => a - b), n = s.length;
  return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null;
};
const close = (a, b) => (a === null && b === null) || Math.abs(a - b) < 1e-9;
const H = C.eventDefaults.horizons;
// A few closes where many situations apply: the deepest one-month fall and the largest one-month rise of the later
// history, and the latest close, whose own results are still to come.
const deepest = values => { let at = 1300; for (let i = 1300; i < 2300; i++) if (values[i] < values[at]) at = i; return at; };
const fall = deepest(view.values.r21), rally = deepest(view.values.r21.map(v => -v)), refs = [fall, rally, 1777, view.last];

// The page's own frame at a set of lookbacks and an observation period: applying a situation sets them.
const frames = new WeakMap();
function frameAt(source, params = {}, wait = source.wait || 0) {
  const base = source.framed ? source.data : source;
  let kept = frames.get(base);
  if (!kept) frames.set(base, kept = new Map());
  const key = JSON.stringify([params, wait]);
  if (!kept.has(key)) kept.set(key, C.frame(base, { params, wait, peer:peers.get(base) ?? null }));
  return kept.get(key);
}
// Whether close i meets a situation, read on the page's frame at the situation's lookbacks: true, false, or null when a
// reading it needs is unknown there.
function meets(source, e, i) {
  const frame = frameAt(source, e.params);
  let known = true;
  for (const [id, range] of Object.entries(e.conditions)) {
    const v = frame.values[id][i];
    if (!Number.isFinite(v)) known = false;
    else if (!inside(v, range)) return false;
  }
  return known || null;
}
// The closes with a result after h sessions that count: past the latest closes still maturing, inside the history range,
// and past their observation period.
function countedDays(frame, era, h) {
  const days = [];
  for (let i = 0; i < frame.n; i++) {
    const end = i + frame.wait + C.mature;
    if (dotcom(frame.dates[i]) && era === 'exclude_dotcom') continue;
    if (frame.obs && frame.obs.status[i] !== 1) continue;
    if (end > frame.last || frame.starts[end] !== frame.starts[i] || !Number.isFinite(frame.outcomes[h].pct[i + frame.wait])) continue;
    days.push(i);
  }
  return days;
}

test('every situation is a set of the page\'s own conditions, with the lookbacks it needs, and tiers run from mild to strong', () => {
  assert.deepEqual(H, [5, 21, 63, 252]);
  const keys = new Set();
  for (const f of C.eventFamilies) {
    assert.ok(f.tiers.length >= 1, f.key);
    for (const t of f.tiers) {
      const e = C.eventOf(f.key, t);
      assert.equal(e.key, f.key + ':' + t);
      assert.ok(!keys.has(e.key));
      keys.add(e.key);
      for (const [id, range] of Object.entries(e.conditions)) {
        assert.ok(C.validRange(id, range), e.key + ' ' + id + ' ' + C.rangeIssue(id, range));
        if (C.byId[id].param) assert.ok(e.params[C.byId[id].param] !== undefined, e.key + ' sets the lookback of ' + id);
      }
      for (const [k, v] of Object.entries(e.params)) assert.ok(C.validParam(k, v), e.key + ' ' + k);
      // The page can count it as typed conditions.
      assert.equal(typeof C.count(frameAt(view, e.params), e.conditions), 'number');
    }
  }
  // A stronger tier holds only days of a milder one, except for bands and calendar places, which do not overlap, and line
  // crossings, whose tiers are different lines (the longest one crossed is taken).
  const bands = new Set(['pullback', 'term', 'month', 'crossUp', 'crossDown']);
  for (const f of C.eventFamilies) {
    if (bands.has(f.key)) continue;
    for (let k = 1; k < f.tiers.length; k++) {
      const strong = C.eventOf(f.key, f.tiers[k]), mild = C.eventOf(f.key, f.tiers[k - 1]);
      for (let i = 0; i < view.n; i += 3) if (meets(view, strong, i)) assert.equal(meets(view, mild, i), true, strong.key + ' on ' + view.dates[i]);
    }
  }
  assert.throws(() => C.eventOf('up1', 4), /未知的情形/);
  assert.throws(() => C.eventOf('nothing', 1), /未知的情形/);
});

test('a close takes the strongest tier of each family it meets, whatever came after', () => {
  for (const ref of refs) {
    const s = C.events(view, { ref, shifts:50 });
    const expected = C.eventFamilies.map(f => {
      const met = f.tiers.filter(t => meets(view, C.eventOf(f.key, t), ref) === true);
      return met.length ? f.key + ':' + met.at(-1) : null;
    }).filter(Boolean);
    assert.deepEqual(s.events.map(e => e.key), expected, view.dates[ref]);
    assert.ok(s.events.length >= 4, 'several situations on ' + view.dates[ref]);
    assert.deepEqual([s.ref, s.date, s.era, s.horizons, s.shifts], [ref, view.dates[ref], 'all', H, 50]);
  }
  // Other results after the same closes leave the situations of a close unchanged.
  const changed = sessions(series.map(([, v], i) => i > fall ? v * (1 + .3 * Math.sin(i)) : v));
  const other = C.frame(C.compute(changed, { vix:vixOf(changed) }), { peer });
  assert.deepEqual(C.events(other, { ref:fall, shifts:20 }).events.map(e => e.key), C.events(view, { ref:fall, shifts:20 }).events.map(e => e.key));
});

test('each situation counts the days the page counts once it is applied, for every history range and observation period', () => {
  const earlyView = framed(sessions(walk(2600, 7), '1999-01-04'), sessions(walk(2600, 11), '1999-01-04'));
  for (const [source, era, wait] of [[view, 'all', 0], [earlyView, 'exclude_dotcom', 0], [frameAt(view, {}, 2), 'all', 2]]) {
    const ref = Math.min(fall, source.last), s = C.events(source, { ref, era, shifts:20 });
    assert.ok(s.events.length, era + ' ' + wait);
    for (const e of s.events) {
      const frame = frameAt(source, e.params, wait);
      for (const h of H) {
        const study = C.study(frame, { conditions:e.conditions, era, horizons:[h], ref }), sum = study.summary[h], cell = e.cells[h];
        assert.deepEqual([cell.n, close(cell.upPct, sum.upPct), close(cell.median, sum.median), close(cell.low, sum.low.median)], [sum.n, true, true, true], e.key + ' ' + h + ' ' + era + ' ' + wait);
        // Separate periods: each starts h sessions or more after the one before.
        const starts = study.episodes.filter(x => x.outcomes[h].status === 'complete').map(x => x.index).sort((a, b) => a - b);
        let periods = 0, next = -1;
        for (const i of starts) if (i >= next) { periods++; next = i + h; }
        assert.equal(cell.periods, periods, e.key + ' ' + h);
        if (era === 'exclude_dotcom') assert.ok(starts.every(i => !dotcom(frame.dates[i])), 'no excluded day');
      }
    }
    // Every day a condition can count, over the same range and period: the days each situation is shifted among. Without an
    // observation period they are the days of the page's own comparison without conditions; with one, that comparison
    // also leaves out a first close that has no close before it.
    const frame = frameAt(source, {}, wait);
    for (const h of H) {
      const days = countedDays(frame, era, h), pct = days.map(i => frame.outcomes[h].pct[i + frame.wait]);
      assert.deepEqual([s.normal[h].n, close(s.normal[h].median, median(pct)), close(s.normal[h].upPct, 100 * pct.filter(v => v > 0).length / pct.length),
        close(s.normal[h].low, median(days.map(i => frame.outcomes[h].low[i + frame.wait])))], [days.length, true, true, true], h + ' ' + era + ' ' + wait);
      const base = C.study(frame, { conditions:{}, era, horizons:[h], ref:null }).baseline[h];
      if (!wait) assert.deepEqual([base.n, close(base.median, s.normal[h].median), close(base.upPct, s.normal[h].upPct)], [days.length, true, true], h + ' ' + era);
      else assert.ok(base.n === days.length || base.n === days.length - 1, 'at most the first close apart');
    }
  }
});

test('a verdict comes from shifting the same days elsewhere in the history, as an independent count finds', () => {
  const shifts = 200, o = { ...C.eventDefaults, shifts }, s = C.events(view, { ref:fall, shifts });
  let checked = 0;
  for (const e of s.events) for (const h of [5, 63]) {
    const days = countedDays(view, 'all', h), list = [];
    days.forEach((d, q) => { if (meets(view, e, d) === true) list.push(q); });
    for (const [kind, field] of [['ret', 'pct'], ['dip', 'low']]) {
      const values = days.map(d => view.outcomes[h][field][d]), sorted = [...values].sort((a, b) => a - b);
      const center = C.quantile(sorted, .5), spread = C.quantile(sorted, .75) - C.quantile(sorted, .25), L = values.length;
      const d = median(list.map(q => values[q])) - center, got = e.cells[h][kind];
      assert.ok(close(got.d, d), e.key + ' ' + h + ' ' + kind);
      if (list.length < o.minDays) { assert.deepEqual([got.p, got.verdict], [null, 'unclear']); continue; }
      const gap = Math.min(504, Math.floor(L / 4)), far = [];
      for (let j = 0; j < shifts; j++) {
        const k = gap + Math.floor(j * (L - 2 * gap) / (shifts - 1));
        far.push(Math.abs(median(list.map(q => values[(q + k) % L])) - center));
      }
      const p = (far.filter(x => x >= Math.abs(d) - 1e-9).length + 1) / (shifts + 1), w = C.quantile(far.sort((a, b) => a - b), o.band);
      const verdict = p < o.alpha ? (d > 0 ? 'higher' : 'lower') : w <= o.margin * spread && Math.abs(d) <= o.margin * spread ? 'same' : 'unclear';
      assert.deepEqual([close(got.p, p), close(got.w, w), got.verdict], [true, true, verdict], e.key + ' ' + h + ' ' + kind);
      checked++;
    }
  }
  assert.ok(checked >= 8, 'several cells checked');
  // The same call gives the same verdicts: nothing is random.
  assert.deepEqual(C.events(C.frame(data, { peer }), { ref:fall, shifts }), s);
});

test('a planted effect reads as clearly different; a random walk mostly reads as about the same or too few to tell', () => {
  // Every 30 to 79 sessions a 3.5% move, then five more days the same way, rises and falls taking turns: after a rise one
  // week gains more than usual, and after a fall it gains less and dips deeper. The gaps vary, as real ones do, so
  // shifting the days never lines them up again.
  const plantedDays = new Map(), starts = [];
  for (let i = 40, k = 0; i < 2590; i += 30 + (k * 37) % 50, k++) {
    const sign = k % 2 ? -1 : 1;
    starts.push([i, sign]);
    for (let j = 0; j <= 5; j++) plantedDays.set(i + j, sign * (j ? .008 : .035));
  }
  const planted = sessions(walk(2600, 3, { vol:.008, move:(i, step) => plantedDays.get(i) ?? step }));
  const pv = C.frame(C.compute(planted, { vix:vixOf(planted) }));
  const rise = starts.find(([i, sign]) => sign > 0 && i > 1700)[0], drop = starts.find(([i, sign]) => sign < 0 && i > 1700)[0];
  const up = C.events(pv, { ref:rise, shifts:300 }).events.find(e => e.family === 'up1'), down = C.events(pv, { ref:drop, shifts:300 }).events.find(e => e.family === 'down1');
  assert.deepEqual([up.key, down.key], ['up1:3', 'down1:3']);
  assert.ok(up.cells[5].n >= 20 && down.cells[5].n >= 20);
  assert.deepEqual([up.cells[5].ret.verdict, down.cells[5].ret.verdict, down.cells[5].dip.verdict], ['higher', 'lower', 'lower']);
  // With only six such rises in the history there are too few days to tell.
  const rare = sessions(walk(2600, 3, { vol:.008, move:(i, step) => i % 400 === 0 ? .035 : step }));
  const rv = C.frame(C.compute(rare, { vix:vixOf(rare) })), few = C.events(rv, { ref:2400, shifts:300 }).events.find(e => e.family === 'up1');
  assert.ok(few.cells[5].n > 0 && few.cells[5].n < C.eventDefaults.minDays);
  assert.deepEqual([few.cells[5].ret.verdict, few.cells[5].ret.p, few.cells[5].dip.verdict], ['unclear', null, 'unclear']);
  // On the plain walk nothing changes what follows, so a clear verdict is rare.
  const seen = new Map();
  for (const ref of refs) for (const e of C.events(view, { ref, shifts:300 }).events) seen.set(e.key, e);
  const verdicts = [...seen.values()].flatMap(e => H.flatMap(h => [e.cells[h].ret.verdict, e.cells[h].dip.verdict]));
  const clear = verdicts.filter(v => v === 'higher' || v === 'lower').length;
  assert.ok(verdicts.length >= 80, 'enough cells: ' + verdicts.length);
  assert.ok(clear / verdicts.length <= .05, clear + ' of ' + verdicts.length + ' clear');
  assert.ok(verdicts.filter(v => v === 'same').length > verdicts.length / 3, 'most read as about the same');
});

test('the verdicts depend on neither the reference date nor the lookbacks typed on the page', () => {
  const a = C.events(view, { ref:fall, shifts:100 }), b = C.events(view, { ref:fall + 1, shifts:100 });
  const shared = a.events.filter(e => b.events.some(x => x.key === e.key));
  assert.ok(shared.length >= 3);
  for (const e of shared) assert.deepEqual(b.events.find(x => x.key === e.key).cells, e.cells, e.key);
  const typed = C.frame(data, { peer, params:{ rNDays:7, ddNDays:30, dropsPct:2.5, relNDays:10, maNDays:35 } });
  assert.deepEqual(C.events(typed, { ref:fall, shifts:100 }), a);
});

test('a situation whose VIX or other-index reading is unknown on the reference date is listed apart', () => {
  const vixFamilies = C.eventFamilies.filter(f => ['vix', 'vix1', 'vixdd'].some(id => id in C.eventOf(f.key, f.tiers[0]).conditions)).map(f => f.key);
  const peerFamilies = C.eventFamilies.filter(f => 'relN' in C.eventOf(f.key, f.tiers[0]).conditions).map(f => f.key);
  const bare = C.events(C.frame(C.compute(series)), { ref:fall, shifts:20 });
  assert.deepEqual(bare.unknown, [...vixFamilies.map(family => ({ family, source:'vix' })), ...peerFamilies.map(family => ({ family, source:'peer' }))]
    .sort((x, y) => C.eventFamilies.findIndex(f => f.key === x.family) - C.eventFamilies.findIndex(f => f.key === y.family)));
  assert.ok(bare.events.every(e => !vixFamilies.includes(e.family) && !peerFamilies.includes(e.family)));
  // VIX missing on the reference date alone.
  const gap = vixOf(series).filter(([date]) => date !== series[fall][0]), holed = C.events(C.frame(C.compute(series, { vix:gap }), { peer }), { ref:fall, shifts:20 });
  assert.deepEqual(holed.unknown.map(u => u.source), vixFamilies.map(() => 'vix'));
  assert.deepEqual(C.events(view, { ref:fall, shifts:20 }).unknown, []);
});

test('the run goes in steps that report how far it has got, and gives the same result as one call', () => {
  const run = C.eventsRun(C.frame(data, { peer }), { ref:rally, shifts:100 }), seen = [];
  let step;
  do { step = run.next(); if (!step.done) seen.push({ ...step.value }); } while (!step.done);
  assert.ok(seen.length >= 4 * H.length, 'one step per situation and horizon');
  assert.ok(seen.every((p, k) => p.done <= p.total && (!k || p.done >= seen[k - 1].done)), 'it only moves forward');
  assert.equal(seen.at(-1).done, seen.at(-1).total);
  assert.deepEqual(step.value, C.events(view, { ref:rally, shifts:100 }));
  assert.throws(() => C.events(view, { horizons:[7] }), /未知的后续期限/);
  assert.throws(() => C.events(view, { era:'1990s' }), /未知的历史范围/);
  assert.throws(() => C.events(view, { shifts:0 }), /平移次数/);
});
