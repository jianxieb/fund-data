const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const M = require('../assets/model.js');
const S = require('../assets/ma-story-model.js');
const I = require('../assets/i18n.js');

function walk(length = 2600, seed = 7) {
  let x = seed;
  const rand = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648;
  const day = new Date('2000-01-03T00:00:00Z');
  let close = 1000;
  const series = [], highs = [];
  for (let i = 0; i < length; i++) {
    while ([0, 6].includes(day.getUTCDay())) day.setUTCDate(day.getUTCDate() + 1);
    close *= 1 + (rand() - 0.49) * 0.03;
    const date = day.toISOString().slice(0, 10);
    series.push([date, close]); highs.push([date, close * (1 + rand() * 0.012)]);
    day.setUTCDate(day.getUTCDate() + 1);
  }
  return { series, highs };
}

function fixture({ hash = '#ma-story', failHighs = false, failCloses = false } = {}) {
  const { series, highs } = walk();
  const assets = ['NDX', 'GSPC'].map(code => ({ id:'index:^' + code, code:'^' + code, kind:'index', currency:'USD', basis:'price_index' }));
  const highRows = ['NDX', 'GSPC'].map(code => ({ id:'index:^' + code, code:'^' + code, status:'available', basis:'price_index_high', historyUrl:'data/drop-study/' + (code === 'NDX' ? '0123456789abcdef-NDX' : 'GSPC-0123456789abcdef') + '.json', sha256:'x' }));
  const location = { hash }, listeners = {}, modals = [];
  const response = body => ({ ok:true, json:async () => body, text:async () => JSON.stringify(body) });
  const fetch = async url => {
    if (failHighs) return { ok:false, status:503 };
    if (url.endsWith('catalog.json')) return response({ schemaVersion:1, assets:highRows });
    const code = /drop-study\/.*(NDX|GSPC)/.exec(url)[1];
    return response({ id:'index:^' + code, basis:'price_index_high', series:highs, closes:series });
  };
  const context = { window:{ Changheng:M, ChanghengMAStoryModel:S, ChanghengResearchHistory:{
    indexCatalog:async () => assets,
    history:async () => { if (failCloses) throw new Error('缺少日线'); return { dividends:'excluded', series }; } } },
    document:{ addEventListener:(type, listener) => { listeners[type] = listener; }, querySelector:() => null },
    location, URLSearchParams, fetch, history:{ replaceState:(_, __, next) => { location.hash = next; } } };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(require.resolve('../assets/ma-story.js'), 'utf8'), context);
  const ui = context.window.ChanghengMAStory;
  const H = { head:(_, title, desc) => '<h1>' + title + '</h1><p>' + desc + '</p>',
    menu:(id, label, choices, value) => '<div id="' + id + '">' + label + '：' + choices.find(x => x[0] === value)?.[1] + '</div>',
    render:() => ui.view(H), openModal:html => modals.push(html), modalTitle:(title, sub) => '<h2>' + title + '</h2><p>' + sub + '</p>' };
  const click = (attr, value) => listeners.click({ target:{ closest:selector => selector === '[' + attr + ']' ?
    { dataset:{ [attr.replace(/^data-/, '').replace(/-([a-z])/g, (_, c) => c.toUpperCase())]:value } } : null } });
  async function settle() { for (let i = 0; i < 8; i++) await new Promise(setImmediate); return ui.view(H); }
  ui.view(H);
  return { ui, H, series, highs, location, modals, click, settle };
}

