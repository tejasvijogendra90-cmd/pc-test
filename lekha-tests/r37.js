// BROWSER=<path> PORT=<n> node lekha-tests/r37.js : round 4b of the per-control checks - the smaller screens (quotation, stock adjust, groups, reports, salesman, interest, TDS, salary, barcode, BOM, cost centre, approval, reorder). Invented data only.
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
  /* round 4b: the smaller screens - quotation, stock adjust, groups, outstanding, stock report, balance sheet, GST, change record, salesman, interest, TDS, salary, barcode, BOM, cost centre, approval, reorder */
  const setId = (id, v) => W.ev(`(() => { const x = document.getElementById('${id}'); if(!x) return 'NO ${id}'; if(x.type === 'checkbox') x.checked = ${JSON.stringify(v)}; else x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('input', { bubbles:true })); x.dispatchEvent(new Event('change', { bubbles:true })); return 'ok'; })()`);
  const inV = (view, sel, v, ev) => W.ev(`(() => { const x = document.querySelector('#${view}View ${sel}'); if(!x) return 'NO ' + ${JSON.stringify(sel)}; if(x.type === 'checkbox') x.checked = ${JSON.stringify(v)}; else x.value = ${JSON.stringify(v)}; x.dispatchEvent(new Event('${ev || 'input'}', { bubbles:true })); x.dispatchEvent(new Event('change', { bubbles:true })); return 'ok'; })()`);
  const clickV = (view, sel) => W.ev(`(() => { const b = document.querySelector(${JSON.stringify('#' + view + 'View ' + sel)}); if(!b) return 'none'; b.click(); return 'ok'; })()`);
  const go = async t => { await W.ev(`showTab('${t}'); 0`); await T.wait(450); };
  const txt = v => J(`return document.getElementById('${v}View').innerText`);
  let x, b0;
  await fresh(`db.items[1].minQty = 100; db.settings.warn = { negStock:false }`); await sale(1, 100); await key('F1'); await clr();

  /* quotation */
  await W.ev(`qDraft = blankQ(); 0`); await go('qt');
  await inV('qt', 'input[placeholder="Cash"]', 'Mohan Kirana Store'); await inV('qt', 'input[type="date"]', '2026-12-12', 'change');
  await setId('qtItem', 'A'); await W.ev(`qtAdd(); 0`); await T.wait(300); await inV('qt', 'input[oninput^="qDraft.lines[0].n="]', 'Motor Big');
  x = await J(`return [qDraft.cn, qDraft.date, qDraft.lines.length && qDraft.lines[0].n]`); say('Q75-77 quotation: party, date and line name are taken', x.join() === 'Mohan Kirana Store,2026-12-12,Motor Big', x);
  b0 = await J(`return db.quotes.length`); await clickV('qt', 'button[onclick="saveQt()"]'); await T.wait(600);
  x = await J(`const q = db.quotes[db.quotes.length - 1]; return [db.quotes.length, q.cn, q.date, q.lines[0].n]`); say('Q75-77b saved quotation keeps them', x[0] === b0 + 1 && x.slice(1).join() === 'Mohan Kirana Store,2026-12-12,Motor Big', x);

  /* stock adjust */
  await go('sadj'); await setId('sa_item', 'A'); await setId('sa_q', '1'); await setId('sa_date', '2026-12-10');
  const rsn = await J(`const s = document.getElementById('sa_r'); s.value = s.options[1].value; s.dispatchEvent(new Event('change', { bubbles:true })); return s.value`);
  b0 = await J(`return itemById('A').stock`); await clickV('sadj', 'button[onclick="saveSadj()"]'); await T.wait(600);
  x = await J(`const a = db.stockadj[db.stockadj.length - 1]; return [itemById('A').stock, a.date, a.reason, saDir]`);
  say('A85-87 stock adjust: date and reason kept, stock changes by 1', x[1] === '2026-12-10' && x[2] === rsn && Math.abs(Math.abs(x[0] - b0) - 1) < 0.001, [b0, x]);

  /* new account group */
  await go('acc'); await W.ev(`showNewGroup('ac_grp'); 0`); await T.wait(200); await setId('ac_grp_nn', 'होलसेल ग्राहक'); await setId('ac_grp_np', 'Sundry Debtors');
  await W.ev(`(() => { const b = document.querySelector('#ac_grp_new button.green'); b.click(); return 1; })()`); await T.wait(400);
  x = await J(`const g = db.groups.find(g => g.name === 'होलसेल ग्राहक'); return [g && g.parent, document.getElementById('ac_grp').value]`); say('G115-116 new group with its main group is made and picked', x.join() === 'Sundry Debtors,होलसेल ग्राहक', x);

  /* outstanding, stock report, balance sheet */
  await W.ev(`OS_TY = 's'; 0`); await go('outs'); await clickV('outs', `button[onclick*="OS_TY='c'"]`); await T.wait(400);
  x = await J(`return [OS_TY, document.getElementById('outsView').innerText.includes('Mohan Kirana Store')]`); say('O166 "to receive (customers)" button shows Mohan with his due', x[0] === 'c' && x[1], x);
  await W.ev(`SS_F = 'low'; 0`); await go('stocksum'); await clickV('stocksum', `button[onclick*="SS_F='all'"]`); await T.wait(400); x = await txt('stocksum');
  say('K171 "all" button shows every item again', (await J(`return SS_F`)) === 'all' && /Motor/.test(x) && /Biscuit/.test(x));
  await setId('ss_q', 'Bisc'); await T.wait(400); x = await J(`return [...document.querySelectorAll('#stocksumView tr')].map(r => r.innerText).join('|')`); say('K172 stock search "Bisc" leaves Biscuit only', /Biscuit/.test(x) && !/Motor/.test(x), x.slice(0, 200));
  await go('bs'); say('B183 balance sheet groups fold open and shut', await J(`const d = document.querySelector('#bsView details'); if(!d) return false; const a = d.open; d.querySelector('summary').click(); const b = d.open; d.querySelector('summary').click(); return a !== b && d.open === a`));

  /* GST report dates */
  await go('gstr'); x = await J(`const d = document.querySelectorAll('#gstrView input[type="date"]'); return d.length`);
  await W.ev(`(() => { const d = document.querySelectorAll('#gstrView input[type="date"]'); d[0].value = '2026-12-01'; d[0].dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(300);
  await W.ev(`(() => { const d = document.querySelectorAll('#gstrView input[type="date"]'); d[1].value = '2026-12-31'; d[1].dispatchEvent(new Event('change', { bubbles:true })); return 1; })()`); await T.wait(300);
  x = await J(`return [GR_R.f, GR_R.t]`); say('R280-281 GST report from/to dates are taken', x.join() === '2026-12-01,2026-12-31', x);

  /* change record search */
  await go('audit'); const rows = () => J(`return document.querySelectorAll('#auditView .dayRow').length`); const r0 = await rows();
  await setId('au_q', 'zzqqxx'); await T.wait(300); const r1 = await rows(); await setId('au_q', ''); await T.wait(300); const r2 = await rows();
  say('U291 change-record search: nonsense finds nothing, empty brings all back', r0 > 1 && r1 < r0 && r2 === r0, [r0, r1, r2]);

  /* salesman */
  await go('smrep'); await setId('sm_n', 'Raju Agent'); await setId('sm_p', '9000000055'); await clickV('smrep', 'button[onclick="addSm()"]'); await T.wait(400);
  x = await J(`const s = db.smen.find(s => s.name === 'Raju Agent'); return s ? s.phone : null`); say('M300 salesman phone is saved', x === '9000000055', x);
  await go('smrep'); await setId('smf', '2026-12-01'); await setId('smt', '2026-12-20'); await clickV('smrep', `button[onclick^="SM_R="]`); await T.wait(300);
  x = await J(`return [SM_R.f, SM_R.t]`); say('M303-305 salesman report from/to dates and "show" button', x.join() === '2026-12-01,2026-12-20', x);

  /* interest */
  await go('intr'); await setId('in_p', '90'); await clickV('intr', `button[onclick^="db.settings.intPct"]`); await T.wait(300);
  x = await J(`return db.settings.intPct`); say('I307 interest % 90 is held at the 60 limit and saved', x === 60, x);
  await setId('in_p', '18'); await clickV('intr', `button[onclick^="db.settings.intPct"]`); await T.wait(300); say('I307b interest % 18 is saved', (await J(`return db.settings.intPct`)) === 18);

  /* TDS party select */
  await W.ev(`TX.ty = 'tds'; TX.pid = ''; 0`); await go('tds'); x = await J(`const s = [...document.querySelectorAll('#tdsView select')].find(s => /TX.pid=this.value/.test(s.getAttribute('onchange') || '')); if(!s) return null; const o = [...s.options].find(o => o.value === 'S1'); if(!o) return [...s.options].map(o => o.value); s.value = 'S1'; s.dispatchEvent(new Event('change', { bubbles:true })); return TX.pid`);
  say('T314 TDS party select: Arun Traders is picked', x === 'S1', x);

  /* salary month and mode */
  await go('sal'); await inV('sal', 'input[type="month"]', '2026-11', 'change'); await T.wait(300);
  x = await J(`return SAL.m`); const md = await J(`const s = [...document.querySelectorAll('#salView select')].find(s => /SAL.mode=this.value/.test(s.getAttribute('onchange') || '')); if(!s) return null; const o = [...s.options].find(o => !isCash(o.value)) || s.options[0]; s.value = o.value; s.dispatchEvent(new Event('change', { bubbles:true })); return [o.value, SAL.mode]`);
  say('S327-328 salary month November and payment mode are taken', x === '2026-11' && md && md[0] === md[1], [x, md]);

  /* barcode labels */
  await go('barcode'); await inV('barcode', 'input[placeholder]', 'Bisc'); await T.wait(200);
  x = await J(`return [...document.querySelectorAll('#bcTbl tr[data-n]')].map(r => r.dataset.n + ':' + (r.style.display === 'none' ? 'hide' : 'show')).join(',')`); say('B332 barcode search "Bisc" hides Motor', /biscuit:show/.test(x) && /motor:hide/.test(x), x);
  await W.ev(`(() => { const r = document.querySelector('#bcTbl tr[data-n="motor"] input'); r.value = '3'; r.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`); say('B333 label count 3 for Motor is taken', (await J(`return BC_SEL.A`)) === 3);
  x = await J(`const c = document.getElementById('bc_price'); if(!c) return null; const a = c.checked; c.click(); return [a, chk('bc_price')]`); say('B335 "print rate on label" tick can be turned off', x && x[0] === true && x[1] === false, x);

  /* BOM */
  await W.ev(`BOM_D = { iid:'', q:1, parts:[{ iid:'', q:1 }] }; 0`); await go('bom');
  await inV('bom', 'select[onchange="BOM_D.iid=this.value"]', 'A', 'change'); await inV('bom', 'input[oninput^="BOM_D.q="]', '5');
  x = await J(`return [BOM_D.iid, BOM_D.q]`); say('O337-338 BOM finished item and quantity made are taken', x.join() === 'A,5', x);

  /* cost centre report dates */
  await go('ccb'); await setId('ccf', '2026-12-01'); await setId('cct', '2026-12-15'); await clickV('ccb', `button[onclick^="CC_R="]`); await T.wait(300);
  x = await J(`return [CC_R.f, CC_R.t]`); say('C344-346 cost centre from/to dates and "show" button', x.join() === '2026-12-01,2026-12-15', x);

  /* owner approval switches */
  await go('apr'); await setId('apr_all', true); await setId('apr_jv', true); await W.ev(`aprSaveCfg(); 0`); await T.wait(300);
  x = await J(`return [db.settings.apr.all, db.settings.apr.jv]`); say('P350-351 "every staff bill" and "every staff journal" switches are saved', x.join() === 'true,true', x);

  /* reorder: tick and quantity decide the purchase order */
  await go('reord'); x = await J(`return [document.querySelectorAll('#reordView .roPick').length, document.querySelectorAll('#reordView .roQ').length]`);
  say('R356-357 reorder list has a tick and a quantity box for Biscuit', x[0] >= 1 && x[1] >= 1, x);
  await W.ev(`(() => { const q = document.querySelector('#reordView .roQ[data-id="M"]'); q.value = '7'; q.dispatchEvent(new Event('input', { bubbles:true })); return 1; })()`);
  b0 = await J(`return db.quotes.length`); await W.ev(`(() => { document.querySelectorAll('#reordView .roPick').forEach(c => c.checked = false); return 1; })()`); await W.ev(`roToPo(); 0`); await T.wait(500);
  say('R356b nothing ticked: no purchase order is made', (await J(`return db.quotes.length`)) === b0);
  await go('reord'); await W.ev(`(() => { const q = document.querySelector('#reordView .roQ[data-id="M"]'); q.value = '7'; q.dispatchEvent(new Event('input', { bubbles:true })); const c = document.querySelector('#reordView .roPick[data-id="M"]'); c.checked = true; return 1; })()`); await W.ev(`roToPo(); 0`); await T.wait(600);
  x = await J(`const q = db.quotes.length > ${b0} ? db.quotes[db.quotes.length - 1] : (typeof qDraft !== 'undefined' && qDraft && qDraft.ty === 'po' ? qDraft : null); return q ? [q.ty, (q.lines.find(l => l.iid === 'M') || {}).q] : null`);
  say('R357b Biscuit ticked with 7: a purchase order with 7 Biscuit is made', !!x && x[0] === 'po' && x[1] === 7, x);
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
