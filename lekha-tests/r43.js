// BROWSER=<path> PORT=<n> node lekha-tests/r43.js : a needed update (NEWS must:1) is put on by itself, only when nothing is unfinished in any window and nothing was typed for a minute; an ordinary one is only offered; a version gone back from is not forced again; the bills stay whole. Invented data only; the licence server address is left empty in these copies.
process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'r43-')), TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.json':'application/json', '.png':'image/png', '.pdf':'application/pdf' };
const FILES = JSON.parse(fs.readFileSync(path.join(ROOT, 'release.json'))).files.map(f => f.p).concat('sw.js');
const V = ['', '2027-01-01', '2027-01-02', '2027-01-03', '2027-01-04', '2027-01-05', '2027-01-06'], MUST = { [V[2]]:1, [V[4]]:1, [V[6]]:1 };
const make = n => { const v = V[n], d = path.join(TMP, v); fs.mkdirSync(path.join(d, 'tools'), { recursive:true }); FILES.forEach(f => fs.copyFileSync(path.join(ROOT, f), path.join(d, f)));
  const news = V.slice(1, n + 1).reverse().map(x => `  { v:'${x}', show:'1.0.${+x.slice(8)}',${MUST[x] ? ' must:1,' : ''} add:[{ hi:'बदलाव ${x}', en:'Change ${x}' }], fix:[] },`).join('\n');
  let s = fs.readFileSync(path.join(d, 'index.html'), 'utf8').replace(/const PC_VER = '[^']+'/, `const PC_VER = '${v}'`).replace(/PC_SHOW = '[^']+'/, `PC_SHOW = '1.0.${+v.slice(8)}'`).replace(/const c = \{ api: '[^']*'/, "const c = { api: ''").replace('const NEWS = [', 'const NEWS = [\n' + news).replace('function toast(msg){', 'function toast(msg){ (window._toasts = window._toasts || []).push(msg);');
  if(n === 6) s = s.replace(/<script>/, '<script>throw Error("broken release");</script><script>').replace('setTimeout(verBoot, 1200)', 'throw Error("broken")');
  fs.writeFileSync(path.join(d, 'index.html'), s); execFileSync(process.execPath, [path.join(ROOT, 'tools/release.js'), d], { env:Object.assign({}, process.env, { REL_DATE:v }) }); return d; };
(async () => {
  const D = [0, make(1), make(2), make(3), make(4), make(5), make(6)], rel = n => JSON.parse(fs.readFileSync(path.join(D[n], 'release.json')));
  const T = await two(2), [W, W2] = T.W, PORT = +(process.env.PORT || 8861) + 1, url = 'http://127.0.0.1:' + PORT + '/app/'; let root = D[1], srv, bad = 0;
  await new Promise(r => { srv = http.createServer((a, b) => { const p = decodeURIComponent(a.url.split('?')[0]).replace(/^\/app\//, '') || 'index.html', f = path.join(root, p); if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ b.writeHead(404); return b.end(); } b.writeHead(200, { 'Content-Type':TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control':'no-store' }); b.end(fs.readFileSync(f)); }); srv.listen(PORT, '127.0.0.1', r); });
  const say = (n, c, x) => { if(!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || x === undefined ? '' : ' :: ' + JSON.stringify(x).slice(0, 600))); };
  const on = X => async code => { const r = await X.ev('await (async()=>{ ' + code + ' })()'); if(typeof r === 'string' && r.startsWith('ERR')) throw Error(r); return r; }, ev = on(W), ev2 = on(W2);
  const open = async (X = W) => { await X.go(url); await T.wait(2500); await X.ev(LIB); };
  const settle = async X => { for(let i = 0; i < 80; i++){ if(await X.ev(`typeof PC_VER === 'string' && typeof verCtl === 'function' && !VR.busy && verCtl().then(c => !!c && c.ok !== false && c.cur === PC_VER)`) === true) break; await T.wait(300); } await T.wait(500); await X.ev(LIB); };
  const ver = async (X = ev) => X(`return PC_VER`), toasts = async (X = ev) => X(`return (window._toasts || []).join(' | ')`);
  const count = async () => ev(`return db.invoices.length + ':' + r2p(db.invoices.reduce((a, i) => a + i.total, 0))`);
  const bill = async (n, rate) => ev(`const i = Object.assign(blankInv(), { no:'MU-${n}', cid:'C1', cn:'Mohan Kirana', lines:[{ iid:'I1', n:'Soap Box', unit:'pcs', hsn:'', q:1, r:${rate}, gst:0 }] }); i.total = totals(i).total; recordSale(i); if(!db.invoices.includes(i)) db.invoices.push(i); save(); flushSave(); await stored(); return 1;`);
  const waitVer = async (v, X = W, ms = 40000) => { const t0 = Date.now(); while(Date.now() - t0 < ms){ const r = await X.ev(`typeof PC_VER === 'string' ? PC_VER : ''`); if(r === v) return true; await T.wait(500); } return false; };
  say('the release tool writes must: the newest needed version up to this build', rel(1).must === undefined && rel(2).must === V[2] && rel(3).must === V[2] && rel(5).must === V[4], [rel(1).must, rel(2).must, rel(3).must, rel(5).must]);

  await open(); await settle(W); await ev(`db = normalize({ settings:{ name:'Must Test Shop', st:'08', lang:'hi' }, customers:[{ id:'C1', name:'Mohan Kirana' }], items:[{ id:'I1', name:'Soap Box', unit:'pcs', sale:100, buy:80, stock:100, gst:0 }] }); await writeBook(db); return 1;`); await open(); await settle(W); await bill(1, 100); await bill(2, 250);
  say('V1 runs with 2 bills', await ver() === V[1] && await count() === '2:350', await count());

  // a needed V2 while a purchase is half typed: nothing changes
  await ev(`showTab('purch'); purchDraft = Object.assign(blankPurch(), { lines:[{ iid:'I1', n:'Soap Box', q:2, r:80 }] }); return 1;`); root = D[2];
  await ev(`VR_AUTO.at = 0; window._toasts = []; await verAuto(await verNet()); return 1;`); await T.wait(1500);
  say('needed V2 + an unfinished purchase: V1 keeps running and the shop is told it waits for the work', await ver() === V[1] && /ज़रूरी अपडेट आया है/.test(await toasts()), [await ver(), await toasts()]);
  say('the purchase being typed is still there', await ev(`return purchDraft.lines.length`) === 1);
  await ev(`purchDraft = blankPurch(); showTab('dash'); return 1;`);
  for(const [what, on1, off] of [['the master key on the screen', `w.dataset.v = 'recovery'`, ''], ['a payment being awaited', `w.dataset.v = 'plans'; w.dataset.pay = Date.now() + 60000`, 'w.dataset.pay = 0'], ['a login half typed', `w.dataset.v = 'login'; document.getElementById('subCard').innerHTML = '<input id="subMob">'; $id('subMob').value = '90000'`, `document.getElementById('subCard').innerHTML = ''`]]){
    await ev(`const w = $id('subWall'); w.style.display = 'block'; ${on1}; VR_AUTO.at = 0; await verAuto(VR.net); return 1;`); await T.wait(1500);
    say(what + ': the page is not opened again', await ver() === V[1] && await ev(`return $id('subWall').style.display`) === 'block'); await ev(`const w = $id('subWall'); ${off}; w.style.display = 'none'; return 1;`); }
  await ev(`VR_AUTO.at = Date.now(); await verAuto(VR.net); return 1;`); await T.wait(1500);
  say('work finished but something was typed a moment ago: still V1', await ver() === V[1]);
  const got2 = await waitVer(V[2], W, 150000); await settle(W); await T.wait(1500);
  say('a minute without typing: V2 is put on by itself, without any press', got2 && await ver() === V[2], await ver());
  say('after it: "a needed update was put on by itself" is shown once', /ज़रूरी अपडेट अपने-आप लग गया/.test(await toasts()) && await ev(`return localStorage.getItem('bepctest_ver_auto')`) === null, await toasts());
  say('all bills are the same after the automatic update', await count() === '2:350', await count());
  await bill(3, 50);

  // V3 is ordinary (its must is V2, already running): only offered
  root = D[3]; await open(); await settle(W); await T.wait(2500);
  say('ordinary V3: not put on, only "a new version is available" is told', await ver() === V[2] && /नया वर्शन मिल रहा है/.test(await toasts()) && !/ज़रूरी/.test(await toasts()), [await ver(), await toasts()]);
  await ev(`await verLook(); openSet('ver'); await sleep(400); await verDraw(); return 1;`); say('Settings offers V3 with Update now, without the needed-update line', await ev(`return !!document.querySelector('#verBox [onclick="verUpdate()"]') && !$id('verMust')`) === true);

  // needed V4 at boot, but a second window has an unfinished purchase
  await W2.go(url); await T.wait(2500); await W2.ev(LIB); await settle(W2); await ev2(`showTab('purch'); purchDraft = Object.assign(blankPurch(), { lines:[{ iid:'I1', n:'Soap Box', q:3, r:80 }] }); return 1;`); root = D[4];
  await open(); for(let i = 0; i < 40 && !/ज़रूरी अपडेट आया है/.test(await toasts()); i++) await T.wait(500); say('needed V4 + unfinished work in the second window: V2 keeps running in both', await ver() === V[2] && await ver(ev2) === V[2] && /ज़रूरी अपडेट आया है/.test(await toasts()), [await ver(), await ver(ev2), await toasts()]);
  await ev(`await verDraw(); openSet('ver'); await sleep(400); await verDraw(); return 1;`); say('Settings marks V4 as needed', await ev(`return !!$id('verMust')`) === true);
  await ev2(`purchDraft = blankPurch(); showTab('dash'); return 1;`); await ev(`VR_AUTO.at = 0; verAuto(VR.net); return 1;`).catch(() => 1);
  const g1 = await waitVer(V[4]), g2 = await waitVer(V[4], W2); await settle(W); await settle(W2);
  say('the second window is finished: V4 is put on by itself, in both windows', g1 && g2, [await ver(), await ver(ev2)]); await W2.go('about:blank');
  say('3 bills, same total', await count() === '3:400', await count());

  // the shop goes back to V2 by its own choice (V3 was never put on): V4 is not forced again
  await ev(`window.confirm = () => true; return 1;`); await ev(`await verBack('${V[2]}'); return 1;`).catch(() => 1); await waitVer(V[2]); await settle(W);
  await open(); await settle(W); await T.wait(3000);
  say('gone back to V2 by choice: V4 is only offered, not forced', await ver() === V[2] && !/अपने-आप लग गया/.test(await toasts()), [await ver(), await toasts()]);

  // V5 is ordinary but carries the needed V4 fix, and V5 was never gone back from: put on by itself
  root = D[5]; await open(); const g5 = await waitVer(V[5]); await settle(W);
  say('V5 (contains the needed V4 fix) reaches a shop on V2 by itself', g5, await ver());

  // V6 is needed but does not start: V5 comes back and V6 is not put on again and again
  root = D[6]; await open(); await T.wait(6000); let n = 0, back = false; while(n++ < 8 && !back){ await T.wait(5500); await W.go(url); await T.wait(2500); back = await W.ev(`typeof PC_VER === 'string' && typeof verDraw === 'function' ? PC_VER : ''`) === V[5]; } await W.ev(LIB); await T.wait(2500);
  say('needed V6 does not start: V5 comes back by itself', back && await ver() === V[5], n); say('V6 is remembered as not good', (await ev(`return localStorage.getItem('bepctest_ver_left') || ''`)).includes(V[6]));
  await open(); await T.wait(8000); await open(); await T.wait(8000); say('opened twice more: V6 is not forced again, V5 keeps running', await ver() === V[5], await ver());
  say('bills whole at the end', await count() === '3:400', await count());
  console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); srv.close(); srv.closeAllConnections(); await T.close(); fs.rmSync(TMP, { recursive:true, force:true }); process.exit(bad ? 1 : 0);
})();