test('the page shows where the index is now, the four storylines and the selected step', async () => {
  const f = fixture(), html = await f.settle();
  assert.match(html, /现在走到哪一步/);
  assert.match(html, /<svg[^>]+role="img"/);
  for (const line of S.storylines) {
    assert.ok(html.includes('data-ms-line="' + line.id + '"'), line.id);
    assert.ok(html.includes(line.question), line.question);
  }
  assert.match(html, /class="ms-tree"/);
  assert.match(html, /走到这一步之后，指数涨跌多少？/);
  assert.match(html, /什么情况下更容易走哪条路？/);
  assert.match(html, /每一次的经过/);
  // Each storyline card says whether it is under way, waiting to start or ended.
  assert.equal((html.match(/class="ms-now-line is-(open|watch|ended)/g) || []).length, 4);
  assert.doesNotMatch(html, /undefined|NaN/);
});

test('steps and storylines are chosen from the tree and kept in the address', async () => {
  const f = fixture(); await f.settle();
  f.click('data-ms-node', 'break250.reclaim250');
  assert.equal(f.location.hash, '#ma-story?node=break250.reclaim250');
  let html = await f.settle();
  assert.match(html, /<p class="ms-crumbs">跌破 MA200<i aria-hidden="true">→<\/i>先跌破 MA250<i aria-hidden="true">→<\/i>收复 MA250<\/p>/);
  assert.doesNotMatch(html, /什么情况下更容易走哪条路？/);
  assert.match(html, /<th>到达这一步<\/th><th>距上一步<\/th>/);
  f.click('data-ms-line', 'second200');
  assert.equal(f.location.hash, '#ma-story?line=second200');
  html = await f.settle();
  assert.match(html, /<h2>上穿 MA200 后跌回，再次上穿之后会怎样？<\/h2>/);
  f.ui.choose('market', 'spx');
  assert.equal(f.location.hash, '#ma-story?market=spx&line=second200');
  // An unknown step falls back to the start of the storyline.
  const g = fixture({ hash:'#ma-story?line=retest200&node=nothing.here' });
  html = await g.settle();
  assert.match(html, /<p class="ms-crumbs">跌破 MA200<\/p>/);
});

test('a start date opens that storyline with its path and every step', async () => {
  const f = fixture({ hash:'#ma-story?line=retest200&node=reject1' }); await f.settle();
  const result = S.study(f.series, f.highs), line = result.storylines.find(l => l.id === 'retest200');
  const story = line.nodes.get('reject1').records.at(-1).story;
  f.click('data-ms-story', String(story.start));
  const modal = f.modals.at(-1);
  assert.match(modal, /<svg[^>]+role="img"/);
  assert.ok(modal.includes(result.frame.dates[story.start] + ' 起的反抽 MA200剧情'));
  assert.equal((modal.match(/<tr><th scope="row">\d+<\/th>/g) || []).length, story.steps.length);
  for (const step of story.steps) assert.ok(modal.includes(result.frame.dates[step.at]));
});

test('missing highs are named, and the page still works from closes', async () => {
  const f = fixture({ failHighs:true }), html = await f.settle();
  assert.match(html, /盘中最高价未载入（最高价目录加载失败），触及 MA200 暂按收盘判断。/);
  assert.match(html, /class="ms-tree"/);
  const g = fixture({ failCloses:true }), failed = await g.settle();
  assert.match(failed, /缺少日线 <button type="button" class="text-link" data-ms-action="retry">重新加载<\/button>/);
});

test('every Chinese text on the page has its English', async () => {
  const dir = path.join(__dirname, '..', 'assets', 'i18n');
  for (const name of fs.readdirSync(dir).filter(n => /^en-.*\.js$/.test(n))) I.add('en', require(path.join(dir, name)));
  const pages = [];
  for (const hash of ['#ma-story', '#ma-story?market=spx&line=reclaim250&node=touch.break200', '#ma-story?line=retest200&node=reject1.reject2', '#ma-story?line=second200&node=fallback.second']) {
    const f = fixture({ hash });
    pages.push(await f.settle());
    const result = S.study(f.series, f.highs);
    const shown = result.storylines.find(l => hash.includes('line=' + l.id)) || result.storylines[0];
    f.click('data-ms-story', String(shown.stories.at(-1).start));
    pages.push(f.modals.at(-1));
  }
  const missing = new Set();
  for (const html of pages) {
    const pieces = html.replace(/<(script|style)[^]*?<\/\1>/g, '').split(/<[^>]+>/)
      .concat([...html.matchAll(/(?:aria-label|title)="([^"]+)"/g)].map(m => m[1]));
    for (const raw of pieces) {
      const text = I.norm(raw.replace(/&amp;/g, '&'));
      if (!I.CJK.test(text)) continue;
      if (I.translate(text, { lang:'en' }) == null) missing.add(text);
    }
  }
  assert.deepEqual([...missing], []);
});
