// BROWSER=<path> node pr3-tests/r7new.js x : round 7, item 4 — one PDF on bill 1 of two years; the one-year backup restored in a NEW browser
// profile (nothing shared with the first one) opens the original PDF from the same bill. Invented data only.
/* a test that stops half-way is a failure, never a silent pass */
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('./two.js'), LIB = require('./lib.js'), SHOP = require('./shopB.js');
const [OLD, NEW] = ['app', 'app'], SUF = '';
const H = String.raw`
  window.fresh = async () => { db = shopB(); db.settings.fyClosed = []; await writeBook(db); const d = await bigDb(); for(const y of await bigAll(d, 'years')){ const ks = await bigTx(d, ['idx'], 'readonly', tx => tx.objectStore('idx').index('fy').getAllKeys(y.fy)); await bigTx(d, ['years', 'idx'], 'readwrite', tx => { tx.objectStore('years').delete(y.fy); ks.forEach(k => tx.objectStore('idx').delete(k)); }); } window._fyP = fyPlan('2026-03-31'); };
  window.btns = async () => { await sleep(900); return [...document.querySelectorAll('#modalBody .bigPdf')].map(b => b.title); };
  window.press = async () => { const b = [...document.querySelectorAll('#modalBody .bigPdf')][0]; if(!b) return ''; let u = ''; const wo = window.open; window.open = x => { u = x; return {}; }; b.click(); await sleep(600); window.open = wo; return u; };
  window.toB64 = async f => { const u = new Uint8Array(await f.arrayBuffer()); let s = ''; for(let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  window.fromB64 = (s, name) => new File([Uint8Array.from(atob(s), c => c.charCodeAt(0))], name);
  0`;
