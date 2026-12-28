// BROWSER=<path> PORT=<n> node lekha-tests/r4.js : stage 1 of the December 2026 list (points 1-8), invented data only.
// Each check is saved and, where it changes the books, read back from the stored copy or after opening the app again.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const PART = process.argv[2] || 'all';
const H = String.raw`
  window._warns = []; warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return !l.some(w => w.stop); };
  window._al = []; window.alert = m => { _al.push(String(m)); };
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window.lkShop = () => normalize({ settings:{ name:'Lekha Test Shop 4', st:'08', lang:'hi', next:1 },
    customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301' }, { id:'C2', name:'Sita Stores', phone:'9000000302' }],
    suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401' }, { id:'S2', name:'Hari Agency', phone:'9000000402' }], godowns:[{ id:'G2', name:'Back Store' }],
    items:[{ id:'I1', name:'Soap Box', unit:'pcs', sale:100, buy:80, stock:0, openingCost:80, gst:0 }, { id:'I2', name:'Rice 25kg', unit:'pcs', sale:150, buy:100, stock:0, openingCost:100, gst:0 },
      { id:'I3', name:'Mobile X1', unit:'pcs', sale:9000, buy:8000, stock:0, gst:0, srl:true }, { id:'I4', name:'Tablet T1', unit:'pcs', sale:12000, buy:10000, stock:0, gst:0, srl:true },
      { id:'I5', name:'Oil Tin', unit:'pcs', sale:90, buy:60, stock:0, openingCost:60, gst:0 }, { id:'I6', name:'Old Phone', unit:'pcs', sale:5000, buy:4000, stock:2, openingCost:4000, gst:0, srl:true, osn:'OP-1, OP-2' }] });
  window.buy = async (date, lines, extra) => { LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:'Gita Traders', date, bill:'GT-' + Math.floor(Math.random() * 1e6), lines }, extra || {}); const n = db.purchases.length; await savePurch(); return db.purchases.length > n ? lastOf(db.purchases) : null; };
  window.sell = async (date, lines, extra) => { editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', cd:date, lines }, extra || {}); const n = db.invoices.length; await saveInv(); return db.invoices.length > n ? lastOf(db.invoices) : null; };
  window.ln = (id, q, r, x) => { const it = itemById(id); return Object.assign({ iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:0 }, x || {}); };
  window.note = async (ty, d, pick) => { window._pc = 0; window.prompt = (m, v) => { _pc++; return pick === undefined ? v : pick; }; noteDraft[ty] = Object.assign({ pid:ty === 'dn' ? 'S1' : 'C1', gst:0, reason:'test', date:'2026-12-09', q:1 }, d); const n = db.notes.length; await saveNote(ty); await sleep(50); return db.notes.length > n ? lastOf(db.notes) : null; };
  window.dues = sid => r2p(supBal ? supBal(sid) : 0);
  window.snap4 = () => JSON.stringify({ n:db.notes.length, st:db.items.map(i => i.stock), p:db.payments.length, s:db.suppliers.map(x => partyBalance('s', x.id)) });
  0`;
