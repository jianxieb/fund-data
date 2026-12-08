const test=require('node:test'),assert=require('node:assert/strict');
const M=require('../assets/model.js');
test('zero cash, losses and industrial versus financial models remain distinct',()=>{
  assert.equal(M.stockCashQuality({symbol:'TEST',analysis:{cashConversion:0},financials:{ttmProfit:10}}).pass,false);
  assert.equal(M.stockCashQuality({symbol:'TEST',analysis:{cashConversion:1},financials:{ttmProfit:-10}}).pass,false);
  assert.equal(M.stockCashQuality({symbol:'BANK',accountingModel:'bank'}).applicable,false);
  assert.equal(M.stockCashQuality({symbol:'TEST',analysis:{cashConversion:.5},financials:{ttmProfit:10}}).pass,true);
});
