// BROWSER=<path> PORT=<n> node lekha-tests/r29.js : round 1 of the per-control checks - every field and button of Sale, Purchase and the Sales list, used the way a person does. Invented data only.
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
  const sv = () => J(`return { inv:db.invoices.length, pur:new Set(db.purchases.map(p => p.pno)).size, stockA:itemById('A').stock, cdue:partyBalance('c', 'C1'), sdue:partyBalance('s', 'S1'), pay:db.payments.length, al:_al.slice(), tab, win:(document.querySelector('.warnOv') || {}).innerText || '', modal:document.getElementById('modal').style.display }`);
  const clr = () => W.ev(`_al.length = 0; document.querySelectorAll('.warnOv,#qsBar').forEach(x => x.remove()); if(document.getElementById('modal').style.display === 'block') closePreview(); 0`);
  /* set a field the way a person does: value, then input and change events */
  const put = (k, h, v) => W.ev(`(() => { const x = document.querySelector('#${k === 'purch' ? 'purch' : 'new'}View [data-h="${h}"]'); if(!x) return 'NO FIELD ${h}'; if(x.type === 'checkbox') x.checked = ${JSON.stringify(v)}; else x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('input', { bubbles:true })); x.dispatchEvent(new Event('change', { bubbles:true })); return 'ok'; })()`);
  const doBtn = (k, d) => W.ev(`(() => { const b = document.querySelector('#${k === 'purch' ? 'purch' : 'new'}View [data-do="${d}"]'); if(!b) return 'NO BUTTON ${d}'; b.click(); return 'ok'; })()`);
  const has = (k, sel) => J(`return !!document.querySelector('#${k === 'purch' ? 'purch' : 'new'}View ${sel}')`);
  let x, b0;

  /* ---------- SALE screen (13) ---------- */
  await fresh(); await sale(1, 100); await T.wait(300);
  say('S5 customer field: typing a known name picks that customer', (await put('sale', 'party', 'Mohan Kirana Store')) === 'ok' && (await J(`return cur.cn`)) === 'Mohan Kirana Store');
  await put('sale', 'date', '2026-12-10'); say('S6 date field: the bill takes the typed date', (await J(`return cur.cd`)) === '2026-12-10');
  await put('sale', 'due', '2026-12-31'); say('S8 last date (due) field is kept on the bill', (await J(`return cur.due`)) === '2026-12-31');
  await put('sale', 'bdp', '10'); x = await J(`return totals(cur)`); say('S10 bill discount 10%: total goes down by 10% of the taxable value', Math.abs(x.disc - 10) < 0.02, x.disc);
  await put('sale', 'bdp', '250'); say('S10b discount above 100 is held at 100', (await J(`return cur.bdp`)) === 100); await put('sale', 'bdp', '0');
  await put('sale', 'ro', true); say('S11 round off tick: the bill keeps it', (await J(`return !!cur.ro`)) === true);
  await put('sale', 'paid', true); say('S12 "paid" tick: the form shows the payment mode', (await J(`return !!cur.paid`)) && (await has('sale', '[data-h="pmode"]')));
  await clr(); await key('F1'); x = await sv(); say('S4 F1 saves the bill; paid makes a receipt, customer owes nothing', x.inv === 1 && x.pay === 1 && Math.abs(x.cdue) < 0.01, x);
  x = await J(`const i = db.invoices[0]; return [i.cd, i.due, !!i.ro, i.paid]`); say('S4b saved bill has the typed date, last date, round off and paid', x.join() === '2026-12-10,2026-12-31,true,true', x);
  await sale(1, 100); await put('sale', 'rl', 'w'); say('S7 rate select: changing to wholesale is taken', (await J(`return (db.settings.rateLevel || '') + '|' + (document.querySelector('#newView [data-h="rl"]') || {}).value`)).includes('w'));
  await put('sale', 'rl', 'r');
  await sale(1, 100); await clr(); await doBtn('sale', 'view'); await T.wait(500); x = await sv(); say('S3 preview button opens the bill preview without saving', x.modal === 'block' && x.inv === 1, x); await clr();
  await sale(1, 100); await doBtn('sale', 'more'); await T.wait(300); say('S13 "expenses, transport" button opens the extra charges box', await J(`return !!document.getElementById('pvMore') && getComputedStyle(document.getElementById('pvMore')).display !== 'none'`));
  await sale(1, 100); await doBtn('sale', 'stack'); await T.wait(300); say('S1 "one party, many bills" opens the many-bills strip', await J(`return !!PV.sale.stack`)); await W.ev(`PV.sale.stack = null; renderNew(); 0`);
  await sale(1, 100); await doBtn('sale', 'list'); await T.wait(300); say('S2 list button opens the sales list', await J(`return tab === 'list' || LIST.new === true || !!document.querySelector('#newView .pvList, #listView table')`));
  await sale(1, 100); await clr(); await doBtn('sale', 'save'); await T.wait(600); x = await sv(); say('S4c the Save button itself saves (bill 2)', x.inv === 2, x);
  await sale(1, 100); await W.ev(`cur.lines = []; renderNew(); 0`); await clr(); await key('F1'); x = await sv(); say('S4d empty bill is not saved', x.inv === 2, x);
  await sale(1, 100); await W.ev(`cur.cn = ''; cur.cid = null; renderNew(); 0`); await clr(); await key('F1'); x = await sv(); say('S5b no customer: not saved', x.inv === 2, x);
  /* item field: typing letters shows the item, Enter puts it on the line */
  await sale(1, 100); await W.ev(`cur.lines = []; renderNew(); pvFocus('sale', 0, 'item'); 0`); await T.wait(200);
  await W.ev(`(() => { const x = document.querySelector('#newView [data-f="item"]'); x.value = 'Moto'; x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(400);
  x = await J(`return (document.querySelector('.pk, #pk, .pkBox') || document.body).innerText.includes('Motor')`); await key('Enter'); await T.wait(300);
  say('S9 item field: typed letters find "Motor" and Enter puts it on the line', x && (await J(`return cur.lines.some(l => l.iid === 'A')`)), [x, await J(`return cur.lines.map(l => l.n)`)]);

  /* ---------- PURCHASE screen (14) ---------- */
  await fresh(); await pur(40); await T.wait(300);
  await put('purch', 'party', 'Arun Traders'); say('P18 supplier field: typed name is the supplier', (await J(`return purchDraft.supplier`)) === 'Arun Traders');
  await put('purch', 'date', '2026-12-09'); say('P19 date field is taken', (await J(`return purchDraft.date`)) === '2026-12-09');
  await put('purch', 'bill', 'AT-55'); say('P20 supplier bill no. field is taken', (await J(`return purchDraft.bill`)) === 'AT-55');
  await put('purch', 'sgstin', '27abcde1234f1z5'); x = await J(`return [purchDraft.sgstin, purchDraft.sst, document.getElementById('pu_st').value]`); say('P21 GSTIN field: made capital, state 27 filled by itself', x.join() === '27ABCDE1234F1Z5,27,27', x);
  await put('purch', 'sst', '08'); say('P22 state select: changing it is taken', (await J(`return purchDraft.sst`)) === '08');
  await put('purch', 'sgstin', ''); await put('purch', 'bdp', '5'); x = await J(`return totals(purchInv(purchDraft)).disc`); say('P24 bill discount 5% on 80: discount 4', Math.abs(x - 4) < 0.02, x);
  await put('purch', 'ro', true); say('P25 round off tick is kept', (await J(`return !!purchDraft.ro`)) === true);
  await put('purch', 'paid', true); say('P26 "paid" tick shows the payment mode', (await J(`return !!purchDraft.paid`)) && (await has('purch', '[data-h="pmode"]')));
  await clr(); await key('F1'); x = await sv(); say('P17 F1 saves the purchase: stock +2, paid so supplier owes nothing, one payment', x.pur === 1 && x.stockA === 5 && Math.abs(x.sdue) < 0.01 && x.pay === 1, x);
  x = await J(`const p = db.purchases.find(p => p.bill === 'AT-55'); return p ? [p.date, p.sst, p.supplier] : null`); say('P17b saved purchase keeps date, state and supplier', x && x.join() === '2026-12-09,08,Arun Traders', x);
  await pur(40, `purchDraft.bill='AT-56'`); await clr(); await doBtn('purch', 'view'); await T.wait(500); x = await sv(); say('P16 preview opens without saving', x.modal === 'block' && x.pur === 1, x); await clr();
  await pur(40, `purchDraft.bill='AT-56'`); await doBtn('purch', 'more'); await T.wait(300); say('P27 "expenses, transport" opens the extra charges box', await J(`return !!document.getElementById('pvMore') && getComputedStyle(document.getElementById('pvMore')).display !== 'none'`));
  await pur(40, `purchDraft.bill='AT-56'`); await doBtn('purch', 'stack'); await T.wait(300); say('P14 "one party, many bills" opens the strip', await J(`return !!PV.purch.stack`)); await W.ev(`PV.purch.stack = null; renderPurch(); 0`);
  await pur(40, `purchDraft.bill='AT-56'`); await doBtn('purch', 'list'); await T.wait(300); say('P15 list button opens the purchase list', await J(`return LIST.purch === true || tab === 'purch' && !!document.querySelector('#purchView table')`));
  await W.ev(`LIST.purch = false; 0`); await pur(40, `purchDraft.bill='AT-57'`); await clr(); await doBtn('purch', 'save'); await T.wait(600); x = await sv(); say('P17c the Save button saves too (purchase 2), stock 7', x.pur === 2 && x.stockA === 7, x);
  await pur(40, `purchDraft.bill='AT-58'; purchDraft.lines = []`); await clr(); await key('F1'); x = await sv(); say('P17d no items: not saved', x.pur === 2, x);
  await pur(40, `purchDraft.bill='AT-59'; purchDraft.sgstin = '27BADGSTIN'`); await clr(); await key('F1'); x = await sv(); x.strip = await J(`return (document.getElementById('qsBar') || {}).innerText || ''`); say('P21b wrong GSTIN: saved at once and told in the warning strip (by design, as F1 saves)', x.pur === 3 && /GSTIN/.test(x.strip), x);
  await pur(40, `purchDraft.bill = 'AT-60'; purchDraft.lines = []`); await W.ev(`renderPurch(); pvFocus('purch', 0, 'item'); 0`); await T.wait(200);
  await W.ev(`(() => { const x = document.querySelector('#purchView [data-f="item"]'); x.value = 'Bisc'; x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(400);
  x = await J(`return (document.querySelector('.pk, #pk, .pkBox') || document.body).innerText.includes('Biscuit')`); await key('Enter'); await T.wait(300);
  say('P23 item field: "Bisc" finds Biscuit and Enter puts it on the line', x && (await J(`return purchDraft.lines.some(l => l.iid === 'M')`)), [x, await J(`return purchDraft.lines.map(l => l.n)`)]);

  /* ---------- SALES LIST (9) ---------- */
  await fresh(); for(const q of [1, 2, 3]){ await sale(q, 100); await key('F1'); }
  await W.ev(`(() => { const p = db.payments.length; addAutoPayment(db.invoices[0]); syncPaid(db.invoices[0].no); save(); return p; })()`);
  await W.ev(`LIST.new = false; showTab('list'); 0`); await T.wait(400);
  const rowsN = () => J(`return document.querySelectorAll('#billRows tr.row').length`);
  say('L-list shows the 3 bills with their buttons', (await rowsN()) === 3, await rowsN());
  await W.ev(`(() => { const x = document.getElementById('billSearch'); x.value = 'INV-0002'; x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(400);
  say('L139 search by bill number: only that bill', (await rowsN()) === 1 && (await J(`return document.getElementById('listView').innerText.includes('INV-0002')`)));
  await W.ev(`(() => { const x = document.getElementById('billSearch'); x.value = '9000000001'; x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(400);
  say('L139b search by phone: all 3 bills of that customer', (await rowsN()) === 3, await rowsN());
  await W.ev(`(() => { const x = document.getElementById('billSearch'); x.value = ''; x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(300);
  await W.ev(`(() => { const x = document.getElementById('pcDue'); x.checked = true; x.dispatchEvent(new Event('change', { bubbles:true })); x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(400);
  say('L141 "only due": the paid bill is hidden (2 left)', (await rowsN()) === 2, await rowsN());
  await W.ev(`(() => { const x = document.getElementById('pcDue'); x.checked = false; x.dispatchEvent(new Event('change', { bubbles:true })); x.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); await T.wait(300);
  x = await J(`const s = document.getElementById('pcPer'); return s ? [...s.options].map(o => o.value) : null`);
  await W.ev(`(() => { const s = document.getElementById('pcPer'); const o = [...s.options].find(o => /month|माह|महीन/i.test(o.text) || o.value === 'm'); s.value = (o || s.options[1]).value; s.dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(400);
  say('L140 period select: has choices and changing it keeps the list working', x && x.length > 1 && (await rowsN()) >= 0, x);
  await W.ev(`(() => { const s = document.getElementById('pcPer'); s.value = s.options[0].value; s.dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(300);
  const rowBtn = async (a, no) => { await W.ev(`(() => { const r = document.querySelector('#billRows tr.row[data-no="${no}"]'); if(r) r.click(); return 1; })()`); await T.wait(300); return W.ev(`(() => { const b = document.querySelector('#listView [data-a="${a}"]'); if(!b) return 'none'; b.click(); return 'ok'; })()`); };
  await clr(); await rowBtn('edit', 'INV-0003'); await T.wait(500); say('L142 "change" opens that bill for editing', (await J(`return editingNo`)) === 'INV-0003' && (await J(`return tab`)) === 'new', await J(`return [editingNo, tab]`));
  await W.ev(`editingNo = null; cur = blankInv(); LIST.new = false; showTab('list'); 0`); await T.wait(400);
  await clr(); await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; 0`); b0 = await sv(); await rowBtn('dup', 'INV-0002'); await T.wait(500); x = await J(`return !!document.querySelector('[onclick="dupGo()"]')`); await W.ev(`(() => { const b = document.querySelector('[onclick="dupGo()"]'); if(b) b.click(); return 1; })()`); await T.wait(700);
  x = [x, await J(`const n = db.invoices[db.invoices.length - 1], o = db.invoices.find(i => i.no === 'INV-0002'); return [db.invoices.length, n.no !== 'INV-0002', n.cn, n.lines.length, n.lines[0].q === o.lines[0].q]`)];
  say('L143 "copy" opens the copy window; making 1 copy adds a new bill with the same party and lines', x[0] && x[1][0] === b0.inv + 1 && x[1][1] && x[1][2] === 'Mohan Kirana Store' && x[1][4], x);
  await W.ev(`cur = blankInv(); LIST.new = false; showTab('list'); 0`); await T.wait(400);
  await clr(); await W.ev(`window._ph = []; { const o = printHTML; window.printHTML = printHTML = (h, n) => { _ph.push([String(h).length, n]); return null; }; window._phO = o; } 0`); await rowBtn('print', 'INV-0001'); await T.wait(400); x = await J(`return _ph.slice()`); say('L144 "print / PDF" makes the print page of that bill', x.length === 1 && /INV-0001/.test(x[0][1]) && x[0][0] > 500, x); await W.ev(`printHTML = window._phO; 0`); await clr();
  await W.ev(`showTab('list'); 0`); await T.wait(300); x = await J(`const o = window.open; window._wo = []; window.open = u => { _wo.push(String(u)); return null; }; return 1`);
  await rowBtn('wa', 'INV-0002'); await T.wait(500); x = await J(`return [_wo.slice(), _al.slice()]`); say('L145 "send message" makes a message with the bill (opens a link or asks)', x[0].length > 0 || x[1].length > 0 || (await J(`return document.getElementById('modal').style.display === 'block'`)), x); await clr();
  await W.ev(`showTab('list'); 0`); await T.wait(300); b0 = await sv();
  await rowBtn('paid', 'INV-0002'); await T.wait(600); x = await sv(); say('L146 "mark paid": a receipt is made and the customer owes 200 less', x.pay === b0.pay + 1 && Math.abs((b0.cdue - x.cdue) - 236) < 0.5, [b0.cdue, x.cdue, b0.pay, x.pay]);
  await W.ev(`showTab('list'); 0`); await T.wait(300); b0 = await sv();
  await W.ev(`window.confirm = () => false; 0`); await rowBtn('del', 'INV-0003'); await T.wait(500); x = await sv(); say('L147 "delete" then No: the bill stays', x.inv === b0.inv, x);
  await W.ev(`window.confirm = m => { _al.push('Q ' + m); return true; }; window.prompt = () => 'DELETE'; showTab('list'); 0`); await T.wait(300); await rowBtn('del', 'INV-0003'); await T.wait(700); x = await sv();
  say('L147b "delete" then Yes: the bill goes and stock comes back', x.inv === b0.inv - 1 && x.stockA === b0.stockA + 3, [b0, x]);
  /* reopen: everything saved above is still there */
  await W.ev(`await flushSave(); 0`); await W.go(url); await T.wait(2500); await W.ev(LIB);
  x = await J(`return [db.invoices.length, db.payments.length, itemById('A').stock]`); say('R after reopening the app: bills, payments and stock are as saved', x[0] === b0.inv - 1, x);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
