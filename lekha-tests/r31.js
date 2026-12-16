// BROWSER=<path> PORT=<n> node lekha-tests/r31.js : round 2b of the per-control checks - credit note and debit note, every field used the way a person does. Invented data only.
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
  /* round 2b: credit note and debit note screens, every field used the way a person does */
  const NV = ty => `#${ty}View`;
  const inp = (ty, sel) => `document.querySelector('${NV(ty)} ${sel}')`;
  const fire = (ty, sel, v, ev = 'input') => W.ev(`(() => { const x = ${inp(ty, sel)}; if(!x) return 'NO ' + ${JSON.stringify(sel)}; x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('${ev}', { bubbles:true })); return 'ok'; })()`);
  const pickSel = (ty, nth, v) => W.ev(`(() => { const s = document.querySelectorAll('${NV(ty)} .grid2 select')[${nth}]; s.value = ${JSON.stringify(v)}; s.dispatchEvent(new Event('change', { bubbles:true })); return s.value; })()`);
  const N = () => J(`return { notes:db.notes.length, stockA:itemById('A').stock, cdue:partyBalance('c', 'C1'), sdue:partyBalance('s', 'S1'), pay:db.payments.length, al:_al.slice() }`);
  let x, b0;
  await fresh(); await sale(2, 100); await key('F1'); await pur(40); await key('F1'); await clr();

  for(const ty of ['cn', 'dn']){
    const cn = ty === 'cn', P = cn ? 'C1' : 'S1', tag = cn ? 'CN' : 'DN';
    await W.ev(`LIST.${ty} = false; noteDraft.${ty} = { pid:'', iid:'', q:1, r:0, date:'', reason:'', refund:false, mode:'' }; showTab('${ty}'); 0`); await T.wait(400);
    await pickSel(ty, 0, P); await T.wait(300); await pickSel(ty, 1, 'A'); await T.wait(300);
    await fire(ty, `input[type="date"]`, '2026-12-14'); say(`${tag}57 date field takes 14 Dec`, (await J(`return noteDraft.${ty}.date`)) === '2026-12-14');
    await fire(ty, `input[oninput*="noteDraft.${ty}.q="]`, '2'); say(`${tag}56 quantity field takes 2`, (await J(`return noteDraft.${ty}.q`)) === 2, await J(`return noteDraft.${ty}.q`));
    await fire(ty, `input[oninput*="noteDraft.${ty}.r="]`, '100'); say(`${tag}56b rate field takes 100`, (await J(`return noteDraft.${ty}.r`)) === 100);
    await fire(ty, `input[type="number"]`, '18'); x = await J(`return [noteDraft.${ty}.gst, document.getElementById('nt_tot').value, document.getElementById('nt_tot').disabled]`);
    say(`${tag}60-61 GST 18%: total box shows 236 by itself and cannot be typed in`, x[0] === 18 && /236/.test(x[1]) && x[2] === true, x);
    await fire(ty, `input[placeholder]`, 'टूटा हुआ'); say(`${tag}62 reason field is kept`, (await J(`return noteDraft.${ty}.reason`)) === 'टूटा हुआ');
    b0 = await N(); await W.ev(`(() => { [...document.querySelectorAll('${NV(ty)} button.green')].find(b => /saveNote/.test(b.getAttribute('onclick') || '')).click(); return 1; })()`); await T.wait(900); x = await N();
    const due = cn ? b0.cdue - x.cdue : b0.sdue - x.sdue, stk = cn ? x.stockA - b0.stockA : b0.stockA - x.stockA;
    say(`${tag} save: one note, stock ${cn ? '+' : '-'}2, ${cn ? 'customer' : 'supplier'} owes 236 less`, x.notes === b0.notes + 1 && Math.abs(stk - 2) < 0.001 && Math.abs(due - 236) < 0.01, [b0, x]);
    x = await J(`const n = db.notes[db.notes.length - 1]; return [n.no, n.date, n.q, n.r, n.gst, n.reason]`); say(`${tag} saved note keeps number, date, qty, rate, GST and reason`, new RegExp('^' + tag + '-').test(x[0]) && x.slice(1).join() === '2026-12-14,2,100,18,टूटा हुआ', x);
    await pickSel(ty, 0, P); await T.wait(300); await pickSel(ty, 1, 'A'); await T.wait(300); await fire(ty, `input[oninput*="noteDraft.${ty}.q="]`, '0');
    await W.ev(`_al.length = 0; 0`); b0 = await N(); await W.ev(`(() => { [...document.querySelectorAll('${NV(ty)} button.green')].find(b => /saveNote/.test(b.getAttribute('onclick') || '')).click(); return 1; })()`); await T.wait(700); x = await N();
    say(`${tag}56c quantity 0: not saved and told why`, x.notes === b0.notes && x.al.length > 0, x);
  }
  b0 = await N(); await W.ev(`await flushSave(); 0`); await W.go(url); await T.wait(2500); await W.ev(LIB);
  x = await J(`return [db.notes.length, itemById('A').stock]`); say('R after reopening: both notes and the stock are as saved', x[0] === b0.notes && x[1] === b0.stockA, [b0, x]);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
