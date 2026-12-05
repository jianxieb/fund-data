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
const earlyView = framed(sessions(walk(2600, 7), '1999-01-04'), sessions(walk(2600, 11), '1999-01-04'));
const inside = (v, { lo, hi }) => Number.isFinite(v) && (lo === null || v >= lo - 1e-9) && (hi === null || v <= hi + 1e-9);
const dotcom = date => date >= '2000-01-01' && date <= '2002-12-31';
const median = list => {
  const s = [...list].sort((a, b) => a - b), n = s.length;
  return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : null;
};
const close = (a, b) => (a === null && b === null) || Math.abs(a - b) < 1e-9;
const H = C.eventDefaults.horizons;
// A few closes where several situations apply: the deepest one-month fall and the largest one-month rise of the later
// history, a close in an ordinary stretch, and the latest close, whose own results are still to come.
const deepest = values => { let at = 1300; for (let i = 1300; i < 2300; i++) if (values[i] < values[at]) at = i; return at; };
const fall = deepest(view.values.r21), rally = deepest(view.values.r21.map(v => -v)), refs = [fall, rally, 1777, view.last];
const order = e => C.eventFamilies.findIndex(f => f.key === e.family);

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
// The strongest tier of a family that close i meets, if any.
const strongest = (source, f, i) => f.tiers.filter(t => meets(source, C.eventOf(f.key, t), i) === true).at(-1);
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
// Every rare situation of the plain walk, from closes three sessions apart, each once.
function rareOnWalk(shifts) {
  const seen = new Map();
  for (let ref = 300; ref <= view.last; ref += 3) for (const e of C.events(view, { ref, shifts }).events) if (!seen.has(e.key)) seen.set(e.key, e);
  return [...seen.values()];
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
  // A stronger tier holds only days of a milder one, except where the tiers are different events: a pullback that first
  // reached 20% that day had reached 10% before, as a VIX close first at 30 had passed 20; a recovery from a fall of 3% or
  // 5%; a fall of 7% still followed while a later fall of 5% is followed at the milder tier; and the bands under the
  // 200-day line, which share only their edges.
  const apart = new Set(['drawdown', 'vixSpike', 'quickRecovery', 'below200Up', 'below200Down', ...C.eventFamilies.filter(f => f.key.startsWith('open')).map(f => f.key)]);
  assert.equal(apart.size, 17, 'four stretches by three shares of a drop not yet won back');
  for (const f of C.eventFamilies) {
    if (apart.has(f.key)) continue;
    for (let k = 1; k < f.tiers.length; k++) {
      const strong = C.eventOf(f.key, f.tiers[k]), mild = C.eventOf(f.key, f.tiers[k - 1]);
      for (let i = 0; i < view.n; i += 3) if (meets(view, strong, i)) assert.equal(meets(view, mild, i), true, strong.key + ' on ' + view.dates[i]);
    }
  }
  assert.throws(() => C.eventOf('up1', 6), /未知的情形/);
  assert.throws(() => C.eventOf('nothing', 1), /未知的情形/);
});

test('a close takes the strongest tier of each family it meets, whatever came after', () => {
  const met = s => [...s.tracked, ...s.events, ...s.common].sort((a, b) => order(a) - order(b)).map(e => e.key);
  // A family that yields to another is left out when that one is met too: a flat line counts as rising.
  const family = key => C.eventFamilies.find(f => f.key === key);
  assert.deepEqual(C.eventFamilies.filter(f => f.yields).map(f => [f.key, f.yields]), [['below200Down', 'below200Up']]);
  for (const ref of refs) {
    const s = C.events(view, { ref, shifts:50 });
    const expected = C.eventFamilies.filter(f => !f.yields || strongest(view, family(f.yields), ref) === undefined)
      .map(f => { const t = strongest(view, f, ref); return t === undefined ? null : f.key + ':' + t; }).filter(Boolean);
    assert.deepEqual(met(s), expected, view.dates[ref]);
    assert.ok(expected.length >= 1, 'a situation on ' + view.dates[ref]);
    assert.deepEqual([s.ref, s.date, s.era, s.horizons, s.shifts], [ref, view.dates[ref], 'all', H, 50]);
  }
  // Other results after the same closes leave the situations of a close unchanged.
  const changed = sessions(series.map(([, v], i) => i > fall ? v * (1 + .3 * Math.sin(i)) : v));
  const other = C.frame(C.compute(changed, { vix:vixOf(changed) }), { peer });
  assert.deepEqual(met(C.events(other, { ref:fall, shifts:20 })), met(C.events(view, { ref:fall, shifts:20 })));
});

