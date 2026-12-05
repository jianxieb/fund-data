const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const app = fs.readFileSync('assets/app.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

test('index watch shows overseas indices, other overseas ETFs and Treasury ETFs, in that order', () => {
  const tabs = app.match(/const tabNames = (\[\[.*?\]\]);/)[1];
  assert.deepEqual(JSON.parse(tabs.replaceAll("'", '"')), [['us', '海外指数'], ['other', '海外其他ETF'], ['treasury', '美债ETF']]);
  assert.doesNotMatch(app, /境内跨境指数基金|crossborderView|indexTab === 'cn'/);
});

test('stock deep dives show US companies only, without a market switch', () => {
  const stocks = app.slice(app.indexOf('  function stocks() {'), app.indexOf('  function reportsView() {'));
  assert.match(stocks, /ChanghengOverseasStocks\.view/);
  assert.doesNotMatch(stocks, /window\.STOCKS|stock-market|A股/);
  assert.doesNotMatch(app, /stockMarket|STOCK_REPORTS/);
  assert.match(app, /market: 'us' \}\);/, 'potential research is limited to US companies');
  assert.doesNotMatch(html, /data\/stock-reports\.js/, 'A-share reports are no longer loaded');
});

test('potential research counts only the companies on screen', () => {
  const potential = fs.readFileSync('assets/potential-stocks.js', 'utf8');
  assert.doesNotMatch(potential, /当前市场|d\.companies\.length/);
});
