// going back: books used with the new accounting parts, opened by the app of the phase before. Two steps:
// node lekha-tests/r77.js make <file>   then   APP_ROOT=<folder of the old app> node lekha-tests/r77.js read <file>
const kb = require('./kb.js'), fs = require('fs'), [what, file] = process.argv.slice(2);
const FIG = `JSON.stringify((() => { const p = profitLoss('', '9999-12-31'), b = balanceSheet('9999-12-31'), r = v => Math.round(v * 100) / 100; return { cash:r(accBal('sys:cash')), bank:r(accBal('sys:bank')), cust:r(accBal('c:C1')), sup:r(accBal('s:S1')), stock:r(stockValue('9999-12-31')), gross:r(p.gross), net:r(p.net), bs:r(b.TA - b.TL), billDue:r(billDue(db.invoices[0])) }; })())`;
(async () => {
  if(what === 'make'){ process.argv[2] = '1/1'; const K = await require('./lx.js')('r77', {}); await K.empty({ obs:{ 'sys:cash':100000, 'sys:bank':200000, 'a:CAP':-300000 } });
    const o = JSON.parse(await K.ev(`return (async () => { S.reset(); await S.buy({ d:'2026-05-01', s:'S1', bill:'B0', l:[{ iid:'I1', q:100, r:100 }] }); await S.sale({ d:'2026-05-02', c:'C1', l:[{ iid:'I1', q:10, r:150 }] }); const no = db.invoices[0].no;
      await S.vch({ b:'pay', l:[{ k:'a:RNT', a:900 }, { k:'a:EXP', a:300 }] }); await S.vch({ b:'rcpt', l:[{ k:'c:C1', a:-400, i:no }] });
      await lnSave({ name:'Loan', lender:'Lender', amt:100000, rate:12, n:24, start:'2026-05-01', first:'2026-06-01', way:'red', got:'sys:bank' }); await lnPay(db.lx.ln[0].id, { kind:'emi', n:1, date:'2026-06-01', prin:3707.35, int:1000, chg:0, pen:0, from:'sys:bank' });
      await flushSave(); const f = ${FIG}, d = JSON.stringify(db); return JSON.stringify({ f, d, lx:[db.lx.pv.length, db.lx.ln.length] }); })()`)); fs.writeFileSync(file, JSON.stringify(o)); K.say('books made', o.lx[0] === 2 && o.lx[1] === 1, o.f); await K.end(); return; }
  const o = JSON.parse(fs.readFileSync(file, 'utf8')), K = await kb('r77', { max:60 }); await K.open(`normalize(${o.d})`); const f = await K.ev('return ' + FIG); K.say('every figure is the same in the app of the phase before', f === o.f, [o.f, f]); K.say('the old app', await K.ev(`return typeof lxNorm === 'undefined'`)); await K.end();
})();