test('only situations that fewer than 1% of counted days share are judged; the more common ones are named apart', () => {
  assert.equal(C.eventDefaults.rare, .01);
  let rare = 0, common = 0, followed = 0;
  for (const [source, era] of [[view, 'all'], [earlyView, 'exclude_dotcom'], [frameAt(view, {}, 2), 'all']]) {
    // How rare a situation is counts every day with a result one session later, over the same range and period.
    const universe = countedDays(source, era, 1), shareOf = e => universe.filter(d => meets(source, e, d) === true).length / universe.length;
    // Followed every day, however common: a close under the 200-day line, and a drop not yet won back of a size whose
    // one-day falls are themselves rare.
    const drop = [3, 4, 5, 7, 10].find(t => shareOf(C.eventOf('down1', t)) < .01) ?? null;
    const follows = e => e.family.startsWith('below200') || (e.family.startsWith('open') && drop !== null && e.tier >= drop);
    for (const ref of [fall, rally, 1777, source.last]) {
      const s = C.events(source, { ref, era, shifts:20 });
      assert.deepEqual([s.rare, s.universe, s.track], [.01, universe.length, { line:200, drop }]);
      for (const e of [...s.tracked, ...s.events, ...s.common]) {
        const days = universe.filter(d => meets(source, e, d) === true).length;
        assert.deepEqual([e.days, close(e.share, days / universe.length)], [days, true], e.key + ' ' + era);
        assert.equal(s.tracked.includes(e), follows(e), e.key + ' on ' + source.dates[ref]);
        assert.equal(s.events.includes(e), !follows(e) && days / universe.length < .01, e.key + ' on ' + source.dates[ref] + ', ' + days + ' days');
      }
      assert.ok(s.common.every(e => e.cells === undefined), 'a common situation is not judged');
      assert.ok(s.tracked.every(e => Object.keys(e.cells).length === H.length), 'a followed situation is judged');
      rare += s.events.length;
      common += s.common.length;
      followed += s.tracked.filter(e => e.share >= .01).length;
    }
  }
  assert.ok(rare >= 3 && common >= 3 && followed >= 2, rare + ' rare, ' + common + ' common and ' + followed + ' followed though common');
  // A close beyond anything before it is in a situation no earlier day shared: listed, with no history to compare.
  const closes = walk(2600, 7);
  closes[2599] = Number((closes[2598] * .88).toFixed(2));
  const crash = sessions(closes), s = C.events(C.frame(C.compute(crash, { vix:vixOf(crash) }), { peer }), { ref:2599, shifts:20 });
  const first = s.events.find(e => e.family === 'down1');
  assert.deepEqual([first.key, first.days, first.share], ['down1:10', 0, 0]);
  for (const h of H) assert.deepEqual(first.cells[h], { n:0, periods:0, upPct:null, median:null, low:null, ret:{ verdict:'unclear' }, dip:{ verdict:'unclear' } });
});

