// BROWSER=<path> PORT=<n> node lekha-tests/r40.js : sample data in its own company (removing it never touches the shop's own entries) and Remind All counting a reminder only when the shopkeeper says it was sent. Invented data only.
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
  /* fix 1: sample data in its own company; removing it never touches the shop's own entries */
  const boot = async () => { await T.wait(3500); await W.ev(LIB); await W.ev(`localStorage.setItem('tb_kbbar','1'); localStorage.setItem('bepctest_news_seen', PC_VER); document.getElementById('lamp').classList.remove('show'); window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = m => { _al.push('Q ' + m); return false; }; kbToggle(true); 0`); };
  const strip = () => J(`pcShell(); return [...document.querySelectorAll('#pcTry [data-y]')].map(b => b.dataset.y)`);
  const press = y => W.ev(`(() => { const b = document.querySelector('#pcTry [data-y="${y}"]'); if(!b) return 'none'; b.click(); return 'ok'; })()`);
  const book = k => J(`const r = localStorage.getItem('${k}'); if(!r) return null; const d = JSON.parse(r); return { inv:(d.invoices || []).length, cust:(d.customers || []).map(c => c.name), pay:(d.payments || []).length, name:(d.settings || {}).name }`);
  let x;
  await W.ev(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem('bepctest4', JSON.stringify(normalize({ settings:{ name:'Asli Dukan', st:'08', lang:'hi', onb:true } }))); location.reload(); 0`); await boot();
  x = await strip(); say('A1 the shop\'s own empty company offers "fill sample data" and no remove button', x.includes('demo') && !x.includes('clr'), x);
  await press('demo'); await boot();
  x = await J(`return [CO, pcDemoHere(), db.invoices.length, db.settings.name, COS.map(c => c.id + (c.sample ? '*' : ''))]`);
  say('A2 sample goes into a new company of its own with 14 sample bills', /^sample/.test(x[0]) && x[1] && x[2] === 14 && x[4].length === 2, x);
  x = await book('bepctest4'); say('A3 the shop\'s own company stays empty and keeps its name', x.inv === 0 && x.name === 'Asli Dukan', x);
  x = await strip(); say('A4 inside the sample company: "go to my company" and "remove sample"', x.includes('own') && x.includes('clr'), x);
  await press('own'); await boot();
  x = await J(`return [CO, db.settings.name]`); say('A5 "go to my company" returns to the shop\'s own company', x.join() === 'main,Asli Dukan', x);

  /* own entries by hand after the 14 sample bills: customer, sale, payment */
  await fresh(`db.settings.name = 'Asli Dukan'`); await clr();
  await W.ev(`openParty('c', 'C1', 1); 0`); await T.wait(400);
  await W.ev(`document.getElementById('pe_n').value = 'Ramesh Traders'; document.getElementById('pe_p').value = '9000000002'; saveParty('c', 'C1', 1); 0`); await T.wait(500); await clr();
  const rid = await J(`return (db.customers.find(c => c.name === 'Ramesh Traders') || {}).id || ''`);
  await sale(1, 150, `cur.cid = ${JSON.stringify(rid)}; cur.cn = 'Ramesh Traders'; cur.cp = '9000000002'`); await key('F1'); await clr();
  await W.ev(`LIST.rcpt = false; ST.rcpt = [{ date:today(), a:'c:${rid}', amt:db.invoices.find(i => i.cid === '${rid}').total, mode:t('mCash'), note:'हाथ से भुगतान' }]; showTab('rcpt'); 0`); await T.wait(500);
  await W.ev(`document.querySelector('#rcptView [data-sd="save"]').click(); 0`); await T.wait(800); await clr();
  const own = await J(`return { cust:db.customers.some(c => c.name === 'Ramesh Traders'), sale:db.invoices.filter(i => i.cid === ${JSON.stringify(rid)}).length, pay:db.payments.filter(p => p.pid === ${JSON.stringify(rid)}).length, due:partyBalance('c', ${JSON.stringify(rid)}) }`);
  say('A6 by hand in the own company: customer, sale of 150 (+GST) and payment of the full bill saved', own.cust && own.sale === 1 && own.pay === 1 && Math.abs(own.due) < 0.01, own);
  await W.ev(`flushSave(); 0`);
  x = await strip(); say('A7 the own company now shows "see sample" and "remove sample", not "fill"', x.includes('see') && x.includes('clr') && !x.includes('demo'), x);
  await press('see'); await boot();
  x = await J(`return [pcDemoHere(), db.invoices.length]`); say('A8 "see sample" opens the sample company', x[0] && x[1] === 14, x);
  await W.ev(`document.querySelector('#pcTry [data-y="clr"]').click(); 0`); await T.wait(500);
  x = await J(`return [pcDemoHere(), db.invoices.length, _al.slice()]`); say('A9 "remove sample" then No: nothing removed', x[0] && x[1] === 14 && /सिर्फ़ "नमूना दुकान"/.test(x[2].join()), x);
  await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; document.querySelector('#pcTry [data-y="clr"]').click(); 0`); await boot();
  x = await J(`return [CO, COS.map(c => c.id), db.settings.name]`); say('A10 "remove sample" then Yes: the sample company is gone and the own company opens', x[0] === 'main' && x[1].join() === 'main' && x[2] === 'Asli Dukan', x);
  x = await J(`return { cust:db.customers.some(c => c.name === 'Ramesh Traders'), sale:db.invoices.filter(i => i.cid === ${JSON.stringify(rid)}).length, pay:db.payments.filter(p => p.pid === ${JSON.stringify(rid)}).length, all:db.invoices.length, sampleKeys:Object.keys(localStorage).filter(k => /bepctest4_sample/.test(k)) }`);
  say('A11 after removing the sample: the hand-made customer, sale and payment are all still there; no sample book left', x.cust && x.sale === 1 && x.pay === 1 && x.all === 1 && !x.sampleKeys.length, x);
  console.log('PROOF ' + JSON.stringify({ before:own, after:x }));

  /* old mixed data (sample filled into the own company by an earlier version): no button can wipe the company */
  await W.ev(`localStorage.setItem('bepctest_demo', CO); 0`);
  x = await strip(); const n0 = await J(`return db.invoices.length`); await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; _al.length = 0; pcDemoClear(); window.confirm = m => { _al.push('Q ' + m); return false; }; 0`); await T.wait(400);
  const y = await J(`return [db.invoices.length, db.customers.length, _al.length, CO]`);
  say('A12 old mixed data: no "remove sample" button, and the remove action does nothing (no question, nothing deleted)', !x.includes('clr') && y[0] === n0 && y[2] === 0 && y[3] === 'main', [x, y]);

  /* own entries made inside the sample company are never wiped either */
  await W.ev(`pcDemo(); 0`); await boot(); await T.wait(500);
  await W.ev(`openParty('c', 'CDEMO0', 1); 0`); await T.wait(400); await W.ev(`document.getElementById('pe_n').value = 'Sample mein Apna'; document.getElementById('pe_p').value = '9000000003'; saveParty('c', 'CDEMO0', 1); 0`); await T.wait(500); await clr();
  await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; document.querySelector('#pcTry [data-y="clr"]').click(); window.confirm = m => { _al.push('Q ' + m); return false; }; 0`); await T.wait(800);
  x = await J(`return [pcDemoHere(), db.customers.some(c => c.name === 'Sample mein Apna'), db.invoices.length, _al.slice()]`);
  say('A13 an entry of the shop\'s own inside the sample company: removal refused, nothing deleted', x[0] && x[1] && x[2] === 14 && /अपनी एंट्री भी हैं/.test(x[3].join()) && !x[3].some(m => /^Q /.test(m)), x);
  await press('own'); await boot();

  /* fix 2: Remind All counts a reminder only when the shopkeeper says it was sent */
  await fresh(`db.customers.push({ id:'C2', name:'Ramesh Traders', phone:'9000000002' })`); await sale(1, 100); await key('F1'); await clr();
  await sale(1, 100, `cur.cid = 'C2'; cur.cn = 'Ramesh Traders'; cur.cp = '9000000002'`); await key('F1'); await clr();
  await W.ev(`window._wo = []; window.open = u => { _wo.push(String(u)); return null; }; menuAct('@remind'); 0`); await T.wait(400);
  const ra = () => J(`const m = document.getElementById('modal'), t = m.style.display === 'block' ? m.innerText : ''; const g = t.match(/आज बाक़ी\\s*(\\d+)/); return { left:g ? +g[1] : -1, ask:!!document.getElementById('raAsk'), next:!!m.querySelector('[onclick="remindNext()"]'), rem:db.customers.filter(c => c.id !== 'CASH').map(c => c.id + ':' + (c.rem === today() ? 'sent' : '-')).join(), opened:_wo.length }`);
  x = await ra(); say('B1 two customers owe; today\'s list has 2', x.left === 2 && !x.ask, x);
  await W.ev(`document.querySelector('#modal [onclick="remindNext()"]').click(); 0`); await T.wait(400); x = await ra();
  say('B2 "send to next" opens the message but does NOT count it sent; asks "was it sent?" and hides "next"', x.opened === 1 && x.left === 2 && x.ask && !x.next && x.rem === 'C1:-,C2:-', x);
  await W.ev(`document.querySelector('#raAsk [data-ra="no"]').click(); 0`); await T.wait(400); x = await ra();
  say('B3 "not sent" (cancelled message): the customer stays on today\'s list', x.left === 2 && !x.ask && x.rem === 'C1:-,C2:-', x);
  await W.ev(`remindOne('C1'); closePreview(); menuAct('@remind'); 0`); await T.wait(400); x = await ra();
  say('B4 message opened, then the window/link closed without an answer: the customer stays on the list', x.left === 2 && !x.ask && x.rem === 'C1:-,C2:-', x);
  await W.ev(`remindOne('C1'); 0`); await T.wait(300); await W.ev(`document.querySelector('#raAsk [data-ra="yes"]').click(); 0`); await T.wait(400); x = await ra();
  say('B5 only "yes, sent" marks it: today\'s list drops to 1 and the customer gets ✅', x.left === 1 && x.rem === 'C1:sent,C2:-' && /✅/.test(await J(`return document.getElementById('modal').innerText`)), x);
  await W.ev(`document.querySelector('#modal [onclick="remindNext()"]').click(); 0`); await T.wait(300); x = await ra();
  say('B6 "next" now goes to the one not sent yet (Ramesh Traders)', /9000000002/.test(await J(`return _wo[_wo.length - 1]`)) && x.ask, x);
  await W.ev(`document.querySelector('#raAsk [data-ra="yes"]').click(); 0`); await T.wait(300); x = await ra();
  say('B7 after both are confirmed, nothing is left today', x.left === 0 && x.rem === 'C1:sent,C2:sent', x);
  const m0 = await J(`return [partyBalance('c', 'C1'), partyBalance('c', 'C2'), db.payments.length]`); say('B8 reminders do not change any money', m0.join() === '100,100,0' || (m0[0] > 0 && m0[1] > 0 && m0[2] === 0), m0);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
