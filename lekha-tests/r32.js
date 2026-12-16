// BROWSER=<path> PORT=<n> node lekha-tests/r32.js : round 2c of the per-control checks - ledger, cash book, bank book, account ledger and cheques, every field used the way a person does. Invented data only.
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
  /* round 2c: ledger, cash book, bank book, account ledger and cheque screens */
  const setId = (id, v, ev = 'input') => W.ev(`(() => { const x = document.getElementById('${id}'); if(!x) return 'NO ${id}'; x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('${ev}', { bubbles:true })); x.dispatchEvent(new Event('change', { bubbles:true })); return 'ok'; })()`);
  const click = sel => W.ev(`(() => { const b = document.querySelector(${JSON.stringify(sel)}); if(!b) return 'none'; b.click(); return 'ok'; })()`);
  const G = () => J(`return { pay:db.payments.length, cash:accBal('sys:cash'), cdue:partyBalance('c', 'C1'), chq:(db.chqs || []).length, jr:db.journals.length, cashN:(db.cash || []).length }`);
  let x, b0;
  await fresh(); await sale(2, 100); await key('F1'); await pur(40); await key('F1'); await clr();

  /* ledger (बाक़ी): money taken from a customer, with date and note */
  await W.ev(`showTab('ledger'); 0`); await T.wait(400);
  await setId('lpParty', (await J(`return [...document.getElementById('lpParty').options].find(o => /C1/.test(o.value)).value`))); await setId('lpAmt', '60'); await setId('lpDate', '2026-12-11'); await setId('lpNote', 'नमूना पैसा');
  b0 = await G(); await click('#ledgerView button.green[onclick="addPayment()"]'); await T.wait(700); x = await G();
  say('L159-161 ledger: payment with date and note saved; customer owes 60 less', x.pay === b0.pay + 1 && Math.abs((b0.cdue - x.cdue) - 60) < 0.01, [b0, x]);
  x = await J(`const p = db.payments[db.payments.length - 1]; return [p.date, p.note]`); say('L159b the payment keeps the typed date and note', x.join() === '2026-12-11,नमूना पैसा', x);
  await W.ev(`showTab('ledger'); window._ph = []; window._phO = printHTML; printHTML = (h, n) => { _ph.push([String(h).length, n]); return null; }; 0`); await T.wait(300);
  x = await J(`const s = document.getElementById('supPdf'); return s ? [...s.options].map(o => o.value) : null`); await click('#ledgerView button.pdfBtn[onclick*="supPdf"]'); await T.wait(600);
  x = [x, await J(`return [_ph.length, document.getElementById('modal').style.display]`)]; say('L164 supplier statement select lists Arun Traders and its PDF button makes the statement', x[0] && x[0].includes('S1') && (x[1][0] > 0 || x[1][1] === 'block'), x);
  await W.ev(`printHTML = window._phO; 0`); await clr();

  /* cash book: cash put in by the owner on a chosen date */
  await W.ev(`showTab('cash'); cashDir = 'in'; renderCash(); 0`); await T.wait(400);
  await setId('ca_amt', '500'); await setId('ca_date', '2026-12-10'); await setId('ca_note', 'शुरुआती कैश');
  b0 = await G(); await click('#cashView button.green[onclick="saveCash()"]'); await T.wait(700); x = await G();
  say('C151 cash book: 500 put in on 10 Dec, cash in hand up 500', Math.abs((x.cash - b0.cash) - 500) < 0.01, [b0, x]);
  x = await J(`const all = [].concat(db.cashbook || [], db.journals || []); const e = all.find(e => Math.abs((e.amt || 0) - 500) < 0.01); return e ? e.date : null`); say('C151b the cash entry keeps the date 10 Dec', x === '2026-12-10', x);

  /* bank book: the two view buttons */
  await W.ev(`showTab('bank'); 0`); await T.wait(400);
  await click('#bankView button[onclick*="BRS_ON=true"]'); await T.wait(400); x = await J(`return [BRS_ON, document.querySelector('#bankView button[onclick*="BRS_ON=true"]').className]`);
  say('B155 "reconcile" button switches to bank matching', x[0] === true && /on/.test(x[1]), x);
  await click('#bankView button[onclick*="BRS_ON=false"]'); await T.wait(400); x = await J(`return [BRS_ON, document.querySelector('#bankView button[onclick*="BRS_ON=false"]').className]`);
  say('B154 "bank book" button switches back', x[0] === false && /on/.test(x[1]), x);

  /* account ledger: choose an account and a date range */
  await W.ev(`showTab('aled'); 0`); await T.wait(400);
  x = await J(`const s = document.querySelector('#aledView select'); const o = [...s.options].find(o => o.value === 'c:C1'); if(!o) return null; s.value = o.value; s.dispatchEvent(new Event('change', { bubbles:true })); return ALED.key`); await T.wait(400);
  say('A273 account select: choosing Mohan shows his ledger', x === 'c:C1' && (await J(`return document.getElementById('aledView').innerText.includes('INV-0001')`)), x);
  await W.ev(`(() => { const d = document.querySelectorAll('#aledView input[type="date"]'); d[0].value = '2026-12-12'; d[0].dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(400);
  x = await J(`return [ALED.r.f, document.getElementById('aledView').innerText.includes('नमूना पैसा')]`); say('A274 "from" date 12 Dec: the 11 Dec payment drops out of the list', x[0] === '2026-12-12' && x[1] === false, x);
  await W.ev(`(() => { const d = document.querySelectorAll('#aledView input[type="date"]'); d[0].value = '2026-04-01'; d[0].dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(300);
  await W.ev(`(() => { const d = document.querySelectorAll('#aledView input[type="date"]'); d[1].value = '2026-12-11'; d[1].dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(400);
  x = await J(`return [ALED.r.t, document.getElementById('aledView').innerText.includes('नमूना पैसा')]`); say('A275 "to" date 11 Dec: the 11 Dec payment is in the list', x[0] === '2026-12-11' && x[1] === true, x);

  /* cheques: received from customer, with a note; not counted till cleared */
  await W.ev(`showTab('chq'); 0`); await T.wait(400); await click('#chqView button[onclick*="CHQ_TY=\'c\'"]'); await T.wait(300);
  say('Q38 "received from customer" button picks customers', (await J(`return CHQ_TY`)) === 'c' && (await J(`return [...document.getElementById('cq_p').options].some(o => o.value === 'C1')`)));
  await setId('cq_p', 'C1'); await setId('cq_a', '70'); await setId('cq_n', 'CHQ-11'); await setId('cq_b', 'नमूना बैंक'); await setId('cq_d', '2026-12-30'); await setId('cq_t', 'अगले महीने');
  b0 = await G(); await click('#chqView button.green[onclick="chqAdd()"]'); await T.wait(700); x = await G();
  say('Q45 cheque added with its note; customer balance unchanged till it clears', x.chq === b0.chq + 1 && Math.abs(x.cdue - b0.cdue) < 0.01, [b0, x]);
  x = await J(`const c = db.chqs[db.chqs.length - 1]; return [c.no || c.n, c.note || c.t, c.cd, c.amt]`); say('Q45b saved cheque keeps number, note, date and amount', String(x[0]) === 'CHQ-11' && x[1] === 'अगले महीने' && x[2] === '2026-12-30' && x[3] === 70, x);

  b0 = await G(); await W.ev(`await flushSave(); 0`); await W.go(url); await T.wait(2500); await W.ev(LIB);
  x = await J(`return [db.payments.length, (db.chqs || []).length, Math.round(accBal('sys:cash') * 100)]`); say('R after reopening: payments, cheque and cash are as saved', x[0] === b0.pay && x[1] === b0.chq && x[2] === Math.round(b0.cash * 100), [b0, x]);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
