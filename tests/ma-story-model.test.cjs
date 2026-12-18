const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../assets/ma-story-model.js');
const D = require('../assets/ma-study-model.js');

// Weekday sessions with a seeded random walk: long enough for both averages and for many crossings of each.
function walk(length = 2600, seed = 7, start = '2000-01-03') {
  let x = seed;
  const rand = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
  const day = new Date(start + 'T00:00:00Z');
  let close = 1000;
  const series = [], highs = [];
  for (let i = 0; i < length; i++) {
    while ([0, 6].includes(day.getUTCDay())) day.setUTCDate(day.getUTCDate() + 1);
    close *= 1 + (rand() - 0.49) * 0.03;
    const date = day.toISOString().slice(0, 10);
    series.push([date, close]);
    highs.push([date, close * (1 + rand() * 0.012)]);
    day.setUTCDate(day.getUTCDate() + 1);
  }
  return { series, highs };
}

test('crossings fall on the same days as in the moving-average crossover study', () => {
  const { series, highs } = walk();
  const F = S.prepare(series, highs);
  for (const period of [200, 250]) {
    const ma = D.study(series, { period, direction:'both' });
    const days = F.dates.filter((_, i) => F.cross[period][i]);
    assert.deepEqual(days, ma.events.map(e => e.date).reverse(), period + ' 日均线的穿越日不一致');
    for (const e of ma.events) assert.equal(F.cross[period][F.dates.indexOf(e.date)], e.direction);
    assert.ok(Math.abs(F.ma[period].at(-1) - ma.current.ma) < 1e-9);
  }
});

test('each step moves on at the first child event, and the shares add up', () => {
  const { series, highs } = walk();
  const result = S.study(series, highs), F = result.frame;
  for (const line of result.storylines) {
    assert.ok(line.stories.length > 5, line.id + ' 需要足够的样本');
    for (const node of line.nodes.values()) {
      const kids = node.children;
      if (kids.length) assert.equal(kids.reduce((sum, child) => sum + child.stats.n, 0), node.stats.moved, node.id);
      for (const record of node.records) {
        if (record.status !== 'moved') continue;
        const at = record.story.steps.find(step => step.node === record.next && step.at >= record.at).at;
        // No child event (in the listed order) happened before the one taken.
        for (let t = record.at; t < (record.next.isElse ? at + 1 : at); t++) {
          for (const child of kids) {
            if (child.isElse || (t === record.at && !child.sameDay)) continue;
            assert.ok(!S.events[child.event](F, t), line.id + ' ' + node.id + ' 在 ' + F.dates[t] + ' 已先发生 ' + child.id);
          }
        }
        if (record.next.isElse) assert.equal(at, record.at + node.within);
        else {
          assert.ok(S.events[record.next.event](F, at));
          assert.ok(at - record.at <= node.within);
          assert.ok(at > record.at || record.next.sameDay);
        }
      }
    }
  }
});

test('later prices never change an earlier step', () => {
  const { series, highs } = walk();
  const full = S.study(series, highs), cut = 1900, part = S.study(series.slice(0, cut), highs.slice(0, cut));
  const dates = result => result.storylines.map(line => line.stories.map(story => story.steps.map(step => step.node.id + '@' + result.frame.dates[step.at])));
  const before = dates(part), after = dates(full);
  before.forEach((stories, k) => stories.forEach((steps, j) => {
    // Every step seen with less data is also in the full history, in the same place.
    assert.deepEqual(after[k][j].slice(0, steps.length), steps);
  }));
  // A story that has not resolved by the last day is open, not counted in any branch.
  const open = part.storylines.flatMap(line => line.stories.filter(story => story.open));
  assert.ok(open.length > 0);
  for (const story of open) assert.ok(story.open.at <= cut - 1);
});

