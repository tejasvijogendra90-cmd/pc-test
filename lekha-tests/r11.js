// BROWSER=<path> PORT=<n> node lekha-tests/r11.js : stage 4 (F keys, the shortcut bar at the bottom, the calculator), invented data only.
// Keys are pressed as real key presses sent to the browser (not by calling the app's functions); saved bills are read back after opening the app again.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._warns = []; warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return !l.some(w => w.stop); };
  window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = () => true;
  window._toasts = []; window.toast = m => { _toasts.push(String(m)); };
  window.kbShop = () => normalize({ settings:{ name:'Key Test Shop', st:'08', lang:'hi', next:1, ro:true },
    customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301' }], suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401' }],
    items:[{ id:'I1', name:'Steel Almirah', unit:'pcs', sale:7900, buy:6000, stock:500, openingCost:6000, gst:5 }, { id:'I2', name:'Soap Box', unit:'pcs', sale:100, buy:80, stock:100, openingCost:80, gst:0 }] });
  window.ln = (id, q, r, x) => { const it = itemById(id); return Object.assign({ iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:it.gst }, x || {}); };
  window.act = () => document.activeElement; window.scBox = () => { let e = act(); while(e && e !== document.body){ const c = getComputedStyle(e); if(/(auto|scroll)/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 5) return e; e = e.parentElement; } return document.scrollingElement; };
  window.calcOn = () => !!($id('calcBox') && $id('calcBox').classList.contains('on'));
  0`;
const KEY = { F1:112, F2:113, F3:114, F4:115, F5:116, F6:117, F7:118, F8:119, F9:120, F10:121, F11:122, F12:123, Enter:13, Escape:27, '=':187 };
(async () => {
  const T = await two(2), [W, W2] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8791) + '/app/index.html', out = [];
  const say = (n, c, x) => { out.push((c ? 'PASS ' : 'FAIL ') + n + (c || x === undefined ? '' : ' :: ' + JSON.stringify(x))); console.log(out[out.length - 1]); };
  const ev = async code => { const r = await W.ev('await (async()=>{ ' + code + ' })()'); if(typeof r === 'string' && r.startsWith('ERR')) throw Error(r); return r; };
  const open = async () => { await W.go(url); await T.wait(2500); await W.ev(LIB); await W.ev(H); };
  /* a real key press: down (and held repeats) then up */
  const key = async (k, o = {}) => { const letter = k.length === 1 && /[a-z]/i.test(k), vk = KEY[k] || (letter ? k.toUpperCase().charCodeAt(0) : 0), code = KEY[k] && /^F/.test(k) ? k : k === '=' ? 'Equal' : letter ? 'Key' + k.toUpperCase() : k;
    const base = { key:k, code, windowsVirtualKeyCode:vk, nativeVirtualKeyCode:vk, modifiers:o.alt ? 1 : 0 };
    await W.send('Input.dispatchKeyEvent', Object.assign({ type:'rawKeyDown' }, base));
    for(let i = 0; i < (o.hold || 0); i++) await W.send('Input.dispatchKeyEvent', Object.assign({ type:'rawKeyDown', autoRepeat:true }, base));
    await W.send('Input.dispatchKeyEvent', Object.assign({ type:'keyUp' }, base)); await T.wait(o.wait || 250); };
  const type = async s => { await W.send('Input.insertText', { text:s }); await T.wait(80); };
  const click = async sel => { const p = JSON.parse(await ev(`const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return JSON.stringify({ x:r.left + r.width / 2, y:r.top + r.height / 2 });`));
    for(const t of ['mousePressed', 'mouseReleased']) await W.send('Input.dispatchMouseEvent', { type:t, x:p.x, y:p.y, button:'left', clickCount:1 }); await T.wait(250); };
  const tab = async () => ev('return tab + (LIST[tab] ? ":list" : "")');
  const newBill = async lines => { await ev(`LIST.new = false; showTab('new'); editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', lines:${lines} }); pvDraw('sale'); return 1;`); await T.wait(150); };

  for(const lang of (process.env.LANGS || 'hi,en').split(',')){
    await open(); await ev(`db = kbShop(); db.settings.lang = '${lang}'; await writeBook(db); return 1;`); await open(); await ev(`try{ localStorage.removeItem('tb_kbbar'); }catch(e){} kbToggle(false); return 1;`);
    const P = '[' + lang + '] ';

    /* 1. the bar: button, F12, remembered after opening again */
    say(P + 'bar hidden at first; the button says ' + (lang === 'hi' ? '"⌨ शॉर्टकट दिखाएँ"' : '"⌨ Show shortcuts"'), JSON.parse(await ev(`return JSON.stringify(!document.body.classList.contains('kbOn') && $id('kbTog').textContent === '⌨ ' + L('शॉर्टकट दिखाएँ', 'Show shortcuts'))`)));
    await click('#kbTog');
    say(P + 'button opens the bar with all 13 keys and the 8 F12 letters in ' + (lang === 'hi' ? 'Hindi' : 'English'), JSON.parse(await ev(`const b = $id('kbBar'); return JSON.stringify(document.body.classList.contains('kbOn') && getComputedStyle(b).display === 'flex' && b.querySelectorAll('[data-kb]').length === 21 && b.innerText.includes(L('नई बिक्री', 'New sale')) && b.innerText.includes(L('कैलकुलेटर', 'Calculator')))`)));
    await open();
    say(P + 'opened again: the bar is still shown (choice remembered)', JSON.parse(await ev(`return JSON.stringify(document.body.classList.contains('kbOn'))`)));
    await key('F12'); await key('Escape');
    say(P + 'F12 then Esc hides the bar and nothing else happens', JSON.parse(await ev(`return JSON.stringify(!document.body.classList.contains('kbOn') && !calcOn() && $id('modal').style.display !== 'block')`)));
    await open();
    say(P + 'opened again: the bar stays hidden (choice remembered)', JSON.parse(await ev(`return JSON.stringify(!document.body.classList.contains('kbOn'))`)));

    /* 2. each F key opens its screen */
    const want = { F2:'new', F3:'purch', F4:'rcpt', F5:'jv', F6:'pay', F7:'outs', F8:'stocksum' }, got = {};
    for(const k of Object.keys(want)){ await ev(`showTab('home'); return 1;`); await key(k); got[k] = await tab(); }
    say(P + 'F2 sale, F3 purchase, F4 receipt, F5 journal, F6 payment, F7 dues, F8 stock open their screens', Object.keys(want).every(k => got[k] === want[k]), got);
    await ev(`showTab('home'); return 1;`); await key('F11', { wait:600 });
    say(P + 'F11 opens the statement import with "bank statement" chosen', JSON.parse(await ev(`const s = $id('pdfEntryType'); const r = $id('modal').style.display === 'block' && s && s.value === 'bank'; closePreview(); return JSON.stringify(r)`)));
    const lt = {};
    await ev(`qDraft = Object.assign(blankQ('qt'), { cn:'Draft Party', lines:[ln('I2', 4, 100)] }); return 1;`);
    for(const [c, w] of [['o', 'list:so'], ['d', 'list:dc'], ['q', 'qt:qt:Draft Party'], ['r', 'dash'], ['g', 'help']]){ await ev(`showTab('home'); return 1;`); await key('F12'); await key(c); lt[c] = JSON.parse(await ev(`return JSON.stringify(tab === 'qt' ? (LIST.qt ? 'list:' + QT_T : 'qt:' + qDraft.ty + ':' + qDraft.cn) : tab)`)) === w; }
    lt.draft = JSON.parse(await ev(`const r = qDraft.cn === 'Draft Party' && qDraft.lines.length === 1 && qDraft.lines[0].q === 4; qDraft = blankQ('qt'); return JSON.stringify(r)`));
    for(const [c, sel] of [['y', null], ['b', '#bkP1']]){ await ev(`closePreview(); showTab('home'); return 1;`); await key('F12'); await key(c, { wait:500 }); lt[c] = JSON.parse(await ev(`return JSON.stringify($id('modal').style.display === 'block'${sel ? ` && !!document.querySelector('#modalBody ${sel}')` : ''})`)); await ev(`closePreview(); return 1;`); }
    await key('F12'); await key('c'); lt.c = JSON.parse(await ev(`const r = calcOn(); calcClose(false); return JSON.stringify(r)`));
    say(P + 'F12 then O order list, D challan list, Q quotation (the unfinished draft kept), R reports, Y year, B backup, G Help, C calculator', Object.values(lt).length === 9 && Object.values(lt).every(Boolean), lt);
    await key('F12'); await T.wait(5300); await key('q');
    say(P + 'F12 waits 5 seconds for a letter, then a letter is just a letter again', JSON.parse(await ev(`return JSON.stringify(tab !== 'qt')`)));
    await ev(`kbToggle(false); return 1;`);

    /* 2b. F7 the party in hand, F9 sale and purchase bills, F10 bill / voucher / report */
    await ev(`editingNo = null; LIST.new = false; cur = Object.assign(blankInv(), { cid:'C1', cn:'Mohan Kirana', lines:[ln('I2', 2, 100)] }); await saveInv();
      LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:'Gita Traders', bill:'GT-77', date:today(), lines:[ln('I2', 5, 80)] }); await savePurch();
      db.payments.push({ id:'PKB1', ty:'c', pid:'C1', amt:250, date:today(), mode:'Cash', rno:'RCPT-0909' }); db.journals.push({ id:'JKB1', date:today(), dr:'c:C1', cr:'sys:cash', amt:75, note:'kb test jv', kind:'jv' }); save(); await stored(); return 1;`);
    await newBill(`[ln('I2', 1, 100)]`); await key('F7', { wait:400 });
    const f7 = JSON.parse(await ev(`const o = $id('acBox'), r = { on:o.classList.contains('on'), name:(o.querySelector('h2') || {}).textContent, tab }; acClose(); return JSON.stringify(r)`));
    await ev(`LIST.purch = false; showTab('purch'); purchDraft = Object.assign(blankPurch(), { supplier:'Gita Traders' }); pvDraw('purch'); return 1;`); await key('F7', { wait:400 });
    const f7b = JSON.parse(await ev(`const o = $id('acBox'), r = { on:o.classList.contains('on'), name:(o.querySelector('h2') || {}).textContent, tab }; acClose(); purchDraft = blankPurch(); return JSON.stringify(r)`));
    say(P + 'F7 on a bill for Mohan Kirana opens his account; on a purchase from Gita Traders opens hers; with no party, the dues list', f7.on && f7.name === 'Mohan Kirana' && f7.tab === 'new' && f7b.on && f7b.name === 'Gita Traders' && got.F7 === 'outs', [f7, f7b, got.F7]);
    await ev(`showTab('home'); return 1;`); await key('F9', { wait:400 });
    const f9a = JSON.parse(await ev(`const t2 = $id('fkfR').innerText; return JSON.stringify({ sale:/🧾/.test(t2), pur:/📦/.test(t2), focus:act() === $id('fkfQ') })`));
    await type('GT-77'); await key('Enter', { wait:700 });
    const f9b = JSON.parse(await ev(`return JSON.stringify({ tab, ed:purchDraft.edit || '', sup:purchDraft.supplier, bill:purchDraft.bill })`));
    await key('F10', { wait:600 }); const f10p = (await ev(`const r = $id('modal').style.display === 'block' ? $id('modalBody').innerText : ''; closePreview(); return r`)).replace(/[,\s₹]/g, '');
    await ev(`showTab('home'); return 1;`); await key('F9', { wait:400 }); await type('Mohan'); await key('Enter', { wait:700 });
    const f9c = JSON.parse(await ev(`return JSON.stringify({ tab, ed:editingNo, cn:cur.cn })`));
    say(P + 'F9 lists sale and purchase bills; supplier bill GT-77 opens that purchase, "Mohan" opens his sale bill', f9a.sale && f9a.pur && f9a.focus && f9b.tab === 'purch' && !!f9b.ed && f9b.bill === 'GT-77' && f9c.tab === 'new' && !!f9c.ed && f9c.cn === 'Mohan Kirana', [f9a, f9b, f9c]);
    say(P + 'F10 on the purchase found with F9 shows its print preview (5 × 80 = 400)', f10p.includes('400.00'), f10p.slice(0, 200));
    await ev(`editingNo = null; cur = blankInv(); LIST.rcpt = false; showTab('rcpt'); return 1;`); await key('F10', { wait:500 });
    const v1 = (await ev(`const r = $id('fkVouPrev') ? $id('fkVouPrev').innerText : ''; closePreview(); return r`)).replace(/[,\s₹]/g, '');
    await ev(`LIST.jv = false; showTab('jv'); return 1;`); await key('F10', { wait:500 });
    const v2 = (await ev(`const r = $id('fkVouPrev') ? $id('fkVouPrev').innerText : ''; closePreview(); return r`)).replace(/[,\s₹]/g, '');
    await ev(`lastPdf = null; showTab('tb'); return 1;`); await T.wait(500); await key('F10', { wait:2500 });
    const v3 = JSON.parse(await ev(`return JSON.stringify({ pdf:!!lastPdf && /Trial/i.test(lastPdf.name) })`));
    say(P + 'F10: last saved receipt (₹250), journal voucher (₹75, Dr Mohan Kirana) and the trial balance report preview', v1.includes('250.00') && v2.includes('75.00') && v2.includes('MohanKirana') && v3.pdf, [v1.slice(0, 120), v2.slice(0, 120), v3]);

    /* 3. F1 = the screen's own save; a held F1 saves once */
    await newBill(`[ln('I2', 3, 100)]`); await ev(`pvFocus('sale', 0, 'q'); window._pvs = 0; const o = pvSave; window._pvo = o; pvSave = function(){ _pvs++; return o.apply(this, arguments); }; window._n0 = db.invoices.length; return 1;`);
    await key('F1', { hold:4, wait:1200 }); await key('F1', { wait:1200 });
    say(P + 'F1 held down and pressed again: the bill is saved once (same save as the Save button and Ctrl + S)', JSON.parse(await ev(`await stored(); pvSave = _pvo; return JSON.stringify(db.invoices.length === _n0 + 1 && lastOf(db.invoices).lines[0].q === 3)`)), await ev(`return JSON.stringify({ n:db.invoices.length - _n0, calls:_pvs, al:_al.slice(-2), w:_warns.slice(-2) })`));
    await ev(`showTab('rcpt'); window._sts = []; const o = stSave; window._sto = o; stSave = function(k){ _sts.push(k); }; return 1;`); await key('F1');
    say(P + 'F1 on the receipt screen runs the receipt screen\'s own save', JSON.parse(await ev(`stSave = _sto; return JSON.stringify(_sts.join() === 'rcpt')`)));
    await ev(`showTab('home'); openItemEd('I2'); return 1;`); await T.wait(300); await ev(`const i = [...$id('modalBody').querySelectorAll('input')].find(x => x.value === 'Soap Box'); i.value = 'Soap Box Big'; i.dispatchEvent(new Event('input', { bubbles:true })); i.dispatchEvent(new Event('change', { bubbles:true })); i.focus(); return 1;`);
    await key('F1', { wait:900 });
    say(P + 'F1 in the item window presses that window\'s save', JSON.parse(await ev(`await stored(); const r = itemById('I2').name === 'Soap Box Big' && $id('modal').style.display !== 'block'; itemById('I2').name = 'Soap Box'; save(); closePreview(); return JSON.stringify(r)`)));
    await ev(`showTab('home'); return 1;`); await key('F1');
    say(P + 'F1 on a screen with nothing to save: no change, a short message', JSON.parse(await ev(`return JSON.stringify(db.invoices.length === _n0 + 1 && _toasts.length > 0)`)));

    /* 4. calculator: 7900 + 2.75 into the rate, 59 pieces at 5% GST, round off; bill, opened again, print preview and PDF */
    await newBill(`[ln('I1', 59, 7900)]`); await ev(`pvFocus('sale', 0, 'r'); return 1;`);
    await key('=', { alt:true }); await ev(`$id('calcIn').select(); return 1;`); await type('7900+2.75'); await key('Enter', { wait:400 });
    const c1 = JSON.parse(await ev(`return JSON.stringify({ on:calcOn(), r:cur.lines[0].r, f:act().dataset.f, v:act().value })`));
    say(P + 'Alt + = from the rate box, 7900 + 2.75, Enter: rate 7902.75 is filled and the cursor is back in the rate box', !c1.on && c1.r === 7902.75 && c1.f === 'r', c1);
    await key('=', { alt:true }); await ev(`$id('calcIn').value = '59*7902.75'; $id('calcG').value = '5'; $id('calcI').checked = false; return 1;`); await click('#calcTaxAdd');
    const ct = JSON.parse(await ev(`const x = calcTax(466262.25, 5, 'add', false); return JSON.stringify({ x, txt:$id('calcTax').innerText.replace(/[,\s₹]/g, '') })`));
    say(P + 'calculator 59 × 7902.75 + GST 5%: taxable 466262.25, CGST 11656.56, SGST 11656.56, tax 23313.12, round off −0.37, total 489575.00', ct.x.base === 466262.25 && ct.x.cgst === 11656.56 && ct.x.sgst === 11656.56 && ct.x.tax === 23313.12 && ct.x.ro === -0.37 && ct.x.fin === 489575 && ['466262.25', '11656.56', '23313.12', '0.37', '489575.00'].every(s => ct.txt.includes(s)), ct);
    await key('Escape');
    await ev(`pvFocus('sale', 0, 'q'); return 1;`); await key('F1', { wait:1500 });
    const want4 = { tax:466262.25, cgst:11656.56, sgst:11656.56, gst:23313.12, ro:-0.37, tot:489575 }, bt = s => `const i = ${s}, x = totals(i); return JSON.stringify({ no:i.no, tax:r2p(x.rows.reduce((a, r) => a + r.pre, 0)), cgst:r2p(x.cgst), sgst:r2p(x.sgst), gst:r2p(x.gstAmt), ro:r2p(x.round), tot:r2p(x.total) })`;
    const b1 = JSON.parse(await ev(bt('lastOf(db.invoices)'))), same = b => Object.keys(want4).every(k => b[k] === want4[k]);
    say(P + 'bill saved with F1: taxable 466262.25, CGST 11656.56 + SGST 11656.56 = 23313.12, round off −0.37, total 489575.00 (same as the calculator)', same(b1), b1);
    await open();
    const b2 = JSON.parse(await ev(bt(`db.invoices.find(i => i.no === '${b1.no}')`)));
    say(P + 'app opened again: the same bill has the same figures', same(b2), b2);
    await ev(`showTab('list'); editInv('${b1.no}'); return 1;`); await T.wait(400); await key('F10', { wait:700 });
    const pv = (await ev(`return $id('modal').style.display === 'block' ? $id('modalBody').innerText : 'closed'`)).replace(/[,\s₹]/g, '');
    say(P + 'F10 print preview of the bill shows 466262.25, 11656.56, 23313.12, 0.37 and 489575.00', ['466262.25', '11656.56', '0.37', '489575.00'].every(s => pv.includes(s)) && (pv.includes('23313.12') || pv.split('11656.56').length > 2), pv.slice(0, 300));
    await ev(`closePreview(); return 1;`);
    const html = await ev(`return invoiceHTML(db.invoices.find(i => i.no === '${b1.no}'))`);
    await W2.go(url.replace('index.html', 'sw.js')); await T.wait(500); await W2.ev(`document.open(); document.write(${JSON.stringify(html)}); document.close(); 1`); await T.wait(800);
    const pdf = await W2.send('Page.printToPDF', { printBackground:true }), b64 = pdf.result && pdf.result.data;
    const ptxt = b64 ? (await ev(`const lib = await loadPdfJs(), b = atob(${JSON.stringify(b64)}), u = new Uint8Array(b.length); for(let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      const d = await lib.getDocument({ data:u }).promise; let t = ''; for(let p = 1; p <= d.numPages; p++){ const c = await (await d.getPage(p)).getTextContent(); t += c.items.map(x => x.str).join(' '); } return t;`)).replace(/[,\s₹]/g, '') : '';
    say(P + 'the bill printed to PDF reads 466262.25, 11656.56, 0.37 and 489575.00', !!ptxt && ['466262.25', '11656.56', '0.37', '489575.00'].every(s => ptxt.includes(s)), ptxt.slice(0, 300));

    /* 5. divide by zero and Esc leave the field as it was */
    await newBill(`[ln('I2', 2, 50)]`); await ev(`pvFocus('sale', 0, 'r'); return 1;`); await key('=', { alt:true }); await ev(`$id('calcIn').select(); return 1;`); await type('5/0'); await key('Enter');
    const z = JSON.parse(await ev(`return JSON.stringify({ on:calcOn(), err:$id('calcErr').textContent, r:cur.lines[0].r })`));
    say(P + '5 / 0: message "' + z.err + '", calculator stays open, the rate stays 50', z.on && /शून्य|zero/i.test(z.err) && z.r === 50, z);
    await key('Escape');
    const e1 = JSON.parse(await ev(`return JSON.stringify({ on:calcOn(), r:cur.lines[0].r, f:act().dataset.f, v:act().value })`));
    say(P + 'Esc closes it: rate still 50, cursor back in the rate box', !e1.on && e1.r === 50 && e1.f === 'r' && e1.v === '50', e1);
    await key('=', { alt:true }); await ev(`$id('calcIn').select(); return 1;`); await type('999'); await key('Escape');
    say(P + 'typed 999 then Esc: the rate stays 50', JSON.parse(await ev(`return JSON.stringify(cur.lines[0].r === 50 && !calcOn())`)));
    await ev(`act().blur(); showTab('home'); return 1;`); await key('=', { alt:true }); await type('12*3'); await key('Enter');
    say(P + 'opened from no field: Enter only shows = 36 and changes nothing', JSON.parse(await ev(`const r = calcOn() && /36/.test($id('calcOut').textContent) && $id('calcPut').style.display === 'none'; calcClose(false); return JSON.stringify(r)`)));

    /* 5b. a tax result goes into the field as shown; nothing is saved by itself; a changed sum clears the old tax result */
    const taxRun = async (sum, mode, g, extra) => { await ev(`cur.lines[0].r = 50; pvDraw('sale'); pvFocus('sale', 0, 'r'); return 1;`); await key('=', { alt:true }); await ev(`$id('calcIn').select(); return 1;`); await type(sum);
      await ev(`$id('calcG').value = '${g}'; $id('calcI').checked = false; return 1;`); await click(mode === 'add' ? '#calcTaxAdd' : '#calcTaxOut');
      const shown = await ev(`return $id('calcOut').textContent`); if(extra) await extra(); return shown; };
    await newBill(`[ln('I2', 1, 50)]`); await ev(`window._n5 = db.invoices.length; return 1;`);
    const k1 = await taxRun('100', 'add', 18); await key('Enter', { wait:700 }); const k1r = JSON.parse(await ev(`return JSON.stringify({ r:cur.lines[0].r, on:calcOn(), n:db.invoices.length - _n5, f:act().dataset.f })`));
    say(P + '100 + 18% GST shows "' + k1 + '"; Enter puts 118 in the rate box, the bill is not saved', /118/.test(k1) && k1r.r === 118 && !k1r.on && k1r.n === 0 && k1r.f === 'r', k1r);
    const k2 = await taxRun('100', 'add', 18); await click('#calcPut'); const k2r = JSON.parse(await ev(`return JSON.stringify({ r:cur.lines[0].r, on:calcOn(), n:db.invoices.length - _n5 })`));
    say(P + '100 + 18% GST, "Put the amount" button: 118 in the rate box, not saved', /118/.test(k2) && k2r.r === 118 && !k2r.on && k2r.n === 0, k2r);
    const k3 = await taxRun('118', 'out', 18); await key('Enter', { wait:700 }); const k3r = JSON.parse(await ev(`return JSON.stringify({ r:cur.lines[0].r, n:db.invoices.length - _n5 })`));
    say(P + '118 with 18% GST taken out shows "' + k3 + '"; Enter puts 100', /100/.test(k3) && k3r.r === 100 && k3r.n === 0, k3r);
    let k4t = ''; await taxRun('100', 'add', 18, async () => { await ev(`const i = $id('calcIn'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); return 1;`); await type('+1'); k4t = await ev(`return JSON.stringify({ out:$id('calcOut').textContent, tax:$id('calcTax').innerHTML })`); });
    await key('Enter', { wait:700 }); const k4 = JSON.parse(k4t), k4r = JSON.parse(await ev(`return JSON.stringify({ r:cur.lines[0].r, n:db.invoices.length - _n5 })`));
    say(P + 'after the tax result, the sum changed to 100+1: the old tax lines are cleared, the screen shows "' + k4.out + '", Enter puts 101', !k4.tax && /101/.test(k4.out) && k4r.r === 101 && k4r.n === 0, [k4, k4r]);

    /* 6. the bar keeps the bill, the scroll and the cursor */
    await newBill(`Array.from({ length:40 }, (_, i) => ln('I2', i + 1, 100))`); await ev(`pvFocus('sale', 25, 'r'); act().setSelectionRange(1, 1); window.scrollTo(0, 400); const b = scBox(); b.scrollTop = Math.min(300, b.scrollHeight - b.clientHeight); act().setSelectionRange(1, 1); return 1;`);
    const s0 = await ev(`return JSON.stringify({ c:JSON.stringify(cur.lines), y:Math.round(scrollY) + '/' + Math.round(scBox().scrollTop) + ' ' + (scBox().id || scBox().className || scBox().tagName), r:act().dataset.r, f:act().dataset.f, p:act().selectionStart })`);
    await click('#kbTog'); const s1 = await ev(`return JSON.stringify({ c:JSON.stringify(cur.lines), y:Math.round(scrollY) + '/' + Math.round(scBox().scrollTop) + ' ' + (scBox().id || scBox().className || scBox().tagName), r:act().dataset.r, f:act().dataset.f, p:act().selectionStart })`);
    await key('F12'); await key('Escape'); const s2 = await ev(`return JSON.stringify({ c:JSON.stringify(cur.lines), y:Math.round(scrollY) + '/' + Math.round(scBox().scrollTop) + ' ' + (scBox().id || scBox().className || scBox().tagName), r:act().dataset.r, f:act().dataset.f, p:act().selectionStart })`);
    say(P + 'bar shown with the button and hidden with F12: bill lines, scroll (' + JSON.parse(s0).y + ' px) and cursor (line 26, rate, position 1) unchanged', s0 === s1 && s0 === s2, [JSON.parse(s0).y, JSON.parse(s1).y, JSON.parse(s2).y, JSON.parse(s1).r, JSON.parse(s1).p]);

    /* 7. limited staff */
    await ev(`kbToggle(true); db.users = [{ id:'U1', name:'Owner', role:'admin', perms:{} }, { id:'U2', name:'Staff', role:'staff', perms:{ rep:false, setup:false, del:false } }]; CUR_USER = db.users[1]; showTab('home'); kbDraw(); return 1;`);
    const st = {}; for(const k of ['F7', 'F8', 'F11']){ await ev(`closePreview(); showTab('home'); _toasts = []; return 1;`); await key(k, { wait:400 }); st[k] = JSON.parse(await ev(`return JSON.stringify(tab === 'home' && $id('modal').style.display !== 'block' && _toasts.length > 0)`)); }
    for(const c of ['r', 'y', 'b']){ await ev(`closePreview(); showTab('home'); _toasts = []; return 1;`); await key('F12'); await key(c, { wait:400 }); st['F12+' + c] = JSON.parse(await ev(`return JSON.stringify(tab === 'home' && $id('modal').style.display !== 'block' && _toasts.length > 0)`)); }
    await ev(`showTab('home'); return 1;`); await key('F2'); st.F2 = (await tab()) === 'new';
    st.bar = JSON.parse(await ev(`return JSON.stringify(['F7', 'F8', 'F11', 'r', 'y', 'b'].every(k => document.querySelector('#kbBar [data-kb="' + k + '"]').classList.contains('off')) && !document.querySelector('#kbBar [data-kb="F2"]').classList.contains('off'))`));
    say(P + 'staff without reports or setup: F7, F8, F11, F12+R/Y/B refused with a message, F2 still works, refused keys shown faded', Object.values(st).every(Boolean), st);
    await ev(`CUR_USER = null; db.users = []; kbToggle(false); return 1;`);
  }
  const bad = out.filter(x => x.startsWith('FAIL')).length; console.log('RESULT ' + (out.length - bad) + '/' + out.length + ' passed');
  await T.close(); process.exit(0);
})();
