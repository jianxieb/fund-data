(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChanghengMAStoryModel = factory();
})(typeof window === 'object' ? window : this, function () {
  'use strict';

  // Storylines around the 200- and 250-day simple moving averages. Each storyline starts at a crossing and branches on
  // which of a few competing events happens first. Every event is fixed by that day's close (and high), so no branch
  // uses prices after the day it is recorded on.
  const horizons = Object.freeze([5, 21, 63, 252]);
  const year = 252;
  const dayMs = 86400000;
  const change = (start, end) => (end / start - 1) * 100;
  const byHorizon = fn => Object.fromEntries(horizons.map(h => [h, fn(h)]));

  function summarize(values) {
    const sorted = values.slice().sort((a, b) => a - b), n = sorted.length;
    return { n, mean:n ? sorted.reduce((a, b) => a + b, 0) / n : null,
      median:n ? (sorted[(n - 1) >> 1] + sorted[n >> 1]) / 2 : null,
      min:n ? sorted[0] : null, max:n ? sorted[n - 1] : null };
  }

  // Closes as in the moving-average crossover study: the same validation, long-gap reset, compensated window sums and
  // equality rule, so a crossing here falls on the same day as there. Highs are optional; a missing or inconsistent
  // high counts as the close (a touch then needs the close itself to reach the line).
  function prepare(series, highs) {
    if (!Array.isArray(series)) throw new Error('指数收盘序列格式有误');
    const n = series.length, dates = [], closes = [], stamps = [], seg = [], segStart = [];
    let segment = 0, start = 0;
    for (let i = 0; i < n; i++) {
      const row = series[i], date = row?.[0], close = row?.[1];
      const stamp = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date + 'T00:00:00Z') : NaN;
      if (!Array.isArray(row) || row.length !== 2 || !Number.isFinite(stamp) ||
          new Date(stamp).toISOString().slice(0, 10) !== date || (i && stamp <= stamps[i - 1]) ||
          !Number.isFinite(close) || close <= 0)
        throw new Error('指数收盘序列的日期、顺序或点位有误');
      if (i && stamp - stamps[i - 1] > 10 * dayMs) { segment++; start = i; }
      dates.push(date); closes.push(close); stamps.push(stamp); seg.push(segment); segStart.push(start);
    }
    const highMap = new Map();
    if (highs != null) {
      if (!Array.isArray(highs)) throw new Error('盘中最高价序列格式有误');
      for (const row of highs) if (Array.isArray(row) && typeof row[0] === 'string' && Number.isFinite(row[1])) highMap.set(row[0], row[1]);
    }
    let highMissing = 0;
    const high = closes.map((close, i) => {
      const value = highMap.get(dates[i]);
      if (Number.isFinite(value) && value + 1e-8 >= close) return Math.max(value, close);
      highMissing++;
      return close;
    });

    const ma = {}, side = {}, cross = {}, run = {}, runFull = {};
    for (const period of [200, 250]) {
      const avg = new Array(n).fill(null), sides = new Array(n).fill(0), crossing = new Array(n).fill(null);
      const runs = new Array(n).fill(null), full = new Array(n).fill(false);
      let prior = 0, knownSince = null;
      for (let i = 0; i < n; i++) {
        if (i === segStart[i]) { prior = 0; knownSince = null; }
        if (i - segStart[i] + 1 < period) continue;
        const close = closes[i];
        let sum = 0, compensation = 0;
        for (let j = i - period + 1; j <= i; j++) {
          const term = (closes[j] - close) - compensation, next = sum + term;
          compensation = (next - sum) - term; sum = next;
        }
        const offset = sum / period, value = close + offset;
        if (!Number.isFinite(value) || value <= 0) throw new Error('指数点位无法计算有效均线');
        avg[i] = value;
        const tolerance = Number.EPSILON * Math.max(close, value) * 4;
        const raw = Math.abs(offset) <= tolerance ? 0 : offset < 0 ? 1 : -1;
        if (raw) {
          if (prior && prior !== raw) crossing[i] = raw > 0 ? 'up' : 'down';
          if (knownSince === null) knownSince = i;
          prior = raw;
        }
        sides[i] = prior;
        if (prior) {
          // Sessions in a row on today's side. A run that reaches back to the first known side may be longer than it
          // shows, so it is marked as not full.
          const same = i > segStart[i] && sides[i - 1] === prior && runs[i - 1] !== null;
          runs[i] = same ? runs[i - 1] + 1 : 1;
          full[i] = same ? full[i - 1] : i > knownSince;
        }
      }
      ma[period] = avg; side[period] = sides; cross[period] = crossing; run[period] = runs; runFull[period] = full;
    }
    const touch = high.map((value, i) => ma[200][i] !== null && value >= ma[200][i]);
    const fresh = touch.map((on, i) => on && i > segStart[i] && ma[200][i - 1] !== null && !touch[i - 1]);
    return { n, dates, closes, high, highMissing, seg, segStart, ma, side, cross, run, runFull, touch, fresh,
      first:dates[0] ?? null, asOf:dates[n - 1] ?? null };
  }

  // What can happen on a day. Crossings are closes moving to the other side of a line; a touch is an intraday high at
  // or above the 200-day line; a rejection is a fresh touch whose close stays below it.
  const events = {
    up200:(F, t) => F.cross[200][t] === 'up',
    dn200:(F, t) => F.cross[200][t] === 'down',
    dn250:(F, t) => F.cross[250][t] === 'down',
    touch200:(F, t) => F.touch[t],
    reject200:(F, t) => F.fresh[t] && F.side[200][t] === -1,
    up250Below200:(F, t) => F.cross[250][t] === 'up' && F.side[200][t] === -1,
    aboveBoth:(F, t) => (F.cross[200][t] === 'up' || F.cross[250][t] === 'up') && F.side[200][t] === 1 && F.side[250][t] === 1,
    up200Below250:(F, t) => F.cross[200][t] === 'up' && F.side[250][t] === -1
  };

  const stayBuckets = [[1, 5, '1–4 个交易日'], [5, 21, '5–20 个交易日'], [21, 63, '21–62 个交易日'], [63, Infinity, '63 个交易日以上']];
  const pctBuckets = [[0, 1, '不到 1%'], [1, 2, '1%–2%'], [2, 4, '2%–4%'], [4, Infinity, '4% 以上']];
  const edgeBuckets = [[0, 0.5, '不到 0.5%'], [0.5, 1, '0.5%–1%'], [1, 2, '1%–2%'], [2, Infinity, '2% 以上']];
  const stay = (line, label) => ({ id:'stay', label, unit:'days', buckets:stayBuckets,
    value:(F, t) => F.runFull[line][t - 1] && F.side[line][t - 1] !== F.side[line][t] ? F.run[line][t - 1] : null });

  // The four storylines. Children are listed in the order that breaks a tie on the same day; `within` is how many
  // sessions a step waits for its children, after which the `otherwise` branch is taken.
  const storylines = Object.freeze([
    { id:'break200', tab:'跌破 MA200', question:'跌破 MA200 后，会先收复，还是继续跌破 MA250？',
      root:{ label:'跌破 MA200', note:'收盘仍在 MA250 上方', trigger:(F, t) => events.dn200(F, t) && F.side[250][t] === 1,
        children:[
          { id:'reclaim', label:'先收复 MA200', event:'up200', within:21,
            children:[{ id:'refail', label:'21 日内又跌破 MA200', event:'dn200' }], otherwise:{ id:'hold', label:'站稳 21 日' } },
          { id:'break250', label:'先跌破 MA250', note:'两线都在上方', event:'dn250',
            children:[
              { id:'reclaim250', label:'收复 MA250', note:'MA200 仍在上方', event:'up250Below200',
                children:[{ id:'touch', label:'触及 MA200', event:'touch200', sameDay:true },
                  { id:'fallback', label:'未触及就跌回 MA250 下方', event:'dn250' }] },
              { id:'above', label:'直接回到两线上方', event:'aboveBoth' },
              { id:'reclaim200', label:'先收复 MA200', note:'MA250 仍在上方', event:'up200Below250' }],
            otherwise:{ id:'stuck', label:'一年内未收复' } }] },
      features:[
        { id:'cushion', label:'跌破当天收盘距 MA250', unit:'pct', buckets:pctBuckets, value:(F, t) => change(F.ma[250][t], F.closes[t]) },
        stay(200, '跌破前在 MA200 上方连续')],
      watch:F => {
        const i = F.n - 1, c = F.closes[i], m2 = F.ma[200][i], m5 = F.ma[250][i];
        if (F.side[200][i] !== 1) return { eligible:false, reason:'收盘已在 MA200 下方' };
        if (!(m2 > m5)) return { eligible:false, reason:'MA200 不在 MA250 上方，先跌破的是 MA250' };
        return { eligible:true, line:200, needPct:change(c, m2), features:{ cushion:change(m5, m2), stay:F.runFull[200][i] ? F.run[200][i] : null } };
      } },
    { id:'reclaim250', tab:'上穿 MA250', question:'上穿 MA250 后，会不会去触及 MA200？',
      root:{ label:'上穿 MA250', note:'MA200 仍在上方', trigger:events.up250Below200,
        children:[
          { id:'touch', label:'触及 MA200', note:'盘中最高价碰到', event:'touch200', sameDay:true,
            children:[
              { id:'break200', label:'收盘站上 MA200', event:'up200', sameDay:true, within:21,
                children:[{ id:'refail', label:'21 日内又跌破 MA200', event:'dn200' }], otherwise:{ id:'hold', label:'站稳 21 日' } },
              { id:'rejected', label:'受阻，跌回 MA250 下方', event:'dn250' }],
            otherwise:{ id:'stuck', label:'一年内未分胜负' } },
          { id:'fallback', label:'未触及就跌回 MA250 下方', event:'dn250' }] },
      features:[
        { id:'distance', label:'上穿当天收盘距 MA200 还差', unit:'pct', buckets:pctBuckets, value:(F, t) => change(F.closes[t], F.ma[200][t]) },
        stay(250, '上穿前在 MA250 下方连续')],
      watch:F => {
        const i = F.n - 1, c = F.closes[i], m2 = F.ma[200][i], m5 = F.ma[250][i];
        if (F.side[250][i] !== -1) return { eligible:false, reason:'收盘已在 MA250 上方' };
        if (!(m5 < m2)) return { eligible:false, reason:'MA250 在 MA200 上方，站上 MA250 即回到两线上方' };
        return { eligible:true, line:250, needPct:change(c, m5), features:{ distance:change(m5, m2), stay:F.runFull[250][i] ? F.run[250][i] : null } };
      } },
    { id:'retest200', tab:'反抽 MA200', question:'跌破 MA200 后反抽，第几次触及才收复？',
      root:{ label:'跌破 MA200', trigger:events.dn200,
        children:[
          { id:'reclaim', label:'先收复 MA200', note:'中途没有触及受阻', event:'up200' },
          { id:'reject1', label:'第一次触及受阻', note:'盘中碰到，收盘仍在下方', event:'reject200',
            children:[
              { id:'reclaim', label:'之后先收复 MA200', event:'up200' },
              { id:'reject2', label:'第二次触及仍受阻', event:'reject200',
                children:[{ id:'reclaim', label:'之后收复 MA200', event:'up200' }], otherwise:{ id:'stuck', label:'一年内未收复' } }],
            otherwise:{ id:'stuck', label:'一年内没有再触及' } }],
        otherwise:{ id:'stuck', label:'一年内未触及 MA200' } },
      features:[stay(200, '跌破前在 MA200 上方连续'),
        { id:'depth', label:'跌破当天收盘低于 MA200', unit:'pct', buckets:edgeBuckets, value:(F, t) => -change(F.ma[200][t], F.closes[t]) }],
      watch:F => {
        const i = F.n - 1;
        if (F.side[200][i] !== 1) return { eligible:false, reason:'收盘已在 MA200 下方' };
        return { eligible:true, line:200, needPct:change(F.closes[i], F.ma[200][i]), features:{ stay:F.runFull[200][i] ? F.run[200][i] : null } };
      } },
    { id:'second200', tab:'两次上穿 MA200', question:'上穿 MA200 后跌回，再次上穿之后会怎样？',
      root:{ label:'上穿 MA200', trigger:events.up200, within:63,
        children:[
          { id:'fallback', label:'3 个月内跌回 MA200 下方', event:'dn200', within:63,
            children:[{ id:'second', label:'再次上穿 MA200', note:'第二次上穿', event:'up200', within:63,
              children:[{ id:'refail', label:'3 个月内又跌回', event:'dn200' }], otherwise:{ id:'hold', label:'站稳 3 个月' } }],
            otherwise:{ id:'stuck', label:'3 个月内未再上穿' } }],
        otherwise:{ id:'hold', label:'站稳 3 个月' } },
      features:[stay(200, '上穿前在 MA200 下方连续'),
        { id:'margin', label:'上穿当天收盘高于 MA200', unit:'pct', buckets:edgeBuckets, value:(F, t) => change(F.ma[200][t], F.closes[t]) }],
      watch:F => {
        const i = F.n - 1;
        if (F.side[200][i] !== -1) return { eligible:false, reason:'收盘已在 MA200 上方' };
        return { eligible:true, line:200, needPct:change(F.closes[i], F.ma[200][i]), features:{ stay:F.runFull[200][i] ? F.run[200][i] : null } };
      } }
  ]);

  function build(spec, path, parent) {
    const node = { id:path, key:spec.id || 'root', label:spec.label, note:spec.note || '', event:spec.event || null,
      sameDay:!!spec.sameDay, within:spec.within || year, parent, records:[], children:[], isElse:false };
    const kids = spec.children || [];
    node.children = kids.map(child => build(child, path ? path + '.' + child.id : child.id, node));
    if (kids.length) {
      const other = spec.otherwise || { id:'none', label:'一年内都没有发生' };
      const leaf = build({ id:other.id, label:other.label, note:other.note }, path ? path + '.' + other.id : other.id, node);
      leaf.isElse = true;
      node.children.push(leaf);
    }
    return node;
  }

  function outcome(F, anchor, h) {
    const end = anchor + h, last = F.n - 1;
    const empty = status => ({ status, date:null, close:null, pct:null, maxDrawdownPct:null, minFromStartPct:null });
    if (F.seg[anchor] !== F.seg[Math.min(end, last)]) return empty('gap');
    if (end > last) return empty('pending');
    const start = F.closes[anchor];
    let peak = start, trough = start, maxDrawdownPct = 0;
    for (let i = anchor + 1; i <= end; i++) {
      const close = F.closes[i];
      peak = Math.max(peak, close); trough = Math.min(trough, close);
      maxDrawdownPct = Math.min(maxDrawdownPct, change(peak, close));
    }
    return { status:'complete', date:F.dates[end], close:F.closes[end], pct:change(start, F.closes[end]), maxDrawdownPct,
      minFromStartPct:change(start, trough) };
  }

  // Follow one storyline from a step: the first child event on or after the step's day (only `sameDay` children may
  // fire on the day itself) moves the story on; none within the window takes the `otherwise` branch on its last day.
  function follow(F, node, at, from, story) {
    const record = { story, at, from, status:'leaf', next:null };
    node.records.push(record); story.steps.push({ node, at });
    if (!node.children.length) return;
    const last = F.n - 1, end = at + node.within;
    for (let t = at; t <= end; t++) {
      if (t > last) { record.status = 'open'; story.open = { node, at }; return; }
      if (t > at && F.seg[t] !== F.seg[at]) { record.status = 'gap'; story.gap = true; return; }
      for (const child of node.children) {
        if (child.isElse || (t === at && !child.sameDay)) continue;
        if (events[child.event](F, t)) { record.status = 'moved'; record.next = child; follow(F, child, t, at, story); return; }
      }
    }
    const other = node.children.find(child => child.isElse);
    record.status = 'moved'; record.next = other;
    follow(F, other, end, at, story);
  }

  function nodeSummary(F, node) {
    const records = node.records;
    const moved = records.filter(r => r.status === 'moved').length;
    const outcomes = records.map(r => byHorizon(h => outcome(F, r.at, h)));
    records.forEach((r, i) => { r.outcomes = outcomes[i]; });
    const summary = byHorizon(h => {
      const all = outcomes.map(o => o[h]), complete = all.filter(o => o.status === 'complete');
      const values = complete.map(o => o.pct), up = values.filter(v => v > 0).length;
      return { ...summarize(values), up, upPct:values.length ? up / values.length * 100 : null,
        pending:all.filter(o => o.status === 'pending').length, missing:all.filter(o => o.status === 'gap').length,
        drawdown:summarize(complete.map(o => o.maxDrawdownPct)) };
    });
    const days = summarize(records.filter(r => r.from !== null).map(r => r.at - r.from));
    return { n:records.length, moved, open:records.filter(r => r.status === 'open').length,
      gap:records.filter(r => r.status === 'gap').length, days, summary };
  }

  function walk(node, fn) { fn(node); node.children.forEach(child => walk(child, fn)); }

  function breakdown(F, line, root) {
    const branches = root.children;
    return line.features.map(feature => {
      const rows = feature.buckets.map(([lo, hi, label]) => ({ lo, hi, label, n:0, open:0, counts:Object.fromEntries(branches.map(b => [b.id, 0])) }));
      let unknown = 0;
      for (const record of root.records) {
        const value = feature.value(F, record.story.start);
        const row = value === null || !Number.isFinite(value) ? null : rows.find(r => value >= r.lo && value < r.hi);
        if (!row) { unknown++; continue; }
        if (record.status === 'open') { row.open++; continue; }
        if (record.status !== 'moved') continue;
        row.n++; row.counts[record.next.id]++;
      }
      return { id:feature.id, label:feature.label, unit:feature.unit, unknown, rows:rows.map(row => ({ ...row,
        shares:Object.fromEntries(branches.map(b => [b.id, row.n ? row.counts[b.id] / row.n * 100 : null])) })) };
    });
  }

  function bucketOf(feature, value) {
    if (value === null || !Number.isFinite(value)) return null;
    return feature.rows.findIndex(r => value >= r.lo && value < r.hi);
  }

  function baseline(F) {
    return byHorizon(h => {
      const values = [];
      for (let i = 0; i + h < F.n; i++) if (F.seg[i] === F.seg[i + h]) values.push(change(F.closes[i], F.closes[i + h]));
      const up = values.filter(v => v > 0).length;
      return { ...summarize(values), upPct:values.length ? up / values.length * 100 : null };
    });
  }

  function runStoryline(F, line) {
    const root = build(line.root, '', null);
    const stories = [];
    for (let t = 1; t < F.n; t++) {
      if (!line.root.trigger(F, t)) continue;
      const story = { start:t, steps:[], open:null, gap:false };
      stories.push(story);
      follow(F, root, t, null, story);
    }
    const nodes = new Map();
    walk(root, node => { node.stats = nodeSummary(F, node); nodes.set(node.id, node); });
    const features = breakdown(F, line, root);
    const latest = stories.at(-1) || null;
    const watch = line.watch(F);
    if (watch.eligible) watch.buckets = Object.fromEntries(features.map(feature => [feature.id, bucketOf(feature, watch.features[feature.id])]));
    if (latest?.open?.node === root) {
      latest.readings = Object.fromEntries(line.features.map(feature => [feature.id, feature.value(F, latest.start)]));
      latest.buckets = Object.fromEntries(features.map(feature => [feature.id, bucketOf(feature, latest.readings[feature.id])]));
    }
    return { id:line.id, tab:line.tab, question:line.question, root, nodes, stories, latest, watch, features };
  }

  function current(F) {
    const i = F.n - 1;
    if (i < 0) return null;
    const close = F.closes[i], m2 = F.ma[200][i], m5 = F.ma[250][i], s2 = F.side[200][i], s5 = F.side[250][i];
    const zone = !s2 || !s5 ? 'unknown' : s2 > 0 && s5 > 0 ? 'above' : s2 < 0 && s5 < 0 ? 'below' : s2 < 0 ? 'under200' : 'under250';
    return { index:i, date:F.dates[i], close, high:F.high[i], ma200:m2, ma250:m5,
      dist200:m2 === null ? null : change(m2, close), dist250:m5 === null ? null : change(m5, close),
      gap:m2 === null || m5 === null ? null : change(m5, m2), zone,
      run200:F.run[200][i], run250:F.run[250][i], full200:F.runFull[200][i], full250:F.runFull[250][i] };
  }

  function study(series, highs) {
    const F = prepare(series, highs);
    const lines = storylines.map(line => runStoryline(F, line));
    return { first:F.first, asOf:F.asOf, highMissing:F.highMissing, frame:F, current:current(F), baseline:baseline(F), storylines:lines };
  }

  return { study, prepare, storylines, events, horizons, year };
});
