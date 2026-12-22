const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const D = require('../data/investing-styles.js');
const M = require('../assets/investing-styles-model.js');
const I = require('../assets/i18n.js');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const ids = D.people.map(p => p.id);
const near = (actual, expected, within, label) => assert.ok(Math.abs(actual - expected) <= within, `${label}: ${actual}, expected ${expected}`);
const count = (html, pattern) => (html.match(pattern) || []).length;

function page() {
  const context = { location:{ hash:M.route }, URLSearchParams, document:{ querySelectorAll:() => [] } };
  context.window = context;
  vm.createContext(context);
  for (const file of ['data/investing-styles.js', 'assets/investing-styles-model.js', 'assets/investing-styles-art.js', 'assets/investing-styles.js']) vm.runInContext(read(file), context, { filename:file });
  const head = (eyebrow, title, desc, right) => `<header>${eyebrow}<h1>${title}</h1><p>${desc}</p>${right}</header>`;
  return { art:context.ChanghengInvestingStylesArt, open(hash) { context.location.hash = hash; return context.ChanghengInvestingStyles.view({ head }); } };
}
const allViews = [M.route, ...ids.map(who => M.viewHash({ view:'people', who })), M.viewHash({ view:'rules' }), ...D.situations.map(s => M.viewHash({ view:'cases', id:s.id }))];

// ---- Data ----

