// BROWSER=<path> PORT=<n> node lekha-tests/r3.js : third round of the accounting fixes (December 2026).
// Bank words changed on a line tied to a receipt, one reference on two receipts, opening balance, unknown Dr/Cr;
// purchase return to its own purchase line; serial checks on purchase and sale; serial sent back to the supplier;
// approval checks the original bill; challan goods kept for the challan; cost before the first purchase. Invented data only.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._warns = []; warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return !l.some(w => w.stop); };
  window._al = []; window.alert = m => { _al.push(String(m)); };
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window.lkShop = () => normalize({ settings:{ name:'Lekha Test Shop 3', st:'08', lang:'hi', next:1 },
    customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301' }], suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401' }], godowns:[{ id:'G2', name:'Back Store' }],
    items:[{ id:'I2', name:'Mobile X1', unit:'pcs', sale:9000, buy:8000, stock:0, gst:0, srl:true }, { id:'I3', name:'Tablet T1', unit:'pcs', sale:12000, buy:10000, stock:0, gst:0, srl:true },
      { id:'I5', name:'Soap Box', unit:'pcs', sale:100, buy:80, stock:0, openingCost:80, gst:0 }, { id:'I6', name:'Pen Box', unit:'pcs', sale:20, buy:10, stock:50, openingCost:10, gst:0 },
      { id:'I7', name:'Glass Set', unit:'pcs', sale:300, buy:200, stock:0, openingCost:200, gst:0 }, { id:'I8', name:'Oil Tin', unit:'pcs', sale:90, buy:50, stock:5, gst:0 },
      { id:'I9', name:'Ghee Tin', unit:'pcs', sale:600, buy:400, stock:5, gst:0 }] });
  window.buy = async (date, lines, extra) => { LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:'Gita Traders', date, bill:'GT-' + Math.floor(Math.random() * 1e6), lines }, extra || {}); const n = db.purchases.length; await savePurch(); return db.purchases.length > n; };
  window.sell = async (date, lines, extra) => { editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', cd:date, lines }, extra || {}); const n = db.invoices.length; await saveInv(); return db.invoices.length > n ? lastOf(db.invoices) : null; };
  window.ln = (id, q, r, x) => { const it = itemById(id); return Object.assign({ iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:0 }, x || {}); };
  window.csvFile = (txt, name) => new File([txt], name || 'statement.csv', { type:'text/csv' });
  window.csv = rows => rows.join(String.fromCharCode(10));
  window.bankImport = async f => { closePreview(); openPdfImport(); await sleep(300); document.getElementById('pdfEntryType').value = 'bank'; const inp = document.getElementById('pdfFileInput'), dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; await handlePdfFile(inp); await sleep(200); return window._pdfBank; };
  window.dn = async (d, pick) => { window._pc = 0; window.prompt = (m, v) => { _pc++; return pick === undefined ? v : String(pick); }; noteDraft.dn = Object.assign({ pid:'S1', gst:0, reason:'test', date:'2026-12-09', q:1 }, d); const n = db.notes.length; await saveNote('dn'); await sleep(100); return db.notes.length > n ? lastOf(db.notes) : null; };
  0`;
(async () => {
  const T = await two(1), [W] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8781) + '/app/index.html';
  const run = async code => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n"+R7.join("\\n")),180000))])'); console.log(r); const lg = W.log.splice(0); if(lg.length) console.log('LOG ' + lg.slice(0, 6).join('\n')); };
  const open = async () => { await W.go(url); await T.wait(2500); await W.ev(LIB); await W.ev(H); };
  await open(); await run(`db = lkShop(); await writeBook(db); ok('shop written', true)`); await open();

  /* B. bank */
  await run(`
    db.payments.push({ id:'R1', ty:'c', pid:'C1', amt:300, date:'2026-12-03', mode:'UPI', rno:'RCPT-0001' }); save(); await stored();
    let B = await bankImport(csvFile(csv(['Date,Narration,Withdrawal,Deposit,Balance', '03/12/2026,UPI FROM MOHAN,,300.00,300.00'])));
    ok('B1a line tied to receipt RCPT-0001 and ticked', B.entries[0]._st === 'link' && B.entries[0]._m.key === 'R1' && B.entries[0]._t, { st:B.entries[0]._st });
    await pdfSaveBankEntries(); await sleep(300); let S = await stored(); const j0 = S.journals.length, p0 = S.payments.length;
    B = await bankImport(csvFile(csv(['Date,Narration,Withdrawal,Deposit,Balance', '03/12/2026,UPI CR MOHAN KIRANA 9000000301,,300.00,300.00'])));
    ok('B1b same line again, bank changed the words and a reference appeared in them: sent to review, not ticked', B.entries[0]._st === 'may' && B.entries[0]._rv && !B.entries[0]._t, { st:B.entries[0]._st, t:B.entries[0]._t });
    await pdfSaveBankEntries(); await sleep(300); S = await stored();
    ok('B1c saved: 0 new entries, 0 new receipts', S.journals.length === j0 && S.payments.length === p0, { j:S.journals.length - j0, p:S.payments.length - p0 });
    B = await bankImport(csvFile(csv(['Date,Narration,Withdrawal,Deposit', '03/12/2026,MOHAN UPI 300,,300.00'])));
    ok('B1d same money without a balance column, other words: "may be there already", not ticked', B.entries[0]._st === 'may' && !B.entries[0]._t, { st:B.entries[0]._st, t:B.entries[0]._t });
    await pdfSaveBankEntries(); await sleep(300); S = await stored(); ok('B1e saved: still 0 new entries', S.journals.length === j0 && S.payments.length === p0, { j:S.journals.length - j0 });
    closePreview();
    db.payments.push({ id:'R2', ty:'c', pid:'C1', amt:450, date:'2026-12-04', mode:'UPI', note:'UTR 556677889900', rno:'RCPT-0002' }, { id:'R3', ty:'c', pid:'C1', amt:450, date:'2026-12-04', mode:'UPI', note:'UTR 556677889900', rno:'RCPT-0003' }); save(); await stored();
    B = await bankImport(csvFile(csv(['Date,Narration,Ref,Withdrawal,Deposit', '04/12/2026,UPI IN,UTR556677889900,,450.00'])));
    ok('B2 two receipts with the same reference: sent to review, both offered, not ticked', B.entries[0]._many && !B.entries[0]._t && B.entries[0]._c.length === 2, { st:B.entries[0]._st, many:B.entries[0]._many, c:B.entries[0]._c.map(b => b.key) });
    pdfBankPick(0, 'R3'); ok('B2b person chooses RCPT-0003: tied and ticked', B.entries[0]._m.key === 'R3' && B.entries[0]._t); closePreview();
    B = await bankImport(csvFile(csv(['Date,Narration,Withdrawal,Deposit,Balance', '01/12/2026,Opening Balance,,,1000.00', '05/12/2026,CASH DEP,,100.00,1150.00', '05/12/2026,CASH DEP 2,,50.00,1200.00'])));
    ok('B3 opening balance 1000 + 100 ≠ 1150: first line marked wrong, not ticked', B.parsed.opening === 1000 && B.entries[0]._r.bad && !B.entries[0]._t && !B.entries[1]._r.bad, { op:B.parsed.opening, bad:B.entries.map(x => x._r.bad) });
    closePreview();
    B = await bankImport(csvFile(csv(['Date,Narration,Withdrawal,Deposit,Balance', '01/12/2026,Opening Balance,,,1000.00', '05/12/2026,CASH DEP,,100.00,1100.00'])));
    ok('B3b opening 1000 + 100 = 1100: line fine', B.entries.length === 1 && !B.entries[0]._r.bad, B.entries.map(x => x._r.bad)); closePreview();
    B = await bankImport(csvFile(csv(['Date,Description,Amount,Type', '06/12/2026,ADJ ONE,70,Dummy', '06/12/2026,ADJ TWO,80,Cheque', '06/12/2026,FEE,10,Dr.', '06/12/2026,INT,20,Credit'])));
    const E = B.entries;
    ok('B4 Type "Dummy" and "Cheque" are not Dr/Cr: kept for review, not ticked; Dr. and Credit ticked', E.length === 4 && E[0]._r.unk && !E[0]._t && E[1]._r.unk && !E[1]._t && E[2]._dir === 'out' && E[2]._t && E[3]._dir === 'in' && E[3]._t, E.map(x => x._dir + x.amt + (x._r.unk ? '?' : '') + (x._t ? '✔' : '')).join());
    closePreview();
  `);

  /* P. purchase return goes to its own purchase line */
  await run(`
    db.quotes.push({ id:'Q5', ty:'po', no:'PO-0005', date:'2026-12-01', sid:'S1', sn:'Gita Traders', status:'open', lines:[ln('I5', 10, 80), ln('I5', 10, 90)] });
    db.purchases.push({ id:'P51', pno:'PUR-5001', bill:'GT-51', date:'2026-12-02', supplier:'Gita Traders', sid:'S1', iid:'I5', q:10, r:80, gst:0, po:'Q5', pl:0 },
      { id:'P52', pno:'PUR-5002', bill:'GT-52', date:'2026-12-03', supplier:'Gita Traders', sid:'S1', iid:'I5', q:10, r:90, gst:0, po:'Q5', pl:1 });
    itemById('I5').stock = 20; save(); await stored();
    let n = await dn({ iid:'I5', q:3, r:90, pr:'P52' });
    ok('P1 return of 3 chosen from bill GT-52: tied to that purchase line', n && n.pr === 'P52' && n.inv === 'PUR-5002', n && { pr:n.pr, inv:n.inv });
    const st = ordState(db.quotes.find(q => q.id === 'Q5'));
    ok('P2 order: return counted on line 2 (₹90), not line 1', st[1].ret === 3 && st[0].ret === 0, st.map(x => x.ret));
    n = await dn({ iid:'I5', q:2, r:80 }, 2); ok('P3 two purchases fit and none chosen: asked (newest first), GT-51 picked and used', n && _pc === 1 && n.pr === 'P51', n && { pr:n.pr, asked:_pc });
    _al = []; n = await dn({ iid:'I5', q:8, r:90, pr:'P52' }); ok('P4 more than is left on that line (7 left): stopped', !n && _al.some(m => /बची|left/.test(m)), _al);
  `);

  /* S. serial on purchase and sale */
  await run(`
    _warns = []; let k = await buy('2026-12-01', [ln('I2', 2, 8000, { sn:'IMEI-A1, IMEI-A2' })]); ok('S1 purchase 2 phones, 2 serials: saved', k);
    _warns = []; k = await buy('2026-12-01', [ln('I2', 1, 8000, { sn:'IMEI-A1' })]); ok('S2 purchase of a serial already in stock: stopped', !k && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    _warns = []; k = await buy('2026-12-01', [ln('I2', 2, 8000, { sn:'IMEI-C1, IMEI-C1' })]); ok('S3 same serial twice on one purchase: stopped', !k && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    _warns = []; k = await buy('2026-12-01', [ln('I2', 2, 8000, { sn:'IMEI-C2' })]); ok('S4 2 pieces with 1 serial on a serial item purchase: stopped', !k && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    k = await buy('2026-12-01', [ln('I3', 1, 10000, { sn:'TAB-1' })]); ok('S5 a tablet bought with its serial', k);
    _warns = []; let i = await sell('2026-12-05', [ln('I2', 1, 9000, { sn:'TAB-1' })]); ok('S6 selling the tablet serial as a phone: stopped (other item)', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    _warns = []; i = await sell('2026-12-05', [ln('I2', 1, 9000)]); ok('S7 serial item sold with no serial: stopped (count)', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    _warns = []; i = await sell('2026-12-05', [ln('I2', 2, 9000, { sn:'IMEI-A1, IMEI-A1' })]); ok('S8 same serial twice on one bill: stopped', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    const P = db.purchases.find(p => p.iid === 'I2'); const n = await dn({ iid:'I2', q:1, r:8000, pr:P.id }, 'IMEI-A2');
    ok('S9 IMEI-A2 returned to the supplier on a debit note', n && n.sn === 'IMEI-A2', n && n.sn);
    _warns = []; i = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-A2' })]); ok('S10 selling the serial sent back to the supplier: stopped', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    _warns = []; i = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-A1' })]); ok('S11 right serial, right item, in this godown: saved with no stop', !!i && !_warns.flat().some(w => /^STOP/.test(w)), _warns);
  `);

  /* G. challan goods are kept for the challan's bill */
  await run(`
    await buy('2026-12-07', [ln('I7', 10, 200)]); db.quotes.push({ id:'D7', ty:'dc', no:'DC-0007', date:'2026-12-07', cid:'C1', cn:'Mohan Kirana', status:'open', lines:[ln('I7', 4, 300)] }); save(); await stored();
    _warns = []; let i = await sell('2026-12-08', [ln('I7', 7, 300)]);
    ok('G1 10 in stock, 4 out on challan: normal sale of 7 stopped', !i && _warns.flat().some(w => /^STOP .*(चालान|challan)/.test(w)) && itemById('I7').stock === 10, { warns:_warns, stock:itemById('I7').stock });
    _warns = []; ordToBill('D7'); const n0 = db.invoices.length; await saveInv(); await sleep(200);
    ok('G2 bill of that challan: made, stock goes down once (10 → 6)', db.invoices.length === n0 + 1 && itemById('I7').stock === 6 && !_warns.flat().some(w => /^STOP/.test(w)), { stock:itemById('I7').stock, warns:_warns });
    _warns = []; i = await sell('2026-12-08', [ln('I7', 6, 300)]); ok('G3 after the challan is billed, a normal sale of the other 6: saved, stock 0', !!i && itemById('I7').stock === 0, { stock:itemById('I7').stock, warns:_warns });
  `);

  /* C. cost of a sale before the first purchase */
  await run(`
    let i = await sell('2026-12-01', [ln('I8', 2, 90)]); ok('C1 opening stock sold before any purchase: cost ₹50', i && i.lines[0].saleCost === 50, i && i.lines[0].saleCost);
    await buy('2026-12-10', [ln('I8', 10, 70)]); i = await sell('2026-12-02', [ln('I8', 1, 90)]);
    ok('C2 sale dated before the first purchase, entered after it: cost ₹50, not the later ₹70', i && i.lines[0].saleCost === 50 && itemById('I8').buy === 70, { cost:i && i.lines[0].saleCost, buy:itemById('I8').buy });
    db.settings.valH = [{ m:'fifo', from:'2026-11-01' }]; save(); await buy('2026-12-10', [ln('I9', 10, 450)]); i = await sell('2026-12-03', [ln('I9', 2, 600)]);
    ok('C3 FIFO, sale before the first purchase: cost ₹400 (opening), not ₹450', i && i.lines[0].saleCost === 400, i && i.lines[0].saleCost);
    await stored();
  `);
  await open();
  await run(`const a = db.invoices.find(x => x.cd === '2026-12-02' && x.lines[0].iid === 'I8'), b = db.invoices.find(x => x.lines[0].iid === 'I9');
    ok('C4 after opening the app again: saved costs still ₹50 and ₹400', a && a.lines[0].saleCost === 50 && b && b.lines[0].saleCost === 400, { a:a && a.lines[0].saleCost, b:b && b.lines[0].saleCost });`);

  /* A. approval checks the original bill first */
  await run(`
    db.users = [{ id:'U1', name:'Owner Asha', role:'admin', hash:'ab', salt:'cd', perms:{ rep:true, setup:true, del:true } }, { id:'U2', name:'Raju Staff', role:'staff', hash:'ab', salt:'cd', perms:{ rep:false, setup:false, del:false } }];
    CUR_USER = db.users[0]; db.settings.apr = { on:true, disc:10, all:false, jv:false }; save();
    const inv = await sell('2026-12-08', [ln('I6', 2, 20)]); const no = inv.no;
    CUR_USER = db.users[1]; editingNo = no; cur = JSON.parse(JSON.stringify(inv)); cur.lines[0].dp = 15; await saveInv(); await sleep(200); CUR_USER = db.users[0];
    const p = lastOf(db.pend); ok('A1 staff change with a big discount: waiting, with a copy of the original bill', p && p.st === 'wait' && p.edit === no && !!p.base, p && { st:p.st, edit:p.edit, base:p.base });
    editingNo = no; cur = JSON.parse(JSON.stringify(db.invoices.find(i => i.no === no))); cur.lines[0].q = 3; await saveInv(); await sleep(200);
    ok('A2 owner changed the original bill meanwhile (2 → 3 pcs)', db.invoices.find(i => i.no === no).lines[0].q === 3);
    _al = []; await aprOk(p.id); await sleep(300); let P = db.pend.find(x => x.id === p.id), B = db.invoices.find(i => i.no === no);
    ok('A3 approve: not applied, back to review with a message, bill unchanged', P.st === 'wait' && P.re === 1 && B.lines[0].q === 3 && !B.lines[0].dp && _al.some(m => /बदला|changed/.test(m)), { st:P.st, re:P.re, q:B.lines[0].q, dp:B.lines[0].dp, al:_al });
    const S = await stored(); ok('A4 the "back to review" is in the stored copy', S.pend.find(x => x.id === p.id).re === 1);
    if(!document.getElementById('aprView')){ const d = document.createElement('div'); d.id = 'aprView'; document.body.appendChild(d); } renderApr(); ok('A5 approval page shows the bill as it is now, marked changed', /अभी का बिल|Bill now/.test(document.getElementById('aprView').textContent) && /बीच में बदला|changed meanwhile/.test(document.getElementById('aprView').textContent));
    _al = []; await aprOk(p.id); await sleep(300); P = db.pend.find(x => x.id === p.id); B = db.invoices.find(i => i.no === no);
    ok('A6 owner looked again and approves: applied now, once', P.st === 'ok' && B.lines[0].dp === 15 && db.invoices.filter(i => i.no === no).length === 1, { st:P.st, dp:B.lines[0].dp });
    const q = await (async () => { CUR_USER = db.users[1]; editingNo = no; cur = JSON.parse(JSON.stringify(db.invoices.find(i => i.no === no))); cur.lines[0].dp = 20; await saveInv(); await sleep(200); CUR_USER = db.users[0]; return lastOf(db.pend); })();
    await aprOk(q.id); await sleep(300); ok('A7 nothing changed meanwhile: approved at once', db.pend.find(x => x.id === q.id).st === 'ok' && db.invoices.find(i => i.no === no).lines[0].dp === 20);
  `);
  await T.close(); process.exit(0);
})();