test('each situation counts the days the page counts once it is applied, for every history range, observation period and horizon', () => {
  // The card follows the page's horizons, the one- to four-day ones included.
  const HS = [1, 2, 3, 4, ...H];
  for (const [source, era, wait] of [[view, 'all', 0], [earlyView, 'exclude_dotcom', 0], [frameAt(view, {}, 2), 'all', 2]]) {
    const ref = Math.min(fall, source.last), s = C.events(source, { ref, era, shifts:20, horizons:HS });
    assert.deepEqual(s.horizons, HS);
    assert.ok(s.events.length, era + ' ' + wait);
    for (const e of s.events) {
      const frame = frameAt(source, e.params, wait);
      assert.deepEqual(Object.keys(e.cells).map(Number), HS);
      for (const h of HS) {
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
    // Every day a condition can count, over the same range and period: the days each situation is shifted among. They are
    // the days of the page's own comparison without conditions, except that the comparison also counts the latest closes
    // with a result after h sessions that are not yet samples (up to 5 − h more for a horizon shorter than five sessions)
    // and, with an observation period, leaves out a first close that has no close before it.
    const frame = frameAt(source, {}, wait);
    for (const h of HS) {
      const days = countedDays(frame, era, h), pct = days.map(i => frame.outcomes[h].pct[i + frame.wait]);
      assert.deepEqual([s.normal[h].n, close(s.normal[h].median, median(pct)), close(s.normal[h].upPct, 100 * pct.filter(v => v > 0).length / pct.length),
        close(s.normal[h].low, median(days.map(i => frame.outcomes[h].low[i + frame.wait])))], [days.length, true, true, true], h + ' ' + era + ' ' + wait);
      const base = C.study(frame, { conditions:{}, era, horizons:[h], ref:null }).baseline[h], extra = Math.max(0, C.mature - h);
      assert.ok(base.n - days.length >= (wait ? -1 : 0) && base.n - days.length <= extra, h + ' ' + era + ' ' + wait + ': ' + base.n + ' and ' + days.length);
      if (!wait && !extra) assert.deepEqual([base.n, close(base.median, s.normal[h].median), close(base.upPct, s.normal[h].upPct)], [days.length, true, true], h + ' ' + era);
    }
  }
});

test('a verdict comes from shifting the same days elsewhere in the history, as an independent count finds', () => {
  const shifts = 200, o = { ...C.eventDefaults, shifts };
  let judged = 0, few = 0;
  for (const e of rareOnWalk(shifts)) for (const h of [5, 63]) {
    const days = countedDays(view, 'all', h), list = [];
    days.forEach((d, q) => { if (meets(view, e, d) === true) list.push(q); });
    let periods = 0, next = -1;
    for (const q of list) if (days[q] >= next) { periods++; next = days[q] + h; }
    assert.deepEqual([e.cells[h].n, e.cells[h].periods], [list.length, periods], e.key + ' ' + h);
    if (!list.length) continue;
    for (const [kind, field] of [['ret', 'pct'], ['dip', 'low']]) {
      const values = days.map(d => view.outcomes[h][field][d]), sorted = [...values].sort((a, b) => a - b);
      const center = C.quantile(sorted, .5), spread = C.quantile(sorted, .75) - C.quantile(sorted, .25), L = values.length;
      const d = median(list.map(q => values[q])) - center, got = e.cells[h][kind];
      assert.ok(close(got.d, d), e.key + ' ' + h + ' ' + kind);
      // Fewer than ten separate periods: no verdict, whatever the difference.
      if (periods < o.minPeriods) { assert.deepEqual([got.p, got.verdict], [null, 'unclear'], e.key + ' ' + h + ' ' + kind); few++; continue; }
      const gap = Math.min(504, Math.floor(L / 4)), far = [];
      for (let j = 0; j < shifts; j++) {
        const k = gap + Math.floor(j * (L - 2 * gap) / (shifts - 1));
        far.push(Math.abs(median(list.map(q => values[(q + k) % L])) - center));
      }
      const p = (far.filter(x => x >= Math.abs(d) - 1e-9).length + 1) / (shifts + 1);
      const verdict = p < o.alpha ? (d > 0 ? 'higher' : 'lower') : Math.abs(d) <= o.margin * spread ? 'same' : 'unclear';
      assert.deepEqual([close(got.p, p), got.verdict], [true, verdict], e.key + ' ' + h + ' ' + kind);
      judged++;
    }
  }
  assert.ok(judged >= 8 && few >= 8, judged + ' judged, ' + few + ' with too few periods');
  // The same call gives the same verdicts: nothing is random.
  assert.deepEqual(C.events(C.frame(data, { peer }), { ref:fall, shifts }), C.events(view, { ref:fall, shifts }));
});

test('a planted effect reads as clearly different; a random walk reads as about the same or too few to tell', () => {
  // Every 60 to 109 sessions a 3.5% move, then five more days the same way, rises and falls taking turns: after a rise one
  // week gains more than usual, and after a fall it gains less and dips deeper. Each kind comes about once in 170
  // sessions, so it is rare; the gaps vary, as real ones do, so shifting the days never lines them up again.
  const plantedDays = new Map(), starts = [];
  for (let i = 40, k = 0; i < 3590; i += 60 + (k * 37) % 50, k++) {
    const sign = k % 2 ? -1 : 1;
    starts.push([i, sign]);
    for (let j = 0; j <= 5; j++) plantedDays.set(i + j, sign * (j ? .008 : .035));
  }
  const planted = sessions(walk(3600, 3, { vol:.008, move:(i, step) => plantedDays.get(i) ?? step }));
  const pv = C.frame(C.compute(planted, { vix:vixOf(planted) }));
  const rise = starts.find(([i, sign]) => sign > 0 && i > 2700)[0], drop = starts.find(([i, sign]) => sign < 0 && i > 2700)[0];
  const up = C.events(pv, { ref:rise, shifts:300 }).events.find(e => e.family === 'up1'), down = C.events(pv, { ref:drop, shifts:300 }).events.find(e => e.family === 'down1');
  assert.deepEqual([up.key, down.key], ['up1:3', 'down1:3']);
  assert.ok(up.share < .01 && down.share < .01, 'both are rare');
  assert.ok(up.cells[5].periods >= C.eventDefaults.minPeriods && down.cells[5].periods >= C.eventDefaults.minPeriods);
  assert.deepEqual([up.cells[5].ret.verdict, down.cells[5].ret.verdict, down.cells[5].dip.verdict], ['higher', 'lower', 'lower']);
  // With only six such rises in the history there are too few separate periods to tell.
  const rare = sessions(walk(2600, 3, { vol:.008, move:(i, step) => i % 400 === 0 ? .035 : step }));
  const rv = C.frame(C.compute(rare, { vix:vixOf(rare) })), few = C.events(rv, { ref:2400, shifts:300 }).events.find(e => e.family === 'up1');
  assert.ok(few.cells[5].n > 0 && few.cells[5].periods < C.eventDefaults.minPeriods);
  assert.deepEqual([few.cells[5].ret.verdict, few.cells[5].ret.p, few.cells[5].dip.verdict], ['unclear', null, 'unclear']);
  // On the plain walk nothing changes what follows: hardly any rare situation reads as clearly different, and where there
  // are enough separate periods most read as about the same.
  const cells = rareOnWalk(300).flatMap(e => H.map(h => e.cells[h]));
  const verdicts = cells.flatMap(c => [c.ret.verdict, c.dip.verdict]);
  const enough = cells.filter(c => c.periods >= C.eventDefaults.minPeriods).flatMap(c => [c.ret.verdict, c.dip.verdict]);
  assert.ok(verdicts.length >= 160 && enough.length >= 20, verdicts.length + ' verdicts, ' + enough.length + ' with enough periods');
  assert.ok(verdicts.filter(v => v === 'higher' || v === 'lower').length <= verdicts.length * .02, 'hardly any clear difference');
  assert.ok(enough.filter(v => v === 'same').length > enough.length / 2, 'most with enough periods read as about the same');
});

test('the verdicts depend on neither the reference date nor the lookbacks typed on the page', () => {
  // Another close in the same situation, at the same tier, gets the same results.
  let compared = 0;
  for (const ref of [fall, rally]) for (const e of C.events(view, { ref, shifts:100 }).events) {
    const f = C.eventFamilies.find(x => x.key === e.family);
    let other = -1;
    for (let i = 0; i < view.n && other < 0; i++) if (i !== ref && strongest(view, f, i) === e.tier) other = i;
    if (other < 0) continue;
    assert.deepEqual(C.events(view, { ref:other, shifts:100 }).events.find(x => x.key === e.key), e, e.key + ' on ' + view.dates[other]);
    compared++;
  }
  assert.ok(compared >= 2, compared + ' compared');
  const typed = C.frame(data, { peer, params:{ rNDays:7, ddNDays:30, dropsPct:2.5, relNDays:10, maNDays:35 } });
  assert.deepEqual(C.events(typed, { ref:fall, shifts:100 }), C.events(view, { ref:fall, shifts:100 }));
});

test('a situation whose VIX or other-index reading is unknown on the reference date is listed apart', () => {
  const reads = ids => C.eventFamilies.filter(f => ids.some(id => id in C.eventOf(f.key, f.tiers[0]).conditions)).map(f => f.key);
  const vixFamilies = reads(['vix', 'vix1', 'vix5', 'vixdd']), peerFamilies = reads(['relN']);
  const bare = C.events(C.frame(C.compute(series)), { ref:fall, shifts:20 });
  assert.deepEqual(bare.unknown, [...vixFamilies.map(family => ({ family, source:'vix' })), ...peerFamilies.map(family => ({ family, source:'peer' }))]
    .sort((x, y) => C.eventFamilies.findIndex(f => f.key === x.family) - C.eventFamilies.findIndex(f => f.key === y.family)));
  assert.ok([...bare.tracked, ...bare.events, ...bare.common].every(e => !vixFamilies.includes(e.family) && !peerFamilies.includes(e.family)));
  // VIX missing on the reference date alone.
  const gap = vixOf(series).filter(([date]) => date !== series[fall][0]), holed = C.events(C.frame(C.compute(series, { vix:gap }), { peer }), { ref:fall, shifts:20 });
  assert.deepEqual(holed.unknown.map(u => u.source), vixFamilies.map(() => 'vix'));
  assert.deepEqual(C.events(view, { ref:fall, shifts:20 }).unknown, []);
});

test('the run goes in steps that report how far it has got, and gives the same result as one call', () => {
  const run = C.eventsRun(C.frame(data, { peer }), { ref:rally, shifts:100 }), seen = [];
  let step;
  do { step = run.next(); if (!step.done) seen.push({ ...step.value }); } while (!step.done);
  const s = step.value, judged = s.tracked.length + s.events.length;
  assert.ok(s.events.length >= 2 && s.common.length >= 2, 'rare and common situations on ' + s.date);
  assert.ok(seen.length >= judged * H.length + s.common.length, 'a step for each judged situation and horizon, and for each common one');
  assert.equal(seen.at(-1).total, (judged + s.common.length) * H.length);
  assert.ok(seen.every((p, k) => p.done <= p.total && (!k || p.done >= seen[k - 1].done)), 'it only moves forward');
  assert.equal(seen.at(-1).done, seen.at(-1).total);
  assert.deepEqual(s, C.events(view, { ref:rally, shifts:100 }));
  assert.throws(() => C.events(view, { horizons:[7] }), /未知的后续期限/);
  assert.throws(() => C.events(view, { era:'1990s' }), /未知的历史范围/);
  assert.throws(() => C.events(view, { shifts:0 }), /平移次数/);
});

test('a close under its 200-day line is followed every day it stays there, by depth and by whether the line rises', () => {
  const line = frameAt(view, { maNDays:200 }).values;
  const band = gap => [20, 10, 5, 3].find(t => -gap >= t - 1e-9) ?? 0;
  let under = 0, deep = 0;
  const seen = new Set();
  for (let ref = 250; ref <= view.last; ref += 4) {
    const s = C.events(view, { ref, shifts:1, horizons:[5] }), zone = [...s.tracked, ...s.events, ...s.common].filter(e => e.family.startsWith('below200'));
    if (!(line.runN[ref] <= -1)) { assert.deepEqual(zone, [], 'nothing on ' + view.dates[ref]); continue; }
    under++;
    assert.equal(zone.length, 1, view.dates[ref]);
    const e = zone[0], k = -line.runN[ref];
    assert.ok(s.tracked.includes(e), 'followed however common');
    assert.equal(e.key, (line.maSlope[ref] >= 0 ? 'below200Up' : 'below200Down') + ':' + band(line.maN[ref]), view.dates[ref]);
    // The stay it follows: the close that went under the line, the sessions since, and the gap now and at its deepest.
    assert.deepEqual(e.stay, { date:view.dates[ref - k + 1], days:k, gap:line.maN[ref], deepest:Math.min(...line.maN.slice(ref - k + 1, ref + 1)) });
    assert.ok(line.runN[ref - k] >= 0, 'the session before was not under the line');
    if (e.stay.deepest < e.stay.gap) deep++;
    seen.add(e.family);
  }
  assert.ok(under >= 60 && deep >= 20 && seen.size === 2, under + ' closes under the line, ' + deep + ' past their deepest, ' + [...seen]);
  // Closes on a flat line are not under it; the first close below starts the stay, and the line it pulls down is falling.
  const flat = sessions([...Array(260).fill(100), ...Array(5).fill(90)]), fv = C.frame(C.compute(flat, { vix:vixOf(flat) }));
  const zoneOn = ref => C.events(fv, { ref, shifts:1, horizons:[5] }).tracked.filter(e => e.family.startsWith('below200')).map(e => [e.key, e.stay.days, e.stay.date]);
  assert.deepEqual(zoneOn(259), []);
  assert.deepEqual(zoneOn(260), [['below200Down:5', 1, flat[260][0]]]);
  assert.deepEqual(zoneOn(fv.last), [['below200Down:5', 5, flat[260][0]]]);
});

test('a drop not yet won back is followed every day when one-day falls of its size are rare, and only judged by rarity when they are not', () => {
  // Wider daily swings, so a 3% fall is routine and only larger ones are rare.
  const rows = sessions(walk(2600, 21, { vol:.02 })), wide = C.frame(C.compute(rows, { vix:vixOf(rows) }));
  const universe = countedDays(wide, 'all', 1), shareOf = e => universe.filter(d => meets(wide, e, d) === true).length / universe.length;
  const drop = [3, 4, 5, 7, 10].find(t => shareOf(C.eventOf('down1', t)) < .01);
  assert.ok(drop >= 4, 'falls of 3% are routine here');
  let followed = 0, judged = 0;
  for (let ref = 300; ref <= wide.last; ref += 3) {
    const s = C.events(wide, { ref, shifts:1, horizons:[5] });
    assert.equal(s.track.drop, drop);
    for (const e of [...s.tracked, ...s.events, ...s.common].filter(x => x.family.startsWith('open'))) {
      if (e.tier >= drop) { assert.ok(s.tracked.includes(e), e.key + ' on ' + wide.dates[ref]); followed++; }
      else { assert.ok(!s.tracked.includes(e) && s.events.includes(e) === e.share < .01, e.key + ' on ' + wide.dates[ref]); judged++; }
    }
  }
  assert.ok(followed >= 20 && judged >= 20, followed + ' followed, ' + judged + ' judged by rarity');
});
