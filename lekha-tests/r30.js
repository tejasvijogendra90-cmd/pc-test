// BROWSER=<path> PORT=<n> node lekha-tests/r30.js : round 2 of the per-control checks - receipts, payments, contra and journal screens, every field and button used the way a person does. Invented data only.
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
  /* round 2: the four many-entry screens (receipts, payments, contra, journal) used the way a person does */
  const V = k => `#${k}View`;
  const open = async k => { await W.ev(`LIST.${k} = false; ST.${k} = []; showTab('${k}'); 0`); await T.wait(400); };
  const fld = (k, i, f) => `document.querySelector('${V(k)} [data-si="${i}"][data-sf="${f}"]')`;
  const typeAcc = async (k, i, f, txt) => { await W.ev(`(() => { const x = ${fld(k, i, f)}; x.focus(); x.value = ${JSON.stringify(txt)}; x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(350); await key('Enter'); await T.wait(300); };
  const setIn = async (k, i, f, v) => { await W.ev(`(() => { const x = ${fld(k, i, f)}; x.focus(); x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('input', { bubbles:true })); x.dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(250); };
  const setSel = async (k, i, f, pick) => J(`const s = ${fld(k, i, f)}; if(!s) return null; const o = [...s.options].find(o => ${pick}); if(!o) return [...s.options].map(o => o.value); s.value = o.value; s.dispatchEvent(new Event('change', { bubbles:true })); return o.value`);
  const btn = async (k, d) => { await W.ev(`(() => { const b = document.querySelector('${V(k)} [data-sd="${d}"]'); if(b) b.click(); return !!b; })()`); await T.wait(700); };
  const yes = async () => { await W.ev(`(() => { const b = document.querySelector('.warnOv [data-yes]'); if(b) b.click(); return !!b; })()`); await T.wait(700); };
  const no = async () => { await W.ev(`(() => { const b = document.querySelector('.warnOv [data-no]'); if(b) b.click(); return !!b; })()`); await T.wait(500); };
  const S = () => J(`return { pay:db.payments.length, jr:db.journals.length, cdue:partyBalance('c', 'C1'), sdue:partyBalance('s', 'S1'), cash:accBal('sys:cash'), bank:accBal('sys:bank'), warn:!!document.querySelector('.warnOv'), tab }`);
  let x, b0;
  await fresh(); await sale(1, 200); await key('F1'); await pur(40); await key('F1'); await clr();

  /* ---- receipts (rcpt) ---- */
  await open('rcpt'); say('R30 date field: a new row starts on today', (await J(`return ${fld('rcpt', 0, 'date')}.value === today()`)));
  await typeAcc('rcpt', 0, 'a', 'Moh'); say('R31 account field: typing "Moh" and Enter picks Mohan Kirana Store', (await J(`return ST.rcpt[0].a`)) === 'c:C1', await J(`return ST.rcpt[0]`));
  x = await setSel('rcpt', 0, 'bill', `/INV-0001/.test(o.value) || /INV-0001/.test(o.text)`); say('R32a bill select: lists the customer bill INV-0001 and takes it', !!x && /INV-0001/.test(String(x)) || (await J(`return /INV-0001/.test(ST.rcpt[0].bill)`)), x);
  await setIn('rcpt', 0, 'amt', '100'); say('R31b amount field takes 100 and a new blank row is ready', (await J(`return [ST.rcpt[0].amt, document.querySelectorAll('${V('rcpt')} [data-sf="amt"]').length]`)).join() === '100,2', await J(`return [ST.rcpt[0].amt, document.querySelectorAll('${V('rcpt')} [data-sf="amt"]').length]`));
  const bankMode = await setSel('rcpt', 0, 'mode', `!isCash(o.value)`); say('R32b mode select: a non-cash mode can be chosen', !!bankMode && (await J(`return ST.rcpt[0].mode`)) === bankMode, bankMode);
  await setIn('rcpt', 0, 'date', '2026-12-12'); say('R30b date field takes 12 Dec', (await J(`return ST.rcpt[0].date`)) === '2026-12-12');
  await setIn('rcpt', 0, 'note', 'नमूना रसीद'); b0 = await S(); await btn('rcpt', 'save'); x = await S();
  say('R29 "save all": one receipt, customer owes 100 less, bank goes up 100', x.pay === b0.pay + 1 && Math.abs((b0.cdue - x.cdue) - 100) < 0.01 && Math.abs((x.bank - b0.bank) - 100) < 0.01, [b0, x]);
  x = await J(`const p = db.payments[db.payments.length - 1]; return [p.date, p.mode, /INV-0001/.test(p.inv || ''), /^RCPT-/.test(p.rno), p.note]`); say('R29b saved receipt keeps date, mode, bill, number and note', x[0] === '2026-12-12' && x[1] === bankMode && x[2] && x[3] && x[4] === 'नमूना रसीद', x);
  await open('rcpt'); await setIn('rcpt', 0, 'amt', '50'); b0 = await S(); await btn('rcpt', 'save'); x = await S(); say('R31c amount but no customer: not saved', x.pay === b0.pay, x);
  await open('rcpt'); await typeAcc('rcpt', 0, 'a', 'Moh'); b0 = await S(); await btn('rcpt', 'save'); x = await S(); say('R31d customer but no amount: not saved', x.pay === b0.pay, x);
  await open('rcpt'); await typeAcc('rcpt', 0, 'a', 'Moh'); await setIn('rcpt', 0, 'amt', '10'); await setSel('rcpt', 0, 'mode', `!isCash(o.value)`); b0 = await S(); await key('s', 2); await T.wait(500); x = await S(); say('R29c Ctrl+S on the receipts screen saves too', x.pay === b0.pay + 1, [b0.pay, x.pay]);
  await open('rcpt'); await btn('rcpt', 'list'); x = await J(`return [LIST.rcpt, (document.getElementById('rcptView').innerText.match(/RCPT-/g) || []).length]`); say('R28 list button shows the receipts list (2 receipts)', x[0] === true && x[1] >= 2, x);

  /* ---- payments (pay) ---- */
  await open('pay'); await typeAcc('pay', 0, 'a', 'Arun'); say('P36 account field: "Arun" and Enter picks Arun Traders', (await J(`return ST.pay[0].a`)) === 's:S1', await J(`return ST.pay[0]`));
  await setIn('pay', 0, 'amt', '30'); await setSel('pay', 0, 'mode', `isCash(o.value)`); await setIn('pay', 0, 'date', '2026-12-13');
  b0 = await S(); await btn('pay', 'save'); x = await S(); x.strip = await J(`return (document.getElementById('qsBar') || {}).innerText || ''`);
  say('P34 cash payment with no cash in hand: saved at once (F1-style), supplier owes 30 less, cash down 30, and the bottom strip warns about cash', x.pay === b0.pay + 1 && Math.abs((b0.sdue - x.sdue) - 30) < 0.01 && Math.abs((b0.cash - x.cash) - 30) < 0.01 && /कैश|Cash/.test(x.strip), [b0, x]); await clr();
  x = await J(`const p = db.payments[db.payments.length - 1]; return [p.date, isCash(p.mode), /^PAY-/.test(p.rno)]`); say('P35 saved payment keeps the date, cash mode and a PAY number', x[0] === '2026-12-13' && x[1] && x[2], x);
  await open('pay'); await setIn('pay', 0, 'amt', '5'); b0 = await S(); await btn('pay', 'save'); x = await S(); say('P36b amount but nobody chosen: not saved', x.pay === b0.pay && !x.warn, x);
  await open('pay'); await btn('pay', 'list'); x = await J(`return [LIST.pay, /PAY-/.test(document.getElementById('payView').innerText)]`); say('P33 list button shows the payments list', x[0] === true && x[1], x);

  /* ---- contra ---- */
  await open('contra'); x = await J(`return [...${fld('contra', 0, 'a')}.options].map(o => o.value)`); say('C50 type select offers deposit and withdraw', x.includes('dep') && x.includes('wd'), x);
  await setIn('contra', 0, 'amt', '40'); await setIn('contra', 0, 'note', 'बैंक से निकाले'); await setSel('contra', 0, 'a', `o.value === 'wd'`); await setIn('contra', 0, 'date', '2026-12-14');
  b0 = await S(); await btn('contra', 'save'); if((await S()).warn) await yes(); x = await S();
  say('C48 withdraw 40: cash up 40, bank down 40, one entry', x.jr === b0.jr + 1 && Math.abs((x.cash - b0.cash) - 40) < 0.01 && Math.abs((b0.bank - x.bank) - 40) < 0.01, [b0, x]);
  x = await J(`const j = db.journals[db.journals.length - 1]; return [j.kind, j.date, j.note, /^CT-/.test(j.vno)]`); say('C49 saved contra keeps date, note and a CT number', x[0] === 'ct' && x[1] === '2026-12-14' && x[2] === 'बैंक से निकाले' && x[3], x);
  await open('contra'); await setIn('contra', 0, 'amt', '15'); b0 = await S(); await btn('contra', 'save'); if((await S()).warn) await yes(); x = await S();
  say('C51 deposit 15 (the first choice): cash down 15, bank up 15', x.jr === b0.jr + 1 && Math.abs((b0.cash - x.cash) - 15) < 0.01 && Math.abs((x.bank - b0.bank) - 15) < 0.01, [b0, x]);
  await open('contra'); b0 = await S(); await btn('contra', 'save'); x = await S(); say('C48b empty contra: not saved', x.jr === b0.jr, x);
  await open('contra'); await btn('contra', 'list'); say('C47 list button shows the contra list', (await J(`return LIST.contra`)) === true);

  /* ---- journal (jv) ---- */
  await open('jv'); await T.wait(300); x = await J(`return !!${fld('jv', 0, 'a')} && !!${fld('jv', 0, 'b')}`); say('J54 journal shows Dr and Cr account fields', x);
  await typeAcc('jv', 0, 'a', 'Moh'); await typeAcc('jv', 0, 'b', 'Arun'); await setIn('jv', 0, 'amt', '20'); await setIn('jv', 0, 'date', '2026-12-15');
  x = await J(`return [ST.jv[0].a, ST.jv[0].b, ST.jv[0].amt]`); say('J55 Dr Mohan, Cr Arun, amount 20 are taken', x.join() === 'c:C1,s:S1,20', x);
  b0 = await S(); await btn('jv', 'save'); x = await S(); say('J53 save: one journal; customer owes 20 more, supplier owed 20 more', x.jr === b0.jr + 1 && Math.abs((x.cdue - b0.cdue) - 20) < 0.01 && Math.abs((x.sdue - b0.sdue) - 20) < 0.01, [b0, x]);
  await open('jv'); await T.wait(300); await typeAcc('jv', 0, 'a', 'Moh'); await typeAcc('jv', 0, 'b', 'Moh'); await setIn('jv', 0, 'amt', '9'); b0 = await S(); await btn('jv', 'save'); x = await S(); say('J55b same account on both sides: not saved', x.jr === b0.jr, x);
  await open('jv'); await T.wait(300); await btn('jv', 'list'); say('J52 list button on journal works without error', !W.log.length, W.log.slice(0, 2));

  /* reopen */
  b0 = await S(); await W.ev(`await flushSave(); 0`); await W.go(url); await T.wait(2500); await W.ev(LIB);
  x = await J(`return [db.payments.length, db.journals.length, Math.round(partyBalance('c', 'C1') * 100), Math.round(partyBalance('s', 'S1') * 100)]`);
  say('R after reopening: receipts, payments, contra and journal and both balances are as saved', x[0] === b0.pay && x[1] === b0.jr && x[2] === Math.round(b0.cdue * 100) && x[3] === Math.round(b0.sdue * 100), [b0, x]);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
