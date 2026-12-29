// BROWSER=<path> PORT=<n> node lekha-tests/r2-extra.js : TDS / TCS, salary, bill print sizes and the accountant sheet file, run on the same build. Invented data only.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  warnAsk = async l => !l.some(w => w.stop); window.toast = () => {};
  window.setv = (id, v) => { let e = document.getElementById(id); if(!e){ e = document.createElement('input'); e.id = id; e.style.display = 'none'; document.body.appendChild(e); } e.value = v; };
  window.ln = (id, q, r, x) => { const it = itemById(id); return Object.assign({ iid:id, n:it.name, unit:it.unit, hsn:'0902', q, r, gst:5 }, x || {}); };
  0`;
(async () => {
  const T = await two(1), W = T.W[0], url = 'http://127.0.0.1:' + (process.env.PORT || 8771) + '/app/index.html';
  const run = async code => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n"+R7.join("\\n")),120000))])'); console.log(r); };
  const open = async () => { await W.go(url); await T.wait(2500); await W.ev(LIB); await W.ev(H); };
  await open();
  await run(`db = normalize({ settings:{ name:'Extra Test Shop', st:'08', lang:'hi', next:1 }, customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301' }], suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401' }],
      items:[{ id:'I1', name:'Chai Patti 1kg', unit:'pcs', sale:120, buy:80, stock:100, openingCost:80, gst:5 }] }); await writeBook(db); ok('shop written', true)`);
  await open();
  await run(`
    const b0 = partyBalance('s', 'S1'); showTab('tds'); TX = txState(); TX.ty = 'tds'; renderTds(); setv('tx_pid', 'S1'); setv('tx_amt', '100'); setv('tx_base', '10000'); setv('tx_sec', '194C'); setv('tx_date', '2026-12-08'); setv('tx_note', ''); setv('tx_pct', '1');
    await saveTx(); let j = lastOf(db.journals);
    ok('X1 TDS ₹100 on ₹10,000 (194C) to the supplier: entry made, supplier owed ₹100 less', j && j.tx === 'tds' && j.amt === 100 && j.dr === 's:S1' && Math.abs(partyBalance('s', 'S1') - b0) === 100, { tx:j && j.tx, dr:j && j.dr, d:partyBalance('s', 'S1') - b0 });
    const c0 = partyBalance('c', 'C1'); TX.ty = 'tcs'; renderTds(); setv('tx_pid', 'C1'); setv('tx_amt', '50'); setv('tx_base', '50000'); setv('tx_sec', '206C(1H)'); setv('tx_note', ''); setv('tx_pct', '0.1'); setv('tx_date', '2026-12-08');
    await saveTx(); j = lastOf(db.journals); ok('X2 TCS ₹50 from the customer: entry made, customer owes ₹50 more', j && j.tx === 'tcs' && j.dr === 'c:C1' && r2p(partyBalance('c', 'C1') - c0) === 50, { tx:j && j.tx, d:partyBalance('c', 'C1') - c0 });
    db.emps = [{ id:'E1', name:'Kamla Devi', sal:9000, on:true, join:'2026-01-01' }]; db.att = { '2026-11': { E1:20 } }; save();
    showTab('sal'); SAL = null; const S = salState(); S.m = '2026-11'; renderSal(); setv('sal_date', '2026-11-30'); await paySal('E1'); const sl = lastOf(db.sals);
    ok('X3 salary ₹9,000 a month, 20 of 30 days present: ₹6,000 paid and booked', sl && sl.gross === 6000 && sl.net === 6000 && db.journals.some(x => x.tx === 'sal' && x.amt === 6000), sl);
    editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', cd:'2026-12-08', lines:[ln('I1', 3, 120)] }); await saveInv(); const inv = lastOf(db.invoices), tot = money(totals(inv).total);
    const sizes = ['a4', 'a5', 'th58', 'thermal'].map(p => { db.settings.paper = p; const h = invoiceHTML(inv); return p + ':' + (h.includes(inv.no) && h.includes(tot) && h.includes('0902')); });
    ok('X4 bill prints on A4, A5, 58mm and 80mm with bill no, total ₹378 and HSN', sizes.every(x => x.endsWith('true')) && tot.includes('378'), sizes.join() + ' ' + tot);
    db.settings.paper = 'a4'; let wb = null; const wf = XLSX.writeFile; XLSX.writeFile = (w, n) => { wb = w; window._wn = n; }; acctPack('2026-04-01', '2027-03-31'); XLSX.writeFile = wf;
    const rows = wb ? XLSX.utils.sheet_to_json(wb.Sheets['Sales register']) : [];
    ok('X5 accountant sheet file: 13 sheets of before and the 3 of phase 02.1 by name, sales register has the bill with its total', wb && wb.SheetNames.length === 16 && ['Bill charges', 'Input credit check', 'Multi-line vouchers'].every(n => wb.SheetNames.includes(n)) && rows.length === 1 && rows[0]['Bill no'] === inv.no, wb && { sheets:wb.SheetNames.length, names:wb.SheetNames, rows:rows.length });
  `);
  await T.close(); process.exit(0);
})();
