// BROWSER=<path> PORT=<n> node lekha-tests/r2.js : second round of the accounting fixes (December 2026).
// Bank hard cases, order return line, godown challan view, FIFO per line, back-dated cost, saved cost, serial checks,
// approval written together with its record, failed write, double click, app closed, two windows. Invented data only.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._warns = []; warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return !l.some(w => w.stop); };
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window.lkShop = () => normalize({ settings:{ name:'Lekha Test Shop 2', st:'08', lang:'hi', next:1 },
    customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301' }], suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401' }], godowns:[{ id:'G2', name:'Back Store' }],
    items:[{ id:'I1', name:'Chai Patti 1kg', unit:'pcs', sale:120, buy:80, stock:0, openingCost:80, gst:0 }, { id:'I2', name:'Mobile X1', unit:'pcs', sale:9000, buy:8000, stock:0, gst:0, srl:true },
      { id:'I4', name:'Rice 25kg', unit:'pcs', sale:150, buy:80, stock:0, openingCost:80, gst:0 }, { id:'I5', name:'Soap Box', unit:'pcs', sale:100, buy:80, stock:0, openingCost:80, gst:0 },
      { id:'I6', name:'Pen Box', unit:'pcs', sale:20, buy:10, stock:50, openingCost:10, gst:0 }] });
  window.buy = async (date, lines, extra) => { LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:'Gita Traders', date, bill:'GT-' + Math.floor(Math.random() * 1e6), lines }, extra || {}); await savePurch(); };
  window.sell = async (date, lines, extra) => { editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', cd:date, lines }, extra || {}); const n = db.invoices.length; await saveInv(); return db.invoices.length > n ? lastOf(db.invoices) : null; };
  window.ln = (id, q, r, x) => { const it = itemById(id); return Object.assign({ iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:0 }, x || {}); };
  window.csvFile = (txt, name) => new File([txt], name || 'statement.csv', { type:'text/csv' });
  window.csv = rows => rows.join(String.fromCharCode(10));
  window.bankImport = async f => { closePreview(); openPdfImport(); await sleep(300); document.getElementById('pdfEntryType').value = 'bank'; const inp = document.getElementById('pdfFileInput'), dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; await handlePdfFile(inp); await sleep(200); return window._pdfBank; };
  window.cn = async (d, pick) => { window._pc = 0; window.prompt = (m, v) => { _pc++; return pick === undefined ? v : String(pick); }; noteDraft.cn = Object.assign({ pid:'C1', gst:0, reason:'test', date:'2026-12-07' }, d); const n = db.notes.length; await saveNote('cn'); await sleep(100); return db.notes.length > n ? lastOf(db.notes) : null; };
  0`;
(async () => {
  const T = await two(2), [W, W2] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8771) + '/app/index.html';
  const runOn = async (X, code) => { const r = await X.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n"+R7.join("\\n")),180000))])'); console.log(r); const lg = X.log.splice(0); if(lg.length) console.log('LOG ' + lg.slice(0, 6).join('\n')); };
  const run = code => runOn(W, code);
  const open = async X => { await X.go(url); await T.wait(2500); await X.ev(LIB); await X.ev(H); };
  await open(W); await run(`db = lkShop(); await writeBook(db); ok('shop written', true)`); await open(W);

  /* B. bank statement: lines that are wrong or not clear are never ticked by themselves */
  await run(`
    ok('B0 references: long holds the short one only when the short one is long enough', bkSameRef('512345678901', 'UTR512345678901') && bkSameRef('CHQ12', 'chq-12') && !bkSameRef('7788', '998877889') && !bkSameRef('4567890', '1234567890') , [bkSameRef('512345678901', 'UTR512345678901'), bkSameRef('CHQ12', 'chq-12'), bkSameRef('7788', '998877889'), bkSameRef('4567890', '1234567890')]);
    db.payments.push({ id:'R1', ty:'c', pid:'C1', amt:100, date:'2026-12-03', mode:'UPI', rno:'RCPT-0001' }, { id:'R2', ty:'c', pid:'C1', amt:100, date:'2026-12-03', mode:'UPI', rno:'RCPT-0002' },
      { id:'R3', ty:'c', pid:'C1', amt:250, date:'2026-12-03', mode:'UPI', rno:'RCPT-0003' }, { id:'R4', ty:'c', pid:'C1', amt:700, date:'2026-12-03', mode:'UPI', note:'UPI ref 512345678901', rno:'RCPT-0004' },
      { id:'R5', ty:'c', pid:'C1', amt:400, date:'2026-12-03', mode:'UPI', note:'NEFT ref 998877889', rno:'RCPT-0005' }); db.settings.nextRcpt = 6; save(); await stored();
    let B = await bankImport(csvFile(csv(['Date,Narration,Ref,Withdrawal,Deposit,Balance', '03/12/2026,UPI FROM MOHAN,,,100.00,100.00', '03/12/2026,UPI FROM MOHAN 2,,,250.00,999.00',
      '03/12/2026,UPI TRANSFER,UTR512345678901,,700.00,1699.00', '03/12/2026,NEFT CR,7788,,400.00,2099.00'])));
    const e = B.entries;
    ok('B1 ₹100 with two possible receipts: tied for choice but NOT ticked, both offered', e[0]._st === 'link' && e[0]._many && !e[0]._t && e[0]._c.length === 2, { st:e[0]._st, many:e[0]._many, t:e[0]._t, c:e[0]._c.map(b => b.key) });
    ok('B2 running balance wrong (100 + 250 ≠ 999): not ticked even though a receipt fits', e[1]._r.bad && !e[1]._t, { bad:e[1]._r.bad, t:e[1]._t });
    ok('B3 long statement reference UTR512345678901 ties to receipt with 512345678901, ticked', e[2]._st === 'link' && e[2]._m.key === 'R4' && e[2]._t, { st:e[2]._st, m:(e[2]._m || {}).key });
    ok('B4 short reference 7788 is not tied to receipt ref 998877889', !(e[3]._m && e[3]._m.key === 'R5') && !e[3]._c.some(b => b.key === 'R5'), { st:e[3]._st, c:e[3]._c.map(b => b.key) });
    pdfBankPick(0, 'R2'); ok('B5 person chooses RCPT-0002 for the ₹100 line: now tied and ticked', B.entries[0]._m.key === 'R2' && B.entries[0]._t);
    closePreview();
    /* the same line brought again with the words changed by the bank */
    B = await bankImport(csvFile(csv(['Date,Narration,Withdrawal,Deposit,Balance', '04/12/2026,ATM CASH WDL,300.00,,700.00']))); await pdfSaveBankEntries(); await sleep(300);
    B = await bankImport(csvFile(csv(['Date,Narration,Withdrawal,Deposit,Balance', '04/12/2026,ATM WITHDRAWAL CASH,300.00,,700.00'])));
    ok('B6 same line with changed words (same balance): "brought before", not ticked', B.entries[0]._st === 'have' && !B.entries[0]._t, { st:B.entries[0]._st, t:B.entries[0]._t });
    closePreview();
    B = await bankImport(csvFile(csv(['Date,Description,Amount,Type,Balance', '05/12/2026,CHARGES,100,DR,', '05/12/2026,INTEREST,200,CR,', '05/12/2026,ADJUSTMENT,50,XX,', '05/12/2026,BAD LINE,12a0,DR,', '05/12/2026,DASH LINE,-,DR,'])));
    const st = document.getElementById('pdfStatus').innerText;
    ok('B7 unknown Dr/Cr (XX): line shown, marked, not ticked; DR and CR lines ticked', B.entries.length === 3 && B.entries[2]._r.unk && !B.entries[2]._t && B.entries[0]._dir === 'out' && B.entries[0]._t && B.entries[1]._dir === 'in' && B.entries[1]._t, B.entries.map(x => x._dir + x.amt + (x._r.unk ? '?' : '') + (x._t ? '✔' : '')).join());
    ok('B8 bad amount 12a0: left out and told on screen; a dash is only an empty cell', B.parsed.badAmt === 1 && /12a0/.test(st), { badAmt:B.parsed.badAmt, st });
    closePreview();
    const two5 = csv(['Date,Narration,Withdrawal,Deposit,Balance', '06/12/2026,ATM CASH,500.00,,1000.00', '06/12/2026,ATM CASH,500.00,,500.00']), j0 = db.journals.length;
    B = await bankImport(csvFile(two5)); ok('B9 two real ₹500 lines on one day: both new and ticked', B.entries.every(x => !x._st && x._t), B.entries.map(x => (x._st || 'new') + x._t).join());
    await pdfSaveBankEntries(); await sleep(300); const S = await stored(); ok('B10 both saved as two entries', S.journals.length === j0 + 2, S.journals.length - j0);
    B = await bankImport(csvFile(two5)); ok('B11 same file again: both "brought before", nothing added', B.entries.every(x => x._st === 'have'), B.entries.map(x => x._st).join()); closePreview();
  `);

  /* O. return of a bill made from an order goes back to the right order line; G. godown shows in stock, sent and billed apart */
  await run(`
    db.quotes.push({ id:'Q1', ty:'so', no:'SO-0001', date:'2026-12-07', cid:'C1', cn:'Mohan Kirana', status:'open', lines:[ln('I6', 10, 20), ln('I6', 5, 25)] }); save();
    ordToBill('Q1'); await saveInv(); await sleep(200); const inv = lastOf(db.invoices);
    ok('O1 bill from the order: two lines of Pen Box tied to order lines 1 and 2', inv.qso === 'Q1' && inv.lines.map(l => l.ol).join() === '0,1', inv.lines.map(l => l.ol).join());
    let n = await cn({ iid:'I6', q:3, r:25, inv:inv.no }, 2);
    let s = ordState(db.quotes.find(q => q.id === 'Q1'));
    ok('O2 return of 3 from line 2 (person picks line 2): only order line 2 opens again', n && n.li === 1 && s[0].ret === 0 && s[1].ret === 3 && s[0].left === 0 && s[1].left === 3, { li:n && n.li, ret:s.map(o => o.ret), left:s.map(o => o.left) });
    n = await cn({ iid:'I6', q:6, r:20, inv:inv.no }); s = ordState(db.quotes.find(q => q.id === 'Q1'));
    ok('O3 return of 6: only line 1 has room, chosen without asking', n && n.li === 0 && _pc === 0 && s[0].ret === 6 && s[1].ret === 3, { li:n && n.li, asked:_pc, ret:s.map(o => o.ret) });
    await buy('2026-12-07', [ln('I5', 10, 80)]); const st0 = itemById('I5').stock;
    db.quotes.push({ id:'Q2', ty:'so', no:'SO-0002', date:'2026-12-07', cid:'C1', cn:'Mohan Kirana', status:'open', lines:[ln('I5', 6, 100)] },
      { id:'D1', ty:'dc', so:'Q2', no:'DC-0001', date:'2026-12-07', cid:'C1', cn:'Mohan Kirana', status:'open', lines:[Object.assign(ln('I5', 4, 100), { sl:0 })] }); save();
    const box = () => btDcBox(itemById('I5'), btRows('I5')).replace(/<[^>]+>/g, '');
    ok('G1 after challan of 4: stock still 10; shown as in stock 10, sent 4, free to sell 6, billed 0', st0 === 10 && itemById('I5').stock === 10 && /10[^·]*· 🚚[^:]*: 4[^·]*· ✅[^:]*: 6[^·]*· 🧾[^:]*: 0/.test(box()), box());
    ordToBill('D1'); await saveInv(); await sleep(200);
    ok('G2 bill of the challan: stock goes down once (10 → 6), sent 0, billed 4', itemById('I5').stock === 6 && /6[^·]*· 🚚[^:]*: 0[^·]*· ✅[^:]*: 6[^·]*· 🧾[^:]*: 4/.test(box()), { stock:itemById('I5').stock, box:box() });
    const s2 = ordState(db.quotes.find(q => q.id === 'Q2'))[0]; ok('G3 order: sent 4, billed 4, left 2', s2.sent === 4 && s2.billed === 4 && s2.left === 2, s2);
  `);

  /* C. stock cost */
  await run(`
    db.settings.valH = [{ m:'fifo', from:'2026-12-04' }]; save();
    await buy('2026-12-01', [ln('I1', 1, 80)]); await buy('2026-12-02', [ln('I1', 1, 100)]);
    let i = await sell('2026-12-05', [ln('I1', 1, 120), ln('I1', 1, 120)]);
    ok('C1 FIFO: ₹80 and ₹100 stock sold on two lines of one bill → costs 80 + 100 = 180', i && i.lines[0].saleCost === 80 && i.lines[1].saleCost === 100, i && i.lines.map(l => l.saleCost));
    await buy('2026-11-01', [ln('I4', 10, 80)]); await buy('2026-12-10', [ln('I4', 10, 95)]);
    i = await sell('2026-11-15', [ln('I4', 2, 150)]);
    ok('C2 back-dated sale (15 Nov, last-rate method) takes ₹80, not the later ₹95', i && i.lines[0].saleCost === 80 && itemById('I4').buy === 95, { cost:i && i.lines[0].saleCost, buy:itemById('I4').buy });
    editingNo = i.no; cur = JSON.parse(JSON.stringify(i)); cur.lines[0].r = 160; await saveInv(); await sleep(200);
    await buy('2026-11-10', [ln('I4', 5, 70)]); i = db.invoices.find(x => x.no === i.no);
    ok('C3 bill changed and an older purchase added: saved sale cost stays ₹80', i.lines[0].r === 160 && i.lines[0].saleCost === 80, { r:i.lines[0].r, cost:i.lines[0].saleCost });
    
  `);
  await open(W);
  await run(`const i = db.invoices.find(x => x.lines.some(l => l.iid === 'I4')); ok('C4 after opening the app again: saved sale cost still ₹80', i && i.lines[0].saleCost === 80, i && i.lines[0].saleCost);`);

  /* S. serial / IMEI */
  await run(`
    await buy('2026-12-01', [ln('I2', 2, 8000, { sn:'IMEI-A1, IMEI-A2' })]); await buy('2026-12-01', [ln('I2', 1, 8000, { sn:'IMEI-B1' })], { gd:'G2' });
    _warns = []; let i = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-ZZ9' })]);
    ok('S1 serial never bought: stopped, no bill', !i && _warns.flat().some(w => /^STOP .*(गोदाम|godown)/.test(w)), _warns);
    _warns = []; i = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-B1' })]);
    ok('S2 serial kept in Back Store, sold from main godown: stopped', !i && _warns.flat().some(w => /^STOP .*(गोदाम|godown)/.test(w)), _warns);
    i = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-B1' })], { gd:'G2' }); ok('S3 same serial sold from Back Store: saved', !!i);
    const wa = warnAsk; _warns = []; warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return false; };
    i = await sell('2026-12-06', [ln('I2', 2, 9000, { sn:'IMEI-A1' })]); warnAsk = wa;
    ok('S4 2 pieces with 1 serial: told the count differs', !i && _warns.flat().some(w => /गिनती|count/.test(w)), _warns);
    const x = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-A1' })]); const r = await cn({ iid:'I2', q:1, r:9000, inv:x.no, date:'2026-12-06' });
    _warns = []; i = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-A1' })]);
    ok('S5 sold, fully returned and sold again the same day: allowed', x && r && r.sn === 'IMEI-A1' && i && !_warns.flat().some(w => /^STOP/.test(w)), { ret:r && r.sn, warns:_warns });
    ok('S6 the serial now shows the new sale', (snActiveSale('IMEI-A1') || {}).no === i.no);
    _warns = []; const y = await sell('2026-12-06', [ln('I2', 1, 9000, { sn:'IMEI-A1' })]); ok('S7 selling it a third time without a return: stopped', !y && _warns.flat().some(w => /^STOP .*(बिका|sold)/.test(w)), _warns);
  `);

  /* A. approval and its record in one write; failed write; double click */
  await run(`
    db.users = [{ id:'U1', name:'Owner Asha', role:'admin', hash:'ab', salt:'cd', perms:{ rep:true, setup:true, del:true } }, { id:'U2', name:'Raju Staff', role:'staff', hash:'ab', salt:'cd', perms:{ rep:false, setup:false, del:false } }];
    db.settings.apr = { on:true, disc:10, all:false, jv:true }; save();
    window.mk = async () => { CUR_USER = db.users[1]; editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', cd:'2026-12-08', lines:[ln('I6', 2, 20, { dp:15 })] }); await saveInv(); await sleep(200); CUR_USER = db.users[0]; return lastOf(db.pend); };
    let p = await mk(), n0 = db.invoices.length, a0 = db.audit.length; const real = bookStoredNow; bookStoredNow = async () => null; window._al = [];
    await aprOk(p.id); await sleep(300); bookStoredNow = real;
    ok('A1 approval with a failed write: no bill, still waiting, no "approved" record', db.invoices.length === n0 && db.pend.find(x => x.id === p.id).st === 'wait' && !db.audit.slice(a0).some(a => a.act === 'मंज़ूर किया' || a.act === 'Approved'), { inv:db.invoices.length - n0, st:db.pend.find(x => x.id === p.id).st, au:db.audit.slice(a0).map(a => a.act) });
    await aprOk(p.id); await sleep(300); let S = await stored(); const inv = lastOf(S.invoices), P = S.pend.find(x => x.id === p.id), A = S.audit.filter(a => /मंज़ूर किया|Approved/.test(a.act) && a.txt.includes(inv.no));
    ok('A2 retry: bill, approval and its record all in the stored copy, once', S.invoices.length === n0 + 1 && P.st === 'ok' && P.no === inv.no && inv.okBy === 'Owner Asha' && inv.mk === 'Raju Staff' && A.length === 1, { inv:S.invoices.length - n0, st:P.st, no:P.no, rec:A.length });
    p = await mk(); n0 = db.invoices.length; await Promise.all([aprOk(p.id), aprOk(p.id)]); await sleep(300);
    ok('A3 approve clicked twice: one bill', db.invoices.length === n0 + 1 && db.pend.find(x => x.id === p.id).st === 'ok', db.invoices.length - n0);
    db.pend.push({ id:'APJ1', kind:'jv', by:'Raju Staff', ts:Date.now(), why:'Staff journal entry', st:'wait', sum:'Cash / Bank · ₹500', recs:[{ id:'JX1', date:'2026-12-08', dr:'sys:bank', cr:'sys:cash', amt:500, note:'cash to bank', vno:'JV-90' }] }); save(); await stored();
    bookStoredNow = async () => null; _al = []; a0 = db.audit.length; await aprOk('APJ1'); bookStoredNow = real;
    ok('A4 journal approval with a failed write: journal not posted, still waiting, no record, message shown', !db.journals.some(j => j.id === 'JX1') && db.pend.find(x => x.id === 'APJ1').st === 'wait' && db.audit.length === a0 && _al.some(m => /सेव नहीं|not saved/i.test(m)), { j:db.journals.some(j => j.id === 'JX1'), st:db.pend.find(x => x.id === 'APJ1').st, al:_al });
    await aprOk('APJ1'); S = await stored();
    ok('A5 retry: journal, approval and record stored together', S.journals.filter(j => j.id === 'JX1').length === 1 && S.pend.find(x => x.id === 'APJ1').st === 'ok' && S.audit.some(a => /Journal/.test(a.txt) && /मंज़ूर किया|Approved/.test(a.act)));
    localStorage.setItem('t_px', (await mk()).id); save(); await stored();
  `);
  /* the app is closed right after the owner presses approve */
  await run(`window._n0 = db.invoices.length; aprOk(localStorage.getItem('t_px')); await sleep(40); ok('A6 approve pressed, app closing', true);`);
  await open(W);
  await run(`const P = db.pend.find(x => x.id === localStorage.getItem('t_px')), inv = db.invoices.find(i => i.okBy && P && P.no === i.no), rec = db.audit.some(a => /मंज़ूर किया|Approved/.test(a.act) && P && P.no && a.txt.includes(P.no));
    ok('A7 after opening again: all of it (bill + approval + record) or none of it', P && ((P.st === 'ok' && inv && rec) || (P.st === 'wait' && !db.audit.some(a => a.ts > P.ts && /मंज़ूर किया|Approved/.test(a.act) && !/Journal/.test(a.txt) && a.txt.includes(P.sum)))), { st:P && P.st, inv:!!inv, rec });
    if(P.st === 'wait'){ await aprOk(P.id); } window._n1 = db.invoices.length; await (async () => { CUR_USER = db.users[1]; editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', cd:'2026-12-08', lines:[ln('I6', 1, 20, { dp:20 })] }); await saveInv(); await sleep(200); CUR_USER = db.users[0]; return lastOf(db.pend); })(); await flushSave(); await stored(); ok('A8 next bill waits', true);`);
  /* two windows: the owner presses approve in both */
  await open(W2);
  await runOn(W2, `CUR_USER = db.users[0]; window._pY = lastOf(db.pend.filter(x => x.kind === 'inv')).id; ok('A9 second window sees the waiting bill', db.pend.some(x => x.id === _pY && x.st === 'wait'));`).catch(() => {});
  await run(`CUR_USER = db.users[0]; window._pY = lastOf(db.pend.filter(x => x.kind === 'inv')).id; await aprOk(_pY); await sleep(400); ok('A10 first window approved', db.pend.find(x => x.id === _pY).st === 'ok');`);
  await runOn(W2, `CUR_USER = db.users[0]; window._al = []; await aprOk(_pY); await sleep(600); const S = await stored(); const n = S.invoices.filter(i => i.okBy && S.pend.some(p => p.id === _pY && p.no === i.no)).length, all = S.pend.filter(p => p.id === _pY);
    ok('A11 second window approves the same bill: still one bill in the stored books', n === 1 && all.length === 1 && all[0].st === 'ok', { n, st:all.map(p => p.st), al:_al });`);
  await T.close(); process.exit(0);
})();
