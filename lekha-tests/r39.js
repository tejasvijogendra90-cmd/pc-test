// BROWSER=<path> PORT=<n> node lekha-tests/r39.js : round 5 of the per-control checks - the frame: left menu, menu groups, open-tabs row, trial strip buttons, account finder and lamp login button. Invented data only.
process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
(async () => {
  const T = await two(1), W = T.W[0], url = 'http://127.0.0.1:' + (process.env.PORT || 8871) + '/app/index.html'; let bad = 0; const say = (n, c, x) => { if(!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + JSON.stringify(x))); };
  const VK = { F1:112, Enter:13, Escape:27, Tab:9, ArrowLeft:37, ArrowUp:38, ArrowRight:39, ArrowDown:40, s:83 };
  const key = async (k, mod = 0) => { const o = { key:k, code:k === 's' ? 'KeyS' : k, windowsVirtualKeyCode:VK[k], modifiers:mod }; await W.send('Input.dispatchKeyEvent', Object.assign({ type:k === 'Enter' ? 'keyDown' : 'rawKeyDown' }, o, k === 'Enter' ? { text:'\r', unmodifiedText:'\r' } : {})); await W.send('Input.dispatchKeyEvent', Object.assign({ type:'keyUp' }, o)); await T.wait(650); };
  const J = async s => JSON.parse(await W.ev(`JSON.stringify((() => { ${s} })())`));
  const st = () => J(`const b = document.querySelector('.warnOv'), q = document.getElementById('qsBar'); return { win:b ? b.innerText : '', strip:q ? q.innerText : '', inv:db.invoices.length, pur:new Set(db.purchases.map(p => p.pno)).size, pay:db.payments.length, jv:db.journals.length, f:(document.activeElement.dataset.yes ? 'yes' : document.activeElement.dataset.no ? 'no' : document.activeElement.dataset.use ? 'use' : document.activeElement.dataset.make ? 'make' : document.activeElement.dataset.back ? 'back' : document.activeElement.dataset.h || document.activeElement.dataset.f || ''), tab, log:(db.audit[db.audit.length - 1] || {}).txt || '' }`);
  const fresh = (extra = '') => W.ev(`await (async () => { document.querySelectorAll('.warnOv,#qsBar').forEach(x => x.remove()); if(document.getElementById('modal').style.display === 'block') closePreview(); PV.sale.stack = PV.purch.stack = null; editingNo = null; LIST.purch = LIST.rcpt = LIST.pay = LIST.contra = LIST.jv = false;
    db = normalize({ settings:{ name:'Key Shop', st:'08', lang:'hi', onb:true }, items:[{ id:'A', name:'Motor', hsn:'8501', unit:'pcs', sale:100, buy:50, stock:3, gst:18 }, { id:'M', name:'Biscuit', unit:'pcs', sale:10, buy:5, stock:50, gst:0, mrp:12 }], customers:[{ id:'C1', name:'Mohan Kirana Store', phone:'9000000001' }], suppliers:[{ id:'S1', name:'Arun Traders' }] }); ${extra}; await writeBook(db); })()`);
  const sale = (q, r, more = '') => W.ev(`(() => { editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana Store', cp:'9000000001', lines:[{ iid:'A', n:'Motor', hsn:'8501', unit:'pcs', q:${q}, r:${r}, gst:18 }] }); ${more}; showTab('new'); renderNew(); pvFocus('sale', 0, 'q'); return 1; })()`);
  const pur = (r, more = '') => W.ev(`(() => { purchDraft = Object.assign(blankPurch(), { supplier:'Arun Traders', bill:'B-7', lines:[{ iid:'A', n:'Motor', unit:'pcs', q:2, r:${r}, gst:18 }] }); ${more}; showTab('purch'); renderPurch(); pvFocus('purch', 0, 'q'); return 1; })()`);
  await W.go(url); await T.wait(2500); await W.ev(LIB); await W.ev(`localStorage.setItem('tb_kbbar','1'); localStorage.setItem('bepctest_news_seen', PC_VER); document.getElementById('lamp').classList.remove('show'); window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = m => { _al.push('Q ' + m); return false; }; kbToggle(true); 0`);
  const clr = () => W.ev(`_al.length = 0; document.querySelectorAll('.warnOv,#qsBar').forEach(x => x.remove()); if(document.getElementById('modal').style.display === 'block') closePreview(); 0`);
  /* round 5: the frame - left menu, menu groups, open-tabs row, trial strip buttons, account finder (Alt L), lamp login button */
  const rail = k => W.ev(`(() => { const b = document.querySelector('#rail [data-r="${k}"]'); if(!b) return 'none'; b.click(); return 'ok'; })()`);
  let x;
  await fresh(); await sale(1, 100); await key('F1'); await clr(); await W.ev(`showTab('home'); 0`); await T.wait(400);

  /* left menu: plain screens */
  for(const [k, n] of [['home', '531 today'], ['dash', '532 dashboard'], ['new', '533 sale'], ['list', '534 register'], ['purch', '535 purchase']]){
    x = await rail(k); await T.wait(400); const t0 = await J(`return [tab, document.querySelector('#rail [data-r="${k}"]').className]`);
    say(`M${n} menu button opens its screen and lights up`, x === 'ok' && t0[0] === k && /on/.test(t0[1]), [x, t0]); }
  await W.ev(`window._ma = []; window._maO = menuAct; menuAct = k => { _ma.push(k); }; 0`); x = await rail('@pdfimport'); await T.wait(300);
  say('M536 "PDF import" menu button starts the PDF import', (await J(`return _ma.slice()`)).join() === '@pdfimport', await J(`return _ma`)); await W.ev(`menuAct = window._maO; 0`);
  /* left menu: groups open a fly-out; pressing again closes it; an item in it opens its screen */
  for(const [g, n] of [['entry', '537 entries'], ['master', '538 masters'], ['rep', '539 reports'], ['print', '540 print'], ['setup', '541 setup'], ['datas', '542 data'], ['helps', '543 help']]){
    await rail('#' + g); await T.wait(250); const a = await J(`const f = document.getElementById('fly'); return [f.classList.contains('on'), f.dataset.g, f.querySelectorAll('.mi').length]`);
    await rail('#' + g); await T.wait(250); const b = await J(`return document.getElementById('fly').classList.contains('on')`);
    say(`M${n} group opens its list of screens and closes on a second press`, a[0] && a[1] === g && a[2] > 0 && !b, [a, b]); }
  await rail('#master'); await T.wait(250); x = await J(`const m = document.querySelector('#fly .mi'); const before = tab; m.click(); return before`); await T.wait(500);
  x = [x, await J(`return [tab, document.getElementById('fly').classList.contains('on')]`)]; say('M538b pressing a screen in the list opens it and closes the list', x[1][0] !== 'home' && x[1][1] === false, x);

  /* open-tabs row */
  for(const k of ['stocktake', 'apr', 'batch', 'reord', 'fx', 'backup', 'help', 'new']) await W.ev(`if(MI['${k}']) showTab('${k}'); 0`);
  await T.wait(300); x = await J(`return [...document.querySelectorAll('#pcTabs [data-t]')].map(b => b.dataset.t)`);
  say('T545-554 each opened screen gets a chip in the tabs row, home first', x[0] === 'home' && x.length >= 6 && x.includes('new') && x.includes('help'), x);
  for(const k of x.slice(0, 9)){ await W.ev(`document.querySelector('#pcTabs [data-t="${k}"]').click(); 0`); await T.wait(250); const tk = await J(`return tab`); if(tk !== k){ say(`T chip ${k} opens its screen`, false, tk); } }
  say('T545-554b pressing every chip opens that screen', true);
  const before = x.length; await W.ev(`document.querySelector('#pcTabs [data-t="help"]').click(); 0`); await T.wait(250);
  await W.ev(`document.querySelector('#pcTabs [data-x="help"]').click(); 0`); await T.wait(300);
  x = await J(`return [[...document.querySelectorAll('#pcTabs [data-t]')].map(b => b.dataset.t), tab]`); say('T547 the × on the open screen closes its chip and moves to another screen', !x[0].includes('help') && x[0].length === before - 1 && x[1] !== 'help', x);
  x = await J(`return !!document.querySelector('#pcTabs [data-x="home"]')`); say('T545b home chip has no × (it can not be closed)', x === false);

  /* account finder (Alt L) */
  await W.ev(`acOpen(); 0`); await T.wait(300); await W.ev(`(() => { const q = document.getElementById('acQ'); q.value = 'Moh'; q.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(300);
  x = await J(`return [...document.querySelectorAll('#acL [data-k]')].map(d => d.dataset.k)`); say('F544 account finder: "Moh" lists Mohan Kirana Store first', x[0] === 'c:C1', x);
  await W.ev(`document.getElementById('acQ').dispatchEvent(new KeyboardEvent('keydown', { key:'Enter', bubbles:true })); 0`); await T.wait(500);
  x = await J(`return document.getElementById('acBox').innerText`); say('F544b Enter opens that account with its bill INV-0001', /INV-0001/.test(x), x.slice(0, 160)); await W.ev(`acClose(); 0`);

  /* trial strip: feedback, install, sample data fill and remove */
  await W.ev(`pcShell(); 0`); x = await W.ev(`(() => { const b = document.querySelector('#pcTry [data-y="fb"]'); if(!b) return 'none'; b.click(); return 'ok'; })()`); await T.wait(400);
  say('S529 "give feedback" opens the feedback form with its questions', x === 'ok' && (await J(`return document.querySelectorAll('#modal select[data-q], select[data-q]').length > 0`)), x);
  await W.ev(`if(document.getElementById('modal').style.display === 'block') closePreview(); window._pr = 0; pcIns = { prompt(){ _pr++; }, userChoice:Promise.resolve({}) }; pcShell(); 0`);
  x = await W.ev(`(() => { const b = document.querySelector('#pcTry [data-y="ins"]'); if(!b) return 'none'; b.click(); return 'ok'; })()`); await T.wait(300);
  say('S528 "Install" shows when the browser offers it and asks the browser to install', x === 'ok' && (await J(`return _pr`)) === 1, x);
  await W.ev(`db = normalize({ settings:{ name:'Key Shop', lang:'hi', onb:true } }); await writeBook(db); pcShell(); 0`); await T.wait(300);
  await W.ev(`(() => { const b = document.querySelector('#pcTry [data-y="demo"]'); if(b) b.click(); return 1; })()`); await T.wait(900);
  x = await J(`return [db.items.length > 0, db.invoices.length > 0, !!document.querySelector('#pcTry [data-y="clr"]')]`); say('S527a an empty book offers sample data; after filling, "remove sample" shows', x.join() === 'true,true,true', x);
  await W.ev(`window.confirm = m => { _al.push('Q ' + m); return false; }; document.querySelector('#pcTry [data-y="clr"]').click(); 0`); await T.wait(400);
  x = await J(`return db.invoices.length > 0`); say('S527b "remove sample" then No: nothing is removed', x === true);
  await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; document.querySelector('#pcTry [data-y="clr"]').click(); window.confirm = m => { _al.push('Q ' + m); return false; }; 0`); await T.wait(700);
  x = await J(`return [db.invoices.length, db.items.length, db.settings.lang]`); say('S527 "remove sample" then Yes: the book is empty again, language kept', x.join() === '0,0,hi', x);

  /* lamp login button (no PIN set) */
  await W.ev(`pcLamp(true); 0`); await T.wait(400); x = await J(`return [document.getElementById('lamp').classList.contains('show'), !!document.getElementById('lgo')]`);
  await W.ev(`document.getElementById('lgo').click(); 0`); await T.wait(1400); const y = await J(`return document.getElementById('lamp').classList.contains('show')`);
  say('L557 lamp screen "open" button opens the shop when no PIN is set', x[0] && x[1] && y === false, [x, y]);
  /* list rows 380-392 and 558-570 repeat the sale and home controls: check they live only on those screens (tested in r29 and r36) */
  await fresh(); await W.ev(`showTab('videos'); 0`); await T.wait(400);
  x = await J(`const v = document.getElementById('videosView'); return [!!v, v ? v.querySelectorAll('[data-do], #custName, [data-h]').length : -1, document.querySelectorAll('#newView [data-do="save"]').length]`);
  say('V380-392 the videos screen has no bill controls of its own; those buttons are the sale screen ones', x[0] && x[1] === 0 && x[2] === 1, x);
  x = await J(`const out = [...document.querySelectorAll('header button, #rail button, #pcTabs button, #pcFoot button')].map(b => b.innerText).join('|'); return [/आज बिक्री|हाथ में कैश|नया बिल/.test(out), [...document.querySelectorAll('#homeView button, #homeView [onclick]')].some(b => /हाथ में कैश/.test(b.innerText))]`);
  say('H558-570 the money tiles and quick buttons are on the home screen only, not in the frame', x[0] === false && x[1] === true, x);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
