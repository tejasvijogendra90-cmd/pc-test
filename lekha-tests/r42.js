// BROWSER=<path> PORT=<n> node lekha-tests/r42.js : this version shown, backup folder per company (asked once, old folder kept), first day of use. Invented data only.
// The folder picker is replaced by folders in the browser's private storage, so files can be read back.
process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js');
(async () => {
  const T = await two(1), W = T.W[0], base = 'http://127.0.0.1:' + (process.env.PORT || 8875) + '/app/'; let bad = 0; const say = (n, c, x) => { if(!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + JSON.stringify(x))); };
  const J = async s => { const r = await W.ev(`JSON.stringify(await (async () => { ${s} })())`); if(typeof r === 'string' && r.startsWith('ERR')) throw Error(r); return JSON.parse(r); };
  const PICK = `window.showDirectoryPicker = async () => { const r = await navigator.storage.getDirectory(); return r.getDirectoryHandle(localStorage.getItem('t_pick') || 'f1', { create:true }); }; 1`;
  const open = async (ask) => { await W.go(base + 'index.html'); await T.wait(2200); await W.ev(`${ask ? "localStorage.setItem('rejobahi-bk-ask','1');" : ''} ${PICK}`); await W.ev(`document.getElementById('lamp').classList.remove('show'); db.settings.onb = true; save(); 0`); };
  const files = async d => J(`const r = await navigator.storage.getDirectory(); try{ const h = await r.getDirectoryHandle('${d}'); const a = []; for await(const k of h.keys()) a.push(k); return a.sort(); }catch(e){ return []; }`);
  const box = () => J(`const b = document.getElementById('bkAskBox'); return !!b && document.getElementById('modal').style.display === 'block'`);

  // the question waits for an account with a plan; here that screen is taken as passed
  await W.send('Page.addScriptToEvaluateOnNewDocument', { source:`setInterval(() => { try{ SUB_OK = true; localStorage.setItem('rejobahi-guide-seen', '1'); document.getElementById('subWall').style.display = 'none'; const g = document.getElementById('welcomeBox'); if(g) g.remove(); }catch(e){} }, 200)` });
  // 1. a new shop is asked once where to keep the backup
  await open(true); await W.ev(`localStorage.setItem('rejobahi-bk-ask','1'); location.reload(); 0`); await T.wait(2200); await W.ev(PICK); await W.ev(`document.getElementById('lamp').classList.remove('show'); 0`);
  let seen = false; for(let i = 0; i < 20 && !seen; i++){ await T.wait(500); seen = await box(); } say('a shop with no folder is asked where to keep its backup', seen);
  const s0 = await J(`return { m:db.settings.backupMode, a:db.settings.bkAsked, f:db.settings.firstUse, today:ymd(new Date()) }`); say('before the answer: manual, not asked yet; first day of use is today', s0.m === 'manual' && s0.a === false && s0.f === s0.today, s0);
  await J(`localStorage.setItem('t_pick', 'f1'); await bkAskPick(); await new Promise(r => setTimeout(r, 800)); return 1`);
  const s1 = await J(`return { m:db.settings.backupMode, a:db.settings.bkAsked, box:!!document.getElementById('bkAskBox') && document.getElementById('modal').style.display === 'block', dir:backupDir && backupDir.name, key:!!(await idbOp('readonly', st => st.get('dir:' + CO))), foot:document.getElementById('pcFoot').innerText }`);
  say('choosing a folder turns the automatic backup on for this company', s1.m === 'auto' && s1.a === true && !s1.box && s1.dir === 'f1' && s1.key, s1);
  let f1 = await files('f1'); say('the backup and the day copy are written in the folder', f1.includes('billeasy-backup.json') && f1.some(x => /^billeasy-main-day-\d\.json$/.test(x)), f1);
  // 2. not asked again after a reload; a change is written by itself
  await W.ev(`location.reload(); 0`); await T.wait(5500); await W.ev(PICK); say('not asked again after the app opens again', !(await box()));
  const fu = await J(`return db.settings.firstUse`); say('the first day of use stays the same after reopening', fu === s0.f, fu);
  await J(`db.customers.push({ id:'C' + Date.now(), name:'Test Ramesh Traders', phone:'', addr:'' }); save(); flushSave(); await new Promise(r => setTimeout(r, 1500)); return 1`);
  const inFile = await J(`const r = await navigator.storage.getDirectory(), h = await r.getDirectoryHandle('f1'), t = await (await (await h.getFileHandle('billeasy-backup.json')).getFile()).text(); return t.includes('Test Ramesh Traders')`);
  say('a saved change reaches the folder copy by itself', inFile);
  // 3. changing the folder: the new one gets a full copy, the old files stay untouched
  const before = await J(`const r = await navigator.storage.getDirectory(), h = await r.getDirectoryHandle('f1'); return (await (await h.getFileHandle('billeasy-backup.json')).getFile()).size`);
  await W.ev(`window._al = []; window.alert = m => window._al.push(String(m)); 0`);
  await J(`localStorage.setItem('t_pick', 'f2'); await pickBackupFolder(); await new Promise(r => setTimeout(r, 800)); return 1`);
  const f2 = await files('f2'); f1 = await files('f1');
  const after = await J(`const r = await navigator.storage.getDirectory(), h = await r.getDirectoryHandle('f1'); return (await (await h.getFileHandle('billeasy-backup.json')).getFile()).size`);
  const al = await J(`return window._al`);
  say('after changing the folder the new folder has the backup', f2.includes('billeasy-backup.json') && (await J(`return backupDir.name`)) === 'f2', f2);
  say('the old folder still has all its files, unchanged', f1.includes('billeasy-backup.json') && f1.length >= 2 && after === before, { f1, before, after });
  say('the message says the old folder is kept', al.some(m => m.includes('f1')), al);
  // 4. a second company: asked for its own folder; the first company keeps its own
  await J(`document.getElementById('co_new') || (showTab('settings'), await new Promise(r => setTimeout(r, 300))); return 1`);
  await W.ev(`(document.getElementById('co_new') || Object.assign(document.body.appendChild(document.createElement('input')), { id:'co_new' })).value = 'Test Second Shop'; addCompany(); setTimeout(() => { if(typeof cwSave === 'function' && $id('cw_n')) cwSave(0); }, 900); 0`); await T.wait(6400); await W.ev(PICK); await W.ev(`document.getElementById('lamp').classList.remove('show'); 0`);
  seen = false; for(let i = 0; i < 20 && !seen; i++){ await T.wait(500); seen = await box(); }
  const c2 = await J(`return { co:CO, name:db.settings.name, m:db.settings.backupMode, a:db.settings.bkAsked, f:db.settings.firstUse }`);
  say('a new company is asked for its own folder', seen && c2.co !== 'main' && c2.a === false && /^\d{4}-\d{2}-\d{2}$/.test(c2.f), c2);
  await J(`bkAskLater(); await new Promise(r => setTimeout(r, 400)); return 1`);
  const c3 = await J(`return { a:db.settings.bkAsked, m:db.settings.backupMode, box:!!document.getElementById('bkAskBox') && document.getElementById('modal').style.display === 'block', foot:document.getElementById('pcFoot').innerText }`);
  say('"Not now" is remembered and the backup stays off for that company', c3.a === true && c3.m === 'manual' && !c3.box && /बैकअप बंद|backup off/i.test(c3.foot), c3);
  await W.ev(`location.reload(); 0`); await T.wait(5500); say('the second company is not asked again', !(await box()));
  await W.ev(`switchCompany('main'); 0`); await T.wait(5500); await W.ev(PICK);
  const m1 = await J(`return { co:CO, dir:backupDir && backupDir.name, m:db.settings.backupMode }`); say('the first company still uses its own folder', m1.co === 'main' && m1.dir === 'f2' && m1.m === 'auto', m1);
  // 5. a shop set up before this change (one folder for all) keeps working and is not asked
  await J(`const h1 = await (await navigator.storage.getDirectory()).getDirectoryHandle('f1'); await idbOp('readwrite', st => st.delete('dir:main')); await idbOp('readwrite', st => st.put(h1, 'dir')); db.settings.bkAsked = false; save(); flushSave(); return 1`);
  await W.ev(`location.reload(); 0`); await T.wait(6000);
  const old = await J(`return { dir:backupDir && backupDir.name, a:db.settings.bkAsked, box:!!document.getElementById('bkAskBox') && document.getElementById('modal').style.display === 'block' }`);
  say('an older shop with a folder keeps it and is not asked', old.dir === 'f1' && old.a === true && !old.box, old);
  // 6. the sample shop is never asked
  const samp = await J(`const id = 'cs' + Date.now(); COS.push({ id, name:'Sample', sample:true }); localStorage.setItem(COS_KEY, JSON.stringify(COS)); return id`);
  await W.ev(`localStorage.setItem(CO_KEY, '${samp}'); location.reload(); 0`); await T.wait(6000);
  say('the sample shop is not asked', !(await box()) && (await J(`return CO`)) === samp);
  await W.ev(`localStorage.setItem(CO_KEY, 'main'); location.reload(); 0`); await T.wait(4000);
  // 7. version shown
  for(const l of ['hi', 'en']){
    const v = await J(`db.settings.lang = '${l}'; openSet('ver'); await new Promise(r => setTimeout(r, 900)); await verDraw(); return { cur:(document.getElementById('verCur') || {}).innerText, build:(document.getElementById('verBuild') || {}).innerText }`);
    say(l + ' the version box shows this version and the build', v.cur === await J(`return PC_SHOW`) && /^1\.\d+\.\d+$/.test(v.cur) && v.build && v.build.includes(await J(`return PC_VER`)), v); await W.ev(`document.getElementById('modal').style.display === 'block' && closePreview(); 0`);
    const n = await J(`newsOpen(true); await new Promise(r => setTimeout(r, 400)); return document.getElementById('newsBox').innerText`);
    say(l + ' "What is new" names this version and no date-like version', n.includes(await J(`return PC_SHOW`)) && !/2026-12-2\d/.test(n), n.slice(0, 160)); await W.ev(`closePreview(); 0`);
  }
  const mail = await J(`const o = verMail.toString(); const f = new Function('location', 'L', 'PC_VER', 'PC_SHOW', 'return (' + o + ')()'); const loc = {}; f(loc, L, PC_VER, PC_SHOW); return decodeURIComponent(loc.href)`);
  say('the problem email names this version and the build', mail.includes(await J(`return PC_SHOW`)) && mail.includes(await J(`return PC_VER`)), mail.slice(0, 120));
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