(async () => {
  const run = async (T, W, code, to) => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n"+R7.join("\\n")),' + (to || 120000) + '))])'); console.log(r); const lg = W.log.splice(0); if(lg.length) console.log('LOG ' + lg.slice(0, 6).join('\n')); return r; };
  const go = async (T, W, v) => { await W.go('http://127.0.0.1:' + (process.env.PORT || 8771) + '/' + v + '/index.html'); await T.wait(2500); await W.ev(LIB); await W.ev(SHOP); await W.ev(H); };
  let yearBk, allBk, sameId;
  { const T = await two(1), [A] = T.W; try {
    console.log('== first browser profile (' + OLD + '): the same PDF on bill 1 of 2025-26 and of 2026-27');
    await go(T, A, OLD); await run(T, A, String.raw`await bigInit(); await fresh(); await fyCloseDo(); db = await stored();
      const c = db.customers.find(x => x.id === 'C2'), nv = { no:'INV-1', cid:c.id, cn:c.name, cd:'2026-04-20', lines:[{ iid:'I1', n:'LED Bulb 9W', unit:'pcs', q:1, r:120, gst:0 }], paid:false }; nv.total = totals(nv).total; recordSale(nv); save(); db = await stored();
      const same = () => new File([fakePdf(1, 77)], 'same-bill-1.pdf', { type:'application/pdf' });
      await fyView('2025-26', 's', 'INV-1'); await sleep(900); await bigAttach('s', 'INV-1', same(), db.invoices.find(v => v.no === 'INV-1')); fyBack(); await sleep(300);
      const nInv = db.invoices.find(v => v.no === 'INV-1'); openPreview(nInv); await sleep(600); await bigAttach('s', 'INV-1', same(), nInv); closePreview();
      const fl = (await bigAll(await bigDb(), 'files')).filter(f => f.name === 'same-bill-1.pdf'); ok('the file is kept once', fl.length === 1, fl.length);
      ok('both links kept, each with its year', JSON.stringify(fl[0].links.filter(x => x.t === 's' && x.k === 'INV-1').map(x => x.fy).sort()) === '["2025-26","2026-27"]', fl[0].links); window._id = fl[0].id;
      await fyView('2025-26', 's', 'INV-1'); let b = await btns(), u = await press(); ok('2025-26 bill 1 opens the PDF', b.includes('same-bill-1.pdf') && /^blob:/.test(u), [b, u]); fyBack(); await sleep(300);
      openPreview(db.invoices.find(v => v.no === 'INV-1')); b = await btns(); u = await press(); ok('2026-27 bill 1 opens the PDF', b.includes('same-bill-1.pdf') && /^blob:/.test(u), [b, u]); closePreview();`);
    const r = await A.ev(String.raw`await (async () => { let st = 'y'; try{ const Y = await mkBackup('2025-26', 'year-pass-7', true); st = 'w ' + Y.msg.slice(0, 160) + ' size ' + (Y.file && Y.file.size); st = 'yb'; window._yb = await toB64(Y.file); /* read before the next backup: the app clears its old backup file when a new one starts */ st = 'w'; const W = await mkBackup('all', 'year-pass-7', false); st = 'wb'; window._wb = await toB64(W.file); window._YW = [Y, W]; }catch(e){ return 'ERR at ' + st + ': ' + e.message; } const [Y, W] = window._YW; return JSON.stringify({ y:/✅/.test(Y.msg), w:/✅/.test(W.msg), yn:Y.file.name, wn:W.file.name, yl:window._yb.length, wl:window._wb.length, id:window._id }); })()`);
    /* the backups are read back in parts: one large answer from the page does not come through */
    if(typeof r !== 'string' || r.startsWith('ERR')) throw Error('backup step: ' + JSON.stringify(r).slice(0, 300)); const o = JSON.parse(r), part = async (k, n) => { let s = ''; for(let i = 0; i < n; i += 500000) s += await A.ev('window.' + k + '.slice(' + i + ', ' + (i + 500000) + ')'); return s; }; o.yb = await part('_yb', o.yl); o.wb = await part('_wb', o.wl); if(o.yb.length !== o.yl || o.wb.length !== o.wl) throw Error('backup not read whole'); console.log((o.y ? 'PASS' : 'FAIL') + ' one-year backup 2025-26 with files made'); console.log((o.w ? 'PASS' : 'FAIL') + ' whole-shop backup without files made');
    yearBk = [o.yb, o.yn]; allBk = [o.wb, o.wn]; sameId = o.id; console.log('files: ' + o.yn + ' (' + Math.round(o.yb.length * 3 / 4 / 1024) + ' KB), ' + o.wn);
  } finally { await T.close(); } }
  { const T = await two(1), [A] = T.W; try {
    console.log('== a new browser profile (' + NEW + '): nothing from the first one; whole shop first, then the one-year backup');
    await go(T, A, NEW); await run(T, A, String.raw`ok('new profile is empty: no year, no file', !(await bigAll(await bigDb(), 'years')).length && !(await bigAll(await bigDb(), 'files')).length);
      db = shopA(); await writeBook(db); await bigInit();
      let r = await doRestore(fromB64(${JSON.stringify(allBk[0])}, ${JSON.stringify(allBk[1])}), 'year-pass-7'); ok('whole shop brought back', /✅/.test(r.go), r.go.slice(-120)); const id = ${JSON.stringify(sameId)};
      ok('the PDF is not on this profile yet', !(await bigFile('', 'f', id)));
      r = await doRestore(fromB64(${JSON.stringify(yearBk[0])}, ${JSON.stringify(yearBk[1])}), 'year-pass-7'); ok('one-year backup: full success', /✅/.test(r.go) && !/⚠️/.test(r.go), r.go.slice(-200));
      const f = await bigFile('', 'f', id); ok('the PDF is on this profile, same content', !!f && await bigSha(f) === id);
      await fyView('2025-26', 's', 'INV-1'); const b = await btns(), u = await press(); ok('2025-26 bill 1 opens the original PDF', b.includes('same-bill-1.pdf') && /^blob:/.test(u), [b, u]); fyBack();
      const rec = await bigGet(await bigDb(), 'files', id); ok('the link of bill 1 keeps its year', rec.links.some(x => x.k === 'INV-1' && x.fy === '2025-26'), rec.links);`);
    await go(T, A, NEW); await run(T, A, String.raw`await sleep(2000); await fyView('2025-26', 's', 'INV-1'); const b = await btns(), u = await press(); ok('app opened again on the new profile: bill 1 still opens the PDF', b.includes('same-bill-1.pdf') && /^blob:/.test(u), [b, u]); fyBack();`);
  } finally { await T.close(); } }
  process.exit(); })();
