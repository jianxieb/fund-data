/* One diagram per strategy, drawn with the same few marks: dark line = price, gold line = what the business is worth or earns,
   green triangle = buy, red triangle = sell. `mini` is the gallery thumbnail: same drawing, no words, heavier marks. */
(function () {
  'use strict';
  const M = window.ChanghengInvestingStylesModel;
  const W = 640, H = 300;
  const n = v => Number(v.toFixed(1));
  const d = points => points.map((p, i) => (i ? 'L' : 'M') + n(p[0]) + ' ' + n(p[1])).join('');
  const range = (count, f) => Array.from({ length:count }, (_, i) => f(i));

  function kit(mini) {
    const line = (points, cls) => `<path class="is-line ${cls}" d="${typeof points === 'string' ? points : d(points)}"/>`;
    const area = (points, cls) => `<path class="is-area ${cls}" d="${typeof points === 'string' ? points : d(points) + 'Z'}"/>`;
    const text = (x, y, s, anchor = 'start', cls = '') => mini ? '' : `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ''}>${s}</text>`;
    // Buy marks point up from below the price, sell marks point down from above it, so the pair reads without colour.
    const size = mini ? 15 : 8;
    const buy = (x, y, gap = mini ? 8 : 6) => `<path class="is-buy" d="M${n(x)} ${n(y + gap)}l${size} ${n(size * 1.6)}h${-2 * size}Z"/>`;
    const sell = (x, y, gap = mini ? 8 : 6) => `<path class="is-sell" d="M${n(x)} ${n(y - gap)}l${size} ${n(-size * 1.6)}h${-2 * size}Z"/>`;
    const dot = (x, y, cls = '') => `<circle class="is-dot ${cls}" cx="${n(x)}" cy="${n(y)}" r="${mini ? 11 : 5}"/>`;
    const rule = (x1, y1, x2, y2, cls = 'is-dash') => `<line class="${cls}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
    const box = (x, y, w, h, cls, r = 4) => `<rect class="${cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}"/>`;
    const arrow = (x1, y1, x2, y2) => {
      const a = Math.atan2(y2 - y1, x2 - x1), s = mini ? 14 : 8;
      const wing = t => `M${n(x2)} ${n(y2)}L${n(x2 - s * Math.cos(a + t))} ${n(y2 - s * Math.sin(a + t))}`;
      return `<path class="is-arrow" d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}${wing(.5)}${wing(-.5)}"/>`;
    };
    // A single curve sampled from a function of x.
    const curve = (from, to, f, step = 6) => range(Math.floor((to - from) / step) + 1, i => [from + i * step, f(from + i * step)]);
    return { mini, line, area, text, buy, sell, dot, rule, box, arrow, curve, base:mini ? '' : rule(40, 272, 600, 272, 'is-axis') };
  }

  const art = {
    buffett(k) {
      const value = k.curve(40, 600, x => 224 - 158 * ((x - 40) / 560) ** 1.25);
      const price = M.path([[40,190],[96,168],[166,214],[236,150],[300,118],[372,176],[446,112],[520,66],[600,54]], { seed:11, amp:9 });
      return k.base + k.line(value, 'is-value') + k.line(price, 'is-price') + k.buy(166, 214) + k.buy(372, 176) +
        k.text(166, 252, '价格合理，买', 'middle') + k.text(388, 214, '跌了，生意没变，再买') +
        k.text(560, 116, '公司价值', 'middle', 'is-note') + k.text(520, 42, '股价', 'end', 'is-note') +
        (k.mini ? '' : k.arrow(228, 288, 600, 288) + k.text(222, 292, '一直拿着', 'end', 'is-note'));
    },
    graham(k) {
      const price = M.path([[40,150],[104,186],[176,226],[236,214],[306,222],[376,184],[436,148],[492,132],[548,146],[600,138]], { seed:5, amp:8 });
      const inside = price.filter(p => p[0] >= 120 && p[0] <= 430);
      return k.base + k.area([[120,92], ...inside, [430,92]], 'is-soft-green') + k.box(40, 78, 560, 14, 'is-band', 3) +
        k.line(price, 'is-price') + k.buy(176, 226) + k.sell(492, 132) +
        k.text(44, 68, '报表算得出的价值', 'start', 'is-note') +
        (k.mini ? '' : k.arrow(238, 150, 238, 98) + k.arrow(238, 164, 238, 206)) + k.text(250, 154, '安全边际', 'start', 'is-strong') +
        k.text(176, 264, '便宜到离谱，买', 'middle') + k.text(492, 108, '涨 50%，卖', 'middle') + k.text(596, 180, '没涨也卖：第二年年底', 'end', 'is-note');
    },
    fisher(k) {
      const bars = range(12, i => { const h = 14 + 86 * (i / 11) ** 1.5; return k.box(52 + i * 46, 272 - h, 24, h, 'is-bar', 4); }).join('');
      const price = M.path([[44,206],[104,184],[166,142],[212,184],[286,120],[348,78],[404,150],[482,72],[546,48],[600,32]], { seed:21, amp:7 });
      return bars + k.base + k.line(price, 'is-price') + k.buy(58, 200) +
        k.text(76, 226, '买对一次') + k.text(404, 178, '跌得多，利润还在长，不卖', 'middle') + k.text(96, 288, '每年利润', 'middle', 'is-note') +
        k.text(600, 78, '股价', 'end', 'is-note');
    },
    lynch(k) {
      const earn = k.curve(40, 600, x => 236 - 150 * (x - 40) / 560);
      const at = x => 236 - 150 * (x - 40) / 560;
      const price = M.path([[40,250],[116,246],[178,at(178)],[246,132],[296,112],[352,at(352)],[410,176],[466,at(466)],[534,70],[600,48]], { seed:9, amp:6 });
      const part = (a, b, cls) => k.area([...price.filter(p => p[0] >= a && p[0] <= b), [b, at(b)], [a, at(a)]], cls);
      return k.base + part(40, 178, 'is-soft-green') + part(178, 352, 'is-soft-red') + part(352, 466, 'is-soft-green') + part(466, 600, 'is-soft-red') +
        k.line(earn, 'is-value') + k.line(price, 'is-price') + k.buy(116, 246) + k.sell(296, 112) + k.buy(410, 176) +
        k.text(136, 264, '股价落在利润后面，买') + k.text(296, 84, '跑到利润前面，小心', 'middle') + k.text(424, 206, '再落后，再买') +
        k.text(560, 122, '利润 × 15', 'middle', 'is-note') + k.text(520, 62, '股价', 'end', 'is-note');
    },
    templeton(k) {
      const price = M.path([[40,112],[92,86],[150,164],[206,232],[262,206],[336,142],[404,84],[456,58],[512,92],[600,136]], { seed:31, amp:9 });
      return k.base + k.box(140, 214, 136, 58, 'is-soft-red', 6) + k.box(388, 26, 136, 58, 'is-soft-gold', 6) + k.line(price, 'is-price') +
        k.buy(206, 232) + k.sell(456, 58) +
        k.text(290, 248, '人人绝望：买') + k.text(376, 56, '人人兴奋：卖', 'end') +
        k.text(268, 264, '最悲观', 'end', 'is-note') + k.text(396, 44, '最乐观', 'start', 'is-note');
    },
    icahn(k) {
      const price = M.path([[40,222],[100,232],[160,226],[226,214],[242,176],[320,182],[336,136],[424,142],[440,92],[530,84],[600,80]], { seed:3, amp:6 });
      const step = (x, y, no, s, from) => k.mini ? k.rule(x, y + 6, x, 272, 'is-axis') : k.rule(x, y + 8, x, 252, 'is-axis') + k.text(from || x, 292, s, from ? 'start' : 'middle') + k.text(x, 268, no, 'middle', 'is-strong');
      return k.rule(40, 64, 600, 64) + k.text(44, 54, '管好了，本来能值这么多', 'start', 'is-note') + k.line(price, 'is-price') +
        (k.mini ? k.base : '') + step(160, 226, '1', '买下一大块') + step(242, 176, '2', '公开写信') + step(336, 136, '3', '进董事会') + step(440, 92, '4', '回购、分拆、换人', 384) +
        k.buy(160, 226) + k.sell(540, 84) + k.text(540, 110, '达成了，卖', 'middle');
    },
    livermore(k) {
      const price = M.path([[40,226],[84,204],[122,228],[160,186],[192,218],[232,206],[270,222],[306,188],[318,178],[356,142],[380,154],[416,112],[440,124],[486,66],[510,58],[540,104],[600,128]], { seed:17, amp:5 });
      return k.base + k.box(40, 190, 266, 44, 'is-soft-grey', 4) + k.rule(40, 190, 330, 190) + k.line(price, 'is-price') +
        k.buy(160, 186) + k.sell(192, 214) + k.buy(318, 178) + k.buy(380, 154) + k.buy(440, 124) + k.sell(536, 96) +
        k.text(44, 180, '关键点', 'start', 'is-note') + k.text(200, 178, '错了，小亏走') + k.text(334, 212, '再突破，先买一点') +
        k.text(396, 184, '赚了，加') + k.text(456, 154, '再加') + k.text(552, 82, '不对了，走');
    },
    oneil(k) {
      const cup = k.curve(110, 330, x => 100 + 116 * Math.sin(Math.PI * (x - 110) / 220) ** .8, 11);
      const price = [...M.path([[40,150],[80,118],[110,100]], { seed:2, amp:5 }), ...cup.map((p, i) => [p[0], p[1] + (i % 3 - 1) * 4]), ...M.path([[332,100],[362,130],[398,112],[416,96],[470,70],[520,52],[560,56],[600,30]], { seed:8, amp:4 })];
      const volume = range(28, i => { const x = 42 + i * 20, big = x > 405 && x < 450, h = big ? 34 : 8 + (i * 7 % 9) + (x > 180 && x < 280 ? -4 : 0); return k.box(x, 272 - h, 11, h, big ? 'is-bar-strong' : 'is-bar-grey', 2); }).join('');
      return volume + k.base + k.box(420, 36, 180, 16, 'is-soft-green', 3) + k.rule(100, 98, 440, 98) + `<line class="is-stop" x1="410" y1="126" x2="600" y2="126"/>` +
        k.line(price, 'is-price') + k.buy(420, 94) +
        k.text(220, 88, '前高', 'middle', 'is-note') + k.text(220, 152, '回落，再慢慢爬回来', 'middle', 'is-note') + k.text(436, 116, '放量突破，买') + k.text(596, 144, '跌 7%–8%，卖', 'end') +
        k.text(414, 48, '赚 20%–25%，多数卖', 'end') + k.text(462, 246, '成交量放大', 'start', 'is-note');
    },
    dennis(k) {
      const price = M.path([[40,176],[78,196],[118,168],[156,202],[196,176],[232,198],[262,172],[284,150],[330,122],[352,134],[404,84],[428,96],[472,50],[500,62],[528,108],[566,146],[600,138]], { seed:13, amp:6, step:4 });
      const top = M.channel(price, 26, 'high'), low = M.channel(price, 13, 'low');
      const stairs = list => { let s = '', last = null; for (const p of list) { if (!p) continue; s += last === null ? `M${n(p[0])} ${n(p[1])}` : `H${n(p[0])}` + (p[1] !== last ? `V${n(p[1])}` : ''); last = p[1]; } return s; };
      const breakout = price.find((p, i) => top[i] && p[0] > 240 && p[1] < top[i][1]), out = price.find((p, i) => low[i] && p[0] > 470 && p[1] > low[i][1]);
      const adds = [18, 36, 54].map(rise => price.find(p => p[0] > breakout[0] && p[1] <= breakout[1] - rise));
      return k.base + k.line(stairs(top), 'is-channel-high') + k.line(stairs(low), 'is-channel-low') + k.line(price, 'is-price') +
        k.buy(...breakout) + (k.mini ? k.buy(...adds[2]) : adds.map(p => k.buy(...p)).join('')) + k.sell(...out) +
        k.text(60, 140, '过去 20 天最高价', 'start', 'is-note') + k.text(110, 232, '过去 10 天最低价', 'start', 'is-note') +
        k.text(breakout[0] - 12, breakout[1] - 12, '突破，买', 'end') + k.text(adds[2][0] + 22, adds[2][1] + 34, '涨半个 N，加一份') + k.text(out[0] + 6, 34, '跌破，全卖');
    },
    soros(k) {
      const real = k.curve(40, 600, x => x < 330 ? 206 - 52 * ((x - 40) / 290) ** 1.3 : 154 + 62 * ((x - 330) / 270) ** 1.1);
      const price = M.path([[40,210],[120,196],[188,166],[250,120],[312,70],[356,46],[384,56],[420,130],[456,214],[494,248],[540,234],[600,222]], { seed:23, amp:6 });
      const gap = price.filter(p => p[0] >= 188 && p[0] <= 432), under = real.filter(p => p[0] >= 188 && p[0] <= 432).reverse();
      return k.base + k.area([...gap, ...under], 'is-soft-red') + k.line(real, 'is-value') + k.line(price, 'is-price') + k.sell(384, 56) + k.buy(494, 244) +
        k.text(236, 92, '越涨越信，越信越涨', 'end') + k.text(318, 126, '偏差', 'middle', 'is-strong') + k.text(402, 44, '撑不住了，做空') + k.text(512, 257, '大家认错时，平仓') +
        k.text(88, 184, '价格', 'middle', 'is-note') + k.text(560, 186, '真实情况', 'middle', 'is-note');
    },
    marks(k) {
      const y = x => 142 - 78 * Math.sin((x - 40) / 560 * Math.PI * 2.5), wave = k.curve(40, 600, y);
      // The ribbon under the wave is how much is invested: thin when prices are high, thick when they are low.
      const size = x => 5 + 21 * (y(x) - 64) / 156, top = k.curve(40, 600, x => 254 - size(x) / 2), low = k.curve(40, 600, x => 254 + size(x) / 2).reverse();
      const hot = 40 + 560 * .2, cold = 40 + 560 * .6;
      return k.rule(40, 142, 600, 142) + k.area([...top, ...low], 'is-exposure') + k.line(wave, 'is-price') + k.sell(hot, y(hot)) + k.buy(cold, y(cold)) +
        k.text(hot, 108, '太热：往防守调', 'middle') + k.text(cold, 186, '太冷：往进攻调', 'middle') + k.text(596, 134, '合理', 'end', 'is-note') + k.text(40, 290, '带子越厚，手里的仓位越重', 'start', 'is-note');
    },
    simons(k) {
      // Not a sketch: the chance of ending ahead after so many equal bets, each won 50.75% of the time.
      const x = log => 60 + (log - 1) / 4 * 520, y = p => 240 - (p - .5) / .5 * 186;
      const curve = range(81, i => { const log = 1 + i / 20; return [x(log), y(M.aheadChance(.5075, 10 ** log))]; });
      const mark = (log, s, dx, dy, anchor) => k.dot(x(log), y(M.aheadChance(.5075, 10 ** log))) + k.text(x(log) + dx, y(M.aheadChance(.5075, 10 ** log)) + dy, s, anchor);
      return (k.mini ? '' : [[.5,'50%'],[.75,'75%'],[1,'100%']].map(([p, s]) => k.rule(60, y(p), 580, y(p), 'is-axis') + k.text(50, y(p) + 4, s, 'end', 'is-tick')).join('')) + (k.mini ? k.base : '') +
        k.area([[60, y(.5)], ...curve, [580, y(.5)]], 'is-soft-green') + k.line(curve, 'is-price') +
        mark(2, '做 100 次，56%', -4, -16, 'middle') + mark(3, '1,000 次，68%', -14, -12, 'end') + mark(4, '1 万次，93%', -16, 0, 'end') + mark(5, '10 万次，几乎必赚', 4, -14, 'end') +
        k.text(60, 30, '最后赚钱的机会', 'start', 'is-note') + k.text(580, 262, '交易次数 →', 'end', 'is-note') + k.text(60, 262, '每次只有 50.75% 的胜算', 'start', 'is-note');
    },
    bogle(k) {
      const x = year => 60 + year / 40 * (k.mini ? 520 : 420), y = v => 262 - v / 15 * 226;
      const grow = fee => range(41, i => [x(i), y(M.afterCost(.07, fee, i))]), cheap = grow(.0003), dear = grow(.01);
      return (k.mini ? k.base : k.rule(60, 262, 480, 262, 'is-axis')) + k.area([...cheap, ...[...dear].reverse()], 'is-soft-red') + k.line(cheap, 'is-price') + k.line(dear, 'is-value') + k.dot(...cheap.at(-1)) + k.dot(...dear.at(-1), 'is-gold') +
        k.text(494, 40, '年费 0.03%', 'start', 'is-strong') + k.text(494, 59, '40 年后 14.8 倍') + k.text(494, 112, '年费 1%', 'start', 'is-strong') + k.text(494, 131, '40 年后 10 倍') +
        k.text(356, 92, '费用吃掉三成', 'end') + (k.mini ? '' : k.arrow(362, 94, 432, 104)) + k.text(60, 284, '同一个市场，假定每年涨 7%', 'start', 'is-note');
    },
    swensen(k) {
      const target = [30, 15, 5, 20, 15, 15], names = ['美国股票', '海外股票', '新兴市场', '房地产', '国债', '抗通胀国债'];
      const after = M.drift(target, [-.4, -.4, -.45, -.25, .12, .03]), tone = ['s1', 's2', 's3', 'r1', 'b1', 'b2'];
      const row = (weights, y, h) => { let at = 40; return weights.map((w, i) => { const width = w / 100 * 560, s = k.box(at + 1.5, y, width - 3, h, 'is-seg is-' + tone[i], 4) + (width > 30 ? k.text(at + width / 2, y + h / 2 + 5, Math.round(w) + '%', 'middle', 'is-on-' + tone[i]) : ''); at += width; return s; }).join(''); };
      let at = 40;
      const labels = target.map((w, i) => { const mid = at + w / 200 * 560; at += w / 100 * 560; return k.text(mid, i === 2 ? 32 : 52, names[i], 'middle', 'is-note') + (i === 2 && !k.mini ? k.rule(mid, 37, mid, 58, 'is-axis') : ''); }).join('');
      return labels + (k.mini ? row(target, 52, 62) + row(after, 176, 62) : row(target, 62, 50) + row(after, 172, 50)) +
        k.arrow(300, k.mini ? 124 : 122, 300, k.mini ? 164 : 160) + (k.mini ? '' : k.arrow(340, 160, 340, 122)) +
        k.text(288, 146, '股市大跌，比例走样', 'end') + k.text(352, 146, '卖国债，补股票，拉回目标') + k.text(40, 246, '目标比例出自他写给个人的书；下面一排假设股票跌四成、房地产跌四分之一', 'start', 'is-note');
    },
    dalio(k) {
      const tile = (x, y, title, body, up, cls) => k.box(x, y, 276, 122, 'is-tile ' + cls, 8) +
        (k.mini ? k.arrow(x + 138, up ? y + 98 : y + 24, x + 138, up ? y + 24 : y + 98) : k.arrow(x + 246, up ? y + 44 : y + 20, x + 246, up ? y + 20 : y + 44) + k.text(x + 18, y + 34, title, 'start', 'is-strong') + body.map((s, i) => k.text(x + 18, y + 62 + i * 21, s)).join('') + k.text(x + 258, y + 106, '25% 风险', 'end', 'is-note'));
      return tile(40, 22, '增长高于预期', ['股票、大宗商品', '公司债、新兴市场债'], true, 'is-g1') + tile(324, 22, '通胀高于预期', ['大宗商品、通胀保值债', '新兴市场债'], true, 'is-g2') +
        tile(40, 152, '增长低于预期', ['国债、通胀保值债'], false, 'is-g3') + tile(324, 152, '通胀低于预期', ['股票、国债'], false, 'is-g4');
    },
    fama(k) {
      const cols = 22, rows = 9, gx = i => 76 + i * 24, gy = j => 40 + j * 24;
      const dots = range(cols * rows, i => { const c = i % cols, r = Math.floor(i / cols), on = c < 8 && r >= 5; return `<circle class="${on ? 'is-pick' : 'is-rest'}" cx="${gx(c)}" cy="${gy(r)}" r="${k.mini ? 8.5 : 6 - r * .28}"/>`; }).join('');
      return (k.mini ? '' : k.box(62, 146, 196, 102, 'is-soft-green', 8)) + dots +
        k.text(62, 270, '← 便宜', 'start', 'is-note') + k.text(594, 270, '贵 →', 'end', 'is-note') + k.text(34, 46, '大公司', 'middle', 'is-note') + k.text(34, 238, '小公司', 'middle', 'is-note') +
        k.text(272, 292, '每个点是一家公司：不挑哪一家，把这一角整片买下', 'middle');
    },
    thorp(k) {
      // Not a sketch: growth per bet at even odds with a 55% chance of winning.
      const p = .55, best = M.betGrowth(p, M.kelly(p)), zero = M.ruinStake(p);
      const x = f => 60 + f / .24 * 520, y = g => 196 - g / best * 148;
      const curve = range(90, i => [x(i / 400), y(M.betGrowth(p, i / 400))]), lost = curve.filter(q => q[0] >= x(zero));
      const mark = (f, s, dx, dy, anchor) => k.dot(x(f), y(M.betGrowth(p, f))) + k.text(x(f) + dx, y(M.betGrowth(p, f)) + dy, s, anchor);
      return k.area([[x(zero), y(0)], ...lost, [curve.at(-1)[0], y(0)]], 'is-soft-red') + k.rule(60, y(0), 580, y(0), 'is-axis') + k.line(curve, 'is-price') +
        mark(.05, '下 5%', -14, -4, 'end') + mark(.1, '下 10%：长得最快', 0, -14, 'middle') + mark(zero, '下 20%：等于白忙', 8, -14, 'start') +
        k.text(x(.1), y(0) - 44, '只下一半：增长留下四分之三，波动少一半', 'middle') + k.text(x(.2), y(0) + 52, '再多，长期必亏', 'end') + k.text(60, 24, '长期增长', 'start', 'is-note') + k.text(60, 216, '不下注', 'start', 'is-note') + k.text(x(.1), 216, '每次押本金的比例 →', 'middle', 'is-note') +
        k.text(60, 284, '例子：胜率 55%，赢一赔一', 'start', 'is-note');
    },
    taleb(k) {
      return k.box(150, 134, 380, 12, 'is-shaft', 6) + k.box(64, 44, 34, 192, 'is-seg is-b1', 8) + k.box(104, 26, 44, 228, 'is-seg is-b1', 8) + k.box(532, 92, 22, 96, 'is-seg is-hot', 6) + k.box(558, 108, 14, 64, 'is-seg is-hot', 5) +
        k.text(164, 56, '85%–90%', 'start', 'is-strong') + k.text(164, 77, '短期国债，几乎不会亏') + k.text(516, 210, '10%–15%', 'end', 'is-strong') + k.text(516, 231, '亏光也认，赚起来没有上限', 'end') +
        k.text(340, 122, '中间的“中等风险”，不碰', 'middle', 'is-note');
    }
  };
  // Drawn from a formula or published weights rather than sketched.
  const computed = { simons:'按公式计算：每次等额、互不相关、没算成本', bogle:'按公式计算，没算税', thorp:'按公式计算', swensen:'按公开比例计算', dalio:'按桥水公开的四格划分', fama:'示意图', taleb:'示意图' };

  // Small price sketches beside the situations.
  const scenes = {
    drop:[[4,20],[34,12],[60,16],[84,34],[116,46]], high:[[4,44],[30,30],[52,36],[80,20],[116,6]], panic:[[4,10],[36,8],[58,24],[78,42],[96,38],[116,48]],
    double:[[4,46],[40,42],[72,28],[116,6]], tip:[[4,46],[50,44],[82,38],[104,18],[116,4]]
  };
  function scene(id) {
    const points = M.path(scenes[id], { seed:scenes[id].length + id.length, amp:2.4, step:3 }), [x, y] = points.at(-1);
    return `<svg class="is-art is-scene" viewBox="0 0 124 54" aria-hidden="true"><path class="is-line is-price" d="${d(points)}"/><circle class="is-dot" cx="${x}" cy="${y}" r="3.5"/></svg>`;
  }

  function draw(id, { mini = false, label = '' } = {}) {
    return `<svg class="is-art${mini ? ' is-mini' : ''}" viewBox="${mini ? '24 10 592 276' : `0 0 ${W} ${H}`}" ${mini ? 'aria-hidden="true"' : `role="img" aria-label="${label}"`}>${art[id](kit(mini))}</svg>`;
  }
  window.ChanghengInvestingStylesArt = { draw, scene, ids:Object.keys(art), basis:id => computed[id] || '示意图，不是真实走势' };
})();
