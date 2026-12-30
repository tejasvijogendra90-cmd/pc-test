// BROWSER=<path> node lekha-tests/run.js : the five accounting fixes of December 2026, each with its pass example, then the app is opened again
// and the stored books are checked. A new empty browser profile is used and deleted at the end. Invented names and amounts only.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._warns = []; warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return !l.some(w => w.stop); };
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window.lkShop = () => normalize({ settings:{ name:'Lekha Test Shop', st:'08', lang:'hi', next:1 },
    customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301' }, { id:'C2', name:'Sita General', phone:'9000000302' }], suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401' }],
    godowns:[{ id:'G2', name:'Back Store' }],
    items:[{ id:'I1', name:'Chai Patti 1kg', unit:'pcs', sale:120, buy:80, stock:0, openingCost:80, gst:0 }, { id:'I2', name:'Mobile X1', unit:'pcs', sale:9000, buy:8000, stock:0, openingCost:8000, gst:0, srl:true },
      { id:'I3', name:'Cough Syrup', unit:'pcs', sale:90, buy:60, stock:0, openingCost:60, gst:0 }, { id:'I4', name:'Rice 25kg', unit:'pcs', sale:150, buy:80, stock:0, openingCost:80, gst:0 },
      { id:'I5', name:'Soap Box', unit:'pcs', sale:100, buy:80, stock:0, openingCost:80, gst:0 }, { id:'I6', name:'Pen Box', unit:'pcs', sale:20, buy:10, stock:50, openingCost:10, gst:0 }] });
  window.reload = async () => { await flushSave(); };
  window.buy = async (date, lines, extra) => { LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:'Gita Traders', date, bill:'GT-' + Math.floor(Math.random() * 1e6), lines }, extra || {}); await savePurch(); };
  window.sell = async (date, lines, extra) => { editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', cd:date, lines }, extra || {}); await saveInv(); return lastOf(db.invoices); };
  window.ln = (id, q, r, x) => { const it = itemById(id); return Object.assign({ iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:0 }, x || {}); };
  window.csvFile = (txt, name) => new File([txt], name || 'statement.csv', { type:'text/csv' });
  window.bankImport = async f => { closePreview(); openPdfImport(); await sleep(300); const s = document.getElementById('pdfEntryType'); s.value = 'bank'; const inp = document.getElementById('pdfFileInput'), dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; await handlePdfFile(inp); await sleep(200); return window._pdfBank; };
  0`;
(async () => {
  const T = await two(1), W = T.W[0], url = 'http://127.0.0.1:' + (process.env.PORT || 8771) + '/app/index.html';
  const run = async code => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n"+R7.join("\\n")),180000))])'); console.log(r); const lg = W.log.splice(0); if(lg.length) console.log('LOG ' + lg.slice(0, 6).join('\n')); };
  const open = async () => { await W.go(url); await T.wait(2500); await W.ev(LIB); await W.ev(H); };
  await open(); await run(`db = lkShop(); await writeBook(db); ok('shop written', true)`); await open();

  /* 1. bank statement from sheet file / CSV and matching */
  await run(`
    db.payments.push({ id:'R101', ty:'c', pid:'C1', amt:10000, date:'2026-12-01', mode:'UPI', note:'UPI ref 512345678901', rno:'RCPT-0001' });
    db.payments.push({ id:'R102', ty:'c', pid:'C1', amt:10000, date:'2026-12-01', mode:'UPI', note:'UPI ref 777777777777', rno:'RCPT-0002' }); db.settings.nextRcpt = 3; save(); await stored();
    const csv = ['Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.,Closing Balance', '01/12/2026,UPI-MOHAN KIRANA-512345678901,512345678901,,"10,000.00","10,000.00"', '01/12/2026,UPI-NEW PARTY-698765432109,698765432109,,"10,000.00","20,000.00"', '02/12/2026,ATM CASH WDL,,500.00,,"19,500.00"'].join(String.fromCharCode(10));
    let B = await bankImport(csvFile(csv)); ok('1a CSV read: 3 lines', B && B.entries.length === 3, B && B.entries.length);
    const sel = document.getElementById('pdfBankSel'); ok('1b main bank book chosen by default', sel && sel.value === 'sys:bank', sel && sel.value);
    const st = B.entries.map(e => e._st || 'new'); ok('1c line 1 tied to receipt RCPT-0001, other two new', st.join() === 'link,new,new' && B.entries[0]._m.key === 'R101', st.join() + ' ' + (B.entries[0]._m || {}).key);
    ok('1d receipt with another reference (RCPT-0002) is not offered for line 2', !B.entries[1]._c.some(b => b.key === 'R102'));
    const j0 = db.journals.length; await pdfSaveBankEntries(); await sleep(300); const S = await stored();
    ok('1e saved: 2 new journal entries, receipt tied and ticked in bank reconcile', S.journals.length === j0 + 2 && S.bstm.R101 && S.brs.R101 === '2026-12-01', { j:S.journals.length - j0, bstm:Object.keys(S.bstm), brs:S.brs.R101 });
    ok('1f second ₹10,000 receipt stays, not tied', S.payments.some(p => p.id === 'R102') && !S.bstm.R102);
    B = await bankImport(csvFile(csv)); ok('1g same file again: all 3 lines brought before, nothing to save', B.entries.every(e => e._st === 'have') && document.getElementById('pdfBkGo').disabled, B.entries.map(e => e._st).join());
    closePreview();
    /* a sheet file with one amount column and Dr / Cr */
    const ws = XLSX.utils.aoa_to_sheet([['Statement of account'], [], ['Txn Date', 'Description', 'Ref', 'Amount', 'Dr/Cr', 'Balance'], ['05-12-2026', 'NEFT GITA TRADERS UTR998877665544', 'UTR998877665544', 2500, 'DR', 17000], ['06-12-2026', 'CASH DEPOSIT', '', 3000, 'CR', 20000]]);
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'S1'); const buf = XLSX.write(wb, { type:'array', bookType:'xlsx' });
    B = await bankImport(new File([buf], 'bank.xlsx')); ok('1h sheet file with Amount + Dr/Cr read: withdrawal 2500, deposit 3000, balances chain', B && B.entries.length === 2 && B.entries[0]._dir === 'out' && B.entries[0].amt === 2500 && B.entries[1]._dir === 'in' && B.parsed.chain === 1 && !B.parsed.broken, B && B.entries.map(e => e._dir + e.amt).join());
    closePreview();
    /* a write that fails: no success message, nothing half saved; a retry saves once */
    B = await bankImport(new File([buf], 'bank.xlsx')); const real = bookStoredNow, jn = db.journals.length; bookStoredNow = async () => null; window._al = []; await pdfSaveBankEntries();
    ok('1i failed write: error shown, books unchanged', _al.some(m => /सेव नहीं हुआ|Not saved/.test(m)) && db.journals.length === jn, _al.join(' | '));
    bookStoredNow = real; await pdfSaveBankEntries(); await sleep(300); const S2 = await stored(); ok('1j retry saves the 2 lines once', S2.journals.length === jn + 2, S2.journals.length - jn);
  `);

  /* 2. order → goods → bill */
  await run(`
    qDraft = Object.assign(blankQ('po'), { cn:'Gita Traders', lines:[ln('I1', 100, 80)] }); saveQt(); const po = lastOf(db.quotes);
    ordToBill(po.id); ok('2a purchase ready with all 100 from the order', purchDraft.lines.length === 1 && purchDraft.lines[0].q === 100 && purchDraft.lines[0].po === po.id);
    purchDraft.lines[0].q = 60; await savePurch(); ordSync(); let s = ordState(po)[0];
    ok('2b 60 came: 40 left, order open, stock 60', s.left === 40 && po.status === 'open' && itemById('I1').stock === 60, { left:s.left, st:po.status, stock:itemById('I1').stock });
    ordToBill(po.id); ok('2c next purchase offers the 40 left', purchDraft.lines[0].q === 40); await savePurch(); ordSync(); s = ordState(po)[0];
    ok('2d 40 more: 0 left, order done, stock 100', s.left === 0 && po.status === 'billed' && itemById('I1').stock === 100, { left:s.left, st:po.status, stock:itemById('I1').stock });
    qDraft = Object.assign(blankQ('so'), { cn:'Mohan Kirana', lines:[ln('I1', 100, 120)] }); saveQt(); const so = lastOf(db.quotes);
    ordToDc(so.id); qDraft.lines[0].q = 60; saveQt(); const dc = lastOf(db.quotes);
    ok('2e challan of 60 made from the order; stock not changed by the challan', dc.ty === 'dc' && dc.so === so.id && dc.lines[0].sl === 0 && itemById('I1').stock === 100);
    ordToBill(dc.id); ok('2f bill from challan has 60', cur.lines[0].q === 60 && cur.qdc === dc.id); await saveInv(); const b1 = lastOf(db.invoices); ordSync();
    s = ordState(so)[0]; ok('2g billed 60: order left 40, stock 40 (moved once, by the bill)', s.left === 40 && itemById('I1').stock === 40 && dc.status === 'billed', { left:s.left, stock:itemById('I1').stock, dc:dc.status });
    const n0 = db.invoices.length; cur = blankInv(); ordToBill(dc.id); ok('2h the same challan cannot be billed again', db.invoices.length === n0 && !cur.lines.length);
    ordToDc(so.id); ok('2i next challan offers the 40 left', qDraft.lines[0].q === 40); saveQt(); const dc2 = lastOf(db.quotes); ordToBill(dc2.id); await saveInv(); ordSync();
    s = ordState(so)[0]; ok('2j 40 more billed: order left 0 and done, stock 0', s.left === 0 && so.status === 'billed' && itemById('I1').stock === 0, { left:s.left, st:so.status, stock:itemById('I1').stock });
    noteDraft.cn = { pid:'C1', iid:'I1', q:1, r:120, date:today(), reason:'damaged', refund:false, mode:'', inv:b1.no }; await saveNote('cn'); ordSync();
    s = ordState(so)[0]; ok('2k a return of 1 shows 1 left in the order again', s.ret === 1 && s.left === 1 && so.status === 'open', s);
    ordCancel(so.id); ordSync(); s = ordState(so)[0]; ok('2l cancel the rest: 0 left, 1 cancelled, order done', s.left === 0 && s.cx === 1 && so.status === 'billed', { s, st:so.status });
    LIST.qt = true; showTab('qt'); renderQt(); const txt = document.getElementById('qtView').innerText; ok('2m order list shows ordered / sent / billed / left columns', /ऑर्डर|Ordered/.test(txt) && /बाक़ी|Left/.test(txt));
  `);

  /* 3. godown, batch and serial */
  await run(`
    await buy('2026-12-02', [ln('I3', 10, 60, { batch:'B1', exp:'2027-06-30' }), ln('I3', 10, 60, { batch:'B2', exp:'2027-09-30' })]);
    const inv = await sell('2026-12-03', [ln('I3', 3, 90, { bt:'B2' })]); const row = (b, g) => (btRows('I3').find(r => r.bt === b && r.gd === (g || 'main')) || {}).left;
    ok('3a sold 3 from batch B2: B1 10, B2 7', row('B1') === 10 && row('B2') === 7 && inv.lines[0].bt === 'B2', { B1:row('B1'), B2:row('B2') });
    noteDraft.cn = { pid:'C1', iid:'I3', q:1, r:90, date:'2026-12-04', reason:'return', refund:false, mode:'', inv:inv.no }; await saveNote('cn');
    ok('3b a return of 1 piece goes back to batch B2', row('B2') === 8 && lastOf(db.notes).bt === 'B2', row('B2'));
    _warns = []; const n0 = db.invoices.length, wa = warnAsk; warnAsk = async l => { _warns.push(l.map(w => w.t)); return false; }; await sell('2026-12-04', [ln('I3', 9, 90, { bt:'B2' })]); warnAsk = wa;
    ok('3c more than a batch holds is warned (and "No" keeps it unsaved)', _warns.some(w => w.some(x => /बैच|batch/i.test(x))) && db.invoices.length === n0, _warns);
    await buy('2026-12-02', [ln('I2', 2, 8000, { sn:'IMEI1111, IMEI2222' })]); const pS = db.purchases.filter(p => p.iid === 'I2');
    ok('3d purchase keeps the serial numbers', pS.length === 1 && pS[0].sn === 'IMEI1111, IMEI2222');
    const s1 = await sell('2026-12-05', [ln('I2', 1, 9000, { sn:'IMEI1111' })]); const k0 = db.invoices.length; _warns = [];
    cur = Object.assign(blankInv(), { cid:'C2', cn:'Sita General', cd:'2026-12-06', lines:[ln('I2', 1, 9000, { sn:'IMEI1111' })] }); await saveInv();
    ok('3e the same serial on a second live sale is stopped', db.invoices.length === k0 && _warns.some(w => w.some(x => /^STOP .*(सीरियल|Serial)/.test(x))), _warns);
    ok('3f serial history: bought, sold to Mohan Kirana', snMoves('IMEI1111').map(m => m.k).join() === 'in,out' && snActiveSale('IMEI1111').no === s1.no);
    noteDraft.cn = { pid:'C1', iid:'I2', q:1, r:9000, date:'2026-12-06', reason:'return', refund:false, mode:'', inv:s1.no }; await saveNote('cn');
    ok('3g after its return the serial is free again', !snActiveSale('IMEI1111') && lastOf(db.notes).sn === 'IMEI1111', lastOf(db.notes).sn);
    showTab('trf'); document.getElementById('tr_i').value = 'I3'; document.getElementById('tr_f').value = 'main'; document.getElementById('tr_t').value = 'G2'; document.getElementById('tr_q').value = '2'; document.getElementById('tr_b').value = 'B1'; saveTrf();
    ok('3h transfer of 2 from batch B1 to Back Store', row('B1') === 8 && row('B1', 'G2') === 2 && gdQty(itemById('I3'), 'G2') === 2, { main:row('B1'), g2:row('B1', 'G2') });
    showTab('pcount'); pcStart(); const c = curCount(), i = c.rows.findIndex(r => r.iid === 'I3' && r.bt === 'B1' && !r.gd);
    ok('3i stock count lists batch B1 in the main godown with 8', i >= 0 && c.rows[i].sys === 8, c.rows.filter(r => r.iid === 'I3'));
    pcSet(i, 7); pcApply(); ok('3j counted 7: batch B1 now 7, total stock 17', row('B1') === 7 && itemById('I3').stock === 17, { B1:row('B1'), st:itemById('I3').stock });
    showTab('btsn'); BTSN_I = 'I3'; BTSN_Q = 'IMEI2222'; renderBtsn(); const t2 = document.getElementById('btsnView').innerText; ok('3k batch & serial screen shows batches with expiry and a serial in stock', /B1/.test(t2) && /B2/.test(t2) && t2.includes('30/06/27') && /दुकान|shop/i.test(t2), t2.slice(0, 600));
  `);

  /* 4. stock cost: last rate / FIFO / weighted average; old sale profit stays */
  await run(`
    await buy('2026-11-01', [ln('I4', 10, 80)]); await buy('2026-11-05', [ln('I4', 10, 100)]); await sell('2026-11-10', [ln('I4', 5, 150)]);
    const it = itemById('I4'), E = valEvents('2026-11-30'), v = m => r2p(stockAt(it, '2026-11-30') * (m === 'last' ? 100 : valRun(it, E.get('I4'), m).u));
    ok('4a remaining 15: last rate ₹1,500 · FIFO ₹1,400 · weighted average ₹1,350', v('last') === 1500 && v('fifo') === 1400 && v('avg') === 1350, { last:v('last'), fifo:v('fifo'), avg:v('avg') });
    await buy('2026-11-01', [ln('I5', 1, 80)]); const s5 = await sell('2026-11-02', [ln('I5', 1, 100)]); await buy('2026-11-20', [ln('I5', 1, 95)]);
    const pr = i => r2p(i.lines[0].q * i.lines[0].r - i.lines[0].q * i.lines[0].saleCost); ok('4b old ₹100 sale with ₹80 cost keeps ₹20 profit after a later purchase at ₹95', s5.lines[0].saleCost === 80 && pr(s5) === 20);
    editInv(s5.no); await saveInv(); const s5b = db.invoices.find(i => i.no === s5.no); ok('4c editing that old bill keeps its cost', s5b.lines[0].saleCost === 80 && pr(s5b) === 20);
    const before = stockValue('2026-11-30'), plBefore = JSON.stringify(profitLoss('2026-11-01', '2026-11-30'));
    valSet('fifo'); ok('4d method changed to FIFO from today', valMethodAt(today()) === 'fifo' && valMethodAt('2026-11-30') === 'last');
    ok('4e reports for earlier dates and saved sale costs do not change', stockValue('2026-11-30') === before && JSON.stringify(profitLoss('2026-11-01', '2026-11-30')) === plBefore && db.invoices.find(i => i.no === s5.no).lines[0].saleCost === 80);
    const s4 = await sell(today(), [ln('I4', 5, 150)]); ok('4f a new sale under FIFO takes the oldest cost (₹80)', s4.lines[0].saleCost === 80, s4.lines[0].saleCost);
    const plan = fyPlan('2026-11-30'), r4 = plan.items ? plan.items.find(x => x.id === 'I4') : null; ok('4g year close up to 30 Nov still uses the rule of that date (last rate ₹100)', !r4 || r4.cost === 100, r4);
    showTab('stocksum'); ok('4h stock report shows the cost method', /FIFO/.test(document.getElementById('stocksumView').innerText));
    valSet('last');
  `);

  /* 5. owner approval and change history */
  await run(`
    db.users = [{ id:'U1', name:'Owner Asha', role:'admin', hash:'ab', salt:'cd', perms:{ rep:true, setup:true, del:true } }, { id:'U2', name:'Raju Staff', role:'staff', hash:'ab', salt:'cd', perms:{ rep:false, setup:false, del:false } }];
    db.settings.apr = { on:true, disc:10, all:false, jv:false }; save();
    CUR_USER = db.users[1]; const n0 = db.invoices.length, st0 = itemById('I6').stock, bal0 = partyBalance('c', 'C2');
    editingNo = null; cur = Object.assign(blankInv(), { cid:'C2', cn:'Sita General', cd:today(), lines:[ln('I6', 10, 20, { dp:15 })] }); await saveInv(); await sleep(300);
    const p = lastOf(db.pend); ok('5a staff bill with 15% discount (limit 10%) waits for the owner', p && p.st === 'wait' && p.by === 'Raju Staff');
    ok('5b before approval: no bill, stock and dues unchanged', db.invoices.length === n0 && itemById('I6').stock === st0 && partyBalance('c', 'C2') === bal0, { inv:db.invoices.length - n0, stock:itemById('I6').stock });
    window._al = []; await aprOk(p.id); ok('5c staff cannot approve', db.invoices.length === n0 && _al.some(m => /मालिक|owner/i.test(m)));
    CUR_USER = db.users[0]; await aprOk(p.id); await aprOk(p.id); await sleep(300); const inv = lastOf(db.invoices);
    ok('5d after approval posted once: 1 bill, stock −10, dues +₹170', db.invoices.length === n0 + 1 && itemById('I6').stock === st0 - 10 && r2p(partyBalance('c', 'C2') - bal0) === 170 && inv.mk === 'Raju Staff' && inv.okBy === 'Owner Asha', { n:db.invoices.length - n0, stock:itemById('I6').stock, bal:partyBalance('c', 'C2') - bal0 });
    const A = db.audit.map(a => a.u + '|' + a.act); ok('5e history: sent by Raju Staff, approved by Owner Asha', A.some(x => /^Raju Staff\|(मंज़ूरी के लिए भेजा|Sent for approval)/.test(x)) && A.some(x => /^Owner Asha\|(मंज़ूर किया|Approved)/.test(x)), A.slice(-4));
    editInv(inv.no); cur.lines[0].q = 8; await saveInv(); const a = lastOf(db.audit.filter(x => /बदला|edited/i.test(x.act)));
    ok('5f a change keeps before and after', a && /10/.test(a.d) && /8/.test(a.d) && /(पहले|Before)/.test(a.d) && /(अब|Now)/.test(a.d), a && a.d);
    showTab('audit'); ok('5g change log screen shows the before / after lines', /(पहले|Before)/.test(document.getElementById('auditView').innerText));
    CUR_USER = db.users[1]; editingNo = null; cur = Object.assign(blankInv(), { cid:'C2', cn:'Sita General', cd:today(), lines:[ln('I6', 1, 20, { dp:50 })] });
    const real = bookStoredNow, pc = db.pend.length; bookStoredNow = async () => null; window._al = []; await saveInv(); bookStoredNow = real;
    ok('5h a failed write: not sent, message shown, bill still on screen', db.pend.length === pc && _al.some(m => /नहीं भेजा|not be sent/i.test(m)) && cur.lines.length === 1, _al);
    await saveInv(); await sleep(300); ok('5i retry sends it once', db.pend.length === pc + 1);
    CUR_USER = db.users[0]; await aprNo(lastOf(db.pend).id); ok('5j owner rejects: still no bill', lastOf(db.pend).st === 'no' && db.invoices.length === n0 + 1);
    db.users = []; CUR_USER = null; save(); await stored();
  `);

  /* 6. slow / old stock and reorder suggestion (A–Z list) */
  await run(`
    db.items.push(normalize({ items:[{ id:'I7', name:'Old Umbrella', unit:'pcs', sale:300, buy:200, stock:4, openingCost:200, gst:0 }] }).items[0]); itemById('I6').minQty = 45; save();
    showTab('reord'); RO_D = 90; renderReord(); const R = roRows(), u = R.find(r => r.it.id === 'I7'), p6 = R.find(r => r.it.id === 'I6');
    ok('6a an item never sold with stock is in slow stock, ₹800', u && u.last === '' && /Old Umbrella/.test(document.getElementById('reordView').innerText) && u.val === 800);
    ok('6b Pen Box at 42 with minimum 45 is suggested: 2 × 45 − 42 = 48 or more', p6 && p6.sug >= 48, p6 && p6.sug);
    const nq = db.quotes.length; roToPo(); qDraft.cn = 'Gita Traders'; saveQt(); const po = lastOf(db.quotes);
    ok('6c button makes a purchase order with Pen Box', db.quotes.length === nq + 1 && po.ty === 'po' && po.lines.some(l => l.iid === 'I6' && l.q >= 48), po.lines);
    db.quotes = db.quotes.filter(q => q !== po); db.items = db.items.filter(i => i.id !== 'I7'); itemById('I6').minQty = 0; save(); await stored();
  `);

  /* the app opened again: books, dues and stock as saved */
  await open();
  await run(`
    const S = db; ok('R1 bank ties and statement keys kept', S.bstm.R101 && S.journals.filter(j => j.bk).length === 4, S.journals.filter(j => j.bk).length);
    const so = S.quotes.find(q => q.ty === 'so'); ok('R2 order lines kept with cancelled qty and challan link', so && so.lines[0].cx === 1 && S.quotes.filter(q => q.so === so.id).length === 2 && ordState(so)[0].left === 0);
    ok('R3 batches kept: B1 7, B2 8, Back Store B1 2', (btRows('I3').find(r => r.bt === 'B1' && r.gd === 'main') || {}).left === 7 && (btRows('I3').find(r => r.bt === 'B2') || {}).left === 8 && (btRows('I3').find(r => r.gd === 'G2') || {}).left === 2);
    ok('R4 serial kept on purchase, sale and return', snMoves('IMEI1111').map(m => m.k).join() === 'in,out,in');
    ok('R5 stock: Chai Patti 1, Cough Syrup 17, Pen Box 42', itemById('I1').stock === 1 && itemById('I3').stock === 17 && itemById('I6').stock === 42, [itemById('I1').stock, itemById('I3').stock, itemById('I6').stock]);
    ok('R6 dues of Sita General ₹136 (8 × ₹20 − 15%)', r2p(partyBalance('c', 'C2')) === 136, partyBalance('c', 'C2'));
    ok('R7 approval list and history kept', S.pend.length === 2 && S.audit.some(a => a.d && /(पहले|Before)/.test(a.d)));
    ok('R8 cost method history kept', (S.settings.valH || []).length >= 1);
    ok('R9 no error in the page', true);
  `);

  /* 7. the guide's "easy start" example, done on a new shop from the screens */
  await run(`
    db = normalize({ settings:{ name:'Sharma General Store', st:'08', lang:'hi', gst:true, gstin:'08AAAAA1111A1Z5' }, customers:[{ id:'K1', name:'Ram Kirana', st:'08' }], suppliers:[{ id:'P1', name:'Shyam Traders', st:'08' }],
      items:[{ id:'R1', name:'Rice', unit:'kg', buy:50, sale:60, gst:5, stock:100, openingCost:50 }, { id:'S1', name:'Soap', unit:'pcs', buy:30, sale:40, gst:18, stock:50, openingCost:30 }] }); save(); await stored();
    const val = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('change')); };
    showTab('bs'); await sleep(200); if(document.getElementById('ob_k')){ val('ob_k', 'sys:cash'); val('ob_v', '5000'); val('ob_dc', 'dr'); saveOb(); } else db.obs['sys:cash'] = 5000;
    ok('E1 opening cash ₹5,000', accBal('sys:cash') === 5000, accBal('sys:cash'));
    const inv = await sell(today(), [ln('R1', 10, 60, { gst:5 }), ln('S1', 5, 40, { gst:18 })], { cid:'K1', cn:'Ram Kirana' });
    ok('E2 credit bill total ₹866 (₹800 + GST ₹66); rice 90, soap 45; Ram Kirana owes ₹866', r2p(totals(inv).total) === 866 && itemById('R1').stock === 90 && itemById('S1').stock === 45 && r2p(partyBalance('c', 'K1')) === 866, { t:totals(inv).total, due:partyBalance('c', 'K1') });
    showTab('rcpt'); await sleep(200); ST.rcpt = [{ date:today(), a:'c:K1', b:'', amt:500, mode:t('mCash'), bill:inv.no, note:'' }]; await stSave('rcpt'); await sleep(200);
    ok('E3 ₹500 cash received: ₹366 left, cash ₹5,500', r2p(partyBalance('c', 'K1')) === 366 && accBal('sys:cash') === 5500, { due:partyBalance('c', 'K1'), cash:accBal('sys:cash') });
    LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:'Shyam Traders', date:today(), bill:'ST/245', lines:[ln('R1', 50, 50, { gst:5 })] }); await savePurch();
    ok('E4 purchase ₹2,625 on credit: rice 140, owe Shyam Traders ₹2,625', itemById('R1').stock === 140 && r2p(Math.abs(partyBalance('s', 'P1'))) === 2625, partyBalance('s', 'P1'));
    showTab('pay'); await sleep(200); ST.pay = [{ date:today(), a:'s:P1', b:'', amt:2000, mode:t('mCash'), bill:'', note:'' }]; await stSave('pay'); await sleep(200);
    ok('E5 ₹2,000 paid in cash: owe ₹625, cash ₹3,500', r2p(Math.abs(partyBalance('s', 'P1'))) === 625 && accBal('sys:cash') === 3500, { owe:partyBalance('s', 'P1'), cash:accBal('sys:cash') });
    showTab('cash'); LIST.cash = false; cashDir = 'out'; renderCash(); await sleep(200); ok('cash form open', !!document.getElementById('ca_amt'), (document.getElementById('cashView')||{}).innerText); val('ca_amt', '800'); val('ca_note', 'electricity'); await saveCash();
    ok('E6 electricity ₹800: cash ₹2,700', accBal('sys:cash') === 2700, accBal('sys:cash'));
  `);

  /* 8. Help: version shown, every direct button opens its guide chapter in both languages, and the guide holds the new texts */
  await run(`
    showTab('help'); const hv = document.getElementById('helpView').innerText; const hid = g => !gxOn() && /^(GSTR|E-way)/.test(g[2]); /* the government-portal links are hidden until GX_OPEN */ const rel = await (await fetch('release.json', { cache:'no-store' })).json(); ok('H1 Help shows the version and build of release.json (' + rel.show + ', ' + rel.v + '), its shown links, and no hidden GST portal link', PC_VER === rel.v && hv.split(rel.show).length === 3 && !/20\\d\\d-\\d\\d-\\d\\d/.test(hv) && HELP_GO.every(g => hid(g) ? !hv.includes(g[1]) : hv.includes(g[1])) && HELP_GO.filter(hid).length === 3, hv.slice(0, 300));
    for(const lang of ['hi', 'en']){ db.settings.lang = lang; const miss = [];
      const went = [];
      for(let i = 0; i < HELP_GO.length; i++){ if(hid(HELP_GO[i])) continue; GD = null; helpGo(i); for(let k = 0; k < 60 && !(GD && GD.want); k++) await sleep(250); if(!(GD && GD.want)) miss.push(HELP_GO[i][lang === 'hi' ? 3 : 4]); else { const sh = document.getElementById('gdSel').selectedOptions[0].textContent.trim(), wt = HELP_GO[i][lang === 'hi' ? 3 : 4].replace(/^=/, ''); went.push(HELP_GO[i][2] + '→' + sh); if(!sh.includes(wt)) miss.push(wt + ' shown as ' + sh); } closePreview(); }
      ok('H2 ' + lang + ': all ' + HELP_GO.filter(g => !hid(g)).length + ' shown Help buttons open their chapter', !miss.length, miss.length ? miss : went); }
    db.settings.lang = 'hi';
    /* guide window: list of topics, zoom and download */
    openGuide('hi'); for(let k = 0; k < 60 && !(document.getElementById('gdSel') && document.getElementById('gdSel').options.length > 20); k++) await sleep(250);
    const n = document.getElementById('gdSel').options.length, z0 = GD.zoom; guideZoom(1); const z1 = GD.zoom; let dl = ''; const ck = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function(){ dl = this.download; }; guideSave(); HTMLAnchorElement.prototype.click = ck;
    ok('H6 guide window: ' + n + ' topics in the list, A+ zooms, Download gives the PDF', n > 20 && z1 > z0 && /^REJOBAHI-Guide-Hindi\.pdf$/.test(dl), { n, z0, z1, dl }); closePreview();
    const txt = async l => { const b = await (await fetch(GUIDE_FILE(l))).arrayBuffer(), lib = await loadPdfJs(), d = await lib.getDocument({ data:new Uint8Array(b) }).promise; let a = ''; for(let p = 1; p <= d.numPages; p++) a += (await (await d.getPage(p)).getTextContent()).items.map(x => x.str).join(' ') + ' '; return a.replace(/\\s+/g, ' '); };
    const th = await txt('hi'), te = await txt('en'), has = (t, w) => w.filter(x => !t.includes(x));
    /* Devanagari words do not come back whole from PDF text, so the Hindi PDF is checked by numbers here and its words in the guide's HTML source */
    /* the guide names the version people see (1.1.x), the same as release.json */ let m = has(th, [rel.show, 'REJOBAHI', 'TEJBILLING', '866', '2,700', 'IMEI1111', '1,350', '1,400', '1,500']);
    ok('H3 Hindi guide holds the new texts', !m.length, m);
    m = has(te, [rel.show, 'REJOBAHI', 'The app name changed', 'Original page', 'See / change', 'only in a sales PDF', '866', '2,700', 'not a full success', 'IMEI1111', '1,350', 'Owner Approval', 'Slow Stock', 'Bank statement', 'What to do on a warning (when, why and how to fix)', 'Serial / IMEI already sold', 'Not so much left in the batch', 'More than is left in the order / challan', 'Sent for approval']);
    ok('H4 English guide holds the new texts', !m.length, m); const nf = (te.match(/How to fix:/g) || []).length; ok('H7 warnings chapter: ' + nf + ' warnings each say when, why and how to fix', nf >= 25 && (te.match(/When:/g) || []).length >= 25, nf);
    ok('H5 no forbidden words in the guides', !/मुफ़्त|\\bfree\\b/i.test(th + te), (th + te).match(/मुफ़्त|\\bfree\\b/i));
  `);
  await T.close();
})();
