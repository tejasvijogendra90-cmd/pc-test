// BROWSER=<path> PORT=<n> node lekha-tests/r35.js : round 3c of the per-control checks - company window, customer window and new-item window. Invented data only.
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
  /* round 3c: company window, customer window and new-item window */
  const setId = (id, v) => W.ev(`(() => { const x = document.getElementById('${id}'); if(!x) return 'NO ${id}'; x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('input', { bubbles:true })); x.dispatchEvent(new Event('change', { bubbles:true })); return 'ok'; })()`);
  let x, r = [];
  await fresh(); await clr();
  /* company */
  await W.ev(`openCompany(); 0`); await T.wait(500);
  if(!(await J(`return !!document.getElementById('co_p')`))){ await W.ev(`(() => { const b = [...document.querySelectorAll('button')].find(b => /✏️/.test(b.innerText) && b.offsetParent); if(b) b.click(); return 1; })()`); await T.wait(400); }
  r = [await setId('co_p', '9000000099'), await setId('co_st', '27'), await setId('co_bh', 'नमूना मालिक'), await setId('co_bn', 'नमूना बैंक'), await setId('co_ba', '1234567890')];
  say('O471-479 company window has phone, state, account holder, bank name and account no. fields', r.every(v => v === 'ok'), r);
  await W.ev(`saveCompany(); 0`); await T.wait(600);
  x = await J(`const s = db.settings; return [s.phone, s.st, s.bank && s.bank.holder, s.bank && s.bank.name, s.bank && s.bank.acc]`);
  say('O471-479b saved: phone, state 27, holder, bank and account no.', x.join() === '9000000099,27,नमूना मालिक,नमूना बैंक,1234567890', x);
  x = await J(`const b = [...document.querySelectorAll('button')].find(b => /अभी खुली है|open now|currently open/i.test(b.innerText)); if(!b) return null; const n = db.settings.name; b.click(); return [b.innerText.includes(n), db.settings.name === n]`);
  say('O482 the "open now" button names this shop and pressing it changes nothing', !!x && x[0] && x[1], x);
  await W.ev(`(() => { const o = document.querySelector('.winOv, #win, .win'); if(typeof closeWin === 'function') closeWin(); return 1; })()`); await T.wait(300);
  /* customer window from the sale screen */
  await sale(1, 100); await W.ev(`openCustWin(); 0`); await T.wait(500);
  r = [await setId('cw_g', '27abcde1234f1z5'), await setId('cw_e', 'dukan@example.com')];
  x = await J(`return document.getElementById('cw_st') ? document.getElementById('cw_st').value : null`); say('W488 GSTIN typed: the state box fills 27 by itself', r.every(v => v === 'ok') && /27/.test(String(x)), [r, x]);
  const grp = await J(`const s = document.getElementById('cw_grp'); const o = [...s.options].find(o => o.value && o.value !== 'Sundry Debtors'); s.value = o.value; s.dispatchEvent(new Event('change', { bubbles:true })); return o.value`);
  await W.ev(`_al.length = 0; saveCustWin(); 0`); await T.wait(500); x = await J(`return [_al.length, cur.cgstin]`); say('W488b a GSTIN that fails the check is questioned first; "No" keeps the bill unchanged', x[0] === 1 && /^Q /.test((await J(`return _al[0]`))) && x[1] !== '27ABCDE1234F1Z5', x);
  await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; saveCustWin(); window.confirm = m => { _al.push('Q ' + m); return false; }; 0`); await T.wait(500);
  x = await J(`return [cur.cgstin, cur.cemail, cur.cgroup, cur.pos]`); say('W488-492 saved on the bill: GSTIN (capital), email, group and state 27', x[0] === '27ABCDE1234F1Z5' && x[1] === 'dukan@example.com' && x[2] === grp && x[3] === '27', [x, grp]);
  /* new-item window */
  await W.ev(`openItemWin(); 0`); await T.wait(500);
  const unit = await J(`const s = document.getElementById('iw_u'); if(!s) return null; const o = [...s.options].find(o => o.value && o.value !== 'pcs') || s.options[0]; s.value = o.value; s.dispatchEvent(new Event('change', { bubbles:true })); return o.value`);
  r = [await setId('iw_n', 'Copper Wire'), await setId('iw_s', '90')]; await W.ev(`saveItemWin(); 0`); await T.wait(600);
  x = await J(`const i = db.items.find(i => i.name === 'Copper Wire'); return i ? i.unit : null`); say('U499 unit select in the new-item window: the item gets the chosen unit', !!unit && x === unit, [unit, x, r]);
  await W.ev(`await flushSave(); 0`); await W.go(url); await T.wait(2500); await W.ev(LIB);
  x = await J(`return [db.settings.phone, db.settings.bank && db.settings.bank.acc, (db.items.find(i => i.name === 'Copper Wire') || {}).unit]`); say('R after reopening: company details and the new item are as saved', x.join() === '9000000099,1234567890,' + unit, x);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
