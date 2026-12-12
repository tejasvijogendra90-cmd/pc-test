// BROWSER=<path> PORT=<n> node lekha-tests/r5.js : stage 2 point 9 (fast daily billing), invented data only.
// A new shop: first bill, receipt, purchase and supplier payment, read back after opening the app again; then a run of bills,
// search in Hindi and English, an old bill opened and printed again on every paper size, and the payment QR.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._warns = []; warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return !l.some(w => w.stop); };
  window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = () => true;
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window._prints = []; window.print = () => { _prints.push(document.getElementById('print').innerHTML); };
  window._qa = []; if(!window._qr0){ window._qr0 = qrUrl; } qrUrl = a => { _qa.push(a); return _qr0(a); };
  window.rows = () => [...document.querySelectorAll('#gsr .gsRow')].map(r => r.innerText.replace(/\s+/g, ' ').trim());
  window.find = q => { globalSearch(q); return rows(); };
  window.ln = (id, q, r) => { const it = itemById(id); return { iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:0 }; };
  0`;
(async () => {
  const T = await two(1), [W] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8795) + '/app/index.html';
  const run = async code => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n" + R7.join("\\n")), 240000))])'); console.log(r); await W.ev('R7.length = 0'); };
  const open = async () => { await W.go(url); await T.wait(2500); await W.ev(LIB); await W.ev(H);
    /* the start screen: pull the lamp cord and press Enter, as the person does */
    await W.ev("await (async () => { if($id('lamp').classList.contains('show')){ $id('cord').click(); await sleep(700); await pcEnter(); await sleep(1200); } })()"); };
  await open();

  /* A. a new shop: setup, first bill, receipt, purchase, supplier payment */
  await run(`
    ok('A0 new profile opens with an empty book', db.invoices.length === 0 && db.purchases.length === 0 && db.payments.length === 0);
    db.settings.name = 'Naya Kirana'; db.settings.lang = 'hi'; db.settings.upi = 'nayakirana@upi'; db.settings.show.qr = true; db.settings.st = '08';
    db.customers.push({ id:'C1', name:'रमेश वर्मा', phone:'9000000501' }, { id:'C2', name:'Sunita Devi', phone:'9000000502' });
    db.suppliers.push({ id:'S1', name:'Laxmi Traders', phone:'9000000601' });
    db.items.push({ id:'I1', name:'चाय पत्ती 250g', unit:'pcs', sale:120, buy:90, stock:50, openingCost:90, gst:0, bc:'8900000000017' },
      { id:'I2', name:'Sugar 1kg', unit:'pcs', sale:48, buy:40, stock:100, openingCost:40, gst:0, bc:'8900000000024' });
    save(); await stored(); applyLang && applyLang();
    showTab('new'); editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'रमेश वर्मा', cd:'2026-12-12', lines:[] });
    scanCode('8900000000017'); scanCode('8900000000017'); scanCode('8900000000024');
    ok('A1 barcode scan adds lines (same code twice gives qty 2)', cur.lines.length === 2 && cur.lines[0].q === 2 && cur.lines[1].q === 1, cur.lines.map(l => [l.n, l.q]));
    _al = []; scanCode('1234'); ok('A2 unknown barcode: told, nothing added', cur.lines.length === 2 && _al.length === 1, _al);
    await saveInv(); const b1 = db.invoices[0];
    ok('A3 first bill saved: total 288, stock down (48, 99)', b1 && b1.total === 288 && itemById('I1').stock === 48 && itemById('I2').stock === 99, { no:b1 && b1.no, total:b1 && b1.total });
    showTab('rcpt'); ST.rcpt = [Object.assign(stBlank('rcpt', '2026-12-12'), { a:'c:C1', amt:200, mode:'Cash', bill:b1.no })]; document.dispatchEvent(new KeyboardEvent('keydown', { key:'s', ctrlKey:true, bubbles:true })); await sleep(300);
    const r1 = db.payments.find(p => p.ty === 'c');
    ok('A4 receipt of 200 against the first bill (Ctrl+S on the receipt screen): RCPT-0001, bill still due 88', r1 && r1.rno === 'RCPT-0001' && r1.amt === 200 && billDue(b1) === 88, { r:r1, due:billDue(b1) });
    LIST.purch = false; purchDraft = Object.assign(blankPurch(), { supplier:'Laxmi Traders', date:'2026-12-12', bill:'LT-501', lines:[ln('I2', 20, 40)] }); await savePurch(); await sleep(50);
    ok('A5 purchase LT-501 of 20 sugar: stock 119, Laxmi payable 800', itemById('I2').stock === 119 && r2p(partyBalance('s', 'S1')) === 800, { st:itemById('I2').stock, pay:partyBalance('s', 'S1') });
    showTab('pay'); ST.pay = [Object.assign(stBlank('pay', '2026-12-12'), { a:'s:S1', amt:500, mode:'Cash' })]; document.dispatchEvent(new KeyboardEvent('keydown', { key:'s', ctrlKey:true, bubbles:true })); await sleep(300);
    const y1 = db.payments.find(p => p.ty === 's');
    ok('A6 supplier payment of 500 (Ctrl+S on the payment screen): PAY number, Laxmi payable 300', y1 && /^PAY-/.test(y1.rno) && r2p(partyBalance('s', 'S1')) === 300, { y:y1 && y1.rno, pay:partyBalance('s', 'S1') });
    await stored();
  `);
  await open();
  await run(`
    const b1 = db.invoices[0], r1 = db.payments.find(p => p.ty === 'c'), y1 = db.payments.find(p => p.ty === 's');
    ok('A7 app opened again: bill, receipt, purchase, payment, stock and both balances kept', b1 && b1.total === 288 && r1 && r1.amt === 200 && y1 && y1.amt === 500 && db.purchases.length === 1
      && itemById('I1').stock === 48 && itemById('I2').stock === 119 && r2p(partyBalance('c', 'C1')) === 88 && r2p(partyBalance('s', 'S1')) === 300,
      { c:partyBalance('c', 'C1'), s:partyBalance('s', 'S1'), st:db.items.map(i => i.stock) });
  `);

  /* B. an experienced operator: bills one after another, with the keyboard and the barcode */
  await run(`
    const n0 = db.invoices.length, t0 = performance.now();
    for(let k = 0; k < 15; k++){
      document.dispatchEvent(new KeyboardEvent('keydown', { key:'1', altKey:true, bubbles:true })); await sleep(20);
      editingNo = null; cur = Object.assign(blankInv(), { cid:k % 2 ? 'C2' : 'C1', cn:k % 2 ? 'Sunita Devi' : 'रमेश वर्मा', cd:'2026-12-12', lines:[] });
      scanCode('8900000000024'); if(k % 3 === 0) scanCode('8900000000017');
      document.dispatchEvent(new KeyboardEvent('keydown', { key:'s', ctrlKey:true, bubbles:true })); for(let i = 0; i < 40 && db.invoices.length < n0 + k + 1; i++) await sleep(25);
    }
    const nos = db.invoices.slice(n0).map(i => i.no), secs = (performance.now() - t0) / 1000;
    ok('B1 Alt+1 then Ctrl+S, 15 bills in a row: 15 saved, numbers in order, none repeated', nos.length === 15 && new Set(nos).size === 15 && nos.every((x, i) => i === 0 || Number(digits(x)) === Number(digits(nos[i - 1])) + 1), { nos, secs:secs.toFixed(1) });
    ok('B2 stock after the run: tea 48 - 5 = 43, sugar 119 - 15 = 104', itemById('I1').stock === 43 && itemById('I2').stock === 104, db.items.map(i => i.stock));
    document.dispatchEvent(new KeyboardEvent('keydown', { key:'k', ctrlKey:true, bubbles:true })); ok('B3 Ctrl+K puts the cursor in the search box', document.activeElement && document.activeElement.id === 'gsq');
    await stored();
  `);
  await open();

  /* C. search: bills, purchases, receipts, payments, dues, old bills, in Hindi and English */
  await run(`
    const b1 = db.invoices[0], r1 = db.payments.find(p => p.ty === 'c'), y1 = db.payments.find(p => p.ty === 's'), p1 = db.purchases[0];
    ok('C0 opened again: 16 bills kept', db.invoices.length === 16, db.invoices.length);
    let r = find(b1.no); ok('C1 bill number finds the first bill, with what is still due', r.some(x => x.includes(b1.no) && x.includes('88')), r);
    r = find('रमेश'); ok('C2 customer name in Hindi finds the customer and his bills', r.some(x => x.includes('रमेश वर्मा') && /बाक़ी/.test(x)) && r.filter(x => x.includes(b1.no.slice(0, 3))).length >= 1, r);
    r = find('sunita'); ok('C3 customer name in English (small letters) finds her bills', r.some(x => x.includes('Sunita Devi')), r);
    r = find('LT-501'); ok('C4 supplier bill number finds the purchase', r.some(x => x.includes('LT-501') && x.includes('Laxmi')), r);
    r = find('laxmi'); ok('C5 supplier name finds the supplier and the purchase', r.some(x => x.includes('Laxmi Traders') && /देना/.test(x)) && r.some(x => x.includes('LT-501')), r);
    r = find('RCPT-0001'); ok('C6 receipt number finds the receipt', r.some(x => x.includes('RCPT-0001') && x.includes('200')), r);
    r = find(y1.rno.toLowerCase()); ok('C7 payment number finds the supplier payment', r.some(x => x.includes(y1.rno) && x.includes('Laxmi')), r);
    r = find('बकाया'); ok('C8 the word बकाया opens Outstanding', r.some(x => /Outstanding/.test(x)), r);
    r = find('पुराना बिल'); ok('C9 the words पुराना बिल open the sales list', r.some(x => /बिक्री सूची/.test(x)), r);
    r = find('udhar'); ok('C10 Hinglish udhar opens Outstanding', r.some(x => /Outstanding/.test(x)), r);
    r = find('चाय'); ok('C11 item name in Hindi finds the item with stock', r.some(x => x.includes('चाय पत्ती') && /43/.test(x)), r);
    r = find('8900000000024'); ok('C12 barcode finds the item', r.some(x => x.includes('Sugar 1kg')), r);
    document.querySelector('#gsr .gsRow') && find(p1.bill || p1.pno); document.querySelector('#gsr .gsRow').click(); await sleep(100);
    ok('C13 clicking the purchase opens it (supplier bill LT-501 on the page)', document.getElementById('modal').style.display === 'block' && /LT-501/.test(document.getElementById('modalBody').innerText)); closePreview();
    find('zzqx'); ok('C14 nothing found is said plainly', rows().length === 1 && /कुछ नहीं मिला/.test(rows()[0]));
  `);

  /* D. old bill opened and printed again on every paper; supplier payment voucher; QR for what is due */
  await run(`
    const b1 = db.invoices[0], y1 = db.payments.find(p => p.ty === 's'), last = db.invoices[db.invoices.length - 1];
    find(b1.no); document.querySelector('#gsr .gsRow:last-child') && [...document.querySelectorAll('#gsr .gsRow')].find(x => x.innerText.includes(b1.no)).click(); await sleep(100);
    ok('D1 old bill opened from search', document.getElementById('modal').style.display === 'block' && document.getElementById('modalBody').innerText.includes(b1.no));
    const sizes = { a4:'', a5:'128mm', thermal:'72mm', th58:'48mm' }, got = {};
    for(const p of Object.keys(sizes)){ db.settings.paper = p; _prints.length = 0; await printInv(b1); got[p] = _prints[0] || ''; }
    ok('D2 printed again on A4, A5, 80 mm and 58 mm: each has the bill number, total and its own width', Object.keys(sizes).every(p => got[p].includes(b1.no) && got[p].includes('288') && (sizes[p] ? got[p].includes('max-width:' + sizes[p]) : !/max-width:(128|72|48)mm/.test(got[p]))), Object.fromEntries(Object.entries(got).map(([k, v]) => [k, v.length])));
    db.settings.paper = 'a4'; closePreview();
    _qa.length = 0; invoiceHTML(b1); ok('D3 QR on the half paid old bill asks only for the 88 still due', _qa.length === 1 && _qa[0] === 88, _qa);
    _qa.length = 0; invoiceHTML(last); ok('D4 QR on an unpaid bill asks for its total', _qa.length === 1 && _qa[0] === last.total, { qa:_qa, total:last.total });
    db.payments.push({ id:'RQ1', ty:'c', pid:last.cid, amt:last.total, date:'2026-12-12', mode:'UPI', rno:'RCPT-0099', inv:last.no }); _qa.length = 0; const h = invoiceHTML(last);
    ok('D5 fully paid bill: no QR asking for money', _qa.length === 0 && !/class="qr"/.test(h), _qa); db.payments = db.payments.filter(p => p.id !== 'RQ1');
    _qa.length = 0; invoiceHTML(Object.assign(blankInv(), { cn:'Walk-in', cd:'2026-12-12', lines:[{ n:'x', q:1, r:50, gst:0, unit:'pcs' }] })); ok('D6 bill not saved yet: QR asks for its total (50)', _qa.length === 1 && _qa[0] === 50, _qa);
    openRcpt(y1.id); const t = document.getElementById('modalBody').innerText;
    ok('D7 supplier payment prints as a payment voucher with the supplier and what is still payable', /भुगतान वाउचर/.test(t) && t.includes('Laxmi Traders') && /किसे दिया/.test(t) && t.includes('300') && !/किससे मिला/.test(t), t.slice(0, 300));
    _prints.length = 0; [...document.querySelectorAll('#modalBody button')][0].click(); await sleep(300); ok('D8 the voucher prints', _prints.length === 1 && _prints[0].includes(y1.rno)); closePreview();
    const r1 = db.payments.find(p => p.ty === 'c'); openRcpt(r1.id); const t2 = document.getElementById('modalBody').innerText;
    ok('D9 customer receipt unchanged: received from रमेश वर्मा, balance 88 plus later bills', /पेमेंट रसीद/.test(t2) && /किससे मिला/.test(t2) && t2.includes('रमेश वर्मा')); closePreview();
    const sh = shareText(b1); ok('D10 share text has the shop, bill, total and UPI id', sh.includes('Naya Kirana') && sh.includes(b1.no) && sh.includes('288') && sh.includes('nayakirana@upi'), sh.slice(0, 200));
  `);

  /* E. the same in English */
  await run(`
    setLang('en'); await sleep(200);
    let r = find('old bill'); ok('E1 English: old bill opens the sales list', r.some(x => /Sales List/.test(x)), r);
    r = find('dues'); ok('E2 English: dues opens Outstanding', r.some(x => /Outstanding/.test(x)), r);
    const y1 = db.payments.find(p => p.ty === 's'); openRcpt(y1.id); const t = document.getElementById('modalBody').innerText;
    ok('E3 English voucher: PAYMENT VOUCHER, paid to', /PAYMENT VOUCHER/.test(t) && /Paid to/.test(t)); closePreview();
    r = find(db.invoices[0].no); ok('E4 English: bill found with Due', r.some(x => /Due/.test(x)), r);
    setLang('hi');
  `);
  await T.close(); process.exit(0);
})();
