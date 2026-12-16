// BROWSER=<path> node pr3-tests/r7_run.js x [part] : round 7, invented data only (part: all, 1p, 1, 2, 3)
// 1. two windows hold purchase forms A-77 and B-88 while a year is closed: year closed / last write failed / app shut and opened again;
//    both forms come back, each is saved once (purchase, stock and supplier due once)
// 2. purchase PDF: no empty ₹0 bills between far bill numbers, real bills saved apart, a bill without a readable number stays in review
// 3. printed total tax ₹0 against ₹18 worked out: review; real 0% bill accepted; the stored copy must hold the right supplier's bill;
//    storage fails, then save again: purchase, stock and due once
/* a test that stops half-way is a failure, never a silent pass */
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const fs = require('fs'), path = require('path'), two = require('./two.js'), LIB = require('./lib.js'), SHOP = require('./shopB.js'), PART = process.argv[3] || 'all';
const B64 = n => fs.readFileSync(path.join(__dirname, n + '.pdf')).toString('base64');
(async () => { const T = await two(2), [A, B] = T.W;
  const H = String.raw`
    window.fresh = async () => { db = shopB(); db.settings.fyClosed = []; await writeBook(db); Object.keys(localStorage).filter(k => /^be-fyh/.test(k)).forEach(k => localStorage.removeItem(k)); const d = await bigDb(); for(const y of await bigAll(d, 'years')){ const ks = await bigTx(d, ['idx'], 'readonly', tx => tx.objectStore('idx').index('fy').getAllKeys(y.fy)); await bigTx(d, ['years', 'idx'], 'readwrite', tx => { tx.objectStore('years').delete(y.fy); ks.forEach(k => tx.objectStore('idx').delete(k)); }); } window._fyP = fyPlan('2026-03-31'); };
    window.fillP = (sup, bill, q) => { try{ LIST.purch = false; }catch(e){} showTab('purch'); purchDraft = Object.assign(blankPurch(), { supplier:sup, date:'2026-04-21', bill, lines:[{ iid:'I1', q:q || 3, r:90, gst:0 }] }); };
    window.heldN = () => Object.keys(localStorage).filter(k => /^be-fyheld-/.test(k) && localStorage.getItem(k)).length;
    window.st1 = d => (d.items.find(i => i.id === 'I1') || {}).stock;
    window.due = (d, name) => { const s = d.suppliers.find(x => x.name === name); if(!s) return null; return r2p(d.purchases.filter(p => p.sid === s.id).reduce((a, p) => a + pAmt(p), 0) - d.payments.filter(p => p.ty === 's' && p.pid === s.id).reduce((a, p) => a + p.amt, 0)); };
    window.rows = (d, bill) => d.purchases.filter(p => p.bill === bill).length;
    window.reopened = () => window._al.filter(m => /फिर खुला है/.test(m));
    if(window._al0){ window._al = window._al0.concat(window._al || []); window._al0 = null; }
    window.b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    window.imp7 = async (s, type, ph) => { closePreview(); await sleep(150); openPdfImport(); await sleep(250); document.getElementById('pdfEntryType').value = type; pdfTypeChanged(1); document.getElementById('pdfFillMode').value = 'item';
      const c = document.getElementById('pdfPlaceholders'); window._phShown = !!(c && c.offsetParent !== null); if(c && ph) c.checked = true;
      const dt = new DataTransfer(); dt.items.add(new File([b64(s)], 't.pdf', { type:'application/pdf' })); document.getElementById('pdfFileInput').files = dt.files; await handlePdfFile(document.getElementById('pdfFileInput')); return window._pdfBills || []; };
    window.pdfShop = () => { db = normalize({ settings:{ name:'MY DEMO SHOP', st:'08', gstin:'08AAAAA1111A1Z5', lang:'hi', gst:true } }); purchDraft = blankPurch(); cur = blankInv(); };
    0`;
  const url = v => 'http://127.0.0.1:' + (process.env.PORT || 8771) + '/app/index.html';
  /* messages shown while the page starts, before the test helpers are in, are kept too */
  const EARLY = 'window._al0 = []; window.alert = m => { window._al0.push(String(m)); };';
  const go = async (W, v) => { if(!W._early){ W._early = 1; await W.send('Page.addScriptToEvaluateOnNewDocument', { source:EARLY }); } await W.go(url(v)); await T.wait(2500); await W.ev(LIB); await W.ev(SHOP); await W.ev(H); };
  const inj = async W => { await W.ev(LIB); await W.ev(SHOP); await W.ev(H); };
  const ev = async (W, code, to) => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n"+R7.join("\\n")),' + (to || 120000) + '))])'); console.log(r); const lg = W.log.splice(0); if(lg.length) console.log('LOG ' + lg.slice(0, 6).join('\n')); return r; };
  /* both forms saved once: purchases, stock and supplier dues */
  const saveBoth = String.raw`const S = await stored(); ok('A-77 saved once', rows(S, 'A-77') === 1, rows(S, 'A-77')); ok('B-88 saved once', rows(S, 'B-88') === 1, rows(S, 'B-88'));
    ok('stock went up once for each form (+3 +4)', st1(S) === window._s0 + 7, [window._s0, st1(S)]); ok('supplier dues once: A ₹270, B ₹360', due(S, 'Arun Demo Traders') === 270 && due(S, 'Bharat Demo Agency') === 360, [due(S, 'Arun Demo Traders'), due(S, 'Bharat Demo Agency')]); ok('no form left waiting', heldN() === 0, heldN());`;
  try {
    /* one window, two forms (the phone opens a shop in one window only): purchase A-77 and a sale bill */
    for(const v of (PART === 'all' || PART === '1' || PART === '1p') ? ['app'] : []) for(const mode of ['closed', 'failed', 'shut']){
      console.log('== ' + v + ': 1p-' + mode + '. one window holds purchase A-77 and a sale form; the close ' + (mode === 'closed' ? 'succeeds' : mode === 'failed' ? 'fails at the last write' : 'is cut off: app shut and opened again'));
      await go(A, v); await ev(A, String.raw`await bigInit(); await fresh(); window._s0 = st1(db); await xput('s0', window._s0); const bp = bigPut, wb = writeBook; let calls = 0;
        bigPut = async (g, s, n, d) => { if(s === 'y'){ if('${mode}' === 'shut') return new Promise(() => {}); await sleep(3000); } return bp(g, s, n, d); };
        if('${mode}' === 'failed') writeBook = async x => { calls++; if(FY_WRITING && calls === 1) return false; return wb(x); };
        window._fyP = fyPlan('2026-03-31'); window._al = []; window._closing = fyCloseDo().finally(() => { bigPut = bp; writeBook = wb; }); await sleep(500);
        fillP('Arun Demo Traders', 'A-77', 3); await savePurch(); purchDraft = blankPurch();
        showTab('new'); const c = db.customers.find(x => x.id === 'C2'); editingNo = null; cur = Object.assign(blankInv(), { cid:c.id, cn:c.name, cgroup:'Sundry Debtors', cd:'2026-04-20', lines:[{ iid:'I1', n:'LED Bulb 9W', unit:'pcs', q:2, r:120, gst:0 }] }); await saveInv(); cur = blankInv(); showTab('home');
        ok('both forms refused while closing and both kept', !db.purchases.some(p => p.bill === 'A-77') && !db.invoices.some(v => v.cd === '2026-04-20') && heldN() === 2, heldN()); 0`);
      if(mode === 'shut'){ await A.go('about:blank'); await T.wait(2000); await go(A, v); await ev(A, String.raw`R7.length = 0; await sleep(16000);`, 60000); }
      else await ev(A, String.raw`R7.length = 0; await window._closing; await sleep(900);`);
      await ev(A, String.raw`R7.length = 0; window._s0 = await xget('s0'); ok('${mode}: the year is ' + ('${mode}' === 'closed' ? 'closed' : 'not closed'), ((db.settings.fyClosed || []).length === 1) === ('${mode}' === 'closed'));
        const k1 = tab; ok('one held form is open again', (tab === 'purch' && purchDraft.bill === 'A-77' || tab === 'new' && cur.cd === '2026-04-20') && reopened().length === 1, [tab, purchDraft.bill, cur.cd, reopened()]);
        window._al = []; if(k1 === 'purch') await savePurch(); else await saveInv(); await sleep(1200);
        ok('after saving it, the other form opens', (k1 === 'purch' ? tab === 'new' && cur.cd === '2026-04-20' : tab === 'purch' && purchDraft.bill === 'A-77') && reopened().length === 1, [tab, purchDraft.bill, cur.cd, reopened()]);
        window._al = []; if(k1 === 'purch') await saveInv(); else await savePurch(); await sleep(600); const S = await stored();
        ok('purchase A-77 once, sale once', rows(S, 'A-77') === 1 && S.invoices.filter(v => v.cd === '2026-04-20' && v.cn === 'Shyam Stores').length === 1, [rows(S, 'A-77'), S.invoices.filter(v => v.cd === '2026-04-20').length]);
        ok('stock once (+3 −2), supplier due once ₹270', st1(S) === window._s0 + 1 && due(S, 'Arun Demo Traders') === 270, [window._s0, st1(S), due(S, 'Arun Demo Traders')]); ok('no form left waiting', heldN() === 0, heldN());`, 60000);
      await go(A, v); await ev(A, String.raw`R7.length = 0; await sleep(13000); const S = await stored(); ok('opened again: nothing comes back, still once each', !reopened().length && rows(S, 'A-77') === 1 && S.invoices.filter(v => v.cd === '2026-04-20').length === 1, [reopened(), rows(S, 'A-77')]);`, 60000);
    }
    for(const v of (PART === 'all' || PART === '1') ? ['app'] : []){
      console.log('== ' + v + ': 1a. two windows hold A-77 and B-88, the year closes');
      await go(A, v); await ev(A, String.raw`await bigInit(); await fresh(); window._s0 = st1(db); await xput('s0', window._s0); ok('A ready', true);`);
      await go(B, v); await ev(B, String.raw`window._s0 = await xget('s0'); ok('B open', db.invoices.length === 2);`);
      await A.ev(String.raw`const bp = bigPut; bigPut = async (g, s, n, d) => { if(s === 'y') await sleep(4000); return bp(g, s, n, d); }; window._fyP = fyPlan('2026-03-31'); window._al = []; R7.length = 0; window._closing = fyCloseDo().finally(() => { bigPut = bp; }); 0`);
      await T.wait(900);
      await ev(A, String.raw`R7.length = 0; fillP('Arun Demo Traders', 'A-77', 3); await savePurch(); ok('A: A-77 refused while closing', !db.purchases.some(p => p.bill === 'A-77') && window._al.some(m => /साल बंद हो रहा है/.test(m)));`);
      await ev(B, String.raw`R7.length = 0; fillP('Bharat Demo Agency', 'B-88', 4); window._al = []; await savePurch(); ok('B: B-88 refused (other window closing)', !db.purchases.some(p => p.bill === 'B-88') && window._al.some(m => /दूसरी खिड़की/.test(m))); ok('two forms are kept', heldN() === 2, heldN());`);
      await ev(A, String.raw`R7.length = 0; await window._closing; ok('A: year closed', window._al.some(m => /✅/.test(m))); await sleep(600);
        ok('A: its own form A-77 is open again', tab === 'purch' && purchDraft.bill === 'A-77' && reopened().length === 1 && /A-77/.test(reopened()[0]), [tab, purchDraft.bill, reopened()]);`);
      await T.wait(4500); await inj(B);
      await ev(B, String.raw`R7.length = 0; await sleep(3500); ok('B: opened again on the new book with its form B-88', tab === 'purch' && purchDraft.bill === 'B-88' && (db.settings.fyClosed || []).length === 1, [tab, purchDraft.bill]);
        window._al = []; await savePurch(); ok('B: saved', db.purchases.some(p => p.bill === 'B-88'));`);
      await ev(A, String.raw`R7.length = 0; db = await bookStoredNow().then(normalize); window._al = []; await savePurch(); await sleep(300);` + saveBoth + String.raw`
        purchDraft = Object.assign(blankPurch(), { supplier:'Arun Demo Traders', date:'2026-04-21', bill:'A-77', lines:[{ iid:'I1', q:3, r:90, gst:0 }] }); const sp = savePurch(); await sleep(1500); const wb = document.querySelector('.warnOv'), warn = (wb ? wb.innerText : '') + ' ' + window._al.join(' '); /* the same supplier bill is now stopped with a message, no Yes / No window */ if(wb) wb.querySelector('[data-no]').click(); await sp; await sleep(300);
        const S2 = await stored(); ok('typing A-77 again by hand: warned that this supplier bill is already there, not entered twice', rows(S2, 'A-77') === 1 && /A-77/.test(warn) && /पहले से/.test(warn), [rows(S2, 'A-77'), warn.slice(0, 120)]);`);
      await go(A, v); await ev(A, String.raw`await sleep(13000); ok('opened again: nothing comes back a second time', !reopened().length && heldN() === 0, [reopened(), heldN()]);`, 60000);

      console.log('== ' + v + ': 1b. two windows hold A-77 and B-88, the last write of the close fails');
      await go(A, v); await ev(A, String.raw`await bigInit(); await fresh(); window._s0 = st1(db); await xput('s0', window._s0); ok('A ready', true);`);
      await go(B, v); await ev(B, String.raw`window._s0 = await xget('s0'); ok('B open', true);`);
      await A.ev(String.raw`const wb = writeBook, bp = bigPut; let calls = 0; bigPut = async (g, s, n, d) => { if(s === 'y') await sleep(4000); return bp(g, s, n, d); }; writeBook = async x => { calls++; if(FY_WRITING && calls === 1) return false; return wb(x); };
        window._fyP = fyPlan('2026-03-31'); window._al = []; R7.length = 0; window._closing = fyCloseDo().finally(() => { bigPut = bp; writeBook = wb; }); 0`);
      await T.wait(900);
      await ev(A, String.raw`R7.length = 0; fillP('Arun Demo Traders', 'A-77', 3); await savePurch(); ok('A: A-77 refused while closing', !db.purchases.some(p => p.bill === 'A-77'));`);
      await ev(B, String.raw`R7.length = 0; fillP('Bharat Demo Agency', 'B-88', 4); window._al = []; await savePurch(); ok('B: B-88 refused', !db.purchases.some(p => p.bill === 'B-88')); ok('two forms are kept', heldN() === 2, heldN());`);
      await ev(A, String.raw`R7.length = 0; await window._closing; await sleep(600); ok('A: year not closed, books as before', !(db.settings.fyClosed || []).length && window._al.some(m => /साल बंद नहीं हुआ/.test(m)));
        ok('A: A-77 open again', tab === 'purch' && purchDraft.bill === 'A-77' && reopened().length === 1, [tab, purchDraft.bill, reopened()]); window._al = []; await savePurch();`);
      await ev(B, String.raw`R7.length = 0; await sleep(2500); ok('B: B-88 open again', tab === 'purch' && purchDraft.bill === 'B-88' && reopened().length === 1, [tab, purchDraft.bill, reopened()]); window._al = []; await savePurch(); await sleep(500);`);
      await ev(A, String.raw`R7.length = 0; await sleep(800); db = normalize(await bookStoredNow());` + saveBoth);

      console.log('== ' + v + ': 1c. two windows hold A-77 and B-88, both are shut during the close, the app is opened again');
      await go(A, v); await ev(A, String.raw`await bigInit(); await fresh(); window._s0 = st1(db); await xput('s0', window._s0); ok('A ready', true);`);
      await go(B, v); await ev(B, String.raw`ok('B open', true);`);
      await A.ev(String.raw`const bp = bigPut; bigPut = async (g, s, n, d) => { if(s === 'y') return new Promise(() => {}); return bp(g, s, n, d); }; window._fyP = fyPlan('2026-03-31'); window._al = []; R7.length = 0; fyCloseDo(); 0`);
      await T.wait(900);
      await ev(A, String.raw`R7.length = 0; fillP('Arun Demo Traders', 'A-77', 3); await savePurch(); ok('A: A-77 refused', !db.purchases.some(p => p.bill === 'A-77'));`);
      await ev(B, String.raw`R7.length = 0; fillP('Bharat Demo Agency', 'B-88', 4); window._al = []; await savePurch(); ok('B: B-88 refused', !db.purchases.some(p => p.bill === 'B-88')); ok('two forms are kept', heldN() === 2, heldN());`);
      await A.go('about:blank'); await B.go('about:blank'); await T.wait(2000);
      await go(A, v); await ev(A, String.raw`R7.length = 0; window._s0 = await xget('s0'); await sleep(16000); const first = purchDraft.bill; ok('opened again: one held form is open', tab === 'purch' && ['A-77', 'B-88'].includes(first) && reopened().length === 1, [tab, first, reopened()]);
        ok('no half-closed year', !(await bigAll(await bigDb(), 'years')).some(y => y.pending) && !(db.settings.fyClosed || []).length);
        window._al = []; await savePurch(); await sleep(900); const second = purchDraft.bill; ok('after saving it, the other held form opens', tab === 'purch' && ['A-77', 'B-88'].includes(second) && second !== first && reopened().length === 1, [second, reopened()]);
        window._al = []; await savePurch(); await sleep(900);` + saveBoth, 90000);
      await go(B, v); await ev(B, String.raw`R7.length = 0; await sleep(13000); ok('the second window opened later: nothing comes back twice', !reopened().length && heldN() === 0, [reopened(), heldN()]); const S = await stored(); ok('still once each', rows(S, 'A-77') === 1 && rows(S, 'B-88') === 1);`, 60000);
    }
    for(const v of (PART === 'all' || PART === '2') ? ['app'] : []){
      console.log('== ' + v + ': 2. purchase PDF with far bill numbers 7, 480, 1650 and one bill without a number');
      await go(A, v); await ev(A, String.raw`pdfShop(); const b = await imp7(${JSON.stringify(B64('r7_far'))}, 'purch', true);
        ok('the empty-number choice is not shown for purchases', !window._phShown);
        ok('no ₹0 empty bills made', !b.some(x => x._ph), b.filter(x => x._ph).length); ok('four bills read: 7, 480, 1650 and one without number', b.length === 4, b.map(x => x.no));
        const nn = b.find(x => !x.no); ok('the bill without a number stays in review', nn && !nn._on, nn && [nn._on, nn._hard, nn._soft]);
        const n = (document.getElementById('pdfSaveBtn') || document.getElementById('pdfTickN') || {}).innerText || ''; window._al = []; window._cf = [];
        const cf = window.confirm; let asked = ''; window.confirm = m => { asked = String(m); return true; }; await pdfSaveBills(); window.confirm = cf;
        ok('save asks for 3 bills, not hundreds', /^3 /.test(asked) || /\b3 बिल/.test(asked), asked.slice(0, 80));
        const S = await stored(); const bills = [...new Set(S.purchases.map(p => p.bill))].sort(); ok('saved apart: 1650, 480, 7 only', JSON.stringify(bills) === '["1650","480","7"]', bills.slice(0, 8).concat(bills.length));
        ok('no ₹0 purchase', !S.purchases.some(p => !pAmt(p) && !p.ro) , S.purchases.filter(p => !pAmt(p)).length); ok('each bill its own purchase number', new Set(S.purchases.map(p => p.pno)).size === 3);
        ok('the bill without a number is still in review', (window._pdfBills || []).some(x => !x.no), (window._pdfBills || []).map(x => x.no));
        /* even if the old choice were set, count and save add no empty bill */
        pdfShop(); const b2 = await imp7(${JSON.stringify(B64('r7_far'))}, 'purch', false); b2.forEach(x => { if(x.no) x._on = true; }); const c = document.getElementById('pdfPlaceholders'); if(c) c.checked = true; b2.push(Object.assign(JSON.parse(JSON.stringify(b2[0])), { no:'8', _ph:true, _on:false, lines:[] }));
        window.confirm = m => { asked = String(m); return true; }; await pdfSaveBills(); window.confirm = cf; const S2 = await stored(); ok('a stray empty bill is not counted or saved', !S2.purchases.some(p => p.bill === '8') && /^3 /.test(asked), [asked.slice(0, 40), S2.purchases.filter(p => p.bill === '8').length]);`);
    }
    for(const v of (PART === 'all' || PART === '3') ? ['app'] : []){
      console.log('== ' + v + ': 3a. printed total tax ₹0');
      await go(A, v); await ev(A, String.raw`pdfShop(); let b = await imp7(${JSON.stringify(B64('r7_tax0a'))}, 'purch'); ok('total tax 0.00 printed, ₹18 worked out, total agrees: review', b.length === 1 && !b[0]._on && b[0]._soft.concat(b[0]._hard).some(m => /कर|GST|tax/i.test(m)), b.map(x => [x.no, x._on, x._hard, x._soft]));
        pdfShop(); b = await imp7(${JSON.stringify(B64('r7_tax0b'))}, 'purch'); ok('total tax 0.00 printed, total without tax: review', b.length === 1 && !b[0]._on, b.map(x => [x.no, x._on, x._hard, x._soft]));
        pdfShop(); b = await imp7(${JSON.stringify(B64('r7_tax0ok'))}, 'purch'); ok('real 0% bill with total tax 0.00: accepted', b.length === 1 && b[0]._on, b.map(x => [x.no, x._on, x._hard, x._soft]));`);
      console.log('== ' + v + ': 3b. the stored copy must hold bill 77 of the right supplier');
      await go(A, v); await ev(A, String.raw`pdfShop(); let b = await imp7(${JSON.stringify(B64('p_two_on_page'))}, 'purch'); b.forEach((x, i) => x._on = i === 0); const cf = window.confirm; window.confirm = () => true; await pdfSaveBills(); let S = await stored(); const sa = S.purchases[0].sid; ok('supplier A bill 77 saved', S.purchases.length && S.purchases.every(p => p.bill === '77' && p.sid === sa));
        b = await imp7(${JSON.stringify(B64('p_two_on_page'))}, 'purch'); const i = b.findIndex(x => x._on); ok('supplier B bill 77 ticked', i >= 0 && b.filter(x => x._on).length === 1, b.map(x => [x.no, x._on, (x._sup || {}).name]));
        const bs = bookStoredNow; bookStoredNow = async () => { const s = await bs(); if(s && s.purchases) s.purchases.forEach(p => { if(p.bill === '77' && p.sid !== sa){ const a = db.suppliers.find(z => z.id === sa); p.sid = sa; p.supplier = a.name; } }); return s; };
        window._al = []; await pdfSaveBills(); bookStoredNow = bs; S = await stored(); const nB = S.purchases.filter(p => p.sid !== sa).length;
        ok('stored copy shows only supplier A\'s bill 77: B is not taken as saved, stays in review', !db.purchases.some(p => p.sid !== sa) && (window._pdfBills || []).some(x => x.no === '77' && x._wfail) && window._al.some(m => /⚠️/.test(m)), [db.purchases.filter(p => p.sid !== sa).length, (window._pdfBills || []).map(x => [x.no, x._wfail]), window._al.slice(-1)]);
        window._al = []; await pdfSaveBills(); window.confirm = cf; S = await stored(); ok('saved again: supplier B bill 77 once', S.purchases.filter(p => p.sid !== sa && p.bill === '77').length >= 1 && new Set(S.purchases.filter(p => p.sid !== sa).map(p => p.pno)).size === 1 && !(window._pdfBills || []).some(x => x.no === '77'), S.purchases.map(p => [p.bill, p.sid, p.pno]));`);
      console.log('== ' + v + ': 3c. storage fails, then save again');
      await go(A, v); await ev(A, String.raw`pdfShop(); let b = await imp7(${JSON.stringify(B64('r7_far'))}, 'purch'); const cf = window.confirm; window.confirm = () => true; window._al = [];
        /* the device storage is full: quick storage refuses the book and the large store fails */
        const ls = Storage.prototype.setItem, io = idbOp; Storage.prototype.setItem = function(k, v){ if(k === DB_KEY) throw new Error('full'); return ls.call(this, k, v); }; idbOp = (m, f) => m === 'readwrite' ? Promise.reject(new Error('full')) : io(m, f);
        const n0 = JSON.stringify([db.purchases.length, db.items.map(i => i.stock)]); await pdfSaveBills(); Storage.prototype.setItem = ls; idbOp = io; saveWarned = false;
        ok('storage failed: nothing entered, told, bills in review', JSON.stringify([db.purchases.length, db.items.map(i => i.stock)]) === n0 && window._al.some(m => /⚠️/.test(m)) && (window._pdfBills || []).filter(x => x._on).length === 3, [db.purchases.length, window._al.slice(-1)]);
        await pdfSaveBills(); window.confirm = cf; const S = await stored(), sup = S.suppliers.find(s => s.id !== 'CASH');
        ok('saved again: three bills once', ['7', '480', '1650'].every(k => new Set(S.purchases.filter(p => p.bill === k).map(p => p.pno)).size === 1) && new Set(S.purchases.map(p => p.pno)).size === 3, S.purchases.map(p => p.bill + ' ' + p.pno));
        const st = n => (S.items.find(i => i.name === n) || {}).stock; ok('stock once: LED 14, fan 2', st('LED Bulb 9W') === 14 && st('Ceiling Fan 48 inch') === 2, S.items.map(i => i.name + ' ' + i.stock));
        ok('supplier due once: ₹4,248', due(S, sup.name) === 4248, due(S, sup.name));`);
    }
  } finally { await T.close(); } process.exit(); })();
