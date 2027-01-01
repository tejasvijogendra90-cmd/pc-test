// BROWSER=<path> PORT=<n> node lekha-tests/r9.js : stage 2 point 12 (standard file of the whole shop), invented data only.
// Shop A has two financial years (2025-26 and 2026-27) with bills, purchases, receipts, notes, journals, a challan, an order,
// a stock transfer and adjustment and opening balances. Its standard file is brought into a new empty shop (another site address,
// so its own storage) and the trial balance, party dues, bill links, stock by godown and batch are compared, also after opening again.
// Bad rows, a duplicate row, a shop that already has entries and a failed write are each stopped with nothing changed.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = () => true;
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window.fp = () => { const T = d => JSON.stringify(trialBalance(d).map(r => [r.name, r2p(r.v)])), it = db.items.map(i => [i.id, r2p(i.stock), btRows(i.id).map(r => [r.gd, r.bt, r2p(r.left)])]);
    return JSON.stringify({ tb25:T('2026-03-31'), tb26:T('2027-03-31'), c:db.customers.map(c => [c.name, r2p(partyBalance('c', c.id))]), s:db.suppliers.map(x => [x.name, r2p(partyBalance('s', x.id))]),
      due:db.invoices.map(i => [i.no, i.cd, r2p(i.total), r2p(billDue(i))]), pay:db.payments.map(p => [p.rno || p.id, p.amt, p.inv || '', p.mode]), notes:db.notes.map(n => [n.no, n.inv || '', n.gd || '', n.bt || '']),
      jv:db.journals.map(j => [j.date, j.dr, j.cr, j.amt]), q:db.quotes.map(q => [q.ty, q.no, (q.lines || []).length]), tr:db.transfers.map(t => [t.iid, t.q, t.from, t.to]), adj:db.stockadj.map(a => [a.iid, a.q]), it, obs:db.obs,
      cash:r2p(accBal('sys:cash')), bank:r2p(accBal('sys:bank')), name:db.settings.name }); };
  0`;
const SHOP = String.raw`
  db = normalize({ settings:{ name:'Exchange Test Shop', st:'08', lang:'hi', next:5, gst:0 },
    customers:[{ id:'C1', name:'Kamla Devi', phone:'9000001001' }, { id:'C2', name:'Ravi Hardware', phone:'9000001002', gstin:'' }], suppliers:[{ id:'S1', name:'Mehta Supply', phone:'9000001101' }],
    items:[{ id:'I1', name:'Fan', unit:'pcs', sale:1000, buy:700, stock:0, openingCost:700, stockDate:'2025-04-01', gst:0 }, { id:'I2', name:'Oil Can', unit:'pcs', sale:100, buy:60, stock:0, gst:0, photo:'data:image/png;base64,' + 'A'.repeat(70000) }],
    godowns:[{ id:'G2', name:'Back Store' }], accounts:[{ id:'AR', name:'Shop Rent', group:'Indirect Expenses' }, { id:'AC', name:'Owner Capital', group:'Capital Account' }],
    obs:{ 'sys:cash':20000, 'a:AC':-20000 },
    purchases:[{ id:'P1', pno:'PUR-0001', bill:'MS-1', date:'2025-05-02', sid:'S1', supplier:'Mehta Supply', iid:'I1', n:'Fan', unit:'pcs', q:10, r:700, gst:0 },
      { id:'P2', pno:'PUR-0002', bill:'MS-2', date:'2025-06-01', sid:'S1', supplier:'Mehta Supply', iid:'I2', n:'Oil Can', unit:'pcs', q:20, r:60, gst:0, batch:'B1', exp:'2027-01-31', gd:'G2' },
      { id:'P3', pno:'PUR-0003', bill:'MS-3', date:'2026-04-10', sid:'S1', supplier:'Mehta Supply', iid:'I2', n:'Oil Can', unit:'pcs', q:10, r:62, gst:0, batch:'B2', exp:'2027-06-30' }],
    invoices:[{ no:'INV-0001', cid:'C1', cn:'Kamla Devi', cd:'2025-07-01', lines:[{ iid:'I1', n:'Fan', unit:'pcs', q:2, r:1000, gst:0 }], paid:false },
      { no:'INV-0002', cid:'C2', cn:'Ravi Hardware', cd:'2026-02-15', gd:'G2', lines:[{ iid:'I2', n:'Oil Can', unit:'pcs', q:5, r:100, gst:0, bt:'B1' }], paid:false },
      { no:'INV-0003', cid:'C1', cn:'Kamla Devi', cd:'2026-05-05', lines:(() => { const L = []; for(let i = 0; i < 300; i++) L.push({ iid:'I2', n:'Oil Can', unit:'pcs', q:0.01, r:100, gst:0, note:'line ' + i + ' ' + 'x'.repeat(60) }); return L; })(), paid:false },
      { no:'INV-0004', cid:'C2', cn:'Ravi Hardware', cd:'2026-06-01', lines:[{ iid:'I1', n:'Fan', unit:'pcs', q:1, r:1100, gst:0 }], paid:false }],
    payments:[{ id:'R1', ty:'c', pid:'C1', amt:1500, date:'2025-07-20', mode:'Cash', inv:'INV-0001', rno:'RCPT-0001' }, { id:'R2', ty:'c', pid:'C2', amt:500, date:'2026-06-05', mode:'UPI', inv:'INV-0004', rno:'RCPT-0002' },
      { id:'Y1', ty:'s', pid:'S1', amt:7000, date:'2025-05-10', mode:'Bank', inv:'PUR-0001' }],
    notes:[{ id:'N1', ty:'cn', no:'CN-0001', date:'2026-02-20', pid:'C2', pname:'Ravi Hardware', iid:'I2', n:'Oil Can', unit:'pcs', q:1, r:100, inv:'INV-0002', gd:'G2', bt:'B1', gst:0 },
      { id:'N2', ty:'dn', no:'DN-0001', date:'2026-04-20', pid:'S1', pname:'Mehta Supply', iid:'I2', n:'Oil Can', unit:'pcs', q:2, r:62, pr:'P3', inv:'PUR-0003', bt:'B2', gst:0 }],
    journals:[{ id:'J1', date:'2025-08-01', dr:'a:AR', cr:'sys:cash', amt:3000, note:'Rent Aug' }, { id:'J2', date:'2026-08-01', dr:'a:AR', cr:'sys:bank', amt:3200, note:'Rent Aug' }],
    quotes:[{ id:'Q1', ty:'dc', no:'DC-0001', date:'2026-07-01', cid:'C2', cn:'Ravi Hardware', lines:[{ iid:'I1', n:'Fan', unit:'pcs', q:1, r:1100, gst:0 }] }, { id:'Q2', ty:'so', no:'SO-0001', date:'2026-07-02', cid:'C1', cn:'Kamla Devi', lines:[{ iid:'I2', n:'Oil Can', unit:'pcs', q:3, r:100, gst:0 }] }],
    transfers:[{ id:'T1', date:'2026-04-15', iid:'I2', q:3, from:'main', to:'G2', note:'to back' }], stockadj:[{ id:'X1', date:'2026-09-01', iid:'I1', q:-1, reason:'Damaged' }] });
  db.invoices.forEach(i => { i.total = totals(i).total; }); db.payments.forEach(p => { if(p.inv && p.ty === 'c') syncPaid(p.inv); });
  db.items.find(i => i.id === 'I1').stock = 10 - 2 - 1 - 1; db.items.find(i => i.id === 'I2').stock = 20 - 5 + 1 + 10 - 2 - 3;
  save(); await stored();`;
(async () => {
  const T = await two(1), [W] = T.W, P = process.env.PORT || 8806, A = 'http://127.0.0.1:' + P + '/app/index.html', B = 'http://localhost:' + P + '/app/index.html';
  const run = async code => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n" + R7.join("\\n")), 240000))])'); console.log(r); await W.ev('R7.length = 0'); };
  const open = async u => { await W.go(u); await T.wait(2500); await W.ev(LIB); await W.ev(H); await W.ev("await (async () => { if($id('lamp').classList.contains('show')){ $id('cord').click(); await sleep(700); await pcEnter(); await sleep(1200); } })()"); };
  await open(A);
  await run(SHOP + ` ok('shop A written: 2 years, 4 bills (one with 300 lines), 3 purchases, 3 payments, 2 notes, 2 journals, challan, order, transfer, adjustment', db.invoices.length === 4 && db.quotes.length === 2, db.invoices.map(i => i.total));`);
  await open(A);
  const fpA = JSON.parse(await W.ev('JSON.stringify(fp())'));
  await run(`
    const wb = stdBook(JSON.parse(JSON.stringify(db))), names = wb.SheetNames; window._b64 = XLSX.write(wb, { type:'base64', bookType:'xlsx' });
    ok('A1 the standard file has a sheet for every list, no staff logins', ['invoices', 'purchases', 'payments', 'notes', 'journals', 'quotes', 'transfers', 'stockadj', 'customers', 'suppliers', 'items', 'godowns', 'accounts', '~settings', '~obs', '_info', '_long'].every(n => names.includes(n)) && !names.includes('users'), names);
    const lg = XLSX.utils.sheet_to_json(wb.Sheets._long, { header:1 }); ok('A2 long cells (300-line bill, photo) are kept in parts under the sheet cell limit', lg.length > 3 && lg.every(r => String(r[2] || '').length <= 30000), lg.length);
    const r = stdRead(XLSX.read(_b64, { type:'base64' }));
    ok('A3 read back here: no bad rows, no broken links, every count matches', r.bad.length === 0 && stdLinks(r.d).length === 0 && r.counts.invoices === 4 && r.counts.payments === 3 && r.counts.quotes === 2, { bad:r.bad, links:stdLinks(r.d), c:r.counts });
    STD = Object.assign(r, { file:'a.xlsx', links:[] }); stdShow(); await sleep(50); const go = $id('stdGo'), busy = $id('stdBusy');
    _al = []; const S0 = JSON.stringify((await stored()).invoices.length); await stdApply(); const S1 = await stored();
    ok('A4 this shop already has entries: "Bring these in" is off, told, nothing doubled (stored copy)', go.disabled && !!busy && _al.length === 1 && S1.invoices.length === 4 && S1.payments.length === 3, { dis:go.disabled, al:_al, n:S1.invoices.length });
    /* a damaged file: one bill line cell broken, one payment row copied */
    const wb2 = XLSX.read(_b64, { type:'base64' }), sh = wb2.Sheets.invoices, A2 = XLSX.utils.sheet_to_json(sh, { header:1, defval:'' }), li = A2[0].indexOf('lines{}');
    A2[2][li] = '[{"iid":"I2",'; wb2.Sheets.invoices = XLSX.utils.aoa_to_sheet(A2); const P2 = XLSX.utils.sheet_to_json(wb2.Sheets.payments, { header:1, defval:'' }); P2.push(P2[1]); wb2.Sheets.payments = XLSX.utils.aoa_to_sheet(P2);
    const rb = stdRead(wb2); ok('A5 damaged file: the broken bill cell and the copied payment row are listed', rb.bad.some(b => /invoices/.test(b[0]) && /lines/.test(b[0])) && rb.bad.some(b => /payments/.test(b[0]) && /R1/.test(b[1])), rb.bad);
    window._bad64 = XLSX.write(wb2, { type:'base64', bookType:'xlsx' });`);
  const b64 = await W.ev('_b64'), bad64 = await W.ev('_bad64');
  console.log('INFO file size ' + Math.round(b64.length * 3 / 4 / 1024) + ' KB');

  /* B. a new empty shop on another address (its own storage) */
  await open(B);
  await run(`
    ok('B0 the new shop is empty', db.invoices.length === 0 && db.payments.length === 0 && db.customers.filter(c => c.id !== 'CASH').length === 0, db.invoices.length);
    const rb = stdRead(XLSX.read(${JSON.stringify(bad64)}, { type:'base64' })); STD = Object.assign(rb, { file:'bad.xlsx', links:stdLinks(rb.d) }); stdShow(); await sleep(50);
    _al = []; await stdApply(); ok('B1 damaged file in the new shop: "Bring these in" is off, the bad rows are shown, nothing brought in', $id('stdGo').disabled && !!$id('stdBad') && db.invoices.length === 0 && (await stored()).invoices.length === 0, _al);
    const r = stdRead(XLSX.read(${JSON.stringify(b64)}, { type:'base64' })); STD = Object.assign(r, { file:'a.xlsx', links:[] });
    const real = bookStoredNow; bookStoredNow = async () => null; _al = []; await stdApply(); bookStoredNow = real; await sleep(300); const S = await stored();
    ok('B2 the write fails: told in one language, the new shop stays empty (screen and stored copy)', _al.length === 1 && /^RB-DB-001: Not saved, nothing changed: could not/.test(_al[0]) && db.invoices.length === 0 && (!S || S.invoices.length === 0), _al);
    { const mk = f => { const r2 = stdRead(XLSX.read(${JSON.stringify(b64)}, { type:'base64' })); f(r2.d); return Object.assign(r2, { file:'x.xlsx', links:stdLinks(r2.d) }); };
      const tryIt = async (r2) => { STD = r2; stdShow(); await sleep(50); const off = $id('stdGo').disabled, box = { busy:!!$id('stdBusy'), links:$id('stdLinks') ? $id('stdLinks').innerText : '' }; _al = []; await stdApply(); const S3 = await stored(); closePreview(); return { off, box, al:_al.slice(), empty:db.invoices.length === 0 && (!S3 || S3.invoices.length === 0) }; };
      const keep = JSON.stringify(db); db.customers.push({ id:'CZ', name:'Opening Party' }); db.obs['c:CZ'] = 500;
      const o1 = await tryIt(mk(() => {})); db = normalize(JSON.parse(keep));
      ok('B1b a shop with only opening data (1 party, opening due ₹500) is not empty: "Bring these in" off, refused, nothing brought in', o1.off && o1.box.busy && o1.al.length === 1 && o1.empty, o1);
      const o2 = await tryIt(mk(d => { d.invoices[0].cid = 'CZZ'; }));
      ok('B1c a bill of a party not in the file: shown as a broken link, refused, nothing brought in', o2.off && /CZZ/.test(o2.box.links) && o2.al.length === 1 && o2.empty, o2);
      const o3 = await tryIt(mk(d => { d.payments.push({ id:'PX1', ty:'c', pid:d.invoices[0].cid, amt:100, date:'2026-05-01', mode:'Cash', rno:'RCPT-0777', inv:'OLD-77', cfy:'2024-25' }); }));
      ok('B1d a receipt for an old-year bill missing from the file: shown, refused, nothing brought in', o3.off && /OLD-77/.test(o3.box.links) && o3.al.length === 1 && o3.empty, o3);
      const o4 = await tryIt(mk(d => { d.payments[0].inv = 'INV-9999'; }));
      ok('B1e a receipt tied to a bill that is not in the file: refused, nothing brought in', o4.off && /INV-9999/.test(o4.box.links) && o4.al.length === 1 && o4.empty, o4);
      const o5 = await tryIt(mk(d => { d.journals[0].dr = 'a:NOPE'; }));
      ok('B1f a journal on an account not in the file: refused, nothing brought in', o5.off && /NOPE/.test(o5.box.links) && o5.al.length === 1 && o5.empty, o5); }
    STD = Object.assign(stdRead(XLSX.read(${JSON.stringify(b64)}, { type:'base64' })), { file:'a.xlsx', links:[] }); stdShow(); await sleep(50); _al = []; $id('stdGo').click(); await sleep(1500); ok('B3a after bringing in, the stored copy was checked again (bills, dues, trial balance) and no warning came', _al.length === 0 && (window._toasts || []).some(t => /दुकान भर गई|Shop filled/.test(t)), _al);
    const S2 = await stored(); ok('B3 the good file brought in: 4 bills, 3 payments, 2 notes, 2 journals in the stored copy', S2.invoices.length === 4 && S2.payments.length === 3 && S2.notes.length === 2 && S2.journals.length === 2, [S2.invoices.length, S2.payments.length]);`);
  await open(B);
  const fpB = JSON.parse(await W.ev('JSON.stringify(fp())'));
  const same = k => JSON.stringify(fpA[k]) === JSON.stringify(fpB[k]), ok = (n, c, x) => console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + JSON.stringify(x).slice(0, 600)));
  ok('C1 opened again: trial balance on 31 Mar 2026 and 31 Mar 2027 the same as shop A', same('tb25') && same('tb26'), [fpA.tb26, fpB.tb26]);
  ok('C2 party dues the same (customers and supplier)', same('c') && same('s'), [fpA.c, fpB.c, fpA.s, fpB.s]);
  ok('C3 every bill: number, date, total and what is due the same', same('due'), [fpA.due, fpB.due]);
  ok('C4 receipt and payment links to their bills the same', same('pay'), [fpA.pay, fpB.pay]);
  ok('C5 notes keep their bill, godown and batch', same('notes'), [fpA.notes, fpB.notes]);
  ok('C6 journals, challan and order, transfer and adjustment the same', same('jv') && same('q') && same('tr') && same('adj'), [fpA.q, fpB.q]);
  ok('C7 stock by item, godown and batch the same; cash and bank the same; opening balances the same', same('it') && same('cash') && same('bank') && same('obs'), [fpA.it, fpB.it, fpA.cash, fpB.cash]);
  await run(`ok('C8 the 300-line bill and the item photo came back whole', db.invoices.find(i => i.no === 'INV-0003').lines.length === 300 && itemById('I2').photo.length > 70000 && db.settings.name === 'Exchange Test Shop', [db.invoices.find(i => i.no === 'INV-0003').lines.length, itemById('I2').photo.length]);`);
  await T.close();
})();
