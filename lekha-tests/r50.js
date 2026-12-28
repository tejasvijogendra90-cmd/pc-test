// BROWSER=<path> PORT=<n> [APP_ROOT=<folder of another version>] node lekha-tests/r50.js [out.json] : one fixed set of invented entries is put through the app's own save steps,
// then every total an accountant looks at is written down. Run it on two versions and compare the two files (lekha-tests/r51.js does that).
const kb = require('./kb.js'), fs = require('fs');
const H = String.raw`
  warnAsk = async l => !l.some(w => w.stop); window.confirm = () => true; window.alert = () => {}; window.toast = () => {};
  window.ln = (id, q, r, x) => { const it = itemById(id); return Object.assign({ iid:id, n:it.name, unit:it.unit, hsn:it.hsn || '', q, r, gst:it.gst }, x || {}); };
  window.buy = async (sup, bill, date, lines, x) => { LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:sup, date, bill, sst:sup === 'Delhi Mills' ? '07' : '08', lines }, x || {}); await savePurch(); };
  window.sell = async (c, date, lines, x) => { editingNo = null; const p = db.customers.find(y => y.id === c); cur = Object.assign(blankInv(), { cid:c, cn:p.name, pos:p.st || '08', cd:date, lines }, x || {}); await saveInv(); };
  window.vch = async (k, r) => { LIST[k] = false; showTab(k); ST[k] = r.map(x => Object.assign(stBlank(k, x.date), x)); await stSave(k); };
  0`;
const SHOP = `normalize({ settings:{ name:'Keyboard Compare Shop', st:'08', lang:'hi', next:1, ro:true }, obs:{ 'sys:cash':25000, 'sys:bank':100000 },
  customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301', st:'08' }, { id:'C2', name:'Sita General', phone:'9000000302', st:'08' }, { id:'C3', name:'Punjab Store', phone:'9000000303', st:'03' }],
  suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401', st:'08' }, { id:'S2', name:'Delhi Mills', phone:'9000000402', st:'07' }],
  accounts:[{ id:'RENT', name:'Shop Rent', group:'Indirect Expenses' }, { id:'COMM', name:'Commission', group:'Indirect Incomes' }, { id:'CAP', name:'Capital', group:'Capital Account' }],
  items:[...Array(12)].map((_, i) => ({ id:'I' + (i + 1), name:'Item ' + String.fromCharCode(65 + i), hsn:String(1001 + i), unit:i % 3 ? 'pcs' : 'kg', sale:100 + i * 17.5, buy:70 + i * 12.25, stock:40, openingCost:70 + i * 12.25, gst:[0, 5, 12, 18][i % 4] })) })`;
