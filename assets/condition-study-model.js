(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChanghengConditionStudyModel = factory();
})(typeof window === 'object' ? window : this, function () {
  'use strict';
  // Signal-day readings use that close and earlier ones only. An optional observation period
  // follows the signal day; forward results then start from the close that ends it.
  const horizonChoices = Object.freeze([1, 2, 3, 4, 5, 10, 21, 63, 126, 252, 504]);
  const defaultHorizons = Object.freeze([5, 21, 63, 252]);
  const waits = Object.freeze([1, 2, 3, 4, 5, 10, 21, 42, 63, 126, 252]);
  const eras = Object.freeze({ all:null, exclude_dotcom:Object.freeze(['2000-01-01', '2002-12-31']) });
  const lookback = 63, chartAfter = 252, mature = 5;
  const dayMs = 86400000;
  const tolerance = 1e-9;
  const COMPLETE = 1, PENDING = 2, GAP = 3, MISSING = 4;
  const obsNames = ['', 'complete', 'pending', 'gap', 'missingHigh'];
  const groups = Object.freeze([
    Object.freeze(['move', '近期涨跌']), Object.freeze(['range', '距高点与低点']),
    Object.freeze(['trend', '均线位置']), Object.freeze(['rhythm', '波动与节奏']),
    Object.freeze(['prior', '信号前一日']), Object.freeze(['calendar', '日历']), Object.freeze(['obs', '观察期'])
  ]);
  // Adjustable lookbacks: N for the extra return and drawdown windows, the size of a "big drop" (shared by the seven
  // big-drop rows), N for the comparison with the other index, and N for the moving average (shared by its four rows).
  const params = Object.freeze({
    rNDays:Object.freeze({ min:1, max:2520, integer:true, fallback:10 }),
    ddNDays:Object.freeze({ min:2, max:2520, integer:true, fallback:63 }),
    dropsPct:Object.freeze({ min:0.01, max:99.99, integer:false, fallback:5 }),
    relNDays:Object.freeze({ min:1, max:2520, integer:true, fallback:21 }),
    maNDays:Object.freeze({ min:2, max:2520, integer:true, fallback:20 })
  });
  const metric = spec => Object.freeze(spec);
  // `mode` sets how a range is suggested around a reading: 'run' (a signed run against a line) and 'streak' (a signed run
  // of weeks or months) keep the reading's side; 'zero' (a signed distance from a date) runs from the date to the reading.
  // `exact` rows take the reference reading itself when matched to it.
  const metrics = Object.freeze([
    metric({ id:'r1', group:'move', label:'当日涨跌', unit:'%', step:0.5, days:1 }),
    metric({ id:'r1p', group:'move', label:'前一日涨跌', hint:'信号日之前一天', unit:'%', step:0.5 }),
    metric({ id:'r3', group:'move', label:'近 3 日涨跌', unit:'%', step:0.5, days:3 }),
    metric({ id:'r5', group:'move', label:'近 5 日涨跌', hint:'约1周', unit:'%', step:0.5, days:5 }),
    metric({ id:'r21', group:'move', label:'近 21 日涨跌', hint:'约1个月', unit:'%', step:1, days:21 }),
    metric({ id:'r63', group:'move', label:'近 63 日涨跌', hint:'约3个月', unit:'%', step:2, days:63 }),
    metric({ id:'r252', group:'move', label:'近 252 日涨跌', hint:'约1年', unit:'%', step:5, days:252 }),
    metric({ id:'rN', group:'move', label:'近 N 日涨跌', unit:'%', step:1, param:'rNDays' }),
    metric({ id:'ytd', group:'move', label:'年初至今涨跌', hint:'相对上年末收盘', unit:'%', step:1 }),
    metric({ id:'worst21', group:'move', label:'近 21 日最差单日', hint:'含当日', unit:'%', step:0.5 }),
    metric({ id:'best21', group:'move', label:'近 21 日最好单日', hint:'含当日', unit:'%', step:0.5 }),
    metric({ id:'ups10', group:'move', label:'近 10 日收涨天数', hint:'含当日', unit:'天', step:1, min:0, max:10, integer:true }),
    metric({ id:'drops', group:'move', label:'近 21 日大跌天数', hint:'不含当日', unit:'天', step:1, min:0, max:21, integer:true, param:'dropsPct' }),
    metric({ id:'sinceDrop', group:'move', label:'距上次大跌的交易日数', hint:'当日大跌为 0', unit:'日', step:1, min:0, integer:true, param:'dropsPct' }),
    metric({ id:'recovery', group:'move', label:'大跌后的收复比例', hint:'近 252 日最近一次', unit:'%', step:10, param:'dropsPct' }),
    // The same two readings for the latest big drop not yet won back, followed for 252 sessions after it.
    metric({ id:'sinceOpen', group:'move', label:'距未收复大跌的交易日数', hint:'已收复的大跌不算', unit:'日', step:1, min:0, max:252, integer:true, param:'dropsPct' }),
    metric({ id:'openRecovery', group:'move', label:'未收复大跌的收复比例', hint:'与上一行同一次大跌', unit:'%', step:10, param:'dropsPct' }),
    // The day such a drop is won back: the sessions since it, unknown on any other day.
    metric({ id:'backAge', group:'move', label:'当日收复的大跌距今交易日数', hint:'收盘首次回到跌前收盘', unit:'日', step:1, min:1, max:253, integer:true, param:'dropsPct' }),
    // Two such falls at most 21 sessions apart, followed from the second until the close has won back both.
    metric({ id:'pairAge', group:'move', label:'距连续两次大跌的交易日数', hint:'从第二次算起，都收复后不算', unit:'日', step:1, min:0, max:252, integer:true, param:'dropsPct' }),
    metric({ id:'peer1', group:'move', label:'另一指数当日涨跌', unit:'%', step:0.5, source:'peer' }),
    metric({ id:'relN', group:'move', label:'近 N 日相对另一指数', hint:'涨跌之差', unit:'个百分点', step:0.5, param:'relNDays', source:'peer' }),
    metric({ id:'dd252', group:'range', label:'距 252 日最高收盘', hint:'回撤', unit:'%', step:1, min:0 }),
    metric({ id:'ddN', group:'range', label:'距近 N 日最高收盘', hint:'回撤', unit:'%', step:1, min:0, param:'ddNDays' }),
    metric({ id:'ddMax', group:'range', label:'距历史最高收盘', hint:'回撤', unit:'%', step:1, min:0 }),
    metric({ id:'rise252', group:'range', label:'高于 252 日最低收盘', unit:'%', step:1, min:0 }),
    metric({ id:'since252', group:'range', label:'252 日最高收盘后', hint:'已过交易日', unit:'日', step:5, min:0, max:251, integer:true }),
    metric({ id:'lowGap', group:'range', label:'上次收于 252 日最低后', hint:'已过交易日，不含当日', unit:'日', step:5, min:1, integer:true }),
    metric({ id:'ma50', group:'trend', label:'收盘相对 50 日均线', unit:'%', step:1 }),
    metric({ id:'ma200', group:'trend', label:'收盘相对 200 日均线', unit:'%', step:1 }),
    metric({ id:'maN', group:'trend', label:'收盘相对 N 日均线', unit:'%', step:1, param:'maNDays' }),
    metric({ id:'runN', group:'trend', label:'N 日均线上方连续天数', hint:'下方为负', unit:'日', step:1, integer:true, param:'maNDays', mode:'run' }),
    // Whether the line itself is rising or falling: its change over the latest 21 sessions.
    metric({ id:'maSlope', group:'trend', label:'N 日均线近 21 日变化', hint:'正值为均线上升', unit:'%', step:0.5, param:'maNDays' }),
    metric({ id:'cross', group:'trend', label:'50 日均线相对 200 日均线', unit:'%', step:1 }),
    metric({ id:'crossRun', group:'trend', label:'50 日线在 200 日线上方连续天数', hint:'下方为负', unit:'日', step:5, integer:true, mode:'run' }),
    metric({ id:'maCount', group:'trend', label:'收盘高于几条均线', hint:'5、10、20、60、120、250 日', unit:'条', step:1, min:0, max:6, integer:true }),
    // VIX is Cboe's S&P 500 options index; it is used for both indices and matched by date only.
    metric({ id:'vix', group:'rhythm', label:'VIX 收盘', hint:'标普500期权隐含波动率', unit:'', step:1, min:0, source:'vix' }),
    metric({ id:'vix1', group:'rhythm', label:'VIX 当日变化', unit:'%', step:5, source:'vix' }),
    metric({ id:'vix5', group:'rhythm', label:'VIX 近 5 日变化', unit:'%', step:5, source:'vix' }),
    metric({ id:'vixdd', group:'rhythm', label:'VIX 距近 21 日最高', hint:'回落', unit:'%', step:5, min:0, source:'vix' }),
    metric({ id:'vix63p', group:'rhythm', label:'VIX 前 63 日最高', hint:'不含当日', unit:'', step:1, min:0, source:'vix' }),
    metric({ id:'vol21', group:'rhythm', label:'21 日年化波动率', unit:'%', step:1, min:0 }),
    metric({ id:'rsi14', group:'rhythm', label:'14 日 RSI', unit:'', step:1, min:0, max:100 }),
    metric({ id:'down', group:'rhythm', label:'连续收跌', unit:'日', step:1, min:0, integer:true }),
    metric({ id:'up', group:'rhythm', label:'连续收涨', unit:'日', step:1, min:0, integer:true }),
    metric({ id:'weeks', group:'rhythm', label:'连续收涨周数', hint:'收跌为负，含本周', unit:'周', step:1, integer:true, mode:'streak' }),
    metric({ id:'months', group:'rhythm', label:'连续收涨月数', hint:'收跌为负，含本月', unit:'个月', step:1, integer:true, mode:'streak' }),
    // The same readings as of the session before the signal day, so a large signal-day move is left out.
    metric({ id:'ma200p', group:'prior', label:'前一日相对 200 日均线', unit:'%', step:1 }),
    metric({ id:'runNp', group:'prior', label:'前一日 N 日均线上方连续天数', hint:'下方为负', unit:'日', step:1, integer:true, param:'maNDays', mode:'run' }),
    metric({ id:'dd252p', group:'prior', label:'前一日距 252 日最高收盘', hint:'回撤', unit:'%', step:1, min:0 }),
    // How deep the fall from the high has gone so far, as of the session before: the deepest close below that high since
    // it was set. The first close of a fall to reach a depth reads less than that depth here.
    metric({ id:'deep252p', group:'prior', label:'前一日为止距 252 日最高收盘最深', hint:'该高点以来的最大回撤', unit:'%', step:1, min:0 }),
    metric({ id:'deepMaxp', group:'prior', label:'前一日为止距历史最高收盘最深', hint:'该高点以来的最大回撤', unit:'%', step:1, min:0 }),
    metric({ id:'vol21p', group:'prior', label:'前一日 21 日年化波动率', unit:'%', step:1, min:0 }),
    // Positions in the calendar, known in advance.
    metric({ id:'midterm', group:'calendar', label:'距中期选举日', hint:'日历日，选前为负', unit:'天', step:5, integer:true, mode:'zero' }),
    metric({ id:'election', group:'calendar', label:'距总统大选日', hint:'日历日，选前为负', unit:'天', step:5, integer:true, mode:'zero' }),
    metric({ id:'term', group:'calendar', label:'总统任期第几年', hint:'中期选举为第 2 年', unit:'年', step:1, min:1, max:4, integer:true, exact:true }),
    metric({ id:'month', group:'calendar', label:'月份', unit:'月', step:1, min:1, max:12, integer:true, exact:true }),
    metric({ id:'weekday', group:'calendar', label:'星期', unit:'', step:1, min:1, max:5, integer:true, exact:true }),
    // Known only once the observation period after the signal day has finished.
    metric({ id:'recov', group:'obs', label:'观察期内收复前一日收盘', choice:true, source:'obs' }),
    metric({ id:'broke', group:'obs', label:'观察期内跌破信号日收盘', choice:true, source:'obs' }),
    metric({ id:'rebound', group:'obs', label:'期末收回比例', hint:'收回信号日跌幅', unit:'%', step:10, source:'obs' }),
    metric({ id:'obsMove', group:'obs', label:'观察期涨跌', hint:'期末相对信号日收盘', unit:'%', step:1, source:'obs' })
  ]);
  const byId = Object.freeze(Object.fromEntries(metrics.map(m => [m.id, m])));
  const dynamicIds = Object.freeze(['rN', 'ddN', 'drops', 'sinceDrop', 'recovery', 'sinceOpen', 'openRecovery', 'backAge', 'pairAge', 'peer1', 'relN', 'maN', 'runN', 'maSlope', 'runNp', 'recov', 'broke', 'rebound', 'obsMove']);
  // Market state first, then the speed of the move, then trend and volatility.
  const fitOrder = Object.freeze(['dd252', 'r21', 'r5', 'r1', 'ma200', 'vix', 'vol21', 'r3', 'r63']);
  const fitDefaults = Object.freeze({ width:0.75, minEpisodes:10, tail:0.1 });
  const round = value => Number(value.toFixed(6));
  const floorStep = (value, step) => round(Math.floor(value / step + tolerance) * step);
  const ceilStep = (value, step) => round(Math.ceil(value / step - tolerance) * step);
  const twoDecimals = value => Math.abs(Math.round(value * 100) - value * 100) < 1e-6;
  const validParam = (key, value) => {
    const p = params[key];
    return !!p && Number.isFinite(value) && value >= p.min && value <= p.max && (p.integer ? Number.isInteger(value) : twoDecimals(value));
  };
  const validWait = value => Number.isInteger(value) && value >= 0 && value <= 252;
  const validEra = value => Object.hasOwn(eras, value);
  // The first problem with a range, or null: each bound's own value is checked before the order of the two.
  function rangeIssue(id, range) {
    const m = byId[id];
    if (!m || !range || typeof range !== 'object') return 'metric';
    const { lo = null, hi = null } = range;
    if (lo === null && hi === null) return 'empty';
    if (m.choice) return lo === hi && (lo === 0 || lo === 1) ? null : 'choice';
    for (const v of [lo, hi]) {
      if (v === null) continue;
      if (!Number.isFinite(v)) return 'number';
      if (Math.abs(v) > 100000) return 'size';
      if (m.integer && !Number.isInteger(v)) return 'integer';
      if (!twoDecimals(v)) return 'decimals';
    }
    return lo !== null && hi !== null && lo > hi ? 'order' : null;
  }
  const validRange = (id, range) => rangeIssue(id, range) === null;
  function parseRange(text) {
    const match = /^(-?\d+(?:\.\d+)?)?~(-?\d+(?:\.\d+)?)?$/.exec(String(text ?? ''));
    if (!match || (match[1] === undefined && match[2] === undefined)) return null;
    return { lo:match[1] === undefined ? null : Number(match[1]), hi:match[2] === undefined ? null : Number(match[2]) };
  }
  const formatRange = ({ lo = null, hi = null }) => (lo ?? '') + '~' + (hi ?? '');

  function quantile(sorted, p) {
    if (!sorted.length) return null;
    const at = (sorted.length - 1) * p, lo = Math.floor(at), hi = Math.ceil(at);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (at - lo);
  }
  // Number of sorted values below (strict) or at most (inclusive) the value.
  function rank(sorted, value, inclusive) {
    let lo = 0, hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (inclusive ? sorted[mid] <= value : sorted[mid] < value) lo = mid + 1; else hi = mid;
    }
    return lo;
  }
  function summarize(values) {
    const sorted = values.slice().sort((a, b) => a - b), n = sorted.length;
    if (!n) return { n:0, median:null, mean:null, upPct:null, min:null, max:null };
    return { n, median:quantile(sorted, .5), mean:sorted.reduce((a, b) => a + b, 0) / n,
      upPct:100 * sorted.filter(v => v > 0).length / n, min:sorted[0], max:sorted[n - 1] };
  }

  const isoDay = date => {
    const stamp = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date + 'T00:00:00Z') : NaN;
    return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === date ? stamp : NaN;
  };
  // [ISO date, value] pairs, strictly ascending; anything else is refused rather than guessed.
  function byDate(rows, message) {
    if (!Array.isArray(rows)) throw new Error(message);
    const out = new Map();
    let previous = '';
    for (const row of rows) {
      const [date] = Array.isArray(row) ? row : [];
      if (!Array.isArray(row) || row.length !== 2 || !Number.isFinite(isoDay(date)) || date <= previous) throw new Error(message);
      out.set(date, row[1]);
      previous = date;
    }
    return out;
  }
  // Optional VIX closes; days off the index calendar are ignored.
  function vixByDate(vix) {
    const out = byDate(vix, 'VIX 日线的日期、顺序或读数有误');
    for (const close of out.values()) if (!Number.isFinite(close) || close <= 0) throw new Error('VIX 日线的日期、顺序或读数有误');
    if (out.size < 2) throw new Error('VIX 日线过短');
    return out;
  }
  const blank = n => new Float64Array(n).fill(NaN);
  function statsOf(dates, values) {
    const sorted = values.filter(Number.isFinite).sort(), first = values.findIndex(Number.isFinite);
    return { n:sorted.length, sorted, first:first < 0 ? null : dates[first] };
  }
  // A one-session fall strictly beyond the threshold, at full price precision.
  function isDrop(prior, close, threshold) {
    const boundary = prior * (100 - threshold) / 100;
    return boundary - close > Number.EPSILON * prior * 2;
  }

  // Which side of a line a close is on: 1 above, −1 below, 0 on it (to a part in 10¹⁰, so a flat history sits on its average).
  const sideOf = (close, line) => Math.abs(close - line) <= Math.abs(close) * 1e-10 ? 0 : Math.sign(close - line);
  // The average of the latest `days` closes, today included, inside one history. A sliding sum keeps the rounding to the
  // size of one window.
  function averageOver({ n, closes, starts }, days) {
    const out = blank(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      if (i === starts[i]) sum = 0;
      sum += closes[i];
      if (i - days >= starts[i]) sum -= closes[i - days];
      if (i - days + 1 >= starts[i]) out[i] = sum / days;
    }
    return out;
  }
  const countAverages = Object.freeze([5, 10, 20, 60, 120, 250]);
  // Signed runs from the side of each session (NaN when unknown): +k after k sessions in a row on the positive side, −k on
  // the negative side, 0 on the line. A run that reaches back to the first session with a side has an unknown length.
  function runOf(sides) {
    const out = blank(sides.length);
    for (let i = 0; i < sides.length; i++) {
      const side = sides[i], before = i ? sides[i - 1] : NaN;
      if (!Number.isFinite(side)) continue;
      out[i] = side === 0 ? 0 : !Number.isFinite(before) ? NaN : before === side ? out[i - 1] + side : side;
    }
    return out;
  }
  // Weekly or monthly bars: a week runs Monday to Friday, a month is the calendar month, and each closes on its last
  // session; the current one runs to the signal day. The run counts bars in a row that closed above (positive) or below
  // (negative) the bar before. `periodOf` names the bar a date belongs to.
  function periodRuns(dates, closes, starts, periodOf) {
    const n = closes.length, out = blank(n);
    let period = NaN, before = NaN, side = NaN, run = NaN;
    const direction = (close, base) => Number.isFinite(base) ? Math.sign(close - base) : NaN;
    const extend = (now, priorSide, priorRun) => !Number.isFinite(now) ? NaN : now === 0 ? 0 : !Number.isFinite(priorSide) ? NaN :
      priorSide === now ? priorRun + now : now;
    for (let i = 0; i < n; i++) {
      const at = periodOf(dates[i]);
      if (i === starts[i]) { period = at; before = NaN; side = NaN; run = NaN; }
      else if (at !== period) {
        // The bar that ended with the session before becomes the last finished bar.
        const ended = direction(closes[i - 1], before);
        run = extend(ended, side, run);
        side = ended;
        before = closes[i - 1];
        period = at;
      }
      out[i] = extend(direction(closes[i], before), side, run);
    }
    return out;
  }
  const weekOf = date => { const stamp = isoDay(date); return stamp - ((new Date(stamp).getUTCDay() + 6) % 7) * dayMs; };
  const monthOf = date => date.slice(0, 7);
  // US federal elections fall on the Tuesday after the first Monday of November: midterms in years 1950 + 4k, presidential
  // elections in years 1948 + 4k. The distance is in calendar days to the nearer one: negative before it, positive after
  // it, 0 on election day.
  const electionDay = year => { const weekday = new Date(Date.UTC(year, 10, 1)).getUTCDay(); return Date.UTC(year, 10, 2 + (8 - weekday) % 7); };
  function fromVote(stamp, year, base) {
    const voteYear = year - ((year - base) % 4 + 4) % 4, held = electionDay(voteYear);
    const last = stamp >= held ? held : electionDay(voteYear - 4), next = stamp >= held ? electionDay(voteYear + 4) : held;
    const since = Math.round((stamp - last) / dayMs), until = Math.round((next - stamp) / dayMs);
    return since <= until ? since : -until;
  }

  // Input: [ISO trading date, positive price-index close] pairs, strictly ascending.
  function compute(series, { vix = null } = {}) {
    if (!Array.isArray(series) || series.length < 2) throw new Error('指数收盘序列过短');
    const n = series.length, last = n - 1, dates = new Array(n), closes = new Float64Array(n), starts = new Int32Array(n);
    let start = 0, previous = NaN;
    for (let i = 0; i < n; i++) {
      const row = series[i], date = row?.[0], close = row?.[1], stamp = isoDay(date);
      if (!Array.isArray(row) || row.length !== 2 || !Number.isFinite(stamp) || (i && stamp <= previous) || !Number.isFinite(close) || close <= 0)
        throw new Error('指数收盘序列的日期、顺序或点位有误');
      // A known outage of more than ten calendar days starts a fresh history; windows never bridge it.
      if (i && stamp - previous > 10 * dayMs) start = i;
      dates[i] = date; closes[i] = close; starts[i] = start; previous = stamp;
    }
    const has = (i, k) => i - k >= starts[i];
    const values = {};
    for (const m of metrics) if (m.days) {
      const out = blank(n);
      for (let i = 1; i < n; i++) if (has(i, m.days)) out[i] = (closes[i] / closes[i - m.days] - 1) * 100;
      values[m.id] = out;
    }
    const worst = blank(n), best = blank(n), ups = blank(n);
    for (let i = 1; i < n; i++) if (has(i, 21)) {
      let low = Infinity, high = -Infinity;
      for (let j = i - 20; j <= i; j++) { low = Math.min(low, values.r1[j]); high = Math.max(high, values.r1[j]); }
      worst[i] = low;
      best[i] = high;
    }
    for (let i = 1; i < n; i++) if (has(i, 10)) {
      let k = 0;
      for (let j = i - 9; j <= i; j++) if (closes[j] > closes[j - 1]) k++;
      ups[i] = k;
    }
    // Year to date: against the last close of the previous calendar year, inside the same history.
    const ytd = blank(n);
    for (let i = 1, yearEnd = -1; i < n; i++) {
      if (dates[i].slice(0, 4) !== dates[i - 1].slice(0, 4)) yearEnd = i - 1;
      if (yearEnd >= starts[i]) ytd[i] = (closes[i] / closes[yearEnd] - 1) * 100;
    }
    Object.assign(values, { worst21:worst, best21:best, ups10:ups, ytd });
    // With each high, the deepest close below it since it was set (0 on the day of the high itself).
    const dd = blank(n), rise = blank(n), since = blank(n), ddMax = blank(n), deep252 = blank(n), deepMax = blank(n);
    let peak = -Infinity, deepest = 0;
    for (let i = 0; i < n; i++) {
      if (i === starts[i]) { peak = -Infinity; deepest = 0; }
      if (closes[i] >= peak) { peak = closes[i]; deepest = 0; } else deepest = Math.max(deepest, (1 - closes[i] / peak) * 100);
      if (!has(i, 251)) continue;
      // Ties keep the most recent equal high.
      let high = -Infinity, at = i, low = Infinity;
      for (let j = i - 251; j <= i; j++) {
        if (closes[j] >= high) { high = closes[j]; at = j; }
        low = Math.min(low, closes[j]);
      }
      let below = 0;
      for (let j = at + 1; j <= i; j++) below = Math.max(below, (1 - closes[j] / high) * 100);
      dd[i] = (1 - closes[i] / high) * 100;
      rise[i] = (closes[i] / low - 1) * 100;
      since[i] = i - at;
      ddMax[i] = (1 - closes[i] / peak) * 100;
      deep252[i] = below;
      deepMax[i] = deepest;
    }
    // Sessions since the latest earlier close at its own 252-day low, inside the same history; unknown before the first one.
    const lowGap = blank(n);
    for (let i = 0, lastLow = -1; i < n; i++) {
      if (i === starts[i]) lastLow = -1;
      if (lastLow >= 0) lowGap[i] = i - lastLow;
      if (rise[i] <= tolerance) lastLow = i;
    }
    Object.assign(values, { dd252:dd, ddMax, rise252:rise, since252:since, lowGap });
    // Deviations from today's close keep a flat decimal history exactly on its average.
    const offset = (i, k) => {
      let sum = 0;
      for (let j = i - k + 1; j <= i; j++) sum += closes[j] - closes[i];
      return sum / k;
    };
    const ma50 = blank(n), ma200 = blank(n), cross = blank(n);
    for (let i = 0; i < n; i++) {
      // `+ 0` turns −0 from an exactly flat history into 0.
      if (has(i, 49)) { const o = offset(i, 50); ma50[i] = -o / (closes[i] + o) * 100 + 0; }
      if (has(i, 199)) {
        const o50 = offset(i, 50), o200 = offset(i, 200);
        ma200[i] = -o200 / (closes[i] + o200) * 100 + 0;
        cross[i] = (o50 - o200) / (closes[i] + o200) * 100 + 0;
      }
    }
    Object.assign(values, { ma50, ma200, cross });
    const vol = blank(n);
    for (let i = 1; i < n; i++) if (has(i, 21)) {
      const logs = [];
      for (let j = i - 20; j <= i; j++) logs.push(Math.log(closes[j] / closes[j - 1]));
      const mean = logs.reduce((a, b) => a + b, 0) / logs.length;
      vol[i] = Math.sqrt(logs.reduce((sum, v) => sum + (v - mean) ** 2, 0) / (logs.length - 1) * 252) * 100;
    }
    values.vol21 = vol;
    // Wilder's 14-day RSI: a simple average for the first 14 changes, then (13 × previous + today) / 14.
    const rsi = blank(n);
    let gain = 0, loss = 0;
    for (let i = 0; i < n; i++) {
      if (i === starts[i]) { gain = 0; loss = 0; continue; }
      const change = closes[i] - closes[i - 1], up = Math.max(change, 0), down = Math.max(-change, 0), k = i - starts[i];
      if (k <= 14) { gain += up / 14; loss += down / 14; }
      else { gain = (gain * 13 + up) / 14; loss = (loss * 13 + down) / 14; }
      if (k >= 14) rsi[i] = loss === 0 ? (gain === 0 ? 50 : 100) : 100 - 100 / (1 + gain / loss);
    }
    values.rsi14 = rsi;
    // A streak that reaches back to the first close of a history has an unknown length.
    const down = blank(n), up = blank(n);
    for (let i = 0; i < n; i++) {
      if (i === starts[i]) continue;
      down[i] = closes[i] < closes[i - 1] ? down[i - 1] + 1 : 0;
      up[i] = closes[i] > closes[i - 1] ? up[i - 1] + 1 : 0;
    }
    Object.assign(values, { down, up });
    // The prior session's own reading, never one from across an outage.
    const prior = source => {
      const out = blank(n);
      for (let i = 1; i < n; i++) if (has(i, 1)) out[i] = source[i - 1];
      return out;
    };
    Object.assign(values, { ma200p:prior(ma200), dd252p:prior(dd), vol21p:prior(vol), r1p:prior(values.r1), deep252p:prior(deep252), deepMaxp:prior(deepMax) });
    const crossSides = blank(n);
    for (let i = 0; i < n; i++) if (Number.isFinite(cross[i])) crossSides[i] = Math.abs(cross[i]) <= 1e-9 ? 0 : Math.sign(cross[i]);
    values.crossRun = runOf(crossSides);
    const maCount = blank(n), lines = countAverages.map(d => averageOver({ n, closes, starts }, d));
    for (let i = 0; i < n; i++) if (has(i, 249)) {
      let k = 0;
      for (const line of lines) if (sideOf(closes[i], line[i]) > 0) k++;
      maCount[i] = k;
    }
    values.maCount = maCount;
    values.weeks = periodRuns(dates, closes, starts, weekOf);
    values.months = periodRuns(dates, closes, starts, monthOf);
    const midterm = blank(n), election = blank(n), term = blank(n), month = blank(n), weekday = blank(n);
    for (let i = 0; i < n; i++) {
      const stamp = isoDay(dates[i]), year = Number(dates[i].slice(0, 4));
      midterm[i] = fromVote(stamp, year, 1950);
      election[i] = fromVote(stamp, year, 1948);
      term[i] = (year - 1) % 4 + 1;
      month[i] = Number(dates[i].slice(5, 7));
      weekday[i] = new Date(stamp).getUTCDay() || 7;
    }
    Object.assign(values, { midterm, election, term, month, weekday });
    // A VIX reading exists only for a session with its own Cboe close on that date; nothing is carried forward.
    const vixClose = blank(n), vixChange = blank(n), vixDates = vix ? vixByDate(vix) : null;
    if (vixDates) {
      for (let i = 0; i < n; i++) if (vixDates.has(dates[i])) vixClose[i] = vixDates.get(dates[i]);
      for (let i = 0; i < n; i++) if (has(i, 5) && Number.isFinite(vixClose[i]) && Number.isFinite(vixClose[i - 5]))
        vixChange[i] = (vixClose[i] / vixClose[i - 5] - 1) * 100;
    }
    // VIX against its own close the session before, and how far it sits below its highest close of the latest 21 sessions
    // (a missing day inside the window is skipped, the signal day's own close is required).
    const vixDay = blank(n), vixOff = blank(n);
    if (vixDates) {
      for (let i = 0; i < n; i++) if (has(i, 1) && Number.isFinite(vixClose[i]) && Number.isFinite(vixClose[i - 1]))
        vixDay[i] = (vixClose[i] / vixClose[i - 1] - 1) * 100;
      for (let i = 0; i < n; i++) if (has(i, 20) && Number.isFinite(vixClose[i])) {
        let top = vixClose[i];
        for (let j = i - 20; j < i; j++) if (Number.isFinite(vixClose[j])) top = Math.max(top, vixClose[j]);
        vixOff[i] = (1 - vixClose[i] / top) * 100 + 0;
      }
    }
    // The highest VIX close of the 63 sessions before the signal day, skipping missing days, once the window lies inside
    // the VIX history.
    const vixKeys = vixDates ? [...vixDates.keys()] : [], vixTop = blank(n);
    if (vixDates) for (let i = 0; i < n; i++) if (has(i, 63) && dates[i - 63] >= vixKeys[0]) {
      let top = -Infinity;
      for (let j = i - 63; j < i; j++) if (Number.isFinite(vixClose[j])) top = Math.max(top, vixClose[j]);
      if (top > -Infinity) vixTop[i] = top;
    }
    Object.assign(values, { vix:vixClose, vix1:vixDay, vix5:vixChange, vixdd:vixOff, vix63p:vixTop });
    const vixInfo = vixDates ? { first:vixKeys[0], asOf:vixKeys[vixKeys.length - 1],
      missing:dates.filter((d, i) => d >= vixKeys[0] && d <= vixKeys[vixKeys.length - 1] && !Number.isFinite(vixClose[i])) } : null;

    const stats = {};
    for (const m of metrics) if (values[m.id]) stats[m.id] = statsOf(dates, values[m.id]);
    // Forward outcomes from every close: the baseline and the samples share one calculation.
    const outcomes = {}, longest = horizonChoices[horizonChoices.length - 1], slots = new Array(longest + 1).fill(null);
    for (const h of horizonChoices) slots[h] = outcomes[h] = { pct:blank(n), drawdown:blank(n), low:blank(n) };
    for (let i = 0; i < n; i++) {
      const base = closes[i], end = Math.min(last, i + longest);
      let top = base, bottom = base, worstDrawdown = 0;
      for (let j = i + 1; j <= end && starts[j] === starts[i]; j++) {
        const close = closes[j];
        if (close > top) top = close;
        if (close < bottom) bottom = close;
        const drawdown = (close / top - 1) * 100;
        if (drawdown < worstDrawdown) worstDrawdown = drawdown;
        const slot = slots[j - i];
        if (slot) {
          slot.pct[i] = (close / base - 1) * 100;
          slot.drawdown[i] = worstDrawdown;
          slot.low[i] = (bottom / base - 1) * 100;
        }
      }
    }
    return { framed:false, n, dates, closes, starts, values, stats, outcomes, last, first:dates[0], asOf:dates[last], vix:vixInfo };
  }

  function returnOver({ n, closes, starts }, days) {
    const out = blank(n);
    for (let i = 0; i < n; i++) if (i - days >= starts[i]) out[i] = (closes[i] / closes[i - days] - 1) * 100;
    return out;
  }
  // The highest close among the latest `days` closes, today included; a descending deque keeps it O(n).
  function drawdownOver({ n, closes, starts }, days) {
    const out = blank(n), queue = new Int32Array(n);
    let head = 0, tail = 0;
    for (let i = 0; i < n; i++) {
      if (i === starts[i]) head = tail = 0;
      const first = i - days + 1;
      while (head < tail && queue[head] < first) head++;
      while (head < tail && closes[queue[tail - 1]] <= closes[i]) tail--;
      queue[tail++] = i;
      if (first >= starts[i]) out[i] = (1 - closes[i] / closes[queue[head]]) * 100;
    }
    return out;
  }
  // One-session falls strictly beyond `pct` among the 21 sessions before the signal day.
  function dropCount({ n, closes, starts }, pct) {
    const out = blank(n);
    for (let i = 0; i < n; i++) {
      if (i - 22 < starts[i]) continue;
      let count = 0;
      for (let j = i - 21; j < i; j++) if (isDrop(closes[j - 1], closes[j], pct)) count++;
      out[i] = count;
    }
    return out;
  }
  // The other index over the same two adjacent closing dates; anything else stays unknown.
  function peerMove({ n, dates, starts }, peer) {
    const index = new Map([...byDate(peer, '对照指数日线的日期或顺序无效').keys()].map((date, j) => [date, j]));
    const out = blank(n);
    for (let i = 1; i < n; i++) {
      if (i - 1 < starts[i]) continue;
      const j = index.get(dates[i]);
      if (!(j > 0) || peer[j - 1][0] !== dates[i - 1]) continue;
      const before = peer[j - 1][1], after = peer[j][1];
      if (Number.isFinite(before) && before > 0 && Number.isFinite(after) && after > 0) out[i] = (after / before - 1) * 100;
    }
    return out;
  }
  // The latest one-session fall beyond `pct` at or before each close, inside the same history; −1 when there is none yet.
  function lastDrops({ n, closes, starts }, pct) {
    const out = new Int32Array(n).fill(-1);
    for (let i = 0; i < n; i++) if (i > starts[i]) out[i] = isDrop(closes[i - 1], closes[i], pct) ? i : out[i - 1];
    return out;
  }
  // Sessions since that fall: 0 on the day of the fall, unknown before the first one in the history.
  function sinceDropOver(data, pct) {
    const last = lastDrops(data, pct), out = blank(data.n);
    for (let i = 0; i < data.n; i++) if (last[i] >= 0) out[i] = i - last[i];
    return out;
  }
  // How much of the latest such fall among the latest 252 sessions the close has won back: 0 at the close of the fall, 100
  // back at the close before it, negative below the close of the fall. Unknown without a fall in that window.
  function recoveryOver(data, pct) {
    const { n, closes } = data, last = lastDrops(data, pct), out = blank(n);
    for (let i = 0; i < n; i++) {
      const j = last[i];
      if (j >= 0 && i - j < 252) out[i] = (closes[i] - closes[j]) / (closes[j - 1] - closes[j]) * 100 + 0;
    }
    return out;
  }
  // The latest fall beyond `pct` among the latest 253 sessions (at most 252 sessions ago, the day of the fall included) that
  // no later close has won back: none since has closed at or above the close before it. A fall that was won back is done
  // with, so an earlier one still below its mark is followed behind it. Returns the sessions since that fall (0 on the day
  // of the fall) and how much of it the close has won back, as in `recoveryOver` and so below 100; both unknown without one.
  function openOver(data, pct) {
    const { n, closes, starts } = data, since = blank(n), share = blank(n);
    for (let i = 0; i < n; i++) {
      let top = -Infinity;
      for (let j = i; j > starts[i] && j >= i - 252; j--) {
        if (top < closes[j - 1] && isDrop(closes[j - 1], closes[j], pct)) {
          since[i] = i - j;
          share[i] = (closes[i] - closes[j]) / (closes[j - 1] - closes[j]) * 100 + 0;
          break;
        }
        if (closes[j] > top) top = closes[j];
      }
    }
    return { since, share };
  }
  // The day a close wins back a fall that no close since had won back, as `openOver` follows it the session before: the
  // sessions since the oldest such fall among the latest 253 sessions. Unknown on any other day. An older fall still open
  // always has a higher close before it than a later one, so the oldest fall won back is the largest recovery that day.
  function wonBackOver({ n, closes, starts }, pct) {
    const out = blank(n);
    for (let i = 1; i < n; i++) {
      let top = -Infinity, oldest = -1;
      for (let j = i - 1; j > starts[i] && j >= i - 253; j--) {
        if (top < closes[j - 1] && closes[i] >= closes[j - 1] && isDrop(closes[j - 1], closes[j], pct)) oldest = j;
        if (closes[j] > top) top = closes[j];
      }
      if (oldest >= 0) out[i] = i - oldest;
    }
    return out;
  }
  // The latest two falls beyond `pct` at most 21 sessions apart, the second among the latest 253 sessions, that no close
  // since the second has both won back: none has closed at or above the higher of the closes before the two falls. Two in
  // a row are consecutive falls, with none between them. As in `openOver`, a pair won back is done with and an earlier one
  // still open is followed behind it. Returns the sessions since the second fall (0 on its day) and since the first; both
  // unknown without such a pair.
  function pairOver({ n, closes, starts }, pct) {
    const age = blank(n), gap = blank(n), before = new Int32Array(n).fill(-1);
    for (let i = 0, last = -1; i < n; i++) {
      if (i === starts[i]) last = -1;
      else if (isDrop(closes[i - 1], closes[i], pct)) { before[i] = last; last = i; }
    }
    for (let i = 0; i < n; i++) {
      let top = -Infinity;
      for (let j = i; j > starts[i] && j >= i - 252; j--) {
        const a = before[j];
        if (a >= 0 && j - a <= 21 && top < Math.max(closes[a - 1], closes[j - 1])) { age[i] = i - j; gap[i] = i - a; break; }
        if (closes[j] > top) top = closes[j];
      }
    }
    return { age, gap };
  }
  // The other index's closes on the same dates; unknown on a date it has none.
  function peerCloses({ n, dates }, peer) {
    const map = byDate(peer, '对照指数日线的日期或顺序无效'), out = blank(n);
    for (let i = 0; i < n; i++) {
      const close = map.get(dates[i]);
      if (Number.isFinite(close) && close > 0) out[i] = close;
    }
    return out;
  }
  // This index's move over the latest `days` sessions less the other index's move between the same two dates, in points.
  function relOver({ n, closes, starts }, peerAt, days) {
    const out = blank(n);
    for (let i = 0; i < n; i++) {
      const j = i - days;
      if (j >= starts[i] && Number.isFinite(peerAt[i]) && Number.isFinite(peerAt[j])) out[i] = (closes[i] / closes[j] - peerAt[i] / peerAt[j]) * 100;
    }
    return out;
  }
  // The close against its `days`-day average, in percent, and the sessions in a row it has closed above it (negative: below).
  function maOver(data, days) {
    const line = averageOver(data, days), out = blank(data.n);
    for (let i = 0; i < data.n; i++) if (Number.isFinite(line[i]))
      out[i] = sideOf(data.closes[i], line[i]) === 0 ? 0 : (data.closes[i] / line[i] - 1) * 100;
    return out;
  }
  function runOver(data, days) {
    const line = averageOver(data, days), sides = blank(data.n);
    for (let i = 0; i < data.n; i++) if (Number.isFinite(line[i])) sides[i] = sideOf(data.closes[i], line[i]);
    return runOf(sides);
  }
  // How far the line has moved over the latest `slopeDays` sessions, in percent: positive while it rises.
  const slopeDays = 21;
  function slopeOver(data, days) {
    const line = averageOver(data, days), out = blank(data.n);
    for (let i = slopeDays; i < data.n; i++)
      if (i - slopeDays >= data.starts[i] && Number.isFinite(line[i]) && Number.isFinite(line[i - slopeDays])) out[i] = (line[i] / line[i - slopeDays] - 1) * 100;
    return out;
  }
  // The prior session's run, never one from across an outage.
  function priorRunOver(data, days) {
    const run = runOver(data, days), out = blank(data.n);
    for (let i = 1; i < data.n; i++) if (i - 1 >= data.starts[i]) out[i] = run[i - 1];
    return out;
  }
  // A daily high must be a positive number at or above that day's close; otherwise it is missing.
  function alignHighs({ n, dates, closes }, highs) {
    const out = blank(n);
    if (highs == null) return out;
    const map = byDate(highs, '盘中最高价历史日期或顺序无效');
    for (let i = 0; i < n; i++) {
      const high = map.get(dates[i]), close = closes[i];
      if (Number.isFinite(high) && high > 0 && high + Number.EPSILON * close * 4 >= close) out[i] = high;
    }
    return out;
  }
  // Every close may be a signal day. Its observation covers the next `wait` sessions, all inside one history.
  function observe(data, wait, basis, highs) {
    const { n, last, closes, starts } = data, high = basis === 'high' ? alignHighs(data, highs) : null;
    const status = new Uint8Array(n), touch = new Int32Array(n).fill(-1), missing = new Uint8Array(n);
    const recov = blank(n), broke = blank(n), rebound = blank(n), obsMove = blank(n);
    for (let i = 0; i < n; i++) {
      const end = i + wait, stop = Math.min(end, last);
      status[i] = starts[stop] !== starts[i] ? GAP : end > last ? PENDING : COMPLETE;
      if (status[i] !== COMPLETE) continue;
      const signal = closes[i], prior = i - 1 >= starts[i] ? closes[i - 1] : NaN;
      let first = -1, unknown = 0, below = 0;
      for (let k = i + 1; k <= end; k++) {
        const seen = high ? high[k] : closes[k];
        if (!Number.isFinite(seen)) unknown = 1;
        else if (first < 0 && seen >= prior) first = k;
        if (closes[k] < signal) below = 1;
      }
      missing[i] = unknown;
      // Judging recovery by highs needs every high in the period; such a close cannot become a sample.
      if (unknown) status[i] = MISSING;
      broke[i] = below;
      obsMove[i] = (closes[end] / signal - 1) * 100;
      if (!Number.isFinite(prior)) continue;
      if (!unknown) { recov[i] = first >= 0 ? 1 : 0; touch[i] = first; }
      if (prior > signal) rebound[i] = (closes[end] - signal) / (prior - signal) * 100;
    }
    return { wait, basis, high, status, touch, missing, recov, broke, rebound, obsMove };
  }

  // Settings that change readings, not conditions: lookbacks, observation period and its recovery basis,
  // and the optional peer and high histories. Studies and fits take the frame this returns.
  function frame(data, { params:given = {}, wait = 0, basis = 'close', peer = null, highs = null } = {}) {
    if (data?.framed) data = data.data;
    const p = {};
    for (const [key, spec] of Object.entries(params)) {
      const v = given[key] ?? spec.fallback;
      if (!validParam(key, v)) throw new Error('回看参数超出范围：' + key);
      p[key] = v;
    }
    if (!validWait(wait)) throw new Error('观察期须为 0–252 个交易日');
    if (basis !== 'close' && basis !== 'high') throw new Error('未知的收复判定');
    const peerAt = peer ? peerCloses(data, peer) : blank(data.n);
    const values = { ...data.values, rN:returnOver(data, p.rNDays), ddN:drawdownOver(data, p.ddNDays), drops:dropCount(data, p.dropsPct),
      sinceDrop:sinceDropOver(data, p.dropsPct), recovery:recoveryOver(data, p.dropsPct), peer1:peer ? peerMove(data, peer) : blank(data.n),
      relN:relOver(data, peerAt, p.relNDays), maN:maOver(data, p.maNDays), runN:runOver(data, p.maNDays), maSlope:slopeOver(data, p.maNDays),
      runNp:priorRunOver(data, p.maNDays) };
    const open = openOver(data, p.dropsPct);
    values.sinceOpen = open.since;
    values.openRecovery = open.share;
    values.backAge = wonBackOver(data, p.dropsPct);
    values.pairAge = pairOver(data, p.dropsPct).age;
    const obs = wait > 0 ? observe(data, wait, basis, highs) : null;
    for (const id of ['recov', 'broke', 'rebound', 'obsMove']) values[id] = obs ? obs[id] : blank(data.n);
    const stats = { ...data.stats };
    for (const id of dynamicIds) stats[id] = statsOf(data.dates, values[id]);
    return { ...data, framed:true, data, values, stats, params:p, wait, basis, obs, peer:!!peer, peerAt, cache:new Map() };
  }
  const framed = data => data?.framed ? data : frame(data);

  const inRange = (value, { lo = null, hi = null }) => Number.isFinite(value) &&
    (lo === null || value >= lo - tolerance) && (hi === null || value <= hi + tolerance);
  function ordered(view, conditions) {
    const entries = Object.entries(conditions || {});
    for (const [id, range] of entries) {
      if (!validRange(id, range)) throw new Error('未知的行情条件：' + id);
      if (byId[id].source === 'obs' && !view.obs) throw new Error('先设置观察期，才能按观察期条件筛选');
    }
    return metrics.filter(m => Object.hasOwn(conditions, m.id)).map(m => [m.id, conditions[m.id]]);
  }
  const excluded = (era, date) => !!eras[era] && date >= eras[era][0] && date <= eras[era][1];
  // A close qualifies when it meets every condition, sits outside an excluded era and, with an
  // observation period, has finished that period inside the same history.
  function mask(view, entries, era) {
    const out = new Uint8Array(view.n), obs = view.obs;
    for (let i = 0; i < view.n; i++) {
      if (excluded(era, view.dates[i]) || (obs && obs.status[i] !== COMPLETE)) continue;
      let ok = 1;
      for (const [id, range] of entries) if (!inRange(view.values[id][i], range)) { ok = 0; break; }
      out[i] = ok;
    }
    return out;
  }
  // How close matching closes may be and still form one sample, in sessions; 1 counts every matching close on its own.
  const gaps = Object.freeze([1, 5, 10, 21, 63, 126, 252]);
  const validGap = value => gaps.includes(value);
  // The first matching close opens a sample; closes inside the next `gap` sessions are absorbed.
  function space(matches, gap) {
    const out = [];
    let next = 0;
    for (let i = 0; i < matches.length; i++) if (matches[i] && i >= next) { out.push(i); next = i + gap; }
    return out;
  }
  // Historical: at least `mature` sessions of results after the anchor, inside the same history. Only these
  // count as samples; a newer one, such as a latest close that has just matched, has nothing to show yet.
  const historical = (view, i) => {
    const end = i + view.wait + mature;
    return end <= view.last && view.starts[end] === view.starts[i];
  };
  function checkEra(era) {
    if (!validEra(era)) throw new Error('未知的历史范围');
  }
  function checkStudy(gap, era) {
    if (!validGap(gap)) throw new Error('未知的样本间隔');
    checkEra(era);
  }
  function count(data, conditions, gap = 21, era = 'all') {
    const view = framed(data);
    checkStudy(gap, era);
    return space(mask(view, ordered(view, conditions), era), gap).filter(i => historical(view, i)).length;
  }
  const refOf = (view, ref) => {
    if (ref === undefined || ref === null) return view.last;
    if (!Number.isInteger(ref) || ref < 0 || ref > view.last) throw new Error('参照日不在行情范围内');
    return ref;
  };

  function suggest(data, id, { ref, width = fitDefaults.width, tail = fitDefaults.tail } = {}) {
    const view = framed(data), m = byId[id], s = view.stats[id], value = view.values[id]?.[refOf(view, ref)];
    if (!m || !Number.isFinite(value)) return null;
    if (m.choice || m.exact) return { lo:value, hi:value };
    if (s.n < 50) return null;
    // A distance from a date runs from the date to the reading.
    if (m.mode === 'zero') return value < 0 ? { lo:floorStep(value, m.step), hi:0 } : { lo:0, hi:ceilStep(value, m.step) };
    let scale = (quantile(s.sorted, .75) - quantile(s.sorted, .25)) / 1.349;
    if (!(scale > 0)) scale = m.step;
    let lo = floorStep(value - width * scale, m.step), hi = ceilStep(value + width * scale, m.step);
    // An unusually low or high reading keeps everything beyond it instead of a narrow two-sided band.
    if (rank(s.sorted, value, false) / s.n < tail) lo = null;
    if (rank(s.sorted, value, true) / s.n > 1 - tail) hi = null;
    // A run keeps its side of the line: a run above it never matches one below it.
    if ((m.mode === 'run' || m.mode === 'streak') && value !== 0) {
      if (value > 0) lo = Math.max(lo ?? 1, 1); else hi = Math.min(hi ?? -1, -1);
    }
    if (m.min !== undefined && lo !== null && lo <= m.min) lo = null;
    if (m.max !== undefined && hi !== null && hi >= m.max) hi = null;
    if (m.integer) { if (lo !== null) lo = Math.floor(lo); if (hi !== null) hi = Math.ceil(hi); }
    return lo === null && hi === null ? null : { lo, hi };
  }
  // Greedy and deterministic: try each metric in the fixed order around the reference close and keep
  // it only while enough separate historical samples remain to read a distribution.
  function fit(data, { gap = 21, era = 'all', ref, minEpisodes = fitDefaults.minEpisodes, width = fitDefaults.width } = {}) {
    const view = framed(data), at = refOf(view, ref);
    checkStudy(gap, era);
    const conditions = {}, added = [], skipped = [], steps = [];
    for (const id of fitOrder) {
      const band = suggest(view, id, { ref:at, width });
      if (!band) { skipped.push({ id, episodes:null }); steps.push({ id, band:null, episodes:null, kept:false }); continue; }
      const trial = { ...conditions, [id]:band }, episodes = count(view, trial, gap, era), kept = episodes >= minEpisodes;
      if (kept) { conditions[id] = band; added.push(id); }
      else skipped.push({ id, episodes });
      steps.push({ id, band, episodes, kept });
    }
    return { conditions, added, skipped, steps, ref:at, date:view.dates[at], asOf:view.asOf, gap, era, minEpisodes,
      episodes:count(view, conditions, gap, era) };
  }

  // A row at one of its lookbacks, read from the closes as the page reads it once that lookback is set.
  const lookbackSeries = Object.freeze({
    rN:(view, d) => returnOver(view, d), ddN:(view, d) => drawdownOver(view, d), drops:(view, pct) => dropCount(view, pct),
    sinceDrop:(view, pct) => sinceDropOver(view, pct), recovery:(view, pct) => recoveryOver(view, pct),
    sinceOpen:(view, pct) => openOn(view, pct).since, openRecovery:(view, pct) => openOn(view, pct).share, backAge:(view, pct) => wonBackOver(view, pct),
    pairAge:(view, pct) => pairOn(view, pct).age,
    relN:(view, d) => relOver(view, view.peerAt, d), maN:(view, d) => maOver(view, d), runN:(view, d) => runOver(view, d),
    maSlope:(view, d) => slopeOver(view, d), runNp:(view, d) => priorRunOver(view, d)
  });
  // Both readings of the latest big drop not yet won back come from one pass, kept on the frame.
  function openOn(view, pct) {
    const key = 'open:' + pct;
    let o = view.cache.get(key);
    if (!o) view.cache.set(key, o = openOver(view, pct));
    return o;
  }
  function pairOn(view, pct) {
    const key = 'pair:' + pct;
    let o = view.cache.get(key);
    if (!o) view.cache.set(key, o = pairOver(view, pct));
    return o;
  }
  // The signal days whose result counts, in order: inside the history range, past their observation period and old enough
  // to have a result after `h` sessions.
  function countedDays(view, era, h) {
    const pct = view.outcomes[h].pct, wait = view.wait, days = [];
    for (let i = 0; i < view.n; i++) {
      if (excluded(era, view.dates[i]) || (view.obs && view.obs.status[i] !== COMPLETE) || !historical(view, i) || !Number.isFinite(pct[i + wait])) continue;
      days.push(i);
    }
    return Int32Array.from(days);
  }
  const drive = run => { let step; do step = run.next(); while (!step.done); return step.value; };

  // The card on a reference date lists the rare situations of that close: recognizable events defined in advance with
  // round thresholds, which fewer than `rare` of all counted days share (1%, about two or three days a year). A situation
  // shared by more days is part of an ordinary year and its days look like any others, so it is left out. Each is a set of
  // the page's own conditions, with any lookback it needs, so applying one counts the same days. A family's tiers run
  // from mild to strong and a day takes the strongest one it meets: a 6.9% rise reads as "5% or more", and a close that
  // crosses an average line after nine sessions on the other side reads as "five sessions or more". An event that marks a
  // change on the day (a line crossed, a new high or low, a depth or level reached) is graded by what it ended or reached,
  // so its rare cases are told from the routine ones. When even the strongest tier met is too common, the family is left out.
  // Six kinds of situation are followed every day they last, however common: a close under its 200-day average; a fall
  // of 10% or more from the 252-day high (a correction); VIX at 22 or above; a 14-day RSI of 30 or below (oversold); a
  // big drop not yet won back whose size is itself rare as a one-day move (fewer than `rare` of counted days fall that
  // much); and two such drops at most 21 sessions apart, until both are won back. A followed
  // situation is compared with the days around its own readings rather than with fixed bands: from 0.6 to 1.5 times each
  // reading, widened to whole numbers, so day 20 after a drop is set beside days 12 to 30. A level is read as its distance
  // from where it starts: the fall from the high itself, VIX above 20 (its long-run average), RSI below 50 (its middle).
  // Such ranges are rare or close to it by construction, so they are only followed, never listed as rare. Drawdown and RSI
  // at ordinary readings, VIX from 20 to 22, the fall from the all-time high, realized volatility and the gap above the
  // 200-day line are not followed: their days are common and read about the same as every day.
  // The past days in a situation are sampled the way the page samples matching days: those less than `gap` sessions after
  // a sample's first day belong to it and add no result of their own, and a gap of 1 counts each day. Applying a situation
  // therefore gives the numbers the card showed. The samples are compared with every counted day at the page's horizons:
  // the median result, and the median of the deepest close below the starting close (自信号日最大跌幅). With fewer than
  // `minPeriods` separate periods there is no verdict. Otherwise a difference is clear when shifting the samples elsewhere
  // in history, `shifts` times with their spacing kept, gives one as large less than `alpha` of the time: fewer than 5 of
  // 1,000. If not, it is "about the same" when the difference stays within `margin` of the usual spread (the interquartile range
  // of every counted day), and "unclear" when it is larger. Neither the list nor how rare a situation is depends on what
  // followed.
  const eventDefaults = Object.freeze({ horizons:Object.freeze([5, 21, 63, 252]), rare:0.01, shifts:1000, alpha:0.005, margin:0.25, minPeriods:10 });
  const atLeast = (id, t) => ({ [id]:{ lo:t, hi:null } }), atMost = (id, t) => ({ [id]:{ lo:null, hi:t } });
  // `track` marks a family followed every day it lasts ('line', 'level') or while its drop is rare in size ('drop'). A followed
  // family's tiers only say when it applies; `stage(view, e, at)` gives the ranges around the readings of close `at`, and
  // `subject(view, e, at)` names what a tier follows, so a drop met at several sizes is listed once, at the largest.
  const family = (key, tiers, conditions, params = () => ({}), more = {}) => Object.freeze({ key, tiers:Object.freeze(tiers), conditions, params, ...more });
  const dropTiers = Object.freeze([3, 4, 5, 7, 10]);
  // From 0.6 to 1.5 times a positive reading, widened to whole numbers, inside [min, max].
  function around(v, min, max = Infinity) {
    const lo = Math.max(min, Math.floor(0.6 * v + tolerance));
    return { lo, hi:Math.min(max, Math.max(lo + 1, Math.ceil(1.5 * v - tolerance))) };
  }
  // The close under its 200-day average: by how far below and whether the line itself has risen or fallen over the latest
  // 21 sessions. A flat line counts as rising.
  const zoneLine = 200;
  const zone = family('zone', [zoneLine], () => ({ runN:{ lo:null, hi:-1 } }), t => ({ maNDays:t }), { track:'line',
    stage:(view, e, at) => {
      const depth = around(-eventSeries(view, 'maN', e.params)[at], 0), slope = eventSeries(view, 'maSlope', e.params)[at];
      return { maN:{ lo:-depth.hi, hi:-depth.lo + 0 }, ...(Number.isFinite(slope) ? { maSlope:slope >= 0 ? { lo:0, hi:null } : { lo:null, hi:0 } } : {}) };
    } });
  // Three levels investors watch, each followed from a threshold (the tier) and compared by its distance from where it
  // starts, never past the threshold. A fall of 10% or more from the 252-day high, by the depth itself.
  const ddZone = family('ddZone', [10], t => atLeast('dd252', t), () => ({}), { track:'level',
    stage:(view, e, at) => ({ dd252:around(view.values.dd252[at], e.tier, 100) }) });
  // VIX at 22 or above, by how far above 20, its long-run average. From 20 to 22, about one close in eleven, what followed
  // matched every day's, so those closes are neither listed nor compared.
  const vixBase = 20;
  const vixZone = family('vixZone', [22], t => atLeast('vix', t), () => ({}), { track:'level',
    stage:(view, e, at) => { const r = around(view.values.vix[at] - vixBase, e.tier - vixBase); return { vix:{ lo:vixBase + r.lo, hi:vixBase + r.hi } }; } });
  // A 14-day RSI of 30 or below, by how far below 50, its middle.
  const rsiMiddle = 50;
  const rsiZone = family('rsiZone', [30], t => atMost('rsi14', t), () => ({}), { track:'level',
    stage:(view, e, at) => { const r = around(rsiMiddle - view.values.rsi14[at], rsiMiddle - e.tier, rsiMiddle); return { rsi14:{ lo:rsiMiddle - r.hi, hi:rsiMiddle - r.lo } }; } });
  // A big drop the close has not yet won back, followed until it is, for a year at most: by how long ago it was and how
  // much is still to win back (100 less the recovery share), its tiers the size of the drop.
  const open = family('open', dropTiers, () => ({ sinceOpen:{ lo:1, hi:252 } }), t => ({ dropsPct:t }), { track:'drop',
    subject:(view, e, at) => at - eventSeries(view, 'sinceOpen', e.params)[at],
    stage:(view, e, at) => {
      const left = around(100 - eventSeries(view, 'openRecovery', e.params)[at], 0);
      return { sinceOpen:around(eventSeries(view, 'sinceOpen', e.params)[at], 1, 252), openRecovery:{ lo:100 - left.hi, hi:left.lo ? 100 - left.lo : null } };
    } });
  // Two big drops at most 21 sessions apart, from the second until both are won back, for a year at most; its tiers the
  // size both drops exceed. On the day of the second, the repeated drop below applies instead.
  const pair = family('pair', dropTiers, () => ({ pairAge:{ lo:1, hi:252 } }), t => ({ dropsPct:t }), { track:'drop',
    subject:(view, e, at) => at - eventSeries(view, 'pairAge', e.params)[at],
    stage:(view, e, at) => ({ pairAge:around(eventSeries(view, 'pairAge', e.params)[at], 1, 252) }) });
  // A close crossing an average line, one family for each line and direction: its tiers are the sessions the close had
  // stayed on the other side, from two (not just undoing the day before) to a year.
  const stays = Object.freeze([2, 5, 10, 21, 63, 126, 252]);
  const crossFamilies = [200, 100, 50, 20].flatMap(days => [
    family('crossUp' + days, stays, t => ({ runN:{ lo:1, hi:1 }, runNp:{ lo:null, hi:-t } }), () => ({ maNDays:days })),
    family('crossDown' + days, stays, t => ({ runN:{ lo:-1, hi:-1 }, runNp:{ lo:t, hi:null } }), () => ({ maNDays:days }))]);
  const eventFamilies = Object.freeze([
    zone,
    ddZone,
    vixZone,
    rsiZone,
    family('up1', [3, 4, 5, 7, 10], t => atLeast('r1', t)),
    family('down1', dropTiers, t => atMost('r1', -t)),
    // A second big fall within a month: the day's fall, with one of at least the same size among the 21 sessions before.
    family('repeatDrop', [3, 4, 5, 7], t => ({ r1:{ lo:null, hi:-t }, drops:{ lo:1, hi:null } }), t => ({ dropsPct:t })),
    family('dropRally', [2, 3, 4, 5], t => ({ r1p:{ lo:null, hi:-t }, r1:{ lo:t, hi:null } })),
    family('rallyDrop', [2, 3, 4, 5], t => ({ r1p:{ lo:t, hi:null }, r1:{ lo:null, hi:-t } })),
    family('up3', [5, 7, 10, 15], t => atLeast('r3', t)),
    family('down3', [5, 7, 10, 15], t => atMost('r3', -t)),
    family('up5', [8, 10, 12, 15, 20], t => atLeast('r5', t)),
    family('down5', [8, 10, 12, 15, 20], t => atMost('r5', -t)),
    family('up21', [15, 20, 25, 30], t => atLeast('r21', t)),
    family('down21', [15, 20, 25, 30], t => atMost('r21', -t)),
    family('upDays', [5, 6, 7, 8, 10, 12], t => atLeast('up', t)),
    family('downDays', [5, 6, 7, 8, 10, 12], t => atLeast('down', t)),
    family('upWeeks', [5, 6, 7, 8, 10, 12], t => atLeast('weeks', t)),
    family('downWeeks', [5, 6, 7, 8, 10, 12], t => atMost('weeks', -t)),
    family('upMonths', [5, 6, 7, 8, 10, 12], t => atLeast('months', t)),
    family('downMonths', [3, 4, 5, 6, 7], t => atMost('months', -t)),
    family('quickRecovery', [3, 5, 7], () => ({ sinceDrop:{ lo:1, hi:5 }, recovery:{ lo:100, hi:null } }), t => ({ dropsPct:t })),
    open,
    pair,
    // The day a fall still open after five sessions is won back (within five sessions it is the quick recovery above).
    family('wonBack', [3, 4, 5, 7, 10], () => ({ backAge:{ lo:6, hi:null } }), t => ({ dropsPct:t })),
    // The first close of a fall from the 252-day high to reach a depth; later closes back and forth across it do not count.
    family('drawdown', [10, 15, 20, 30, 40, 50], t => ({ dd252:{ lo:t, hi:null }, deep252p:{ lo:null, hi:t - 0.01 } })),
    // A new all-time high, by the depth of the fall it ends.
    family('newHigh', [5, 10, 15, 20, 30, 50], t => ({ ddMax:{ lo:null, hi:0 }, deepMaxp:{ lo:t, hi:null } })),
    // A new 252-day low, by how long the closes had stayed off such lows.
    family('newLow', [21, 63, 126, 252, 504], t => ({ rise252:{ lo:null, hi:0 }, lowGap:{ lo:t, hi:null } })),
    ...crossFamilies,
    family('golden', [1], () => ({ crossRun:{ lo:1, hi:1 } })),
    family('death', [1], () => ({ crossRun:{ lo:-1, hi:-1 } })),
    family('above200', [10, 20, 30, 40], t => atLeast('ma200', t)),
    // VIX closing at a level for the first time in 63 sessions.
    family('vixSpike', [20, 30, 40, 50], t => ({ vix:{ lo:t, hi:null }, vix63p:{ lo:null, hi:t - 0.01 } })),
    family('vixLow', [12, 11, 10], t => atMost('vix', t)),
    family('vixJump', [20, 30, 40, 50], t => atLeast('vix1', t)),
    family('vixDrop', [15, 20, 25], t => atMost('vix1', -t)),
    family('vixSurge', [50, 75, 100], t => atLeast('vix5', t)),
    family('vixEase', [40, 50], t => atLeast('vixdd', t)),
    family('rsiHigh', [75, 80, 85], t => atLeast('rsi14', t)),
    family('beatPeerDay', [2, 3, 4], t => atLeast('relN', t), () => ({ relNDays:1 })),
    family('lagPeerDay', [2, 3, 4], t => atMost('relN', -t), () => ({ relNDays:1 })),
    family('beatPeerWeek', [5, 8, 10], t => atLeast('relN', t), () => ({ relNDays:5 })),
    family('lagPeerWeek', [5, 8, 10], t => atMost('relN', -t), () => ({ relNDays:5 })),
    family('beatPeer', [10, 15, 20], t => atLeast('relN', t), () => ({ relNDays:21 })),
    family('lagPeer', [10, 15, 20], t => atMost('relN', -t), () => ({ relNDays:21 })),
    family('ytdUp', [30, 40, 50, 60, 70], t => atLeast('ytd', t)),
    family('ytdDown', [20, 30, 40, 50], t => atMost('ytd', -t)),
    family('beforeMidterm', [7], t => ({ midterm:{ lo:-t, hi:-1 } })),
    family('midtermDay', [0], () => ({ midterm:{ lo:0, hi:0 } })),
    family('afterMidterm', [7], t => ({ midterm:{ lo:1, hi:t } })),
    family('beforeElection', [7], t => ({ election:{ lo:-t, hi:-1 } })),
    family('electionDay', [0], () => ({ election:{ lo:0, hi:0 } })),
    family('afterElection', [7], t => ({ election:{ lo:1, hi:t } }))
  ]);
  const familyByKey = Object.freeze(Object.fromEntries(eventFamilies.map(f => [f.key, f])));
  // One situation: a family at one tier, with the conditions and lookbacks the page would set for it.
  function eventOf(key, tier) {
    const f = familyByKey[key];
    if (!f || !f.tiers.includes(tier)) throw new Error('未知的情形：' + key);
    return { key:key + ':' + tier, family:key, tier, conditions:f.conditions(tier), params:f.params(tier) };
  }
  // A followed situation as close `at` reads it: the family's ranges around that close's readings, named in its key.
  function staged(view, e, at) {
    const ranges = familyByKey[e.family].stage(view, e, at);
    return { ...e, key:e.key + '@' + Object.entries(ranges).map(([id, r]) => id + '=' + formatRange(r)).join(','), conditions:{ ...e.conditions, ...ranges } };
  }
  // The readings a situation needs, at its own lookbacks; shared by every situation on the same frame.
  function eventSeries(view, id, params) {
    const m = byId[id];
    if (!m.param || params[m.param] === undefined) return view.values[id];
    const key = 'series:' + id + ':' + params[m.param];
    let s = view.cache.get(key);
    if (!s) view.cache.set(key, s = lookbackSeries[id](view, params[m.param]));
    return s;
  }
  // Whether close i is in a situation: true or false, or null when a reading it needs is unknown there.
  function inEvent(view, e, i) {
    let known = true;
    for (const [id, range] of Object.entries(e.conditions)) {
      const v = eventSeries(view, id, e.params)[i];
      if (!Number.isFinite(v)) known = false;
      else if (!inRange(v, range)) return false;
    }
    return known || null;
  }
  // The big drop a situation follows on close `at`, read at its own threshold: the date, the one-day move and how much of
  // it the close has won back. Null for a situation that follows no drop.
  function fallOf(view, e, at) {
    const id = ['sinceOpen', 'sinceDrop', 'backAge'].find(k => e.conditions[k]);
    if (!id) return null;
    const age = eventSeries(view, id, e.params)[at], j = at - age, c = view.closes;
    if (!Number.isInteger(age) || j < 1) return null;
    return { date:view.dates[j], move:(c[j] / c[j - 1] - 1) * 100, share:(c[at] - c[j]) / (c[j - 1] - c[j]) * 100 + 0 };
  }
  // The two big drops a pair situation follows on close `at`: the date and one-day move of each. Null for any other.
  function pairOf(view, e, at) {
    if (!e.conditions.pairAge) return null;
    const p = pairOn(view, e.params.dropsPct), c = view.closes;
    if (!Number.isInteger(p.age[at])) return null;
    const drop = j => ({ date:view.dates[j], move:(c[j] / c[j - 1] - 1) * 100 });
    return { first:drop(at - p.gap[at]), second:drop(at - p.age[at]) };
  }
  // The stay under the line a followed line situation reads on close `at`: the session the close went below, the sessions
  // it has stayed there, and its gap to the line now and at its deepest since. Null for any other situation.
  function stayOf(view, e, at) {
    if (familyByKey[e.family].track !== 'line') return null;
    const k = -eventSeries(view, 'runN', e.params)[at], gap = eventSeries(view, 'maN', e.params);
    if (!Number.isInteger(k) || k < 1) return null;
    let deepest = 0;
    for (let i = at - k + 1; i <= at; i++) deepest = Math.min(deepest, gap[i]);
    return { date:view.dates[at - k + 1], days:k, gap:gap[at], deepest };
  }
  // How long a followed level has lasted on close `at` and how far it has gone. A fall from the 252-day high: the date of
  // the high, the sessions since, the fall now and at its deepest since. VIX at 22 or above, or RSI at 30 or below: the
  // first session of the stretch, its length, the reading now and at its highest (VIX) or lowest (RSI); a missing reading
  // ends the stretch. Null for any other situation.
  function spellOf(view, e, at) {
    const v = view.values, c = view.closes;
    if (e.family === 'ddZone') {
      const back = v.since252[at], high = at - back;
      let deepest = 0;
      for (let i = high + 1; i <= at; i++) deepest = Math.max(deepest, (1 - c[i] / c[high]) * 100);
      return { date:view.dates[high], days:back, value:v.dd252[at], extreme:deepest };
    }
    const id = { vixZone:'vix', rsiZone:'rsi14' }[e.family];
    if (!id) return null;
    const base = familyByKey[e.family].conditions(e.tier)[id], reading = v[id], up = base.lo !== null;
    let k = 0, extreme = reading[at];
    while (at - k >= view.starts[at] && inRange(reading[at - k], base)) {
      extreme = up ? Math.max(extreme, reading[at - k]) : Math.min(extreme, reading[at - k]);
      k++;
    }
    return k ? { date:view.dates[at - k + 1], days:k, value:reading[at], extreme } : null;
  }
  // Which outside history a situation reads, so a gap can be named: VIX, the other index, or neither.
  const eventSource = e => Object.keys(e.conditions).map(id => byId[id].source).find(s => s === 'vix' || s === 'peer') || null;
  // The situations of close `at`: the strongest tier of each family it meets. A followed family gives each thing it follows
  // once, oldest first, at the smallest size it is followed at (`follows(f, t)`), so it is set beside the most days, with
  // the ranges around this close. A family whose VIX or other-index reading is unknown there, followed or not, is listed
  // apart, since it may or may not apply.
  function eventsOn(view, at, follows = () => true) {
    const found = [], unknown = [];
    for (const f of eventFamilies) {
      if (f.stage) {
        const seen = new Map();
        let state = false;
        for (const t of f.tiers) {
          if (!follows(f, t)) continue;
          const e = eventOf(f.key, t), s = inEvent(view, e, at);
          if (s === null) state = null;
          if (!s) continue;
          const subject = f.subject ? f.subject(view, e, at) : 0;
          if (!seen.has(subject)) seen.set(subject, staged(view, e, at));
        }
        found.push(...[...seen].sort((a, b) => a[0] - b[0]).map(([, e]) => e));
        const source = state === null && !seen.size ? eventSource(eventOf(f.key, f.tiers[0])) : null;
        if (source) unknown.push({ family:f.key, source });
        continue;
      }
      let state = false;
      for (const t of [...f.tiers].reverse()) {
        const e = eventOf(f.key, t), s = inEvent(view, e, at);
        if (s) { found.push(e); state = true; break; }
        if (s === null) state = null;
      }
      const source = state === null ? eventSource(eventOf(f.key, f.tiers[0])) : null;
      if (source) unknown.push({ family:f.key, source });
    }
    return { found, unknown };
  }
  // The median of a[0..m), reordering it in place; for an even count, the mean of the two middle values (as `quantile`).
  function medianOf(a, m) {
    const k = (m - 1) >> 1;
    let lo = 0, hi = m - 1;
    while (lo < hi) {
      const pivot = a[(lo + hi) >> 1];
      let i = lo, j = hi;
      while (i <= j) {
        while (a[i] < pivot) i++;
        while (a[j] > pivot) j--;
        if (i <= j) { const x = a[i]; a[i] = a[j]; a[j] = x; i++; j--; }
      }
      if (k <= j) hi = j; else if (k >= i) lo = i; else break;
    }
    if (m % 2) return a[k];
    let next = Infinity;
    for (let i = k + 1; i < m; i++) if (a[i] < next) next = a[i];
    return (a[k] + next) / 2;
  }
  // Every counted day at horizon h, with its result and deepest close below the start, shared by every situation.
  function eventBase(view, era, h) {
    const key = 'events:' + era + ':' + h, saved = view.cache.get(key);
    if (saved) return saved;
    const days = countedDays(view, era, h), o = view.outcomes[h], wait = view.wait, L = days.length;
    const ret = new Float64Array(L), low = new Float64Array(L);
    for (let q = 0; q < L; q++) { ret[q] = o.pct[days[q] + wait]; low[q] = o.low[days[q] + wait]; }
    const sorted = { ret:Float64Array.from(ret).sort(), low:Float64Array.from(low).sort() };
    let up = 0;
    for (const v of ret) if (v > 0) up++;
    const spread = k => quantile(sorted[k], .75) - quantile(sorted[k], .25);
    const base = { h, days, L, values:{ ret, low }, median:{ ret:quantile(sorted.ret, .5), low:quantile(sorted.low, .5) },
      spread:{ ret:spread('ret'), low:spread('low') }, normal:{ n:L, median:quantile(sorted.ret, .5), upPct:L ? 100 * up / L : null, low:quantile(sorted.low, .5) } };
    view.cache.set(key, base);
    return base;
  }
  // A situation's median against every day's, and how often shifting its days by the same number of counted days (around
  // the end, keeping their spacing) moves the median as far. `enough` is false with too few separate periods to judge.
  function judge(values, list, center, spread, o, enough) {
    const L = values.length, m = list.length, buf = new Float64Array(m);
    for (let q = 0; q < m; q++) buf[q] = values[list[q]];
    const median = medianOf(buf, m), d = median - center;
    if (!enough || L < 4) return { median, d, p:null, verdict:'unclear' };
    const gap = Math.min(504, Math.floor(L / 4)), room = L - 2 * gap, K = o.shifts;
    let hits = 0;
    for (let j = 0; j < K; j++) {
      const k = gap + (K > 1 ? Math.floor(j * room / (K - 1)) : 0);
      for (let q = 0; q < m; q++) { const at = list[q] + k; buf[q] = values[at >= L ? at - L : at]; }
      if (Math.abs(medianOf(buf, m) - center) >= Math.abs(d) - tolerance) hits++;
    }
    const p = (hits + 1) / (K + 1);
    return { median, d, p, verdict:p < o.alpha ? (d > 0 ? 'higher' : 'lower') : Math.abs(d) <= o.margin * spread ? 'same' : 'unclear' };
  }
  // The samples a situation gives, as the page counts matching days once it is applied: for each close, how many of the
  // situation's days the sample starting there holds, itself included, and 0 where none starts.
  function eventSamples(view, era, e, gap) {
    const matches = new Uint8Array(view.n), held = new Uint16Array(view.n);
    for (let i = 0; i < view.n; i++)
      if (!excluded(era, view.dates[i]) && (!view.obs || view.obs.status[i] === COMPLETE) && inEvent(view, e, i)) matches[i] = 1;
    for (const i of space(matches, gap)) for (let j = i; j < Math.min(view.n, i + gap); j++) held[i] += matches[j];
    return held;
  }
  // One situation at one horizon: its samples, the days they hold, separate periods, up share and the two verdicts. A
  // period starts on a sample at least one horizon after the previous period's first day.
  function eventCell(view, era, h, held, o) {
    const b = eventBase(view, era, h), list = [];
    let periods = 0, next = -1, up = 0, days = 0;
    for (let q = 0; q < b.L; q++) {
      const d = b.days[q];
      if (!held[d]) continue;
      list.push(q);
      days += held[d];
      if (b.values.ret[q] > 0) up++;
      if (d >= next) { periods++; next = d + h; }
    }
    if (!list.length) return { n:0, days:0, periods:0, upPct:null, median:null, low:null, ret:{ verdict:'unclear' }, dip:{ verdict:'unclear' } };
    const enough = periods >= o.minPeriods;
    const ret = judge(b.values.ret, list, b.median.ret, b.spread.ret, o, enough), dip = judge(b.values.low, list, b.median.low, b.spread.low, o, enough);
    return { n:list.length, days, periods, upPct:100 * up / list.length, median:ret.median, low:dip.median, ret, dip };
  }
  // The counted days that decide how rare a situation is: every day with a result one session later.
  function eventUniverse(view, era) {
    const key = 'events:universe:' + era;
    let days = view.cache.get(key);
    if (!days) view.cache.set(key, days = countedDays(view, era, 1));
    return days;
  }
  // How many counted days a situation holds and their share of all of them, kept on the frame.
  function eventShare(view, era, e) {
    const key = 'share:' + era + ':' + e.key;
    let s = view.cache.get(key);
    if (!s) {
      const universe = eventUniverse(view, era);
      let days = 0;
      for (const d of universe) if (inEvent(view, e, d)) days++;
      view.cache.set(key, s = { days, share:universe.length ? days / universe.length : 0 });
    }
    return s;
  }
  // The smallest drop followed every day: the first size at which a one-day fall is itself rare. Null when none is.
  const followedDrop = (view, era, rare) => dropTiers.find(t => eventShare(view, era, eventOf('down1', t)).share < rare) ?? null;
  // The situations of the reference close, each judged at every horizon: those followed every day (`tracked`), then the
  // rare ones (`events`); the common ones are named apart. Run step by step: each step yields `{ done, total }`, and the
  // last returns the result. How rare a situation is counts days, whatever the gap. Neither that nor the verdicts depend on
  // the reference date, so they are kept on the frame and reused.
  function* eventsRun(data, { ref, gap = 21, era = 'all', horizons = eventDefaults.horizons, shifts = eventDefaults.shifts } = {}) {
    const view = framed(data), at = refOf(view, ref), list = checkHorizons(horizons), o = { ...eventDefaults, shifts };
    checkStudy(gap, era);
    if (!Number.isInteger(shifts) || shifts < 1) throw new Error('平移次数须为正整数');
    // What is followed every day, however common: a close under the line, the three levels from their thresholds, and drops
    // of at least the followed size.
    const track = { line:zoneLine, dip:ddZone.tiers[0], vix:vixZone.tiers[0], rsi:rsiZone.tiers[0], drop:followedDrop(view, era, o.rare) };
    const follows = (f, t) => f.track !== 'drop' || (track.drop !== null && t >= track.drop);
    const { found, unknown } = eventsOn(view, at, follows), progress = { done:0, total:found.length * list.length || 1 };
    const universe = eventUniverse(view, era), tracked = [], events = [], common = [];
    for (const e of found) {
      const key = 'event:' + era + ':' + shifts + ':' + gap + ':' + e.key, saved = view.cache.get(key) || {};
      let held = null;
      const { days, share } = eventShare(view, era, e), follow = !!familyByKey[e.family].track;
      const notes = { fall:fallOf(view, e, at), stay:stayOf(view, e, at), spell:spellOf(view, e, at), pair:pairOf(view, e, at), days, share };
      if (!follow && share >= o.rare) {
        common.push({ ...e, ...notes });
        progress.done += list.length;
        yield progress;
        continue;
      }
      for (const h of list) {
        if (!saved[h]) saved[h] = eventCell(view, era, h, held ||= eventSamples(view, era, e, gap), o);
        progress.done++;
        yield progress;
      }
      view.cache.set(key, saved);
      (follow ? tracked : events).push({ ...e, ...notes, cells:Object.fromEntries(list.map(h => [h, saved[h]])) });
    }
    progress.done = progress.total;
    yield progress;
    return { ref:at, date:view.dates[at], gap, era, horizons:list, shifts, rare:o.rare, universe:universe.length,
      normal:Object.fromEntries(list.map(h => [h, eventBase(view, era, h).normal])), track, tracked, events, common, unknown };
  }
  // The same, run to the end.
  const events = (data, options = {}) => drive(eventsRun(data, options));

  const empty = status => ({ status, date:null, close:null, pct:null, drawdown:null, low:null });
  function outcome(view, i, h) {
    if (view.obs && view.obs.status[i] !== COMPLETE) return empty(obsNames[view.obs.status[i]]);
    const anchor = i + view.wait, end = anchor + h;
    if (view.starts[Math.min(end, view.last)] !== view.starts[anchor]) return empty('gap');
    if (end > view.last) return empty('pending');
    const o = view.outcomes[h];
    return { status:'complete', date:view.dates[end], close:view.closes[end], pct:o.pct[anchor], drawdown:o.drawdown[anchor], low:o.low[anchor] };
  }
  // The lowest close from the signal day through `end`, against the signal-day close; 0 means no lower close.
  function fall(view, i, end) {
    const { closes, starts, dates, last } = view, stop = Math.min(end, last);
    let low = closes[i], at = i, j = i + 1;
    for (; j <= stop && starts[j] === starts[i]; j++) if (closes[j] < low) { low = closes[j]; at = j; }
    const reached = j - 1;
    return { status:reached === end ? 'complete' : j <= stop ? 'gap' : 'pending',
      pct:(low / closes[i] - 1) * 100, days:at - i, date:dates[at], through:dates[reached] };
  }
  const snapshot = (view, i) => Object.fromEntries(metrics.map(m => {
    const v = view.values[m.id][i];
    return [m.id, Number.isFinite(v) ? v : null];
  }));
  function observation(view, i) {
    const o = view.obs;
    if (!o) return null;
    const status = obsNames[o.status[i]];
    if (status === 'pending' || status === 'gap') return { status, waitLeft:status === 'pending' ? i + view.wait - view.last : null };
    const prior = i - 1 >= view.starts[i] ? view.closes[i - 1] : null, end = i + view.wait, days = [];
    for (let k = i + 1; k <= end; k++) days.push([view.dates[k], view.closes[k], o.high ? (Number.isFinite(o.high[k]) ? o.high[k] : null) : undefined]);
    return { status, priorDate:prior === null ? null : view.dates[i - 1], prior, days, missingHigh:o.missing[i] === 1,
      missingHighDates:o.high ? days.filter(d => d[2] === null).map(d => d[0]) : [],
      recovered:Number.isFinite(o.recov[i]) ? o.recov[i] === 1 : null, recoveryDate:o.touch[i] >= 0 ? view.dates[o.touch[i]] : null,
      broke:o.broke[i] === 1, rebound:Number.isFinite(o.rebound[i]) ? o.rebound[i] : null, move:o.obsMove[i],
      anchorDate:view.dates[end], anchorClose:view.closes[end] };
  }
  function checkHorizons(list) {
    if (!Array.isArray(list) || !list.length || list.some(h => !horizonChoices.includes(h)) || new Set(list).size !== list.length)
      throw new Error('未知的后续期限');
    return horizonChoices.filter(h => list.includes(h));
  }
  // Every close with the same observation prefix as a sample, anchored the same way: with an observation
  // period, the would-be signal day needs a prior close and a finished period. Excluded eras match by signal day.
  // Results of every trading day whose observation period has run, optionally only those whose signal day passes `keep`.
  function dayResults(view, era, h, keep = null) {
    const pct = [], drawdown = [], o = view.outcomes[h];
    for (let anchor = 0; anchor <= view.last; anchor++) {
      const i = anchor - view.wait;
      if (i < view.starts[anchor] || (view.obs && (i - 1 < view.starts[anchor] || view.obs.status[i] !== COMPLETE)) ||
          excluded(era, view.dates[i]) || !Number.isFinite(o.pct[anchor]) || (keep && !keep(i))) continue;
      pct.push(o.pct[anchor]); drawdown.push(o.drawdown[anchor]);
    }
    return { pct, drawdown };
  }
  function baseline(view, era, list) {
    const key = era + ':' + list.join(','), saved = view.cache?.get(key);
    if (saved) return saved;
    const out = {};
    for (const h of list) {
      const { pct, drawdown } = dayResults(view, era, h);
      out[h] = { ...summarize(pct), drawdown:summarize(drawdown) };
    }
    view.cache?.set(key, out);
    return out;
  }

  // `ref` is the reference close, the latest one when left out; `ref:null` studies the conditions without one.
  function study(data, { conditions = {}, gap = 21, era = 'all', horizons:requested = defaultHorizons, ref, width = fitDefaults.width } = {}) {
    const view = framed(data), at = ref === null ? null : refOf(view, ref), list = checkHorizons(requested);
    checkStudy(gap, era);
    const entries = ordered(view, conditions), matches = mask(view, entries, era), indices = space(matches, gap), longest = list[list.length - 1];
    // `merged`: later matching closes inside the sample's spacing. They belong to it and add no results of their own.
    const segments = indices.map(i => {
      const merged = [];
      for (let j = i + 1; j < Math.min(view.n, i + gap); j++) if (matches[j]) merged.push(view.dates[j]);
      return { index:i, date:view.dates[i], close:view.closes[i], merged, values:snapshot(view, i), observation:observation(view, i),
        outcomes:Object.fromEntries(list.map(h => [h, outcome(view, i, h)])), fall:fall(view, i, i + view.wait + longest) };
    });
    // The samples are the historical segments. `uncounted` ones (too new, or cut by an outage) stay out of every count, summary and chart.
    const episodes = segments.filter(e => historical(view, e.index)), uncounted = segments.filter(e => !historical(view, e.index));
    const summary = Object.fromEntries(list.map(h => {
      const all = episodes.map(e => e.outcomes[h]), done = all.filter(o => o.status === 'complete');
      return [h, { ...summarize(done.map(o => o.pct)), pending:all.filter(o => o.status === 'pending').length,
        gap:all.filter(o => o.status === 'gap').length, drawdown:summarize(done.map(o => o.drawdown)), low:summarize(done.map(o => o.low)) }];
    }));
    // Each preview keeps every other condition: drop an active one, add an inactive one at its suggested
    // range around the reference close (none without one), or for a yes/no reading, count both answers.
    const previews = {};
    for (const m of metrics) {
      const rest = Object.fromEntries(entries.filter(([id]) => id !== m.id)), active = Object.hasOwn(conditions, m.id);
      if (m.source === 'obs' && !view.obs) previews[m.id] = null;
      else if (m.choice) previews[m.id] = { kind:'choice', yes:count(view, { ...rest, [m.id]:{ lo:1, hi:1 } }, gap, era),
        no:count(view, { ...rest, [m.id]:{ lo:0, hi:0 } }, gap, era), without:active ? count(view, rest, gap, era) : null };
      else if (active) previews[m.id] = { kind:'without', episodes:count(view, rest, gap, era) };
      else {
        const band = at === null ? null : suggest(view, m.id, { ref:at, width });
        previews[m.id] = band ? { kind:'with', range:band, episodes:count(view, { ...conditions, [m.id]:band }, gap, era) } : null;
      }
    }
    let reference = null;
    if (at !== null) {
      const failing = entries.filter(([id, range]) => !inRange(view.values[id][at], range)).map(([id]) => id);
      const containing = [...indices].reverse().find(i => i <= at);
      reference = { index:at, date:view.dates[at], close:view.closes[at], values:snapshot(view, at), observation:observation(view, at),
        excluded:excluded(era, view.dates[at]), matches:entries.length > 0 && matches[at] === 1, failing,
        // The reference close may be absorbed into a sample that started earlier.
        episode:matches[at] && containing !== undefined && at < containing + gap ? view.dates[containing] : null };
    }
    // Closes that already meet every signal-day condition but are still inside their observation period.
    let observing = null;
    const signalEntries = entries.filter(([id]) => byId[id].source !== 'obs');
    if (view.obs && signalEntries.length) {
      observing = { count:0, latest:null };
      for (let i = 0; i <= view.last; i++) if (view.obs.status[i] === PENDING && !excluded(era, view.dates[i]) &&
          signalEntries.every(([id, range]) => inRange(view.values[id][i], range))) { observing.count++; observing.latest = view.dates[i]; }
    }
    // Matching closes of the samples: each signal day and the days merged into it.
    let matchingDays = 0;
    for (const e of episodes) matchingDays += 1 + e.merged.length;
    return { first:view.first, asOf:view.asOf, gap, era, wait:view.wait, basis:view.basis, horizons:list, conditions:Object.fromEntries(entries),
      episodes:episodes.reverse(), uncounted:uncounted.reverse(), summary, baseline:baseline(view, era, list), previews, reference, observing, matchingDays };
  }

  // Index paths around a signal, set to 100 at its close. Paths stop at an outage or the latest close.
  function path(data, i, before = lookback, after = chartAfter) {
    const points = [];
    for (let j = Math.max(data.starts[i], i - before); j <= Math.min(data.last, i + after) && data.starts[j] === data.starts[i]; j++)
      points.push([j - i, data.closes[j] / data.closes[i] * 100]);
    return points;
  }
  function spread(data, indices, before = lookback, after = chartAfter) {
    const rows = [];
    for (let k = -before; k <= after; k++) {
      const values = [];
      for (const i of indices) {
        const j = i + k;
        if (j >= data.starts[i] && j <= data.last && data.starts[j] === data.starts[i]) values.push(data.closes[j] / data.closes[i] * 100);
      }
      values.sort((a, b) => a - b);
      if (values.length) rows.push({ k, n:values.length, p10:quantile(values, .1), q25:quantile(values, .25),
        median:quantile(values, .5), q75:quantile(values, .75), p90:quantile(values, .9) });
    }
    return rows;
  }
  function percentile(data, id, value) {
    const s = data.stats[id];
    return Number.isFinite(value) && s?.n ? 100 * rank(s.sorted, value, true) / s.n : null;
  }
  // The last session on or before a calendar date; null before the first close.
  function sessionOn(data, date) {
    if (!Number.isFinite(isoDay(date))) return null;
    let lo = 0, hi = data.last + 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (data.dates[mid] <= date) lo = mid + 1; else hi = mid; }
    return lo ? lo - 1 : null;
  }

  // Settings of the former 指数大跌 page as the same study here. Its buckets become ranges on the readings
  // they were cut from; integer counts and yes/no answers stay exact.
  const legacyBuckets = Object.freeze({
    rebound:['rebound', { none:{ lo:null, hi:0 }, partial:{ lo:0, hi:50 }, half:{ lo:50, hi:100 }, full:{ lo:100, hi:null } }],
    repeat:['drops', { first:{ lo:0, hi:0 }, repeat:{ lo:1, hi:null } }],
    trend:['ma200p', { above:{ lo:0, hi:null }, below:{ lo:null, hi:0 } }],
    drawdown:['dd252p', { near:{ lo:null, hi:5 }, pullback:{ lo:5, hi:10 }, correction:{ lo:10, hi:20 }, bear:{ lo:20, hi:null } }],
    vol:['vol21p', { calm:{ lo:null, hi:20 }, active:{ lo:20, hi:30 }, high:{ lo:30, hi:null } }],
    peer:['peer1', { up:{ lo:0, hi:null }, mild:{ lo:-2, hi:0 }, moderate:{ lo:-4, hi:-2 }, severe:{ lo:null, hi:-4 } }],
    low:['broke', { hold:{ lo:0, hi:0 }, break:{ lo:1, hi:1 } }]
  });
  function fromDropStudy(query) {
    const q = query instanceof URLSearchParams ? query : new URLSearchParams(String(query ?? '').replace(/^.*?\?/, ''));
    const num = k => q.has(k) ? Number(q.get(k)) : NaN;
    const percent = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi && twoDecimals(v);
    const pick = (k, list, fallback) => list.includes(q.get(k)) ? q.get(k) : fallback;
    const threshold = percent(num('threshold'), 3, 10) ? num('threshold') : 5;
    const waitDays = num('wait'), wait = Number.isInteger(waitDays) && waitDays >= 2 && waitDays <= 252 ? waitDays : 2;
    const group = pick('group', ['unrecovered', 'recovered', 'all'], 'unrecovered');
    const p = { rNDays:params.rNDays.fallback, ddNDays:params.ddNDays.fallback, dropsPct:threshold };
    const conditions = { r1:{ lo:null, hi:-threshold } };
    // A cap at or below the threshold matched nothing there; only a cap above it narrows the day's fall.
    const cap = Number(pick('cap', ['4', '5', '6', '7', '8', '9', '10', '12', '15'], NaN));
    if (cap > threshold) conditions.r1.lo = -cap;
    if (group !== 'all') conditions.recov = group === 'recovered' ? { lo:1, hi:1 } : { lo:0, hi:0 };
    for (const [key, [id, buckets]] of Object.entries(legacyBuckets)) {
      const bucket = q.get(key);
      if (Object.hasOwn(buckets, bucket)) conditions[id] = { ...buckets[bucket] };
    }
    // The two look-back windows applied only with a valid day count and a threshold above zero, strictly exceeded.
    // Its links left out a day count still at its default of 252 (peak) or 5 (loss).
    const windowOf = (key, minDays, fallbackDays) => {
      const days = q.has(key + 'Days') ? num(key + 'Days') : fallbackDays, min = num(key + 'Min');
      return Number.isInteger(days) && days >= minDays && days <= 2520 && percent(min, 0.01, 99.99) ? { days, min } : null;
    };
    const peak = windowOf('peak', 2, 252), loss = windowOf('loss', 1, 5);
    if (peak) { p.ddNDays = peak.days; conditions.ddN = { lo:peak.min, hi:null }; }
    if (loss) { p.rNDays = loss.days; conditions.rN = { lo:null, hi:-loss.min }; }
    return { market:pick('market', ['ndx', 'spx'], 'ndx'), wait, basis:pick('recovery', ['close', 'high'], 'close'),
      era:pick('era', ['all', 'exclude_dotcom'], 'all'), gap:1, params:p, conditions };
  }

  return { horizonChoices, defaultHorizons, gaps, waits, eras, lookback, chartAfter, mature, groups, params, metrics, byId, fitOrder, fitDefaults,
    eventDefaults, eventFamilies, eventOf, compute, frame, study, fit, events, eventsRun, suggest, count, validRange, rangeIssue, validParam,
    validWait, validGap, validEra, parseRange, formatRange, quantile, summarize, path, spread, percentile, sessionOn, isDrop, fromDropStudy };
});
