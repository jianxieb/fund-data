const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const sidebar = html.slice(html.indexOf('<aside class="sidebar"'), html.indexOf('</aside>'));

test('every page in the menu has an icon and its own short name in both languages for the collapsed rail', () => {
  const links = [...sidebar.matchAll(/<a href="#([\w-]+)" data-route="[\w-]+"(?: class="([^"]*)")?>(.*)<\/a>/g)].filter(m => m[2] !== 'nav-quality-mobile');
  assert.equal(links.length, 14);
  const names = links.map(([, route, , body]) => {
    assert.match(body, /^<svg class="nav-icon"/, route);
    const short = /<span class="nav-short" data-en="([A-Z][A-Za-z -]{1,10})" aria-hidden="true">([\u4e00-\u9fff]{2,3})<\/span>$/.exec(body);
    assert.ok(short, route + ' needs a short name');
    return short.slice(1);
  });
  for (const i of [0, 1]) assert.equal(new Set(names.map(n => n[i])).size, names.length, 'short names are distinct');
});

test('the collapsed choice is restored before the menu is painted, under the key the button saves', () => {
  const restore = html.indexOf("localStorage.getItem('changheng.sidebar')");
  assert.ok(restore > 0 && restore < html.indexOf('<aside class="sidebar"'));
  assert.ok(read('assets/app.js').includes("localStorage.setItem('changheng.sidebar'"));
  assert.ok(html.indexOf('assets/sidebar.css') > html.indexOf('assets/i18n.css'), 'the rail width overrides the English menu width');
});
