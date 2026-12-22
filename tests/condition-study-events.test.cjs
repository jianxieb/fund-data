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
// The families followed every day, compared with the days around the reference close's own readings.
const followedFamilies = new Set(C.eventFamilies.filter(f => f.stage).map(f => f.key));
// The range the card sets around a positive reading: 0.6 to 1.5 times it, widened to whole numbers, inside [min, max].
const around = (v, min, max = Infinity) => {
  const lo = Math.max(min, Math.floor(.6 * v + 1e-9));
  return { lo, hi:Math.min(max, Math.max(lo + 1, Math.ceil(1.5 * v - 1e-9))) };
};
// The share of a drop won back, ranged by the part still to win back (100 less the share).
const shareRange = share => { const left = around(100 - share, 0); return { lo:100 - left.hi, hi:left.lo ? 100 - left.lo : null }; };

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
// The samples of a situation, found one by one: a day less than `gap` sessions after a sample's first day belongs to it.
function samplesOf(frame, era, gap, holds) {
  const samples = [];
  for (let i = 0; i < frame.n; i++) {
    if (dotcom(frame.dates[i]) && era === 'exclude_dotcom') continue;
    if ((frame.obs && frame.obs.status[i] !== 1) || holds(i) !== true) continue;
    if (samples.length && i - samples.at(-1)[0] < gap) samples.at(-1).push(i); else samples.push([i]);
  }
  return samples;
}
// Every rare situation of the plain walk, from closes three sessions apart, each once; each day counts on its own unless
// a gap is given.
function rareOnWalk(shifts, gap = 1) {
  const seen = new Map();
  for (let ref = 300; ref <= view.last; ref += 3) for (const e of C.events(view, { ref, shifts, gap }).events) if (!seen.has(e.key)) seen.set(e.key, e);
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
  // 5%; and a fall of 7%, or two of them, still followed while a later fall of 5% is followed at the milder tier.
  assert.deepEqual([...followedFamilies], ['zone', 'ddZone', 'vixZone', 'rsiZone', 'open', 'pair']);
  assert.equal(C.eventFamilies.length, 60);
  const apart = new Set(['drawdown', 'vixSpike', 'quickRecovery', 'open', 'pair']);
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
  // The followed families are checked on their own below.
  const plain = s => met(s).filter(key => !followedFamilies.has(key.split(':')[0]));
  for (const ref of refs) {
    const s = C.events(view, { ref, shifts:50 });
    const expected = C.eventFamilies.filter(f => !f.stage).map(f => { const t = strongest(view, f, ref); return t === undefined ? null : f.key + ':' + t; }).filter(Boolean);
    assert.deepEqual(plain(s), expected, view.dates[ref]);
    // The ordinary close may meet none of them.
    if (ref === fall || ref === rally) assert.ok(expected.length >= 1, 'a situation on ' + view.dates[ref]);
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
    // Followed every day, however common: a close under the 200-day line, 10% or more below the 252-day high, with VIX at
    // 22 or above or a 14-day RSI at 30 or below, and a drop not yet won back, or two of them, of a size whose one-day falls
    // are themselves rare. Their narrow ranges are never listed as rare.
    const drop = [3, 4, 5, 7, 10].find(t => shareOf(C.eventOf('down1', t)) < .01) ?? null;
    const follows = e => followedFamilies.has(e.family);
    for (const ref of [fall, rally, 1777, source.last]) {
      const s = C.events(source, { ref, era, shifts:20 });
      assert.deepEqual([s.rare, s.universe, s.track], [.01, universe.length, { line:200, dip:10, vix:22, rsi:30, drop }]);
      for (const e of [...s.tracked, ...s.events, ...s.common]) {
        const days = universe.filter(d => meets(source, e, d) === true).length;
        assert.deepEqual([e.days, close(e.share, days / universe.length)], [days, true], e.key + ' ' + era);
        assert.equal(s.tracked.includes(e), follows(e), e.key + ' on ' + source.dates[ref]);
        assert.equal(s.events.includes(e), !follows(e) && days / universe.length < .01, e.key + ' on ' + source.dates[ref] + ', ' + days + ' days');
        if (['open', 'pair'].includes(e.family)) assert.ok(drop !== null && e.tier >= drop, e.key + ' is of a followed size');
      }
      // How rare a situation is does not depend on how nearby days are sampled.
      const daily = C.events(source, { ref, era, shifts:20, gap:1 }), sizes = x => [...x.tracked, ...x.events, ...x.common].map(e => [e.key, e.days, e.share]);
      assert.deepEqual([daily.gap, s.gap, sizes(daily)], [1, 21, sizes(s)]);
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
  for (const h of H) assert.deepEqual(first.cells[h], { n:0, days:0, periods:0, upPct:null, median:null, low:null, ret:{ verdict:'unclear' }, dip:{ verdict:'unclear' } });
});

test('each situation gives the numbers the page gives once it is applied, whether nearby days merge or each counts, for every history range, observation period and horizon', () => {
  // The card follows the page's horizons, the one- to four-day ones included.
  const HS = [1, 2, 3, 4, ...H];
  let merged = 0;
  for (const [source, era, wait] of [[view, 'all', 0], [earlyView, 'exclude_dotcom', 0], [frameAt(view, {}, 2), 'all', 2]]) for (const gap of [1, 5, 21, 252]) {
    const ref = Math.min(fall, source.last), s = C.events(source, { ref, gap, era, shifts:20, horizons:HS });
    assert.deepEqual([s.horizons, s.gap], [HS, gap]);
    assert.ok(s.events.length && s.tracked.length, era + ' ' + wait);
    for (const e of [...s.tracked, ...s.events]) {
      const frame = frameAt(source, e.params, wait);
      assert.deepEqual(Object.keys(e.cells).map(Number), HS);
      for (const h of HS) {
        const study = C.study(frame, { conditions:e.conditions, gap, era, horizons:[h], ref }), sum = study.summary[h], cell = e.cells[h];
        assert.deepEqual([cell.n, close(cell.upPct, sum.upPct), close(cell.median, sum.median), close(cell.low, sum.low.median)], [sum.n, true, true, true],
          [e.key, h, era, wait, gap].join(' '));
        const done = study.episodes.filter(x => x.outcomes[h].status === 'complete');
        assert.equal(cell.days, done.reduce((days, x) => days + 1 + x.merged.length, 0), e.key + ' ' + h + ' ' + gap);
        if (gap === 1) assert.equal(cell.days, cell.n); else if (cell.days > cell.n) merged++;
        // Separate periods: each starts h sessions or more after the one before.
        const starts = done.map(x => x.index).sort((a, b) => a - b);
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
  assert.ok(merged >= 20, merged + ' cells with merged days');
});

test('a verdict comes from shifting the samples elsewhere in the history, as an independent count finds', () => {
  const shifts = 200, o = { ...C.eventDefaults, shifts };
  for (const gap of [1, 21]) {
    let judged = 0, few = 0;
    for (const e of rareOnWalk(shifts, gap)) for (const h of [5, 63]) {
      const days = countedDays(view, 'all', h), list = [], starts = new Set(samplesOf(view, 'all', gap, i => meets(view, e, i)).map(x => x[0]));
      days.forEach((d, q) => { if (starts.has(d)) list.push(q); });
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
        const away = Math.min(504, Math.floor(L / 4)), far = [];
        for (let j = 0; j < shifts; j++) {
          const k = away + Math.floor(j * (L - 2 * away) / (shifts - 1));
          far.push(Math.abs(median(list.map(q => values[(q + k) % L])) - center));
        }
        const p = (far.filter(x => x >= Math.abs(d) - 1e-9).length + 1) / (shifts + 1);
        const verdict = p < o.alpha ? (d > 0 ? 'higher' : 'lower') : Math.abs(d) <= o.margin * spread ? 'same' : 'unclear';
        assert.deepEqual([close(got.p, p), got.verdict], [true, verdict], e.key + ' ' + h + ' ' + kind);
        judged++;
      }
    }
    assert.ok(judged >= 8 && few >= 8, judged + ' judged, ' + few + ' with too few periods, gap ' + gap);
  }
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
  assert.throws(() => C.events(view, { gap:7 }), /未知的样本间隔/);
});

test('a close under its 200-day line is followed every day it stays there, beside days as far under a line moving the same way', () => {
  const line = frameAt(view, { maNDays:200 }).values;
  let under = 0, deep = 0, falling = 0;
  for (let ref = 250; ref <= view.last; ref += 4) {
    const s = C.events(view, { ref, shifts:1, horizons:[5] }), zone = [...s.tracked, ...s.events, ...s.common].filter(e => e.family === 'zone');
    if (!(line.runN[ref] <= -1)) { assert.deepEqual(zone, [], 'nothing on ' + view.dates[ref]); continue; }
    under++;
    assert.equal(zone.length, 1, view.dates[ref]);
    const e = zone[0], k = -line.runN[ref];
    assert.ok(s.tracked.includes(e), 'followed however common');
    // From 0.6 to 1.5 times as far under the line, widened to whole percents, with the line rising (flat counts) or falling
    // as it is on the day.
    const depth = around(-line.maN[ref], 0), slope = line.maSlope[ref] >= 0 ? { lo:0, hi:null } : { lo:null, hi:0 };
    const ranges = { maN:{ lo:-depth.hi, hi:-depth.lo + 0 }, maSlope:slope };
    assert.deepEqual([e.key, e.tier, e.params, e.conditions], ['zone:200@maN=' + C.formatRange(ranges.maN) + ',maSlope=' + C.formatRange(slope), 200, { maNDays:200 },
      { runN:{ lo:null, hi:-1 }, ...ranges }], view.dates[ref]);
    assert.equal(meets(view, e, ref), true, 'the close is inside its own ranges');
    // The stay it follows: the close that went under the line, the sessions since, and the gap now and at its deepest.
    assert.deepEqual(e.stay, { date:view.dates[ref - k + 1], days:k, gap:line.maN[ref], deepest:Math.min(...line.maN.slice(ref - k + 1, ref + 1)) });
    assert.ok(line.runN[ref - k] >= 0, 'the session before was not under the line');
    if (e.stay.deepest < e.stay.gap) deep++;
    if (slope.hi === 0) falling++;
  }
  assert.ok(under >= 60 && deep >= 20 && falling >= 10, under + ' closes under the line, ' + deep + ' past their deepest, ' + falling + ' under a falling line');
  // Closes on a flat line are not under it; the first close below starts the stay, and the line it pulls down is falling.
  // A close 9.95% under the line is set beside days 5% to 15% under a falling one.
  const flat = sessions([...Array(260).fill(100), ...Array(5).fill(90)]), fv = C.frame(C.compute(flat, { vix:vixOf(flat) }));
  const zoneOn = ref => C.events(fv, { ref, shifts:1, horizons:[5] }).tracked.filter(e => e.family === 'zone').map(e => [e.key, e.stay.days, e.stay.date]);
  assert.deepEqual(zoneOn(259), []);
  assert.deepEqual(zoneOn(260), [['zone:200@maN=-15~-5,maSlope=~0', 1, flat[260][0]]]);
  assert.deepEqual(zoneOn(fv.last), [['zone:200@maN=-15~-5,maSlope=~0', 5, flat[260][0]]]);
});

test('10% or more under the 252-day high, VIX at 22 or above and a 14-day RSI at 30 or below are followed every day, beside days as far from where each starts', () => {
  const v = view.values, c = view.closes;
  // Each level read as a distance, never past where it is listed from: the fall itself, from 10%; VIX above 20, from 2
  // (VIX 22); the RSI below 50, from 20 (RSI 30) to 50 (RSI 0).
  const levels = {
    ddZone:{ tier:10, applies:at => v.dd252[at] >= 10, ranges:at => ({ dd252:around(v.dd252[at], 10, 100) }) },
    vixZone:{ tier:22, applies:at => v.vix[at] >= 22, ranges:at => { const r = around(v.vix[at] - 20, 2); return { vix:{ lo:20 + r.lo, hi:20 + r.hi } }; } },
    rsiZone:{ tier:30, applies:at => v.rsi14[at] <= 30, ranges:at => { const r = around(50 - v.rsi14[at], 20, 50); return { rsi14:{ lo:50 - r.hi, hi:50 - r.lo } }; } },
  };
  // The spell each one follows, found again from the closes and readings: the 252-day high close (ties keep the latest) and
  // the deepest close below it since, or the run of sessions at the level up to this close and its extreme.
  const run = (reading, at, inside) => { let first = at; while (first > 0 && inside(reading[first - 1])) first--; return first; };
  const spells = {
    ddZone:at => {
      let high = at - 251;
      for (let j = at - 250; j <= at; j++) if (c[j] >= c[high]) high = j;
      return { date:view.dates[high], days:at - high, value:(1 - c[at] / c[high]) * 100, extreme:Math.max(...c.slice(high + 1, at + 1).map(x => (1 - x / c[high]) * 100)) };
    },
    vixZone:at => { const first = run(v.vix, at, x => x >= 22); return { date:view.dates[first], days:at - first + 1, value:v.vix[at], extreme:Math.max(...v.vix.slice(first, at + 1)) }; },
    rsiZone:at => { const first = run(v.rsi14, at, x => x <= 30); return { date:view.dates[first], days:at - first + 1, value:v.rsi14[at], extreme:Math.min(...v.rsi14.slice(first, at + 1)) }; },
  };
  const seen = { ddZone:0, vixZone:0, rsiZone:0 }, past = { ddZone:0, vixZone:0, rsiZone:0 }, first = { vixZone:0, rsiZone:0 };
  for (let ref = 300; ref <= view.last; ref += 4) {
    const s = C.events(view, { ref, shifts:1, horizons:[5] }), all = [...s.tracked, ...s.events, ...s.common];
    for (const [family, level] of Object.entries(levels)) {
      const found = all.filter(e => e.family === family);
      if (!level.applies(ref)) { assert.deepEqual(found, [], family + ' on ' + view.dates[ref]); continue; }
      assert.equal(found.length, 1, family + ' on ' + view.dates[ref]);
      const e = found[0], ranges = level.ranges(ref), [id] = Object.keys(ranges);
      assert.ok(s.tracked.includes(e), 'followed however common');
      assert.deepEqual([e.key, e.tier, e.params, e.conditions], [family + ':' + level.tier + '@' + id + '=' + C.formatRange(ranges[id]), level.tier, {}, ranges], view.dates[ref]);
      assert.equal(meets(view, e, ref), true, 'the close is inside its own range');
      const spell = spells[family](ref);
      assert.deepEqual([e.spell.date, e.spell.days], [spell.date, spell.days], family + ' on ' + view.dates[ref]);
      assert.ok(close(e.spell.value, spell.value) && close(e.spell.extreme, spell.extreme), family + ' on ' + view.dates[ref]);
      seen[family]++;
      if (spell.extreme !== spell.value) past[family]++;
      if (family !== 'ddZone' && spell.days === 1) first[family]++;
    }
    // The other followed families say nothing of a spell.
    for (const e of s.tracked) if (!(e.family in levels)) assert.equal(e.spell, null, e.key);
  }
  assert.ok(seen.ddZone >= 40 && seen.vixZone >= 40 && seen.rsiZone >= 3, JSON.stringify(seen));
  assert.ok(past.ddZone >= 10 && past.vixZone >= 10 && first.vixZone >= 3, JSON.stringify([past, first]));
  // By hand: a close 13.86% under a flat high is set beside days 10% to 21% under theirs; VIX first at 30 beside days at 26
  // to 35 (6 to 15 above 20), back at 25 the next day beside days at 23 to 28, then at 22.5 beside days at 22 to 24, not 21
  // to 24; at 21.9 it is not followed. With no gain in 14 days the RSI is 0, 50 below its middle: days 30 to 50 below, an
  // RSI of 0 to 20.
  const flat = sessions([...Array(260).fill(100), ...Array(4).fill(86.14)]);
  const quiet = flat.map(([date], i) => [date, [30, 25, 22.5, 21.9][i - 260] ?? 15]), fv = C.frame(C.compute(flat, { vix:quiet }));
  const on = ref => C.events(fv, { ref, shifts:1, horizons:[5] }).tracked.filter(e => e.family in levels).map(e => [e.key, e.spell]);
  const high = { date:flat[259][0], days:1, value:13.86, extreme:13.86 }, rounded = list => list.map(([k, sp]) => [k, Object.fromEntries(Object.entries(sp).map(([x, y]) => [x, typeof y === 'number' ? Number(y.toFixed(6)) : y]))]);
  const oversold = { date:flat[260][0], days:1, value:0, extreme:0 };
  assert.deepEqual(rounded(on(260)), [['ddZone:10@dd252=10~21', high], ['vixZone:22@vix=26~35', { date:flat[260][0], days:1, value:30, extreme:30 }],
    ['rsiZone:30@rsi14=0~20', oversold]]);
  assert.deepEqual(rounded(on(261)), [['ddZone:10@dd252=10~21', { ...high, days:2 }], ['vixZone:22@vix=23~28', { date:flat[260][0], days:2, value:25, extreme:30 }],
    ['rsiZone:30@rsi14=0~20', { ...oversold, days:2 }]]);
  assert.deepEqual(rounded(on(262)), [['ddZone:10@dd252=10~21', { ...high, days:3 }], ['vixZone:22@vix=22~24', { date:flat[260][0], days:3, value:22.5, extreme:30 }],
    ['rsiZone:30@rsi14=0~20', { ...oversold, days:3 }]]);
  assert.deepEqual(on(263).map(([key]) => key), ['ddZone:10@dd252=10~21', 'rsiZone:30@rsi14=0~20']);
});

test('a drop not yet won back is followed every day when one-day falls of its size are rare, beside days as long after such a drop with as much to win back', () => {
  // Wider daily swings, so a 3% fall is routine and only larger ones are rare.
  const rows = sessions(walk(2600, 21, { vol:.02 })), wide = C.frame(C.compute(rows, { vix:vixOf(rows) }));
  const universe = countedDays(wide, 'all', 1), shareOf = e => universe.filter(d => meets(wide, e, d) === true).length / universe.length;
  const drop = [3, 4, 5, 7, 10].find(t => shareOf(C.eventOf('down1', t)) < .01);
  assert.ok(drop >= 4, 'falls of 3% are routine here');
  let followed = 0;
  for (let ref = 300; ref <= wide.last; ref += 3) {
    const s = C.events(wide, { ref, shifts:1, horizons:[5] }), open = [...s.tracked, ...s.events, ...s.common].filter(x => x.family === 'open');
    assert.equal(s.track.drop, drop);
    // Each drop not yet won back of a followed size, once, oldest first, at the smallest followed size at which it is the
    // drop followed, so it is set beside the most days; a smaller drop is not listed.
    const expected = new Map();
    for (const t of [3, 4, 5, 7, 10].filter(t => t >= drop)) {
      const v = frameAt(wide, { dropsPct:t }).values, age = v.sinceOpen[ref];
      if (!(age >= 1) || expected.has(ref - age)) continue;
      expected.set(ref - age, [t, { sinceOpen:around(age, 1, 252), openRecovery:shareRange(v.openRecovery[ref]) }]);
    }
    const drops = [...expected.keys()].sort((x, y) => x - y);
    assert.deepEqual(open.map(e => [e.tier, e.conditions]), drops.map(j => expected.get(j)), wide.dates[ref]);
    for (const e of open) {
      const at = drops[open.indexOf(e)];
      assert.ok(s.tracked.includes(e), e.key + ' on ' + wide.dates[ref]);
      assert.equal(e.key, 'open:' + e.tier + '@sinceOpen=' + C.formatRange(e.conditions.sinceOpen) + ',openRecovery=' + C.formatRange(e.conditions.openRecovery));
      assert.equal(meets(wide, e, ref), true, 'the close is inside its own ranges');
      assert.equal(e.fall.date, wide.dates[at]);
      followed++;
    }
  }
  assert.ok(followed >= 20, followed + ' followed');
  // Day 20 after a drop of 6% with a sixth of it won back: days 12 to 30, with from −25% to 50% won back. On these flat
  // closes a one-day fall of 3% is already rare, so 3% is the smallest size followed.
  const closes = [...Array(300).fill(100), 94, ...Array(20).fill(95)], one = sessions(closes), ov = C.frame(C.compute(one, { vix:vixOf(one) }));
  const solo = C.events(ov, { ref:ov.last, shifts:1, horizons:[5] }), e = solo.tracked.find(x => x.family === 'open');
  assert.deepEqual([solo.track.drop, e.key, e.fall.date], [3, 'open:3@sinceOpen=12~30,openRecovery=-25~50', one[300][0]]);
  // A fall of 8%, then one of 5.6% thirty sessions later, neither won back: both are followed, the first at 7%, the
  // smallest size at which the later one does not take its place.
  const both = [...Array(300).fill(100), 92, ...Array(29).fill(95), 89.7, ...Array(5).fill(90)], bv = C.frame(C.compute(sessions(both)));
  assert.deepEqual(C.events(bv, { ref:bv.last, shifts:1, horizons:[5] }).tracked.filter(x => x.family === 'open').map(x => [x.key, x.fall.date]),
    [['open:7@sinceOpen=21~53,openRecovery=-88~25', bv.dates[300]], ['open:3@sinceOpen=3~8,openRecovery=-42~44', bv.dates[330]]]);
});

test('two big drops at most 21 sessions apart are followed from the second until both are won back, beside days as long after such a pair', () => {
  // Falls of about 6% planted in pairs 10, 1 and 15 sessions apart, and two 31 sessions apart that are not a pair.
  const planted = new Map([[500, -.062], [510, -.062], [1200, -.073], [1201, -.073], [1900, -.057], [1915, -.057], [2300, -.062], [2331, -.062]]);
  const rows = sessions(walk(2600, 21, { vol:.02, move:(i, step) => planted.get(i) ?? step })), wide = C.frame(C.compute(rows, { vix:vixOf(rows) })), c = wide.closes;
  const drop = C.events(wide, { ref:wide.last, shifts:1, horizons:[5] }).track.drop;
  assert.ok(drop >= 4 && drop <= 5, 'falls of 6% are followed');
  let followed = 0;
  const seconds = new Set();
  for (let ref = 300; ref <= wide.last; ref++) {
    const s = C.events(wide, { ref, shifts:1, horizons:[5] }), pairs = [...s.tracked, ...s.events, ...s.common].filter(x => x.family === 'pair');
    // Each such pair of a followed size, once, oldest first, at the smallest followed size at which it is the pair followed.
    const expected = new Map();
    for (const t of [3, 4, 5, 7, 10].filter(t => t >= drop)) {
      const age = frameAt(wide, { dropsPct:t }).values.pairAge[ref];
      if (!(age >= 1) || expected.has(ref - age)) continue;
      // The drop before the second, found again from the closes.
      let first = ref - age - 1;
      while (!C.isDrop(c[first - 1], c[first], t)) first--;
      expected.set(ref - age, [t, { pairAge:around(age, 1, 252) }, { first:wide.dates[first], second:wide.dates[ref - age] }]);
    }
    assert.deepEqual(pairs.map(e => [e.tier, e.conditions, { first:e.pair.first.date, second:e.pair.second.date }]),
      [...expected.keys()].sort((x, y) => x - y).map(j => expected.get(j)), wide.dates[ref]);
    for (const e of pairs) {
      assert.ok(s.tracked.includes(e) && meets(wide, e, ref) === true, e.key + ' on ' + wide.dates[ref]);
      assert.equal(e.key, 'pair:' + e.tier + '@pairAge=' + C.formatRange(e.conditions.pairAge));
      seconds.add(e.pair.second.date);
      for (const d of [e.pair.first, e.pair.second]) {
        const j = wide.dates.indexOf(d.date);
        assert.ok(Math.abs(d.move - (c[j] / c[j - 1] - 1) * 100) < 1e-9 && d.move < -e.tier, d.date);
      }
      followed++;
    }
  }
  assert.ok(followed >= 20, followed + ' followed');
  for (const i of [510, 1201, 1915]) assert.ok(seconds.has(wide.dates[i]), 'the planted pair ending ' + wide.dates[i]);
  assert.ok(!seconds.has(wide.dates[2331]), 'two falls 31 sessions apart are not a pair');
  // The same two falls ten sessions apart: both are followed, and so is the pair, from the second. The close is also 10%
  // under its 252-day high (10% to 15%) and its 14-day RSI near 17 (33 below 50: 20 to 50 below, so 0 to 30).
  const near = [...Array(300).fill(100), 92, ...Array(9).fill(95), 89.7, ...Array(5).fill(90)], nv = C.frame(C.compute(sessions(near)));
  const s = C.events(nv, { ref:nv.last, shifts:1, horizons:[5] }), pair = s.tracked.find(x => x.family === 'pair');
  assert.deepEqual(s.tracked.map(x => x.key), ['zone:200@maN=-15~-5,maSlope=~0', 'ddZone:10@dd252=10~15', 'rsiZone:30@rsi14=0~30',
    'open:7@sinceOpen=9~23,openRecovery=-88~25', 'open:3@sinceOpen=3~8,openRecovery=-42~44', 'pair:3@pairAge=3~8']);
  assert.ok(Math.abs(nv.values.rsi14[nv.last] - 16.98) < .01, 'RSI ' + nv.values.rsi14[nv.last]);
  assert.deepEqual([pair.pair.first.date, pair.pair.second.date], [nv.dates[300], nv.dates[310]]);
  // Back at 100, the close before the first fall, both are won back and nothing is followed.
  const back = C.frame(C.compute(sessions([...near, 100])));
  assert.deepEqual(C.events(back, { ref:back.last, shifts:1, horizons:[5] }).tracked.map(x => x.family), []);
});