test('a touch needs the intraday high; without highs only the close can reach the line', () => {
  const { series, highs } = walk();
  const withHighs = S.prepare(series, highs), closesOnly = S.prepare(series, null);
  assert.equal(closesOnly.highMissing, series.length);
  assert.equal(withHighs.highMissing, 0);
  let extra = 0;
  for (let i = 0; i < series.length; i++) {
    if (closesOnly.touch[i]) assert.ok(withHighs.touch[i]);
    if (withHighs.touch[i] && !closesOnly.touch[i]) extra++;
    if (closesOnly.touch[i]) assert.ok(closesOnly.closes[i] >= closesOnly.ma[200][i]);
    // A rejection is a fresh touch that closes below the line.
    if (S.events.reject200(withHighs, i)) {
      assert.ok(withHighs.high[i] >= withHighs.ma[200][i] && withHighs.closes[i] < withHighs.ma[200][i]);
      assert.ok(withHighs.high[i - 1] < withHighs.ma[200][i - 1]);
    }
  }
  assert.ok(extra > 0);
  // A high below the close is inconsistent and counts as missing.
  const bad = highs.map(([d, h], i) => [d, i === 300 ? series[300][1] * 0.9 : h]);
  assert.equal(S.prepare(series, bad).highMissing, 1);
});

test('a long gap starts over: no step or result spans it', () => {
  const { series, highs } = walk(2600);
  const shifted = series.map(([date, close], i) => {
    if (i < 1300) return [date, close];
    const d = new Date(date + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 40);
    return [d.toISOString().slice(0, 10), close];
  });
  const result = S.study(shifted, null), F = result.frame;
  assert.equal(F.seg[1299], 0); assert.equal(F.seg[1300], 1);
  for (let i = 1300; i < 1300 + 199; i++) assert.equal(F.ma[200][i], null);
  for (const line of result.storylines) for (const story of line.stories) {
    for (const step of story.steps) assert.equal(F.seg[step.at], F.seg[story.start]);
    for (const step of story.steps) for (const record of step.node.records.filter(r => r.story === story))
      for (const h of S.horizons) if (record.outcomes[h].status === 'complete') assert.equal(F.seg[record.at + h], F.seg[record.at]);
  }
  assert.ok(result.storylines.some(line => line.stories.some(story => story.gap)));
});

test('starting-day readings group the first branch, and today is placed in its group', () => {
  const { series, highs } = walk();
  const result = S.study(series, highs), F = result.frame;
  for (const line of result.storylines) {
    const spec = S.storylines.find(s => s.id === line.id);
    line.features.forEach((feature, k) => {
      const counted = feature.rows.reduce((sum, row) => sum + row.n, 0);
      const moved = line.root.records.filter(r => r.status === 'moved' && spec.features[k].value(F, r.at) !== null && feature.rows.some(row => spec.features[k].value(F, r.at) >= row.lo && spec.features[k].value(F, r.at) < row.hi)).length;
      assert.equal(counted, moved, line.id + ' ' + feature.id);
      for (const row of feature.rows) if (row.n) {
        const total = Object.values(row.shares).reduce((a, b) => a + b, 0);
        assert.ok(Math.abs(total - 100) < 1e-9);
      }
    });
    // The stay before a crossing is the run on the other side that ended the day before.
    const stay = spec.features.find(f => f.id === 'stay');
    for (const record of line.root.records) {
      const value = stay.value(F, record.at), t = record.at;
      if (value === null) continue;
      const line200 = ['break200', 'retest200', 'second200'].includes(line.id) ? 200 : 250;
      for (let j = t - value; j < t; j++) assert.equal(F.side[line200][j], F.side[line200][t - 1]);
      assert.notEqual(F.side[line200][t - value - 1], F.side[line200][t - 1]);
    }
  }
});

test('the watch names what today needs, by the zone the close is in', () => {
  const { series, highs } = walk();
  const result = S.study(series, highs), c = result.current;
  const byId = Object.fromEntries(result.storylines.map(line => [line.id, line.watch]));
  assert.equal(byId.retest200.eligible, c.dist200 > 0);
  assert.equal(byId.second200.eligible, c.dist200 < 0);
  for (const watch of Object.values(byId)) if (watch.eligible) {
    const ma = watch.line === 200 ? c.ma200 : c.ma250;
    assert.ok(Math.abs(watch.needPct - (ma / c.close - 1) * 100) < 1e-9);
  } else assert.ok(watch.reason);
  assert.ok(['above', 'below', 'under200', 'under250'].includes(c.zone));
});

test('malformed closes are rejected rather than skipped', () => {
  assert.throws(() => S.study([['2024-01-02', 1], ['2024-01-02', 2]]), /日期、顺序或点位/);
  assert.throws(() => S.study([['2024-01-02', -1]]), /日期、顺序或点位/);
  assert.throws(() => S.study('x'), /格式有误/);
});