(async () => {
  const K = await kb('r50'), { ev, W, T } = K; await K.open(SHOP); await W.ev(H);
  await ev(`
    const D = n => '2026-12-' + String(n).padStart(2, '0'), I = n => 'I' + n;
    for(let k = 1; k <= 6; k++) await buy(k % 2 ? 'Gita Traders' : 'Delhi Mills', 'B-' + k, D(k), [...Array(5)].map((_, j) => ln(I((k + j) % 12 + 1), 10 + j + k, 70 + j * 3.35, j === 2 ? { dp:5 } : j === 3 ? { da:12.5 } : j === 4 ? { fq:1 } : {})), k === 3 ? { paid:true, pmode:'Cash' } : k === 4 ? { bdp:2 } : {});
    for(let k = 1; k <= 14; k++) await sell('C' + (k % 3 + 1), D(6 + k), [...Array(1 + k % 5)].map((_, j) => ln(I((k * 2 + j) % 12 + 1), 1 + j * 1.5, 120 + j * 11.15, j === 1 ? { dp:10 } : j === 2 ? { da:7 } : {})), k % 4 === 0 ? { paid:true, pmode:'Cash' } : k % 5 === 0 ? { paid:true, pmode:'UPI' } : k % 7 === 0 ? { bdp:3 } : {});
    await vch('rcpt', [{ date:D(21), a:'c:C1', amt:1500, mode:'Cash' }, { date:D(21), a:'c:C2', amt:800.5, mode:'UPI' }]);
    await vch('pay', [{ date:D(22), a:'s:S1', amt:2200, mode:'UPI' }, { date:D(22), a:'a:RENT', amt:5000, mode:'Cash' }]);
    await vch('contra', [{ date:D(23), a:'dep', amt:3000 }, { date:D(23), a:'wd', amt:1000 }]);
    await vch('jv', [{ date:D(24), a:'sys:cash', b:'a:CAP', amt:20000 }, { date:D(24), a:'sys:bank', b:'a:COMM', amt:750 }]);
    db.cashbook.push({ id:'K1', date:D(24), dir:'out', amt:120, note:'Tea' }); db.stockadj.push({ id:'X1', iid:'I2', q:-2, date:D(24), reason:'Broken' }); itemById('I2').stock -= 2;
    noteDraft.cn = Object.assign({}, noteDraft.cn, { pid:'C1', iid:'I3', q:1, r:130, gst:12, date:D(25), reason:'return' }); save(); return 1`);
  const S = JSON.parse(await ev(`const s = await stored(), p2 = v => Math.round((Number(v) || 0) * 100) / 100, sum = (a, f) => p2(a.reduce((x, y) => x + (Number(f(y)) || 0), 0)); db = s; const pl = profitLoss('2026-04-01', '2027-03-31'), bs = balanceSheet('2027-03-31'), T = s.invoices.map(i => totals(i));
    return JSON.stringify({ sales:sum(s.invoices, i => i.total), purchase:sum(s.purchases, p => pAmt(p)), cash:p2(accBal('sys:cash')), bank:p2(accBal('sys:bank')),
      customers:s.customers.map(c => [c.name, p2(partyBalance('c', c.id))]), suppliers:s.suppliers.map(c => [c.name, p2(partyBalance('s', c.id))]), stockQty:s.items.map(i => [i.name, p2(i.stock)]), stockValue:p2(stockValue('9999-12-31')),
      gstOut:sum(T, x => x.gstAmt), gstIn:sum(s.purchases, p => pTax(p)), cgst:sum(T, x => x.cgst), sgst:sum(T, x => x.sgst), igst:sum(T, x => x.igst), discount:sum(T, x => x.disc), gross:p2(pl.gross), net:p2(pl.net),
      trial:trialBalance('2027-03-31').map(r => [r.name, r.group, p2(r.v)]), bsL:p2(bs.TL), bsA:p2(bs.TA), invoices:s.invoices.length, billNos:s.invoices.map(i => i.no), purchases:new Set(s.purchases.map(p => p.pno || p.id)).size, payments:s.payments.length, journals:s.journals.length, cashbook:s.cashbook.length })`));
  const out = process.argv[2]; if(out) fs.writeFileSync(out, JSON.stringify(S, null, 1)); const { trial, customers, suppliers, stockQty, billNos, ...z } = S; console.log(JSON.stringify(z)); console.log(JSON.stringify({ customers, suppliers, trialRows:trial.length, trialSum:Math.round(trial.reduce((a, r) => a + r[2], 0) * 100) / 100 }));
  /* EXTRA=<file>: debit and credit totals, income and expenses, added in phase 1.1; the 123 values above stay as they are */ if(process.env.EXTRA) fs.writeFileSync(process.env.EXTRA, await ev(`const p2 = v => Math.round((Number(v) || 0) * 100) / 100, t = trialBalance('2027-03-31'), g = r => t.filter(x => r.test(x.group)).reduce((a, x) => a + x.v, 0); return JSON.stringify({ debit:p2(t.filter(x => x.v > 0).reduce((a, x) => a + x.v, 0)), credit:p2(-t.filter(x => x.v < 0).reduce((a, x) => a + x.v, 0)), income:p2(-g(/Income|Sale/)), expense:p2(g(/Expense|Purchase/)), duesIn:p2(t.filter(x => x.group === 'Sundry Debtors').reduce((a, x) => a + x.v, 0)), duesOut:p2(-t.filter(x => x.group === 'Sundry Creditors').reduce((a, x) => a + x.v, 0)), tax:p2(g(/Tax/)), capital:p2(-g(/Capital/)) })`));
  if(W.log.length) console.log('LOG ' + W.log.slice(0, 5).join('\n')); await T.close(); process.exit(0);
})();
