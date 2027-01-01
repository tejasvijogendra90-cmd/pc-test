// BROWSER=<path> PORT=<n> [BILLS=20000] node lekha-tests/r10.js : stage 2 point 13, speed of a big invented shop (measurements, not pass/fail only).
// Three financial years, BILLS bills of 5 lines, a receipt for most bills, purchases, 600 customers, 1,500 items.
// Prints: app download size, stored data size, backup file size; time to open the app, list, search, dues, trial balance, a new bill.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const fs = require('fs'), path = require('path'), two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const N = Number(process.env.BILLS || 20000), ROOT = path.join(__dirname, '..');
(async () => {
  const files = ['index.html', 'xlsx.full.min.js', 'pdf.min.js', 'pdf.worker.min.js', 'qrcode.js', 'sw.js', 'manifest.json', 'icon-192.png', 'icon-512.png'], kb = f => fs.statSync(path.join(ROOT, f)).size / 1024;
  console.log('SIZE app download (all files the app keeps offline): ' + (files.reduce((a, f) => a + kb(f), 0) / 1024).toFixed(2) + ' MB; index.html ' + (kb('index.html') / 1024).toFixed(2) + ' MB');
  const T = await two(1), [W] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8809) + '/app/index.html';
  const ev = c => W.ev('await (async()=>{ ' + c + ' })()');
  const enter = async () => { await W.ev(LIB); await W.ev("window.alert = m => {}; window.confirm = () => true; window.toast = () => {}; await (async () => { if($id('lamp').classList.contains('show')){ $id('cord').click(); await sleep(700); await pcEnter(); await sleep(800); } })()"); };
  await W.go(url); await T.wait(2500); await enter();
  const mk = await ev(`
    const t0 = performance.now(), C = [], I = [], inv = [], pay = [], pur = [], fy = ['2024-04-01', '2025-04-01', '2026-04-01'];
    for(let i = 0; i < 600; i++) C.push({ id:'C' + i, name:'Customer ' + i + (i % 7 ? '' : ' Kamla'), phone:'90000' + String(10000 + i) });
    for(let i = 0; i < 1500; i++) I.push({ id:'I' + i, name:'Item ' + i, unit:'pcs', sale:100 + i % 50, buy:70 + i % 40, stock:500, openingCost:70, gst:[0, 5, 12, 18][i % 4] });
    const day = (k, n) => { const d = new Date(fy[Math.floor(k * 3 / n)] + 'T12:00:00'); d.setDate(d.getDate() + Math.floor((k % Math.ceil(n / 3)) * 360 / Math.ceil(n / 3))); return ymd(d); };
    for(let k = 0; k < ${N}; k++){ const c = C[k % 600], L = []; for(let j = 0; j < 5; j++){ const it = I[(k * 7 + j * 13) % 1500]; L.push({ iid:it.id, n:it.name, unit:'pcs', q:1 + j, r:it.sale, gst:it.gst }); }
      inv.push({ no:'INV-' + String(k + 1).padStart(6, '0'), cid:c.id, cn:c.name, cd:day(k, ${N}), lines:L, paid:false }); }
    for(let k = 0; k < ${Math.round(N / 10)}; k++){ const it = I[k % 1500]; pur.push({ id:'P' + k, pno:'PUR-' + (k + 1), bill:'S-' + k, date:day(k, ${Math.round(N / 10)}), sid:'S1', supplier:'Big Supplier', iid:it.id, n:it.name, unit:'pcs', q:50, r:it.buy, gst:it.gst }); }
    db = normalize({ settings:{ name:'Big Test Shop', st:'08', lang:'hi', next:${N + 1} }, customers:C, suppliers:[{ id:'S1', name:'Big Supplier' }], items:I, invoices:inv, purchases:pur });
    db.invoices.forEach((b, k) => { b.total = totals(b).total; if(k % 4) db.payments.push({ id:'R' + k, ty:'c', pid:b.cid, amt:b.total, date:b.cd, mode:k % 3 ? 'Cash' : 'UPI', inv:b.no, rno:'RCPT-' + (k + 1) }); });
    db.invoices.forEach(b => { b.paid = billDue(b) === 0; });
    const t1 = performance.now(); save(); await stored(); const t2 = performance.now();
    return JSON.stringify({ make:Math.round(t1 - t0), save:Math.round(t2 - t1), json:JSON.stringify(db).length, inv:db.invoices.length, pay:db.payments.length });`);
  const m = JSON.parse(mk); console.log('DATA ' + m.inv + ' bills, ' + m.pay + ' receipts; stored data ' + (m.json / 1048576).toFixed(1) + ' MB; first save ' + m.save + ' ms');
  const bk = JSON.parse(await ev(`const t0 = performance.now(), x = await encryptBackup(JSON.stringify(db), 'TestPass#123'); return JSON.stringify({ n:x.length, ms:Math.round(performance.now() - t0) });`));
  console.log('SIZE old-style backup (.json, Settings) ' + (bk.n / 1048576).toFixed(1) + ' MB (made in ' + bk.ms + ' ms)');
  const bb = JSON.parse(await ev(`window.showSaveFilePicker = undefined; const r = await mkBackup('all', 'TestPass#123', false); return JSON.stringify({ n:r.file ? r.file.size : -1, s:Math.round(r.secs * 10) / 10, m:r.msg.slice(0, 80) });`));
  console.log('SIZE backup file (.bebk, Backup screen) ' + (bb.n / 1048576).toFixed(1) + ' MB (made and read back in ' + bb.s + ' s) ' + bb.m);
  /* open the app again: time from asking for the page to the home screen with the shop loaded */
  const t0 = Date.now(); await W.go(url); let ready = 0;
  for(let i = 0; i < 600 && !ready; i++){ await new Promise(r => setTimeout(r, 100)); try{ ready = await W.ev("typeof db !== 'undefined' && db.invoices && db.invoices.length === " + N + " && !!document.querySelector('.view.active, .view.show, #homeView') ? 1 : 0"); }catch(e){} }
  console.log('TIME open the app (page asked → shop loaded): ' + (Date.now() - t0) + ' ms');
  await enter();
  const tm = await ev(`
    const t = async (f) => { const a = performance.now(); await f(); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))); return Math.round(performance.now() - a); }, o = {};
    o.home = await t(() => showTab('home')); o.list = await t(() => showTab('list')); o.outs = await t(() => showTab('outs'));
    o.search = await t(() => globalSearch('Kamla')); o.searchNo = await t(() => globalSearch('INV-000123'));
    o.tb = await t(() => trialBalance(today())); o.dues = await t(() => db.customers.forEach(c => partyBalance('c', c.id)));
    o.items = await t(() => showTab('items'));
    o.bill = await t(async () => { editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:db.customers.find(c => c.id === 'C1').name, cd:today(), lines:[{ iid:'I1', n:'Item 1', unit:'pcs', q:1, r:101, gst:5 }] }); await saveInv(); await stored(); });
    return JSON.stringify(o);`);
  console.log('TIME (ms) ' + tm);
  const ck = await ev(String.raw`
    const R = []; /* the quick way gives whole paise; the plain way can carry a tail of the computer's sums such as 0.000000000004 */ const S6 = x => JSON.stringify(x, (k, v) => typeof v === 'number' ? Math.round(v * 1e6) / 1e6 + 0 : v), eq = (a, b) => S6(a) === S6(b);
    for(const d of ['2025-03-31', '2026-03-31', today()]){ const a0 = performance.now(), f = trialBalance(d), a1 = performance.now(); IX_OFF = true; const sl = trialBalance(d); IX_OFF = false; const a2 = performance.now(); const v1 = stockValue(d); IX_OFF = true; const v0 = stockValue(d), e1 = stockEst(d) === stockEst(d); IX_OFF = false; R.push(['stock value on ' + d + ' same as the old way (' + r2p(v1) + ')', v1 === v0 && e1]); R.push(['trial balance on ' + d + ' same as the old way (' + Math.round(a1 - a0) + ' ms now, ' + Math.round(a2 - a1) + ' ms before)', eq(f, sl)]); }
    const js = JSON.stringify(db), b = await encryptBackup(js, 'TestPass#123'), o = JSON.parse(b), back = await decryptBackup(o, 'TestPass#123');
    R.push(['backup of ' + (js.length / 1048576).toFixed(1) + ' MB data: ' + (js.length > 8e6 ? 'packed (enc 2)' : 'old form (enc 1)') + ', ' + (b.length / 1048576).toFixed(1) + ' MB, opens back to the same data', o.enc === (js.length > 8e6 ? 2 : 1) && back === js]);
    let wrong = 0; try{ await decryptBackup(o, 'WrongPass#1'); }catch(e){ wrong = 1; } R.push(['wrong password on the packed backup is refused', wrong === 1]);
    const small = JSON.stringify({ settings:{ name:'Small' }, invoices:[] }), sb = JSON.parse(await encryptBackup(small, 'TestPass#123')); R.push(['small backup keeps the old form (enc 1) and opens', sb.enc === 1 && (await decryptBackup(sb, 'TestPass#123')) === small]);
    return JSON.stringify(R);`);
  JSON.parse(ck).forEach(([n, c]) => console.log((c ? 'PASS ' : 'FAIL ') + n));
  const hp = await ev(String.raw`
    const R = [], act = () => tab;
    for(const lg of ['hi', 'en']){ db.settings.lang = lg; showTab('help'); await sleep(100); const B = [...$id('helpView').querySelectorAll('#helpDaily [data-hd]')], bad = [];
      for(let i = 0; i < B.length; i++){ showTab('help'); await sleep(60); const b = $id('helpView').querySelectorAll('#helpDaily [data-hd]')[i], go = b.dataset.hd; closePreview(); b.click(); await sleep(150);
        const want = /showTab\('(\w+)'\)/.exec(go), okk = want ? act() === want[1] && $id(want[1] + 'View').innerText.length > 20 : !!document.querySelector('#modalBody #bkP1'); if(!okk) bad.push(go + ' → ' + act()); closePreview(); }
      R.push(['Help (' + lg + '): ' + B.length + ' daily tasks on one page, each Open button opens its screen', B.length === 10 && !bad.length && (lg === 'hi' ? /रोज़ के काम/ : /Daily tasks/).test($id('helpView').innerText), bad]); }
    db.settings.lang = 'hi'; return JSON.stringify(R);`);
  JSON.parse(hp).forEach(([n, c, x]) => console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + JSON.stringify(x))));
  await T.close();
})();
