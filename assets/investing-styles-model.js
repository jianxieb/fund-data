/* Address state and the arithmetic behind the 投资流派 diagrams. No DOM here, so tests can load it alone. */
(function (root, factory) {
  const model = factory();
  if (typeof module === 'object' && module.exports) module.exports = model;
  else root.ChanghengInvestingStylesModel = model;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  const route = '#investing-styles';

  // One parameter names the tab: ?who= a person, ?case= a situation, ?view=rules the comparison. Anything unknown opens the gallery.
  function viewFromHash(hash, data) {
    const [path, query = ''] = String(hash || '').split('?');
    if (path !== route) return null;
    const q = new URLSearchParams(query), who = q.get('who'), id = q.get('case');
    if (data.people.some(p => p.id === who)) return { view:'people', who };
    if (data.situations.some(s => s.id === id)) return { view:'cases', id };
    return { view:q.get('view') === 'rules' ? 'rules' : 'all' };
  }
  function viewHash(state) {
    if (state.view === 'people') return route + '?who=' + state.who;
    if (state.view === 'cases') return route + '?case=' + state.id;
    return route + (state.view === 'rules' ? '?view=rules' : '');
  }

  // Every source a profile quotes, in reading order and without repeats.
  function sourcesOf(person) {
    return [...new Set([person.quote[2], ...person.stats.map(s => s[3]), person.deal[2], person.fail[2], ...person.refs])];
  }
  const cell = (people, hold, drop) => people.filter(p => p.hold === hold && p.drop === drop);

  // Long-run growth per bet when a share f of the money is staked at even odds and p is the chance of winning.
  const betGrowth = (p, f) => p * Math.log(1 + f) + (1 - p) * Math.log(1 - f);
  const kelly = p => Math.max(0, 2 * p - 1);
  // The stake past the best one at which growth is back to zero.
  function ruinStake(p) {
    let low = kelly(p), high = 0.999;
    for (let i = 0; i < 60; i++) { const mid = (low + high) / 2; if (betGrowth(p, mid) > 0) low = mid; else high = mid; }
    return low;
  }
  // Chance that n equal bets at even odds end ahead (normal approximation).
  function aheadChance(p, n) {
    const z = (2 * p - 1) * Math.sqrt(n) / (2 * Math.sqrt(p * (1 - p)));
    const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
    const tail = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - tail : tail;
  }
  const afterCost = (rate, fee, years) => ((1 + rate) * (1 - fee)) ** years;
  // Weights after each holding moves by its own return.
  function drift(weights, returns) {
    const values = weights.map((w, i) => w * (1 + returns[i])), total = values.reduce((a, b) => a + b, 0);
    return values.map(v => v / total * 100);
  }

  // A made-up price path that passes exactly through its anchors, so a mark placed on an anchor sits on the line.
  function path(anchors, { seed = 1, amp = 7, step = 5 } = {}) {
    let s = seed * 7919 % 2147483647;
    const rand = () => (s = s * 48271 % 2147483647) / 2147483647 - 0.5;
    const out = [];
    for (let i = 0; i < anchors.length - 1; i++) {
      const [x0, y0] = anchors[i], [x1, y1] = anchors[i + 1], n = Math.max(2, Math.round((x1 - x0) / step));
      const walk = [0];
      for (let k = 1; k <= n; k++) walk.push(walk[k - 1] + rand());
      const reach = Math.max(...walk.map((w, k) => Math.abs(w - walk[n] * k / n))) || 1;
      for (let k = 0; k < n; k++) out.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n + (walk[k] - walk[n] * k / n) / reach * amp]);
    }
    out.push(anchors.at(-1));
    return out;
  }
  // Highest high (or lowest low) of the n points before each one, in screen coordinates where up is a smaller y.
  function channel(points, n, side) {
    const pick = side === 'high' ? Math.min : Math.max;
    return points.map((p, i) => i < n ? null : [p[0], pick(...points.slice(i - n, i).map(q => q[1]))]);
  }

  return { route, viewFromHash, viewHash, sourcesOf, cell, betGrowth, kelly, ruinStake, aheadChance, afterCost, drift, path, channel };
});