test('eighteen people, six in each school of thought, every field filled in', () => {
  assert.equal(new Set(ids).size, 18);
  for (const group of D.groups) assert.equal(D.people.filter(p => p.group === group.id).length, 6, group.name);
  assert.equal(new Set(D.people.map(p => p.school)).size, 18, 'every person stands for a different strategy');
  assert.match(D.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
  const holds = D.holds.map(h => h[0]), drops = D.drops.map(d => d[0]), filled = value => assert.ok(typeof value === 'string' && value.trim(), String(value));
  for (const p of D.people) {
    [p.name, p.short, p.en, p.role, p.line, p.why, p.peers, ...p.quote.slice(0, 2), ...p.can, ...p.cannot].forEach(filled);
    assert.ok(holds.includes(p.hold) && drops.includes(p.drop), p.id + ' has a place on the rules map');
    assert.deepEqual(Object.keys(p.rules), ['look', 'buy', 'size', 'fall', 'sell', 'keep'], p.id);
    Object.values(p.rules).forEach(filled);
    assert.equal(p.stats.length, 2, p.id);
    for (const stat of p.stats) { assert.equal(stat.length, 4, p.id); stat.forEach(filled); }
    for (const story of [p.deal, p.fail]) { assert.equal(story.length, 3, p.id); story.forEach(filled); }
    assert.ok(p.can.length && p.cannot.length, p.id);
    assert.ok(ids.includes(p.foil[0]) && p.foil[0] !== p.id, p.id + ' is set against someone else');
    assert.ok(p.born < 1970 && (!p.died || p.died > p.born), p.id);
  }
});

test('every number, story and quote names a source, and every source is used', () => {
  const used = new Set([...D.people.flatMap(M.sourcesOf), ...D.situations.flatMap(s => s.columns.flatMap(c => c[1].map(a => a[2])))]);
  assert.deepEqual([...used].filter(id => !D.sources[id]), []);
  assert.deepEqual(Object.keys(D.sources).filter(id => !used.has(id)), []);
  for (const [id, [name, url]] of Object.entries(D.sources)) {
    assert.ok(name.trim(), id);
    assert.equal(new URL(url).protocol, 'https:', id);
  }
  for (const p of D.people) {
    const list = M.sourcesOf(p);
    assert.equal(new Set(list).size, list.length, p.id);
    for (const src of [p.quote[2], p.stats[0][3], p.stats[1][3], p.deal[2], p.fail[2]]) assert.ok(list.includes(src), p.id + ' lists ' + src);
  }
});

test('a return is always given with its period or date', () => {
  // The site rule: label the basis and the date of every return.
  for (const p of D.people) for (const [value, label, note] of p.stats) {
    if (/每年平均|回报/.test(label)) assert.match(label + note, /\d{4}|\d+ 年/, `${p.id}: ${value} ${label}`);
  }
});

test('each situation gives nine different people a sourced answer', () => {
  assert.equal(new Set(D.situations.map(s => s.id)).size, D.situations.length);
  for (const s of D.situations) {
    const answers = s.columns.flatMap(c => c[1]);
    assert.equal(answers.length, 9, s.id);
    assert.equal(new Set(answers.map(a => a[0])).size, 9, s.id + ' asks nobody twice');
    for (const [who, text, src] of answers) { assert.ok(ids.includes(who), who); assert.ok(text.trim()); assert.ok(D.sources[src], src); }
  }
});

// ---- Address ----

test('every view has its own address and anything unknown opens the gallery', () => {
  const states = [{ view:'all' }, { view:'rules' }, ...ids.map(who => ({ view:'people', who })), ...D.situations.map(s => ({ view:'cases', id:s.id }))];
  assert.equal(new Set(states.map(M.viewHash)).size, states.length);
  for (const state of states) assert.deepEqual(M.viewFromHash(M.viewHash(state), D), state);
  for (const hash of ['#investing-styles?who=nobody', '#investing-styles?case=nothing', '#investing-styles?view=else', '#investing-styles?']) assert.deepEqual(M.viewFromHash(hash, D), { view:'all' }, hash);
  for (const hash of ['', '#overview', '#investing-styles-old', null]) assert.equal(M.viewFromHash(hash, D), null, String(hash));
});

// ---- Arithmetic behind the diagrams that are not sketches ----

test('the Kelly picture: stake, break-even point and what half the stake keeps', () => {
  const p = 0.55, best = M.kelly(p);
  near(best, 0.10, 1e-12, 'best stake at 55% and even odds');
  for (const f of [0.08, 0.09, 0.11, 0.12]) assert.ok(M.betGrowth(p, f) < M.betGrowth(p, best), 'growth peaks at the Kelly stake');
  near(M.ruinStake(p), 0.1987, 5e-4, 'stake that grows nothing');
  assert.ok(M.betGrowth(p, 0.22) < 0);
  near(M.betGrowth(p, best / 2) / M.betGrowth(p, best), 0.75, 0.005, 'growth left at half the stake');
  assert.equal(M.kelly(0.5), 0);
  assert.equal(M.kelly(0.4), 0);
});

test('the quant picture: a 50.75% edge turns into near certainty with enough bets', () => {
  // Exact binomial, ties counted as half, to check the normal approximation the picture uses.
  const exact = (p, n) => {
    let log = n * Math.log(1 - p), total = 0;
    for (let k = 0; k <= n; k++) { const weight = Math.exp(log); total += k * 2 > n ? weight : k * 2 === n ? weight / 2 : 0; log += Math.log((n - k) / (k + 1)) + Math.log(p / (1 - p)); }
    return total;
  };
  for (const [n, shown] of [[100, 56], [1000, 68], [10000, 93], [100000, 100]]) {
    assert.equal(Math.round(M.aheadChance(0.5075, n) * 100), shown, n + ' bets');
    near(M.aheadChance(0.5075, n), exact(0.5075, n), 0.002, n + ' bets against the exact figure');
  }
  near(M.aheadChance(0.5, 1000), 0.5, 1e-6, 'no edge');
});

test('the index fund and rebalancing pictures print the calculated figures', () => {
  near(M.afterCost(0.07, 0.0003, 40), 14.8, 0.05, '0.03% a year for 40 years');
  near(M.afterCost(0.07, 0.01, 40), 10.0, 0.05, '1% a year for 40 years');
  near(1 - M.afterCost(0.07, 0.01, 40) / M.afterCost(0.07, 0.0003, 40), 0.32, 0.01, 'share lost to the fee');
  assert.deepEqual(M.drift([50, 50], [0, 0]), [50, 50]);
  const after = M.drift([30, 15, 5, 20, 15, 15], [-.4, -.4, -.45, -.25, .12, .03]);
  near(after.reduce((a, b) => a + b, 0), 100, 1e-9, 'weights add up');
  const { art } = page(), swensen = art.draw('swensen', {}), bogle = art.draw('bogle', {}), simons = art.draw('simons', {});
  for (const weight of after.filter(w => w > 6)) assert.ok(swensen.includes('>' + Math.round(weight) + '%<'), 'shows ' + weight);
  assert.match(bogle, /14\.8 倍/);
  assert.match(bogle, /10 倍/);
  assert.match(simons, /56%[^]*68%[^]*93%/);
});

test('price paths pass through their anchors and channels look only backwards', () => {
  const anchors = [[0, 50], [40, 20], [100, 80]], points = M.path(anchors, { seed:4, amp:9 });
  for (const [x, y] of anchors) assert.ok(points.some(p => p[0] === x && p[1] === y), 'anchor ' + x);
  assert.deepEqual(M.path(anchors, { seed:4, amp:9 }), points, 'the same seed draws the same line');
  const line = [[0, 5], [1, 3], [2, 9], [3, 1]];
  assert.deepEqual(M.channel(line, 2, 'high'), [null, null, [2, 3], [3, 3]]);
  assert.deepEqual(M.channel(line, 2, 'low'), [null, null, [2, 5], [3, 9]]);
});

// ---- Page ----

test('every person has a clean diagram that says whether it is a sketch or a calculation', () => {
  const { art } = page();
  assert.deepEqual([...art.ids].sort(), [...ids].sort());
  for (const id of ids) {
    const full = art.draw(id, { label:'示意图' }), mini = art.draw(id, { mini:true });
    for (const svg of [full, mini]) assert.doesNotMatch(svg, /NaN|undefined|Infinity/, id);
    assert.match(full, /role="img" aria-label="示意图"/, id);
    assert.match(mini, /aria-hidden="true"/, id);
    assert.equal(count(mini, /<text/g), 0, id + ': the small version carries no text');
    assert.match(art.basis(id), /示意图|计算|划分/, id);
  }
  for (const s of D.situations) assert.doesNotMatch(art.scene(s.id), /NaN|undefined/, s.id);
});

test('the gallery opens all eighteen profiles', () => {
  const html = page().open(M.route);
  assert.equal(count(html, /class="is-card"/g), 18);
  for (const p of D.people) {
    assert.ok(html.includes(`id="is-card-${p.id}" href="#investing-styles?who=${p.id}"`), p.id);
    assert.ok(html.includes('<h3>' + p.school + '</h3>'), p.school);
  }
  assert.match(html, /id="is-tab-all"[^>]+aria-current="page"/);
});

test('a profile shows rules, numbers, one success, one failure and the opposite view with their sources', () => {
  const view = page();
  for (const p of D.people) {
    const html = view.open(M.viewHash({ view:'people', who:p.id })), at = ids.indexOf(p.id);
    for (const heading of ['一张图看懂', '买卖规则', '关键数字', '经典一幕', '栽过的跟头', '值得学', '学不来', '谁和他相反']) assert.equal(count(html, new RegExp('<h3>' + heading + '</h3>', 'g')), 1, p.id + ' ' + heading);
    assert.equal(count(html, /class="is-src"/g), 5 + M.sourcesOf(p).length, p.id + ': one source under each fact, and all of them in the list');
    assert.ok(html.includes(`id="is-who-${p.id}" href="#investing-styles?who=${p.id}" aria-current="true"`), p.id);
    assert.ok(html.includes(`id="is-foil" href="#investing-styles?who=${p.foil[0]}"`), p.id);
    assert.equal(html.includes('id="is-prev"'), at > 0, p.id);
    assert.equal(html.includes('id="is-next"'), at < ids.length - 1, p.id);
    assert.equal(count(html, /class="is-tool"/g), p.tool ? 1 : 0, p.id);
  }
});

test('links out of the page are safe and links to other pages of the site exist', () => {
  const view = page(), app = read('assets/app.js');
  for (const hash of allViews) for (const [tag] of view.open(hash).matchAll(/<a [^>]*href="https?:[^>]*>/g)) assert.match(tag, /target="_blank" rel="noopener noreferrer"/);
  const routes = app.match(/const renderers = \{([^}]*)\}/)[1].split(',').map(item => item.split(':')[0].trim().replace(/'/g, ''));
  assert.match(app, /hash === 'potential'/, '#potential is the address of a tab on the stock page');
  for (const p of D.people.filter(x => x.tool)) {
    const [, route] = p.tool[0].match(/^#([a-z-]+)/);
    assert.ok([...routes, 'potential'].includes(route), `${p.id} links to #${route}`);
  }
});

test('the rules map places everybody once and the table lists all rules', () => {
  const html = page().open(M.viewHash({ view:'rules' }));
  for (const p of D.people) {
    assert.equal(count(html, new RegExp(`id="is-chip-${p.id}"`, 'g')), 1, p.id);
    for (const rule of Object.values(p.rules)) assert.ok(html.includes('<td>' + rule + '</td>'), p.id + ' ' + rule);
  }
  assert.equal(D.holds.flatMap(h => D.drops.flatMap(d => M.cell(D.people, h[0], d[0]))).length, 18);
  assert.match(html, /十八套规则放在一起/);
});

test('answers inferred from the rules are marked as such', () => {
  const view = page();
  for (const s of D.situations) {
    const html = view.open(M.viewHash({ view:'cases', id:s.id })), inferred = s.columns.flatMap(c => c[1]).filter(a => a[3]).length;
    assert.equal(count(html, /class="is-answer is-/g), 9, s.id);
    assert.equal(count(html, />推断</g), inferred, s.id);
    assert.ok(html.includes(s.name + '，他们会怎么做？'), s.id);
  }
});

test('the page is starred at the top of the research methods and registered with the app', () => {
  const html = read('index.html'), app = read('assets/app.js');
  const methods = html.slice(html.indexOf('<span class="nav-divider">研究方法</span>'));
  assert.match(methods, /^<span[^>]*>研究方法<\/span>\s*<a href="#investing-styles" data-route="investing-styles" class="nav-featured">[^]*?<span>投资流派<\/span><span class="nav-featured-mark" role="img" aria-label="精选页面"/);
  assert.match(app, /'investing-styles': '投资流派'/);
  assert.match(app, /'investing-styles': investingStyles/);
  const order = ['assets/i18n/en-investing-styles.js', 'data/investing-styles.js', 'assets/investing-styles-model.js', 'assets/investing-styles-art.js', 'assets/investing-styles.js', 'assets/app.js'].map(file => html.indexOf('src="' + file));
  assert.ok(order.every((at, i) => at > 0 && (!i || at > order[i - 1])), 'scripts load in order: ' + order);
});

test('every Chinese text on the page has its English', () => {
  const dir = path.join(root, 'assets', 'i18n');
  for (const name of fs.readdirSync(dir).filter(n => /^en-.*\.js$/.test(n))) I.add('en', require(path.join(dir, name)));
  const view = page(), missing = new Set();
  const plain = text => I.norm(text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
  for (const hash of allViews) {
    const html = view.open(hash);
    for (const raw of html.split(/<[^>]+>/).concat([...html.matchAll(/(?:aria-label|title)="([^"]+)"/g)].map(m => m[1]))) {
      const text = plain(raw);
      if (!I.CJK.test(text)) continue;
      const english = I.translate(text, { lang:'en' });
      if (english == null || I.CJK.test(english)) missing.add(text);
    }
  }
  assert.deepEqual([...missing], []);
  // English pages show the quote once: its translation is the original wording.
  for (const p of D.people) assert.equal(I.translate(p.quote[0], { lang:'en' }), p.quote[1], p.id);
});
