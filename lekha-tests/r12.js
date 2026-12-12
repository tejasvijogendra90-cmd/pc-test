// BROWSER=<path> PORT=<n> [OLD=<folder of the earlier version>] [NAMES=<text file, one word per line>] node lekha-tests/r12.js : own words on every screen; sharing, support email, folder backup message, old backup, offline update, print. Invented data only.
// NAMES is a list kept outside the repository; a word from it must not be seen on any screen. Parts that need OLD or NAMES are marked SKIP when these are not given.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js'), http = require('http'), fs = require('fs'), path = require('path');
const OLD = process.env.OLD, NAMES = process.env.NAMES ? fs.readFileSync(process.env.NAMES, 'utf8').split(/\r?\n/).map(x => x.trim().toLowerCase()).filter(Boolean) : null;
const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.json':'application/json', '.png':'image/png', '.pdf':'application/pdf' };
const H = String.raw`
  window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = () => true; window.prompt = () => 'invented-pass-1'; window._open = []; window.open = u => { _open.push(String(u)); return null; }; window._toasts = []; window.toast = m => { _toasts.push(String(m)); };
  window.warnAsk = async () => true;
  window.wordShop = lang => normalize({ settings:{ name:'Word Test Shop', st:'08', lang, next:3, gstin:'08AAAAA1111A1Z5', ro:true }, customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301' }, { id:'C2', name:'Gita Store' }], suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401' }],
    items:[{ id:'I1', name:'Steel Almirah', unit:'pcs', sale:7900, buy:6000, stock:500, openingCost:6000, gst:5 }],
    invoices:[{ no:'INV-0001', date:'2026-12-01', cid:'C1', cn:'Mohan Kirana', cp:'9000000301', lines:[{ iid:'I1', n:'Steel Almirah', unit:'pcs', hsn:'9403', q:59, r:7902.75, gst:5 }] }, { no:'INV-0002', date:'2026-12-02', cid:'C2', cn:'Gita Store', cp:'', lines:[{ iid:'I1', n:'Steel Almirah', unit:'pcs', hsn:'9403', q:2, r:7900, gst:5 }] }].map(i => Object.assign(blankInv(), i, { ro:true })).map(i => { i.total = totals(i).total; return i; }),
    payments:[{ id:'R1', ty:'c', pid:'C1', amt:1000, date:'2026-12-03', mode:'Cash', rno:'RCPT-0001' }] });
  window.seen = () => { const a = [document.body.innerText]; document.querySelectorAll('[title],[placeholder],[aria-label],[alt]').forEach(e => ['title', 'placeholder', 'aria-label', 'alt'].forEach(k => { if(e.getAttribute(k)) a.push(e.getAttribute(k)); })); document.querySelectorAll('details:not([open]),.setBody,[hidden]').forEach(e => a.push(e.textContent)); document.querySelectorAll('option,button,label').forEach(e => a.push(e.textContent)); return a.join('\n'); };
  0`;
