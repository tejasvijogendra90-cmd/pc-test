// node lekha-tests/golden.js : the golden company worked out by an independent ledger in whole paise. It uses nothing from the app.
const L = {}, post = (dr, cr, rs) => { const p = Math.round(rs * 100); L[dr] = (L[dr] || 0) + p; L[cr] = (L[cr] || 0) - p; };
function result(){
  Object.keys(L).forEach(k => delete L[k]); post('cash', 'capital', 100000); post('bank', 'capital', 200000);
  post('stock', 'cash', 20000); post('stock', 'supplier', 30000); post('cash', 'sales', 40000); post('cogs', 'stock', 25000); post('customer', 'sales', 15000); post('cogs', 'stock', 10000);
  post('bank', 'customer', 10000); post('supplier', 'bank', 15000); post('expense', 'cash', 5000); post('bank', 'cash', 10000); post('bank', 'loan', 100000); post('loan', 'bank', 4000); post('interest', 'bank', 1000);
  const v = k => (L[k] || 0) / 100, sales = -v('sales'), cogs = v('cogs'), net = sales - cogs - v('expense') - v('interest'), sum = Object.values(L).reduce((a, x) => a + x, 0); if(sum) throw Error('not balanced');
  /* the app keeps stock by the periodic way, so its trial balance has purchases (50,000) in place of stock and cost of goods */
  return { cash:v('cash'), bank:v('bank'), stock:v('stock'), cust:v('customer'), sup:-v('supplier'), loan:-v('loan'), sales, cogs, gross:sales - cogs, exp:v('expense'), int:v('interest'), net, equity:-v('capital') + net, assets:v('cash') + v('bank') + v('stock') + v('customer'), tbDr:v('cash') + v('bank') + v('customer') + 50000 + v('expense') + v('interest') };
}
module.exports = { result }; if(require.main === module) console.log(result());
