// BROWSER=<path> PORT=<n> node lekha-tests/r38.js : round 4c of the per-control checks - financial year, backup, PDF import, new year, accountant file and missing bill number windows. Invented data only.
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
  /* round 4c: the windows - financial year, backup, PDF import, new year, accountant file, missing bill number */
  const setId = (id, v) => W.ev(`(() => { const x = document.getElementById('${id}'); if(!x) return 'NO ${id}'; if(x.type === 'checkbox') x.checked = ${JSON.stringify(v)}; else x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('input', { bubbles:true })); x.dispatchEvent(new Event('change', { bubbles:true })); return 'ok'; })()`);
  const close = () => W.ev(`(() => { if(document.getElementById('modal').style.display === 'block') closePreview(); return 1; })()`);
  let x;
  await fresh(`db.settings.next = 15; db.settings.nextRcpt = 9; db.settings.billPrefix = 'INV-'`); await sale(1, 100); await key('F1'); await clr();

  /* financial year */
  await W.ev(`fyOpen(); 0`); await T.wait(900);
  x = await J(`const b = [...document.querySelectorAll('#fyList button')].find(b => /चालू वर्ष खुला है|Running year is open/.test(b.innerText)); if(!b) return null; const s = JSON.stringify(db.settings); b.click(); return [b.innerText.trim(), JSON.stringify(db.settings) === s]`);
  say('F455 "running year is open" shows and pressing it changes nothing', !!x && x[1] === true, x);
  await setId('fyQ', 'I'); await T.wait(600); x = await J(`return document.getElementById('fyRes').innerHTML`); say('F456 old-year search: one letter shows nothing', x === '', x);
  await setId('fyQ', 'INV-0001'); await T.wait(900); x = await J(`return document.getElementById('fyRes').innerText`); say('F456b search with no closed years answers without error', typeof x === 'string' && !W.log.length, [x, W.log.slice(0, 1)]);
  await close();

  /* backup window */
  await W.ev(`bkOpen(); 0`); await T.wait(900);
  x = await J(`const s = document.getElementById('bkScope'); return s ? [...s.options].map(o => o.value) : null`); say('K461 backup scope offers the whole shop', !!x && x[0] === 'all', x);
  await setId('bkScope', 'all'); x = await J(`return valOf('bkScope')`); say('K461b the chosen scope is what the backup will read', x === 'all', x);
  x = await J(`const c = document.getElementById('bkFiles'); const a = c.checked; c.click(); return [a, chk('bkFiles')]`); say('K462 "include original PDFs and photos" tick can be turned off', x[0] === true && x[1] === false, x);
  await close();

  /* PDF import options */
  await W.ev(`openPdfImport(); 0`); await T.wait(700);
  x = await J(`const f = document.getElementById('pdfFillMode'), q = document.getElementById('pdfQtyMode'), p = document.getElementById('pdfPlaceholders'); return f && q && p ? [[...f.options].map(o => o.value), [...q.options].map(o => o.value), p.checked] : null`);
  say('D506-508 PDF import has fill way, quantity way and "make empty numbers" options', !!x && x[0].length > 1 && x[1].length > 1, x);
  const fv = x[0][x[0].length - 1]; await setId('pdfFillMode', fv); await setId('pdfQtyMode', x[1][1]);
  await W.ev(`(() => { const e = document.getElementById('pdfEntryType'); e.value = 'purch'; e.dispatchEvent(new Event('change', { bubbles:true })); if(typeof pdfTypeChanged === 'function') pdfTypeChanged(true); return 1; })()`); await T.wait(300);
  x = await J(`return [document.getElementById('pdfFillMode').value, document.getElementById('pdfQtyMode').value, document.getElementById('pdfPlaceholders').checked]`);
  say('D506b a fill way chosen by hand stays when the type changes to purchase; "empty numbers" goes off for purchase', x[0] === fv && x[2] === false, [fv, x]);
  await close();

  /* new year */
  await W.ev(`openNewYear(); 0`); await T.wait(500); await setId('ny_reset', false);
  await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; doNewYear(); 0`); await T.wait(400);
  x = await J(`return [db.settings.next, db.settings.nextRcpt]`); say('N511 restart tick off: bill and receipt numbers carry on', x.join() === '15,9' || (x[0] > 1 && x[1] === 9), x);
  await W.ev(`openNewYear(); 0`); await T.wait(500); await setId('ny_reset', true); await setId('ny_p', 'INV/27-28/');
  await W.ev(`doNewYear(); window.confirm = m => { _al.push('Q ' + m); return false; }; 0`); await T.wait(400);
  x = await J(`return [db.settings.next, db.settings.nextRcpt, db.settings.billPrefix]`); say('N511b restart tick on: numbers start from 1 with the new prefix', x.join() === '1,1,INV/27-28/', x);

  /* accountant file */
  await W.ev(`window._ap = []; window._apO = acctPack; acctPack = (f, t) => { _ap.push([f, t]); }; openAcctPack(); 0`); await T.wait(500);
  await setId('ap_f', '2026-12-01'); await setId('ap_t', '2026-12-16'); await W.ev(`(() => { const b = [...document.querySelectorAll('button')].find(b => /acctPack\\(valOf/.test(b.getAttribute('onclick') || '')); b.click(); return 1; })()`); await T.wait(300);
  x = await J(`return _ap.slice()`); say('P519-520 accountant file: from/to dates go to the file maker', x.length === 1 && x[0].join() === '2026-12-01,2026-12-16', x);
  await W.ev(`acctPack = window._apO; 0`); await close();

  /* missing bill number */
  await sale(1, 100); await W.ev(`goneOpen(); 0`); await T.wait(500); const used = await J(`return db.invoices[0].no`); await W.ev(`_al.length = 0; gonePick(${JSON.stringify(used)}); 0`); await T.wait(400);
  x = await J(`return [cur.no || '', _al.slice()]`); say('G522 a number already used is refused', x[0] !== used && x[1].length === 1, [used, x]);
  await setId('goneIn', 'INV-0005'); await W.ev(`(() => { const e = document.getElementById('goneIn'); e.dispatchEvent(new KeyboardEvent('keydown', { key:'Enter', bubbles:true })); return 1; })()`); await T.wait(600);
  x = await J(`return cur.no`); say('G522b typing INV-0005 and Enter gives this bill that number', x === 'INV-0005', x);
  const n0 = await J(`return db.invoices.length`); await key('F1'); x = await J(`return [db.invoices.length, db.invoices.some(i => i.no === 'INV-0005')]`); say('G522c the bill saves as INV-0005', x[0] === n0 + 1 && x[1], x);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