/* a Latin word only as a whole word, so Margin or Description is not taken */
const find = (txt, n) => { const l = txt.toLowerCase(); let i = -1; while((i = l.indexOf(n, i + 1)) >= 0) if(!/[a-z]/.test(n) || !(/[a-z0-9]/.test(l[i - 1] || '') || /[a-z0-9]/.test(l[i + n.length] || ''))) return i; return -1; };
(async () => {
  const T = await two(2), [W, W2] = T.W, PORT = +(process.env.PORT || 8793), url = 'http://127.0.0.1:' + PORT + '/app/index.html'; let bad = 0;
  const say = (n, c, x) => { if(!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || x === undefined ? '' : ' :: ' + JSON.stringify(x).slice(0, 700))); };
  const on = X => async code => { const r = await X.ev('await (async()=>{ ' + code + ' })()'); if(typeof r === 'string' && r.startsWith('ERR')) throw Error(r); return r; }, ev = on(W);
  const open = async (X = W, u = url) => { await X.go(u); await T.wait(2500); await X.ev(LIB); await X.ev(H); };
  const figs = `const i = db.invoices.find(x => x.no === 'INV-0001'), x = totals(i); return JSON.stringify([r2p(x.rows.reduce((a, r) => a + r.pre, 0)), r2p(x.cgst), r2p(x.sgst), r2p(x.round), r2p(x.total)])`, WANT = '[466262.25,11656.56,11656.56,-0.37,489575]';
  const bills = {};
  for(const lang of ['hi', 'en']){
    const P = '[' + lang + '] '; await open(); await ev(`db = wordShop('${lang}'); await writeBook(db); return 1;`); await open();
    /* 1. the words on every screen and window */
    if(NAMES){
      const all = JSON.parse(await ev(`const out = {}, tabs = Object.keys(MI).filter(k => k[0] !== '@');
        for(const k of tabs){ try{ closePreview(); showTab(k); await sleep(60); out['tab ' + k] = seen(); if(typeof LIST === 'object' && k in LIST){ LIST[k] = !LIST[k]; showTab(k); await sleep(40); out['list ' + k] = seen(); LIST[k] = !LIST[k]; } }catch(e){ out['ERR ' + k] = ''; } }
        for(const f of ['openFavWin', 'fyOpen', 'bkOpen', 'bkRestoreOpen', 'dbOpen', 'openCompany', 'openCustWin', 'openItemWin', 'openPdfImport', 'openPdfErrors', 'openNewYear', 'openRemindAll', 'openAcctPack', 'openGroups', 'goneOpen', 'acOpen', 'impOpen', 'pcFeed', 'mdOpen', 'calcOpen']){ if(typeof window[f] !== 'function') { out['ERR ' + f] = ''; continue; } try{ closePreview(); await window[f](); await sleep(120); out['window ' + f] = document.getElementById('modalBody').textContent + seen(); }catch(e){ out['ERR ' + f + ' ' + e.message] = ''; } } closePreview(); return JSON.stringify(out);`));
      const keys = Object.keys(all), hit = []; keys.forEach(k => NAMES.forEach(n => { const i = find(all[k], n); if(i >= 0) hit.push(k + ': ' + all[k].slice(Math.max(0, i - 25), i + 30).replace(/\s+/g, ' ')); }));
      if(process.env.SAVE) fs.writeFileSync(path.join(process.env.SAVE, 'screens-' + lang + '.json'), JSON.stringify(all, null, 1));
      say(P + 'none of the ' + NAMES.length + ' listed names is seen on ' + keys.filter(k => !k.startsWith('ERR')).length + ' screens, lists and windows', keys.filter(k => !k.startsWith('ERR')).length > 60 && !hit.length, hit.slice(0, 12)); const er = keys.filter(k => k.startsWith('ERR')); if(er.length) console.log('NOTE not opened: ' + er.join(', '));
    } else console.log('SKIP ' + P + 'names on the screens (NAMES not given)');
    /* 2. sharing */
    const sh = JSON.parse(await ev(`const i = db.invoices, r = {}; _open.length = 0; sendMsg(i[0]); r.num = _open.pop(); sendMsg(i[1]); r.none = _open.pop(); remindMsg('C1'); r.rem = _open.pop(); let got = null; Object.defineProperty(navigator, 'share', { configurable:true, value:async x => { got = x; } }); shareInv(i[0]); r.share = got; r.n = _open.length; Object.defineProperty(navigator, 'share', { configurable:true, value:undefined }); shareInv(i[0]); r.back = _open.pop(); r.txt = shareText(i[0]); return JSON.stringify(r);`));
    const q = u => { const x = new URL(u); return [x.protocol, x.pathname, x.searchParams.get('text')]; };
    say(P + 'message button: https link with 91 + the 10-digit number and the whole bill text', q(sh.num)[0] === 'https:' && q(sh.num)[1] === '/919000000301' && q(sh.num)[2] === sh.txt && sh.txt.includes('INV-0001') && sh.txt.replace(/,/g, '').includes('489575'), sh);
    say(P + 'customer without a number: the link opens without one, same text style', q(sh.none)[1] === '/' && q(sh.none)[2].includes('INV-0002'), sh.none); say(P + 'reminder opens with the number and the balance 488575', q(sh.rem)[1] === '/919000000301' && q(sh.rem)[2].replace(/,/g, '').includes('488575'), sh.rem);
    say(P + 'share button gives the bill text to the device; where that is missing the message link opens', sh.share && sh.share.text === sh.txt && sh.n === 0 && sh.back === sh.num, sh);
    const lb = JSON.parse(await ev(`showTab('list'); await sleep(200); return JSON.stringify([t('wa'), t('share'), [...document.querySelectorAll('button')].some(b => b.textContent.trim() === t('wa'))])`)); say(P + 'the buttons say "' + lb[0] + '" and "' + lb[1] + '"', lb[0] === (lang === 'hi' ? 'संदेश भेजें' : 'Send message') && lb[2], lb);
    /* 3. support email */
    const em = JSON.parse(await ev(`const hit = s => { const a = [...document.querySelectorAll('a[href^="mailto:"]')]; return a.map(x => { let stopped = null; const f = e => { stopped = e.defaultPrevented; e.preventDefault(); }; window.addEventListener('click', f, { once:true }); x.click(); return [x.getAttribute('href').split('?')[0], x.textContent.trim().replace(/\\s+/g, ' '), stopped]; }); }; showTab('help'); await sleep(200); const a = hit(); showTab('settings'); await sleep(300); const b = hit(); return JSON.stringify([a, b])`));
    say(P + 'support email: Help card and Settings line open the address on a press ("' + (em[0][0] || [])[1] + '", "' + (em[1].slice(-1)[0] || [])[1] + '")', em.every(x => x.length && x.every(y => /^mailto:[^@]+@[^@]+$/.test(y[0]) && y[2] === false && !y[1].includes('@'))), em);
    /* 4. folder backup not possible */
    const fb = JSON.parse(await ev(`const o = window.showDirectoryPicker; window.showDirectoryPicker = undefined; _al.length = 0; await pickBackupFolder(); window.showDirectoryPicker = o; const m = _al.join('|'); let dl = ''; const c = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function(){ dl = this.download; }; await exportData(); HTMLAnchorElement.prototype.click = c; return JSON.stringify([m, dl])`));
    say(P + 'folder backup not possible: "' + fb[0] + '" and the file download works (' + fb[1] + ')', fb[0] === (lang === 'hi' ? 'फ़ोल्डर बैकअप समर्थित नहीं है। फ़ाइल डाउनलोड करें।' : 'Folder backup is not supported. Download the file.') && /\.json$/.test(fb[1]), fb);
    /* 5. the sample bill: figures and the printed page */
    say(P + 'sample bill: taxable 466262.25, CGST 11656.56, SGST 11656.56, round off −0.37, total 489575.00', (await ev(figs)) === WANT, await ev(figs));
    bills[lang] = await ev(`return invoiceHTML(db.invoices[0])`);
    await W2.go(url.replace('index.html', 'manifest.json')); await W2.ev(`document.open(); document.write(${JSON.stringify(bills[lang])}); document.close(); 1`); await T.wait(700);
    const pdf = (await W2.send('Page.printToPDF', { printBackground:true })).result.data, pt = (await ev(`const lib = await loadPdfJs(), b = atob(${JSON.stringify(pdf)}), u = new Uint8Array(b.length); for(let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); const d = await lib.getDocument({ data:u }).promise; let s = ''; for(let p = 1; p <= d.numPages; p++) s += (await (await d.getPage(p)).getTextContent()).items.map(x => x.str).join(' '); return s;`));
    say(P + 'the bill printed to PDF reads the same figures' + (NAMES ? ' and none of the names' : ''), ['466262.25', '11656.56', '0.37', '489575.00'].every(s => pt.replace(/[,\s₹]/g, '').includes(s)) && !(NAMES || []).some(n => find(pt, n) >= 0), pt.slice(0, 400));
    if(process.env.SAVE) fs.writeFileSync(path.join(process.env.SAVE, 'bill-' + lang + '.pdf'), Buffer.from(pdf, 'base64'));
    /* 6. Help buttons reach their chapter in the new guide */
    const gd = JSON.parse(await ev(`const out = []; for(let i = 0; i < HELP_GO.length; i++){ GD = null; helpGo(i); let k = 0; while(k++ < 80 && !(GD && GD.want)) await sleep(100); out.push([HELP_GO[i][1], GD && GD.want || 0]); } closePreview(); return JSON.stringify(out);`)); say(P + 'all ' + gd.length + ' Help buttons open their own page of the guide', gd.length > 8 && gd.every(x => x[1] > 1), gd);
  }
  /* 7. from the earlier version: its backups, its saved shop, and the update while offline */
  if(OLD){
    let root = OLD, P2 = PORT + 1, srv; const start = () => new Promise(r => { srv = http.createServer((a, b) => { const f = path.join(root, decodeURIComponent(a.url.split('?')[0]).replace(/^\/app\//, '') || 'index.html'); if(a.url.includes('..') || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ b.writeHead(404); return b.end(); } b.writeHead(200, { 'Content-Type':TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control':'no-store' }); fs.createReadStream(f).pipe(b); }); srv.listen(P2, '127.0.0.1', r); });
    await start(); const u2 = 'http://127.0.0.1:' + P2 + '/app/index.html', e2 = on(W2), fpr = `return bookFp(db)`;
    await open(W2, u2); await e2(`db = wordShop('hi'); await writeBook(db); localStorage.setItem('r12_keep', 'yes'); return 1;`); await open(W2, u2);
    const f0 = await e2(fpr), vOld = await e2(`return PC_VER`), hOld = {}; for(const l of ['hi', 'en']) hOld[l] = await e2(`db.settings.lang = '${l}'; const h = invoiceHTML(db.invoices[0]); db.settings.lang = 'hi'; return h;`);
    const js = await e2(`return await encryptBackup(JSON.stringify(db), 'invented-pass-1')`), bf = JSON.parse(await e2(`await mkBackup('', 'invented-pass-1', true); const f = window._bkFile, u = new Uint8Array(await f.arrayBuffer()); let s = ''; u.forEach(x => s += String.fromCharCode(x)); closePreview(); return JSON.stringify([f.name, btoa(s)])`));
    say('bill page of the earlier version and of this one are the same, letter by letter (Hindi and English)', hOld.hi === bills.hi && hOld.en === bills.en, [hOld.hi.length, bills.hi.length, hOld.en.length, bills.en.length]);
    for(let i = 0; i < 60; i++){ if(await e2(`return (await caches.keys()).length && !!navigator.serviceWorker.controller`)) break; await T.wait(250); } const c0 = await e2(`return JSON.stringify(await caches.keys())`);
    root = path.join(__dirname, '..'); await open(W2, u2); for(let i = 0; i < 80; i++){ if(await e2(`const c = typeof verCtl === 'function' ? await verCtl() : null; return !!(c && c.cur === PC_VER && await verRel(PC_VER)) && !(await caches.has(${JSON.stringify(JSON.parse(c0)[0])}))`)) break; await T.wait(250); }
    srv.close(); srv.closeAllConnections(); await T.wait(300); await open(W2, u2);
    const off = JSON.parse(await e2(`let net = true; try{ await fetch('http://127.0.0.1:${P2}/app/nothing-here-' + Date.now()); }catch(e){ net = false; } return JSON.stringify({ net, v:PC_VER, c:await caches.keys(), keep:localStorage.getItem('r12_keep'), n:db.invoices.length, g:(await (await fetch('guide-pc-hi.pdf')).arrayBuffer()).byteLength, pdf:!!(await loadPdfJs()), x:typeof XLSX })`));
    say('update from the earlier version, then no internet: this version opens (' + vOld + ' → ' + off.v + '), old copy of the app removed, guide, PDF reader and sheet file reader work', !off.net && off.v !== vOld && off.c.length === 2 && !off.c.includes(JSON.parse(c0)[0]) && off.g === fs.statSync(path.join(root, 'guide-pc-hi.pdf')).size && off.pdf && off.x === 'object', [off, c0]);
    say('the shop saved by the earlier version is complete after the update', (await e2(fpr)) === f0 && off.keep === 'yes' && (await e2(figs)) === WANT, off);
    await start(); for(const l of ['hi', 'en']){
      await open(); await ev(`db = normalize({ settings:{ lang:'${l}' } }); await writeBook(db); return 1;`); await open();
      const a = await ev(`const dt = new DataTransfer(); dt.items.add(new File([${JSON.stringify(js)}], 'billeasy-backup-20261201.json')); const x = document.createElement('input'); x.type = 'file'; x.files = dt.files; importData(x); for(let i = 0; i < 40 && db.invoices.length !== 2; i++){ await sleep(150); const b = document.querySelector('#modalBody #rsYes'); if(b && $id('modal').style.display === 'block') b.click(); } await sleep(600); return JSON.stringify([db.invoices.length, bookFp(await stored()), _al, $id('modalBody').innerText.slice(0, 200)])`);
      say('[' + l + '] backup .json of the earlier version comes back complete', JSON.parse(a)[1] === f0, a);
      await open(); await ev(`db = normalize({ settings:{ lang:'${l}' } }); await writeBook(db); return 1;`); await open();
      const b = await ev(`const s = atob(${JSON.stringify(bf[1])}), u = new Uint8Array(s.length); for(let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const r = await doRestore(new File([u], ${JSON.stringify(bf[0])}), 'invented-pass-1'); await sleep(500); return JSON.stringify([bookFp(await stored()), r])`);
      say('[' + l + '] whole-shop backup of the earlier version (' + bf[0].split('.').pop() + ') comes back complete', JSON.parse(b)[0] === f0, b); }
    srv.close(); srv.closeAllConnections();
  } else console.log('SKIP earlier version: backup, update and bill comparison (OLD not given)');
  const er = W.log.concat(W2.log).filter(x => !/Failed to fetch|ERR_/.test(x)); say('no page errors', !er.length, er.slice(0, 5)); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); await T.close(); process.exit(bad ? 1 : 0);
})();