(async () => {
  const T = await two(2), [W, W2] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8791) + '/app/index.html';
  const runOn = async (X, code) => { const r = await X.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n"+R7.join("\\n")),240000))])'); console.log(r); const lg = X.log.splice(0); if(lg.length) console.log('LOG ' + lg.slice(0, 6).join('\n')); };
  const run = code => runOn(W, code);
  const open = async X => { await X.go(url); await T.wait(2500); await X.ev(LIB); await X.ev(H); };
  await open(W); await run(`db = lkShop(); await writeBook(db); ok('shop written', true)`); await open(W);

  /* 1-2. purchase return: the right purchase, full returns, cancel, double click, failed write, two windows, old notes */
  await run(`
    db.purchases.push({ id:'P11', pno:'PUR-1101', bill:'GT-11', date:'2026-12-01', supplier:'Gita Traders', sid:'S1', iid:'I1', q:10, r:80, gst:0 },
      { id:'P22', pno:'PUR-2201', bill:'HA-22', date:'2026-12-01', supplier:'Hari Agency', sid:'S2', iid:'I2', q:10, r:100, gst:0 });
    itemById('I1').stock = 10; itemById('I2').stock = 10; save(); await stored();
    LIST.dn = false; noteDraft.dn = { pid:'S1', iid:'I1', q:1, r:80, date:'2026-12-09', reason:'', pr:'P11' }; renderNote('dn');
    const sels = [...document.querySelectorAll('#dnView select')], sup = sels.find(x => /noteDraft\.dn\.pid=/.test(x.getAttribute('onchange') || '')), itm = sels.find(x => /noteDraft\.dn\.iid=/.test(x.getAttribute('onchange') || ''));
    sup.value = 'S2'; sup.dispatchEvent(new Event('change')); ok('1a supplier changed to Hari Agency: the chosen Gita purchase is cleared', noteDraft.dn.pid === 'S2' && !noteDraft.dn.pr, { pid:noteDraft.dn.pid, pr:noteDraft.dn.pr });
    noteDraft.dn.pr = 'P11'; const itm2 = [...document.querySelectorAll('#dnView select')].find(x => /noteDraft\.dn\.iid=/.test(x.getAttribute('onchange') || '')); itm2.value = 'I2'; itm2.dispatchEvent(new Event('change'));
    ok('1b item changed to Rice: the chosen purchase is cleared', noteDraft.dn.iid === 'I2' && !noteDraft.dn.pr, { iid:noteDraft.dn.iid, pr:noteDraft.dn.pr });
    let s0 = snap4(); _al = []; let n = await note('dn', { pid:'S2', iid:'I2', q:1, r:100, pr:'P11' });
    ok('1c save with a stale purchase of another supplier / item: stopped, nothing changed', !n && snap4() === s0 && _al.some(m => /सप्लायर . सामान की नहीं/.test(m)), _al);
    db.quotes.push({ id:'Q7', ty:'po', no:'PO-0007', date:'2026-12-01', sid:'S1', sn:'Gita Traders', status:'open', lines:[ln('I1', 10, 80), ln('I1', 5, 80)] });
    db.purchases.push({ id:'P71', pno:'PUR-7101', bill:'GT-71', date:'2026-12-02', supplier:'Gita Traders', sid:'S1', iid:'I1', q:10, r:80, gst:0, po:'Q7', pl:0 },
      { id:'P72', pno:'PUR-7102', bill:'GT-72', date:'2026-12-03', supplier:'Gita Traders', sid:'S1', iid:'I1', q:5, r:80, gst:0, po:'Q7', pl:1 }); itemById('I1').stock = 25; save(); await stored();
    n = await note('dn', { iid:'I1', q:2, r:80, pr:'P72' }); let st = ordState(db.quotes.find(q => q.id === 'Q7'));
    ok('1d order lines of 10 and 5: 2 returned from the second line; only that line shows 2 back, 3 left to return', n && n.pr === 'P72' && st[0].ret === 0 && st[1].ret === 2 && dnRoom(db.purchases.find(p => p.id === 'P72')) === 3, { ret:st.map(x => x.ret), room:dnRoom(db.purchases.find(p => p.id === 'P72')) });
    n = await note('dn', { iid:'I1', q:3, r:80, pr:'P72' }); ok('2a rest of line 2 returned (3): saved', !!n);
    s0 = snap4(); _al = []; n = await note('dn', { iid:'I1', q:1, r:80, pr:'P72' }); ok('2b one more from the fully returned purchase: stopped, nothing changed', !n && snap4() === s0, _al);
    n = await note('dn', { pid:'S2', iid:'I2', q:10, r:100 }); ok('2c Hari Rice: all 10 returned', !!n);
    s0 = snap4(); _al = []; n = await note('dn', { pid:'S2', iid:'I2', q:1, r:100 }); ok('2d one more Rice to Hari after the full return: stopped, nothing changed', !n && snap4() === s0 && _al.length > 0, _al);
    s0 = snap4(); n = await note('dn', { iid:'I1', q:1, r:80 }, null); ok('2e two purchases fit, person presses Cancel on the choice: nothing saved', !n && _pc === 1 && snap4() === s0, { asked:_pc });
    s0 = JSON.parse(snap4()); window.prompt = (m, v) => v; noteDraft.dn = { pid:'S1', iid:'I1', q:1, r:80, date:'2026-12-09', reason:'', pr:'P11' }; await Promise.all([saveNote('dn'), saveNote('dn')]); await sleep(100);
    ok('2f save clicked twice: one debit note, stock down by 1 once', db.notes.length === s0.n + 1 && itemById('I1').stock === s0.st[0] - 1, { notes:db.notes.length - s0.n, stock:itemById('I1').stock });
    s0 = snap4(); const real = bookStoredNow; bookStoredNow = async () => null; _al = []; n = await note('dn', { iid:'I1', q:1, r:80, pr:'P11', refund:true, mode:'Cash' }); bookStoredNow = real;
    let S = await stored(); ok('2g write fails: no note, stock, supplier due and money as before (screen and stored copy), told', !n && snap4() === s0 && S.notes.length === db.notes.length && JSON.stringify(S.items.map(i => i.stock)) === JSON.stringify(db.items.map(i => i.stock)) && S.payments.length === db.payments.length && _al.some(m => /सेव नहीं हुई/.test(m)), { same:snap4() === s0, al:_al });
    db.notes.push({ id:'NOLD', ty:'dn', no:'DN-0900', date:'2026-11-20', pid:'S1', pname:'Gita Traders', iid:'I1', n:'Soap Box', unit:'pcs', q:1, r:80, reason:'old note, no purchase link', gst:0 },
      { id:'NAMT', ty:'dn', no:'DN-0901', date:'2026-11-21', pid:'S1', pname:'Gita Traders', iid:null, n:'Rate difference', unit:'pcs', q:1, r:50, reason:'amount only', gst:0 }); save(); await stored();
    await buy('2026-12-05', [ln('I5', 2, 60)]); await stored(); ok('2h Oil Tin: 2 bought from Gita', itemById('I5').stock === 2);
  `);
  await open(W); await open(W2);
  await run(`const a = db.notes.find(x => x.id === 'NOLD'), b = db.notes.find(x => x.id === 'NAMT');
    ok('2i after opening again: old note without a purchase link and the amount-only note are kept as they were', a && a.no === 'DN-0900' && !a.pr && b && b.no === 'DN-0901' && !b.iid && b.r === 50, { a:a && [a.no, a.pr], b:b && [b.no, b.iid, b.r] });
    window.prompt = (m, v) => v; noteDraft.dn = { pid:'S1', iid:'I5', q:1, r:60, date:'2026-12-09', reason:'' }; await saveNote('dn'); await sleep(300); await stored();
    ok('2j window 1 returns 1 of the 2 Oil Tins', db.notes.filter(x => x.iid === 'I5').length === 1);
    noteDraft.dn = { pid:'S1', iid:'I5', q:1, r:60, date:'2026-12-09', reason:'' }; await saveNote('dn'); await sleep(300); await stored();
    ok('2k window 1 returns the last Oil Tin', db.notes.filter(x => x.iid === 'I5').length === 2);`);
  await runOn(W2, `window.prompt = (m, v) => v; _al = []; const n0 = db.notes.filter(x => x.iid === 'I5').length; noteDraft.dn = { pid:'S1', iid:'I5', q:1, r:60, date:'2026-12-09', reason:'' }; await saveNote('dn'); await sleep(400);
    const S = await stored(); ok('2l window 2 (opened before) returns the same last tin: stopped; stored books have 2 tins back, stock 0', S.notes.filter(x => x.iid === 'I5').reduce((a, x) => a + x.q, 0) === 2 && S.items.find(i => i.id === 'I5').stock === 0 && _al.length > 0, { back:S.notes.filter(x => x.iid === 'I5').map(x => x.q), stock:S.items.find(i => i.id === 'I5').stock, before:n0, al:_al });`);
  await open(W);

  /* 3. serials on every path */
  await run(`
    const P = await buy('2026-12-01', [ln('I3', 2, 8000, { sn:'M-1, M-2' })]); await buy('2026-12-01', [ln('I4', 1, 10000, { sn:'TAB-1' })]);
    ok('3a 2 phones (M-1, M-2) and a tablet bought', !!P && itemById('I3').stock === 2);
    let s0 = snap4(), n;
    for(const [k, v, why] of [['3b', '', 'empty'], ['3c', 'ZZ-9', 'wrong number'], ['3d', 'M-1, M-2', 'two serials for one piece'], ['3e', 'TAB-1', 'tablet serial']]){
      _al = []; n = await note('dn', { iid:'I3', q:1, r:8000, pr:P.id }, v); ok(k + ' return 1 of 2 phones to the supplier with ' + why + ': stopped, nothing changed', !n && snap4() === s0 && _al.some(m => /सीरियल . IMEI ठीक नहीं/.test(m)), _al); }
    n = await note('dn', { iid:'I3', q:1, r:8000, pr:P.id }, 'M-2'); ok('3f return with M-2: saved, M-2 on the note', n && n.sn === 'M-2', n && n.sn);
    _warns = []; let i = await sell('2026-12-06', [ln('I3', 1, 9000, { sn:'M-2' })]); ok('3g sale of M-2 after it went back: stopped', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    i = await sell('2026-12-06', [ln('I3', 1, 9000, { sn:'M-1' })]); ok('3h sale of M-1: saved', !!i);
    await buy('2026-12-06', [ln('I3', 2, 8000, { sn:'M-7, M-8' })]); const i2 = await sell('2026-12-06', [ln('I3', 2, 9000, { sn:'M-7, M-8' })]); _al = []; n = await note('cn', { iid:'I3', q:1, r:9000, inv:i2.no, date:'2026-12-06' }, 'M-2'); ok('3i return of 1 of the 2 phones on a bill (M-7, M-8) typed as M-2: stopped', !n && _al.some(m => /सीरियल . IMEI ठीक नहीं/.test(m)), _al); n = await note('cn', { iid:'I3', q:1, r:9000, inv:i2.no, date:'2026-12-06' }, 'M-7'); ok('3i2 same return typed as M-7: saved', n && n.sn === 'M-7', n && n.sn);
    n = await note('cn', { iid:'I3', q:1, r:9000, inv:i.no, date:'2026-12-06' }); ok('3j customer return the same day with M-1: saved', n && n.sn === 'M-1', n && n.sn);
    _warns = []; i = await sell('2026-12-06', [ln('I3', 1, 9100, { sn:'M-1' })], { cid:'C2', cn:'Sita Stores' }); ok('3k M-1 sold again the same day to another customer: saved', !!i && !_warns.flat().some(w => /^STOP/.test(w)), _warns);
    const tr = async (iid, q, from, to, sn) => { LIST.trf = false; renderTrf(); const f = (id, v) => { document.getElementById(id).value = v; }; f('tr_i', iid); f('tr_q', String(q)); f('tr_f', from); f('tr_t', to); f('tr_s', sn); f('tr_b', ''); const c = db.transfers.length; _al = []; saveTrf(); return db.transfers.length > c; };
    await buy('2026-12-07', [ln('I3', 2, 8000, { sn:'M-5, M-6' })]);
    ok('3l transfer of a phone with no serial: stopped', !(await tr('I3', 1, 'main', 'G2', '')) && _al.some(m => /सीरियल/.test(m)), _al);
    ok('3m transfer of a sold phone (M-1): stopped', !(await tr('I3', 1, 'main', 'G2', 'M-1')), _al);
    ok('3n transfer of the tablet serial as a phone: stopped', !(await tr('I3', 1, 'main', 'G2', 'TAB-1')), _al);
    ok('3o transfer of M-5 to Back Store: saved', await tr('I3', 1, 'main', 'G2', 'M-5'));
    ok('3p transfer of M-5 again from the main godown: stopped (it is in Back Store now)', !(await tr('I3', 1, 'main', 'G2', 'M-5')), _al);
    const adj = async (iid, q, sn, dir) => { LIST.sadj = false; saDir = dir || 'less'; renderSadj(); document.getElementById('sa_item').value = iid; document.getElementById('sa_q').value = String(q); document.getElementById('sa_s').value = sn; const c = db.stockadj.length; _al = []; saveSadj(); return db.stockadj.length > c; };
    ok('3q stock reduce of a phone with no serial: stopped', !(await adj('I3', 1, '')));
    ok('3r stock reduce with a wrong serial: stopped', !(await adj('I3', 1, 'ZZ-1')));
    ok('3s stock reduce with M-6 (damaged): saved', await adj('I3', 1, 'M-6'));
    _warns = []; i = await sell('2026-12-08', [ln('I3', 1, 9000, { sn:'M-6' })]); ok('3t sale of the damaged M-6: stopped', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    _warns = []; i = await sell('2026-12-08', [ln('I6', 1, 5000, { sn:'OP-1' })]); ok('3u old shop: OP-1 from the item\\'s opening serials sells with no serial warning', !!i && !_warns.flat().some(w => /सीरियल/.test(w)), _warns);
    _warns = []; i = await sell('2026-12-08', [ln('I6', 1, 5000, { sn:'OP-1' })]); ok('3v OP-1 again: stopped (already sold)', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    _warns = []; i = await sell('2026-12-08', [ln('I3', 2, 9000, { sn:'M-6' })]); ok('3w 2 phones with 1 serial: stopped', !i && _warns.flat().some(w => /^STOP/.test(w)), _warns);
    await stored();
  `);
  await open(W);
  await run(`const n = db.notes.find(x => x.sn === 'M-2'), a = db.stockadj.find(x => x.sn === 'M-6'), t = db.transfers.find(x => x.sn === 'M-5');
    ok('3x after opening again: return M-2, damage M-6, transfer M-5 and OP-1 sale kept; phone stock right', n && a && t && db.invoices.some(i => i.lines.some(l => l.sn === 'OP-1')) && itemById('I3').stock === 2, { n:!!n, a:!!a, t:!!t, stock:itemById('I3').stock });`);

  /* 4. bank: CSV and sheet file (PDF: tests/run.js bank.pdf / bank_again.pdf) */
  await run(`
    window.bankImport = async f => { closePreview(); openPdfImport(); await sleep(300); document.getElementById('pdfEntryType').value = 'bank'; const inp = document.getElementById('pdfFileInput'), dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; await handlePdfFile(inp); await sleep(250); return window._pdfBank; };
    window.xlsx = (rows, name) => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), 'Statement'); return new File([XLSX.write(wb, { bookType:'xlsx', type:'array' })], name || 'statement.xlsx'); };
    window.csvF = rows => new File([rows.map(r => r.join(',')).join(String.fromCharCode(10))], 'statement.csv', { type:'text/csv' });
    const head = ['Date', 'Narration', 'Ref', 'Withdrawal', 'Deposit', 'Balance'];
    let B = await bankImport(csvF([head, ['01/12/2026', 'Opening Balance', '', '', '', '1000.00'], ['10/12/2026', 'CASH DEPOSIT BRANCH', '', '', '500.00', '1500.00'], ['10/12/2026', 'CASH DEPOSIT BRANCH', '', '', '500.00', '2000.00']]));
    ok('4a CSV: two real ₹500 deposits the same day: both new and ticked; first line checked against the opening 1000', B.entries.length === 2 && B.entries.every(e => !e._st && e._t && !e._r.bad), B.entries.map(e => (e._st || 'new') + e._t + e._r.bad));
    const j0 = db.journals.length; await pdfSaveBankEntries(); await sleep(300); let S = await stored(); const J = S.journals.slice(j0), acc = k => S.accounts.find(a => 'a:' + a.id === k) || {};
    ok('4b saved as 2 entries; the deposit side goes to Suspense, never to an expense', J.length === 2 && J.every(j => acc(j.cr).group === 'Suspense Account' && (j.dr === 'sys:bank' || acc(j.dr).group === 'Bank Accounts')), J.map(j => [j.dr, j.cr, acc(j.dr).group, acc(j.cr).group]));
    B = await bankImport(xlsx([head, ['01/12/2026', 'Opening Balance', '', '', '', 1000], ['10/12/2026', 'CASH DEP BY SELF', '', '', 500, 1500], ['10/12/2026', 'CSH DEP SELF BR', '', '', 500, 2000]]));
    ok('4c sheet file: the same two lines with the words changed by the bank: both "brought before"', B.entries.length === 2 && B.entries.every(e => e._st === 'have' && !e._t), B.entries.map(e => e._st));
    await pdfSaveBankEntries(); await sleep(300); S = await stored(); ok('4d saved again: 0 new entries', S.journals.length === j0 + 2, S.journals.length - j0);
    B = await bankImport(xlsx([head, ['10/12/2026', 'CASH DEP BY SELF', 'UTR778899001122', '', 500, 1500]]));
    ok('4e sheet file: the old line had no reference, this one has UTR778899001122: kept for review, not ticked', B.entries[0]._st === 'may' && B.entries[0]._rv && !B.entries[0]._t && /रेफ़रेंस नहीं था/.test(document.getElementById('pdfPreview').innerText), { st:B.entries[0]._st, rv:B.entries[0]._rv });
    await pdfSaveBankEntries(); await sleep(300); S = await stored(); ok('4f saved: still 0 new entries', S.journals.length === j0 + 2, S.journals.length - j0);
    B = await bankImport(xlsx([head, ['01/12/2026', 'Opening Balance', '', '', '', 1000], ['11/12/2026', 'CASH DEP', '', '', 100, 1150]]));
    ok('4g sheet file: opening 1000 + 100 ≠ 1150: line marked wrong, not ticked', B.parsed.opening === 1000 && B.entries[0]._r.bad && !B.entries[0]._t, { op:B.parsed.opening, bad:B.entries[0]._r.bad });
    B = await bankImport(xlsx([['Date', 'Description', 'Amount', 'Type'], ['12/12/2026', 'ADJ ONE', 70, 'Dummy'], ['12/12/2026', 'ADJ TWO', 80, 'Cheque'], ['12/12/2026', 'BAD AMT', '12a0', 'DR'], ['12/12/2026', 'EMPTY AMT', '', 'CR'], ['12/12/2026', 'FEE', 10, 'Dr.']]));
    const st = document.getElementById('pdfStatus').innerText, pv = document.getElementById('pdfPreview').innerText;
    ok('4h sheet file: "Dummy" and "Cheque" shown with their word as Dr/Cr unknown, not ticked; Dr. ticked', B.entries.length === 3 && !B.entries[0]._t && !B.entries[1]._t && B.entries[2]._t && /Dummy/.test(pv) && /Cheque/.test(pv), { pv:pv.slice(0, 300) });
    ok('4i wrong amount 12a0 and an empty amount: each left out with its own reason on screen', /12a0/.test(st) && /ख़ाली/.test(st) && B.parsed.badAmt === 1 && B.parsed.emptyAmt === 1, st);
    db.payments.push({ id:'RX1', ty:'c', pid:'C1', amt:450, date:'2026-12-13', mode:'UPI', note:'UTR 556677889900', rno:'RCPT-0091' }, { id:'RX2', ty:'c', pid:'C2', amt:450, date:'2026-12-13', mode:'UPI', note:'UTR 556677889900', rno:'RCPT-0092' }); save(); await stored();
    B = await bankImport(xlsx([head, ['13/12/2026', 'UPI IN', 'UTR556677889900', '', 450, '']]));
    ok('4j sheet file: two receipts with the same reference: both offered, not ticked', B.entries[0]._many && !B.entries[0]._t && B.entries[0]._c.length === 2, { many:B.entries[0]._many, c:B.entries[0]._c.map(b => b.key) });
    closePreview();
  `);
  await open(W);
  await run(`const n = db.journals.filter(j => j.kind === 'bk' || /CASH DEP/.test(j.note || '')).length; ok('4k after opening again: exactly the 2 deposit entries, nothing extra', n === 2, n);`);


  /* 5. approval: the whole original bill is compared; two windows, double click and a failed write */
  await run(`
    db.users = [{ id:'U1', name:'Owner Asha', role:'admin', hash:'ab', salt:'cd', perms:{ rep:true, setup:true, del:true } }, { id:'U2', name:'Raju Staff', role:'staff', hash:'ab', salt:'cd', perms:{ rep:false, setup:false, del:false } }];
    CUR_USER = db.users[0]; db.settings.apr = { on:true, disc:10, all:true, jv:false }; itemById('I2').stock = 100; save(); await stored();
    window.mk = async () => { CUR_USER = db.users[0]; const inv = await sell('2026-12-10', [ln('I2', 8, 150)]); return inv.no; };
    window.ask = async no => { CUR_USER = db.users[1]; editingNo = no; cur = JSON.parse(JSON.stringify(db.invoices.find(i => i.no === no))); cur.lines[0].r = 100; await saveInv(); await sleep(200); CUR_USER = db.users[0]; return lastOf(db.pend); };
    window.ownerEdit = async (no, f) => { CUR_USER = db.users[0]; editingNo = no; cur = JSON.parse(JSON.stringify(db.invoices.find(i => i.no === no))); f(cur); await saveInv(); await sleep(200); };
    const cases = [['5a amount (8 → 9 pcs)', c => { c.lines[0].q = 9; }], ['5b payment status (marked paid, Cash)', c => { c.paid = true; c.pmode = 'Cash'; }], ['5c due date (to 30 Dec)', c => { c.due = '2026-12-30'; }]];
    for(const [k, f] of cases){ const no = await mk(); ok(k + ': bill of ₹1,200 made', db.invoices.find(i => i.no === no).total === 1200);
      const p = await ask(no); ok(k + ': staff revision to ₹800 waits for the owner', p && p.st === 'wait' && p.edit === no && totals(p.cur).total === 800);
      await ownerEdit(no, f); const before = JSON.stringify(db.invoices.find(i => i.no === no)); _al = []; await aprOk(p.id); await sleep(300);
      const P = db.pend.find(x => x.id === p.id); ok(k + ' changed by the owner meanwhile: approve sends the ₹800 revision back to review; bill as the owner left it', P.st === 'wait' && P.re === 1 && JSON.stringify(db.invoices.find(i => i.no === no)) === before && _al.length > 0, { st:P.st, re:P.re, al:_al }); }
    let no = await mk(), p = await ask(no); CUR_USER = db.users[0]; db.payments.push({ id:'RCP5', ty:'c', pid:'C1', amt:200, date:'2026-12-10', mode:'Cash', inv:no, rno:'RCPT-0500' }); save(); await stored();
    _al = []; await aprOk(p.id); await sleep(300); ok('5d a receipt of ₹200 on the bill meanwhile (due 1200 → 1000): revision back to review', db.pend.find(x => x.id === p.id).st === 'wait' && db.pend.find(x => x.id === p.id).re === 1, _al);
    no = await mk(); p = await ask(no); delete p.base; save(); await stored(); _al = []; await aprOk(p.id); await sleep(300);
    let P = db.pend.find(x => x.id === p.id); ok('5e old request with no copy of the bill: not applied blindly; owner is asked to look once', P.st === 'wait' && !!P.base && db.invoices.find(i => i.no === no).total === 1200 && _al.length === 1, { st:P.st, base:!!P.base, al:_al });
    await aprOk(p.id); await sleep(300); P = db.pend.find(x => x.id === p.id); ok('5f second press after looking: applied (₹800), once', P.st === 'ok' && db.invoices.filter(i => i.no === no).length === 1 && db.invoices.find(i => i.no === no).total === 800);
    no = await mk(); p = await ask(no); const real = bookStoredNow; bookStoredNow = async () => null; _al = []; await aprOk(p.id); bookStoredNow = real; await sleep(300);
    const S = await stored(); P = db.pend.find(x => x.id === p.id); ok('5g write fails during approval: request still waiting, bill ₹1,200 (screen and stored copy), no approval in the history', P.st === 'wait' && db.invoices.find(i => i.no === no).total === 1200 && S.invoices.find(i => i.no === no).total === 1200 && S.pend.find(x => x.id === p.id).st === 'wait' && !S.audit.some(a => /मंज़ूर किया|Approved/.test(a.act) && a.txt.includes(no)), { st:P.st, al:_al });
    await Promise.all([aprOk(p.id), aprOk(p.id)]); await sleep(400); ok('5h approve clicked twice: applied once', db.pend.find(x => x.id === p.id).st === 'ok' && db.invoices.filter(i => i.no === no).length === 1 && db.audit.filter(a => /^(मंज़ूर किया|Approved)$/.test(a.act) && a.txt.includes(no)).length === 1);
    window._two = { no:await mk() }; _two.p = (await ask(_two.no)).id; await stored();
  `);
  await open(W2); await open(W);
  await run(`CUR_USER = db.users.find(u => u.role === 'admin'); window._two = { no:lastOf(db.pend).edit, p:lastOf(db.pend).id }; await aprOk(_two.p); await sleep(400); ok('5i window 1 approves', db.pend.find(x => x.id === _two.p).st === 'ok');`);
  await runOn(W2, `CUR_USER = db.users.find(u => u.role === 'admin'); const id = lastOf(db.pend).id, no = lastOf(db.pend).edit; _al = []; await aprOk(id); await sleep(400); const S = await stored();
    ok('5j window 2 (opened before) approves the same request: nothing applied twice; one approval in the history', S.pend.find(x => x.id === id).st === 'ok' && S.invoices.filter(i => i.no === no).length === 1 && S.audit.filter(a => /^(मंज़ूर किया|Approved)$/.test(a.act) && a.txt.includes(no)).length === 1, { n:S.audit.filter(a => /^(मंज़ूर किया|Approved)$/.test(a.act) && a.txt.includes(no)).length });`);
  await open(W);
  await run(`const w = db.pend.filter(p => p.st === 'wait').length, o = db.pend.filter(p => p.st === 'ok').length; ok('5k after opening again: 4 still waiting for review, 3 approved; each approved bill ₹800', w === 4 && o === 3 && db.pend.filter(p => p.st === 'ok').every(p => db.invoices.find(i => i.no === p.edit).total === 800), { w, o });`);


  /* 6. challan, stock and cost (4 of 10, FIFO 180 and the old sale before the first purchase: r3 G1-G3, r2 C1, r3 C1-C4) */
  await run(`
    CUR_USER = null; db.settings.apr = { on:false }; db.items.push(normalize({ items:[{ id:'I7', name:'Steel Glass', unit:'pcs', sale:100, buy:60, stock:0, openingCost:60, gst:0 }] }).items[0]); save();
    await buy('2026-12-01', [ln('I7', 10, 60)]); db.quotes.push({ id:'D9', ty:'dc', no:'DC-0009', date:'2026-12-02', cid:'C1', cn:'Mohan Kirana', status:'open', lines:[ln('I7', 4, 100)] }); save(); await stored();
    ordToBill('D9'); const copy = JSON.parse(JSON.stringify(cur)), n0 = db.invoices.length; _warns = []; await saveInv(); await sleep(200);
    ok('6a bill of the challan (4): made, stock 10 → 6', db.invoices.length === n0 + 1 && itemById('I7').stock === 6, itemById('I7').stock);
    editingNo = null; cur = JSON.parse(JSON.stringify(copy)); _warns = []; await saveInv(); await sleep(200);
    ok('6b the same challan billed again from an old screen: stopped, no second bill, stock still 6', db.invoices.length === n0 + 1 && itemById('I7').stock === 6 && _warns.flat().some(w => /^STOP/.test(w)), { n:db.invoices.length - n0, stock:itemById('I7').stock, warns:_warns });
    ordToBill('D9'); ok('6c "make bill" again on that challan: told nothing is left', (window._toasts || []).some(t => /बाक़ी नहीं|Nothing is left/.test(t)));
    const s = await sell('2026-12-05', [ln('I7', 3, 100)], { cid:'C2', cn:'Sita Stores' }); n0;
    const n = await note('cn', { pid:'C2', iid:'I7', q:3, r:100, inv:s.no, date:'2026-12-06' });
    const P = soldParts(d => d >= '2026-12-05' && d <= '2026-12-06').filter(x => x.iid === 'I7'), q = r2p(P.reduce((a, x) => a + x.q, 0)), pr = r2p(P.reduce((a, x) => a + x.pre - x.cost, 0));
    ok('6d 3 sold to Sita and all 3 returned by a separate credit note: net sold 0, profit ₹0, stock back to 6', n && q === 0 && pr === 0 && itemById('I7').stock === 6, { q, pr, stock:itemById('I7').stock, sc:n && n.sc });
    await stored();
  `);
  await open(W);
  await run(`const c = db.invoices.filter(i => i.lines.some(l => l.iid === 'I7')).length, P = soldParts(d => d >= '2026-12-05' && d <= '2026-12-06').filter(x => x.iid === 'I7');
    ok('6e after opening again: 2 bills of Steel Glass (challan 4, Sita 3), stock 6, net sold in the returned period 0', c === 2 && itemById('I7').stock === 6 && r2p(P.reduce((a, x) => a + x.q, 0)) === 0, { c, stock:itemById('I7').stock });`);


  /* 7. purchase PDF and money match (the PDF suite tests/run.js covers 3 suppliers with the same bill numbers, re-import, HSN, GSTIN, pages) */
  const PDF3 = require('fs').readFileSync(require('path').join(__dirname, '../tests/samples/p_three_suppliers.pdf')).toString('base64');
  await run(`
    window.b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    window.imp = async (s, type) => { openPdfImport(); document.getElementById('pdfEntryType').value = type; pdfTypeChanged(1); document.getElementById('pdfFillMode').value = 'item'; const dt = new DataTransfer(); dt.items.add(new File([b64(s)], 't.pdf', { type:'application/pdf' })); document.getElementById('pdfFileInput').files = dt.files; await handlePdfFile(document.getElementById('pdfFileInput')); return window._pdfBills; };
    const p0 = db.purchases.length, st0 = JSON.stringify(db.items.map(i => i.stock)); let B = await imp('${PDF3}', 'purch'), on = B.filter(b => !b._ph && b._on);
    const same = B.filter(b => !b._ph && b.no === 'B-101'); ok('7a B-101 from 3 different suppliers: 3 separate bills, each ticked', same.length === 3 && same.every(b => b._on) && new Set(same.map(b => pdfSupKey(b))).size === 3, same.map(b => [b._sup && b._sup.name, b._on]));
    await pdfSaveBills(); await sleep(400); const p1 = db.purchases.length, st1 = JSON.stringify(db.items.map(i => i.stock)); ok('7b 30 bills saved', new Set(db.purchases.slice(p0).map(p => p.pno)).size === 30, new Set(db.purchases.slice(p0).map(p => p.pno)).size);
    B = await imp('${PDF3}', 'purch'); ok('7c same file again: every bill marked "already in the books", none ticked', B.filter(b => !b._ph).every(b => !b._on && b._have), B.filter(b => !b._ph && b._on).length);
    await pdfSaveBills(); await sleep(300); ok('7d saved again: purchases and stock unchanged', db.purchases.length === p1 && JSON.stringify(db.items.map(i => i.stock)) === st1, db.purchases.length - p1);
    const b = B.find(x => !x._ph), tot = totals(b).total, res = [];
    for(const d of [0.01, 0.75, 1, -1, 0]){ b._pdfNet = r2p(tot + d); b._have = 0; pdfCheck(b); res.push([d, (b._soft || []).some(m => /कुल में फ़र्क़|Total differs/.test(m))]); }
    ok('7e printed total differs by ₹0.01, ₹0.75, ₹1 and −₹1: each shown; exactly equal: not shown', JSON.stringify(res) === JSON.stringify([[0.01, true], [0.75, true], [1, true], [-1, true], [0, false]]), res);
    b._pdfNet = null; pdfCheck(b); const miss = (b._soft || []).some(m => /कुल रक़म नहीं मिली|No total found/.test(m)); b._pdfNet = 0; pdfCheck(b); const zero = (b._soft || []).some(m => /कुल में फ़र्क़|Total differs/.test(m)) && !(b._soft || []).some(m => /नहीं मिली|not found/.test(m));
    ok('7f no total on the paper ("not found") is told apart from a printed total of ₹0 (compared, differs)', miss && zero, { miss, zero });
    const P = db.purchases.slice(p0).find(p => p.bill === 'B-101'), pi = purchAsInv(P.pno), html = invoiceHTML(pi), txt = shareText(pi);
    ok('7g purchase B-101: preview/print page and the shared text show the supplier bill number B-101, never the internal ' + P.pno, !/PUR-/.test(html) && !/PUR-/.test(txt) && /B-101/.test(html) && /B-101/.test(txt) && billDocNo(pi) === 'B-101', { pno:P.pno, doc:billDocNo(pi) });
    const k = B.findIndex(x => !x._ph && x._pg > 1); await pdfPageOpen(k, B[k]._pg); for(let n = 0; n < 50 && !document.querySelector('#pdfPage canvas'); n++) await sleep(200); /* a busy computer draws the page later */ await sleep(800); ok('7i a bill from page ' + B[k]._pg + ' opens its own original page beside it', pdfAt === B[k]._pg && !!document.querySelector('#pdfPage canvas'), { pg:B[k]._pg, at:pdfAt });
    closePreview(); await stored();
  `);
  await open(W);
  await run(`const n = new Set(db.purchases.filter(p => String(p.bill).startsWith('B-1') && String(p.bill).length === 5).map(p => p.pno)).size; ok('7h after opening again: the 30 bills once each', n === 30, { n, all:db.purchases.length, b:db.purchases.slice(-3).map(p => p.bill) });`);


  /* 8. backup and restore (one-year backup in a new browser profile opening the original PDF: pr3-tests/r7new.js) */
  await run(`
    CUR_USER = null; db.users = []; window.confirm = () => true; window._realAsk = restoreAsk; restoreAsk = async () => true;
    window.shop8 = amt => normalize({ settings:{ name:'Restore Shop', st:'08', lang:'hi' }, customers:[1, 2, 3, 4, 5].map(k => ({ id:'C' + k, name:'Customer ' + k, phone:'90000005' + k + '0' })),
      payments:[{ id:'PAY8', ty:'c', pid:'C3', amt, date:'2026-12-01', mode:'Cash', rno:'RCPT-0800' }] });
    await restoreBook(JSON.parse(JSON.stringify(shop8(500)))); await sleep(300); let S = await stored();
    ok('8a old .json backup: 5 customers, 1 payment, 0 bills restored; the ₹500 payment is on Customer 3 (screen and stored copy)', db.customers.length >= 5 && db.payments.length === 1 && db.payments[0].pid === 'C3' && S.payments[0].pid === 'C3' && !db.invoices.length, { c:db.customers.length, p:db.payments.map(p => [p.pid, p.amt]) });
    const realSB = storedBook; storedBook = async () => { const s = await realSB(); if(s && s.payments && s.payments[0] && s.payments[0].amt === 700) s.payments[0].pid = 'C4'; return s; }; _al = [];
    await restoreBook(JSON.parse(JSON.stringify(shop8(700)))); storedBook = realSB; await sleep(300); S = await stored();
    ok('8b a restore whose stored copy puts the payment on another customer (same counts and totals): check fails, the books before it come back', db.payments[0].pid === 'C3' && db.payments[0].amt === 500 && S.payments[0].pid === 'C3' && S.payments[0].amt === 500 && _al.some(m => /पहले वाले आँकड़े|earlier books/.test(m)), { p:db.payments.map(p => [p.pid, p.amt]), al:_al });
    const realIdb = idbOp; idbOp = (m, f) => m === 'readwrite' && /before-restore/.test(String(f)) ? Promise.reject(Error('QuotaExceededError')) : realIdb(m, f); _al = [];
    await restoreBook(JSON.parse(JSON.stringify(shop8(900)))); idbOp = realIdb; await sleep(200);
    ok('8c low storage, the safe copy cannot be made: nothing changed, told', db.payments[0].amt === 500 && _al.some(m => /सुरक्षित कॉपी नहीं बन पाई|safe copy/.test(m)), _al);
    _al = []; const fr = new FileReader; const inp = document.createElement('input'); inp.type = 'file'; const dt = new DataTransfer(); dt.items.add(new File([await encryptBackup(JSON.stringify(shop8(1100)), 'right-pass-8')], 'b.json')); inp.files = dt.files;
    window.prompt = () => 'wrong-pass-8'; importData(inp); await sleep(1500); ok('8d old encrypted backup, wrong password: told, nothing changed', db.payments[0].amt === 500 && _al.length > 0, _al);
    _al = []; const dt2 = new DataTransfer(); dt2.items.add(new File(['this is not a backup {'], 'b.json')); inp.files = dt2.files; importData(inp); await sleep(800);
    ok('8e broken file: told, nothing changed', db.payments[0].amt === 500 && _al.length > 0, _al);
    const B = await mkBackup('all', 'shop-pass-88', false); ok('8f whole-shop backup made', !!B.file, B.msg.slice(0, 120)); window._bk8 = B.file;
    let r = await doRestore(B.file, 'wrong-pass-88'); ok('8g whole-shop backup, wrong password: told, no restore button, nothing changed', !/✅/.test(r.go || '') && db.payments[0].amt === 500 && /पासवर्ड|password/i.test(r.out + r.man + (_al || []).join()), { out:r.out.slice(0, 160), man:r.man.slice(0, 160) });
    r = await doRestore(new File([new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8])], 'x.tbk'), 'shop-pass-88'); ok('8h broken backup file: told, nothing changed', !/✅/.test(r.go || '') && db.payments[0].amt === 500, r.out.slice(0, 160));
    db.payments[0].amt = 650; save(); await stored(); r = await doRestore(B.file, 'shop-pass-88'); await sleep(300); S = await stored();
    ok('8i right password: whole shop restored (payment back to ₹500 on Customer 3), stored copy the same', /✅/.test(r.go) && db.payments[0].amt === 500 && db.payments[0].pid === 'C3' && S.payments[0].amt === 500, r.go.slice(-160));
    closePreview(); restoreAsk = window._realAsk;
  `);
  await open(W2); await open(W);
  await run(`restoreAsk = async () => true; window.confirm = () => true; db.payments[0].amt = 777; save(); await stored(); _al = []; window._p8 = restoreBook(normalize({ settings:{ name:'Restore Shop', st:'08', lang:'hi' }, customers:[1, 2, 3, 4, 5].map(k => ({ id:'C' + k, name:'Customer ' + k })), payments:[{ id:'PAY8', ty:'c', pid:'C3', amt:500, date:'2026-12-01', mode:'Cash', rno:'RCPT-0800' }] })); await window._p8; await sleep(500); ok('8j window 1 restores (₹777 → ₹500)', db.payments[0].amt === 500);`);
  await runOn(W2, `await sleep(1500); try{ await liveIn(); }catch(e){} ok('8k window 2 (open during the restore) shows the restored books, not its old copy', db.payments[0].amt === 500, db.payments[0].amt); db.customers[0].phone = '9000000999'; save(); await sleep(600); const S = await stored(); ok('8l a change saved in window 2 afterwards keeps the restored payment', S.payments[0].amt === 500 && S.customers[0].phone === '9000000999', [S.payments[0].amt, S.customers[0].phone]);`);
  await open(W);
  await run(`ok('8m after opening again: 5 customers, the payment ₹500 on Customer 3', db.customers.filter(c => /^Customer/.test(c.name)).length === 5 && db.payments.length === 1 && db.payments[0].pid === 'C3' && db.payments[0].amt === 500, db.payments.map(p => [p.pid, p.amt]));
    /* an April receipt for a 31 March bill, then the year 2025-26 is closed */
    await bigInit(); window.confirm = () => true; db.settings.fyClosed = []; if(!itemById('I1')) db.items.push(normalize({ items:[{ id:'I1', name:'Soap Box', unit:'pcs', sale:100, buy:80, stock:50, openingCost:80, gst:0 }] }).items[0]); save();
    const b = await sell('2026-03-31', [ln('I1', 10, 100)], { cid:'C2', cn:'Customer 2' }); db.payments.push({ id:'PAP', ty:'c', pid:'C2', amt:400, date:'2026-04-05', mode:'Cash', inv:b.no, rno:'RCPT-0801' }); save();
    const nb = await sell('2026-04-20', [ln('I1', 2, 100)], { cid:'C2', cn:'Customer 2' }); await stored();
    window._fyP = fyPlan('2026-03-31'); _al = []; await fyCloseDo(); await sleep(1500); const p = db.payments.find(x => x.id === 'PAP'), o = (db.openBills || []).find(x => x.no === b.no);
    ok('8n year 2025-26 closed: the April receipt ₹400 stays tied to the 31 March bill ' + b.no + ' of 2025-26 (due ₹600), not to a new-year bill', p && p.inv === b.no && p.cfy === '2025-26' && o && obDue(o) === 600 && billDue(db.invoices.find(i => i.no === nb.no)) === 200, { p:p && [p.inv, p.cfy], due:o && obDue(o), al:_al.slice(0, 2) });
  `);
  await open(W);
  await run(`const p = db.payments.find(x => x.id === 'PAP'), o = (db.openBills || []).find(x => x.no === p.inv && x.fy === p.cfy); ok('8o after opening again: the receipt and the old-year bill still tied, due ₹600', !!o && obDue(o) === 600, { inv:p.inv, cfy:p.cfy });
    const i0 = (await bigAll(await bigDb(), 'idx')).length, st0 = JSON.stringify(db.items.map(i => i.stock)), r = await dbReindex(), i1 = await bigAll(await bigDb(), 'idx'); ok('8p Reindex: the closed-year list is made again (same count, the old bill found), books and stock untouched', i0 > 0 && i1.length === i0 && JSON.stringify(i1).includes(p.inv) && JSON.stringify(db.items.map(i => i.stock)) === st0, { i0, i1:i1.length, r:JSON.stringify(r).slice(0, 120) });`);

  await T.close(); process.exit(0);
})();
