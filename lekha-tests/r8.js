// BROWSER=<path> PORT=<n> node lekha-tests/r8.js : stage 2 point 11 (stock and price), invented data only.
// Box / piece on a purchase, MRP stop, size and colour, rate by quantity, a dated offer, wholesale and party rates,
// a sale return going back to the same godown and batch, and a rate change leaving the saved bill and its profit as they were.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = () => true;
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window._warns = []; window.warnAsk = async l => { _warns.push(l.map(w => (w.stop ? 'STOP ' : '') + w.t)); return !l.some(w => w.stop); };
  window.ln = (id, q, r) => { const it = itemById(id); return { iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:it.gst || 0 }; };
  window.sell = async (cid, date, lines, extra) => { editingNo = null; const c = db.customers.find(x => x.id === cid); cur = Object.assign(blankInv(), { cid, cn:c.name, cd:date, lines }, extra || {}); const n = db.invoices.length; await saveInv(); await stored(); return db.invoices.length > n ? db.invoices[db.invoices.length - 1] : null; };
  0`;
(async () => {
  const T = await two(1), [W] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8805) + '/app/index.html';
  const run = async code => { const r = await W.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n" + R7.join("\\n")), 240000))])'); console.log(r); await W.ev('R7.length = 0'); };
  const open = async () => { await W.go(url); await T.wait(2500); await W.ev(LIB); await W.ev(H); await W.ev("await (async () => { if($id('lamp').classList.contains('show')){ $id('cord').click(); await sleep(700); await pcEnter(); await sleep(1200); } })()"); };
  await open();
  await run(`
    db.settings.name = 'Stock Test Shop'; db.settings.lang = 'hi';
    db.customers.push({ id:'C1', name:'Kamla Devi', phone:'9000000901' }, { id:'C2', name:'Ravi Hardware', phone:'9000000902', prates:{ I1:27 } });
    db.suppliers.push({ id:'S1', name:'Mehta Supply', phone:'9000000911' });
    db.godowns.push({ id:'G2', name:'Back Store' });
    db.items.push({ id:'I1', name:'Soap', unit:'pcs', sale:30, sale2:26, buy:20, stock:0, gst:0, alt:'Box', conv:12, mrp:35, size:'100 g', clr:'Red', qr:[{ q:10, r:28 }] },
      { id:'I2', name:'Oil Can', unit:'pcs', sale:100, buy:60, stock:0, gst:0 }, { id:'I3', name:'Tea Pack', unit:'pcs', sale:100, buy:70, stock:50, openingCost:70, gst:18, mrp:118 });
    save(); await stored(); ok('shop written', true);`);
  await open();

  /* A. 1 box = 12 pieces: buy 2 boxes on the purchase screen, sell 5 pieces, stock 19 */
  await run(`
    const S0 = await stored(), it0 = S0.items.find(i => i.id === 'I1');
    ok('A0 MRP, size, colour and quantity rate kept by the stored copy', it0.mrp === 35 && it0.size === '100 g' && it0.clr === 'Red' && JSON.stringify(it0.qr) === '[{"q":10,"r":28}]', it0);
    showTab('purch'); purchDraft = Object.assign(blankPurch(), { supplier:'Mehta Supply', date:'2026-12-01', bill:'MS-11', lines:[{ iid:'I1', n:'Soap', unit:'pcs', q:0, r:0, gst:0, batch:'', exp:'' }] }); pvDraw('purch'); pvInfo('purch', 0); await sleep(50);
    const v = $id('purchView'), b = v.querySelector('[data-alt="0"]'); ok('A1 the purchase line offers "+1 Box (12)"', !!b && /Box/.test(b.textContent), b && b.textContent);
    b.click(); await sleep(30); v.querySelector('[data-alt="0"]').click(); await sleep(30);
    const rb = v.querySelector('[data-altr="0"]'); rb.value = '240'; rb.dispatchEvent(new Event('change', { bubbles:true })); await sleep(30);
    ok('A2 two boxes = 24 pieces; 240 a box = 20 a piece', purchDraft.lines[0].q === 24 && Math.abs(purchDraft.lines[0].r - 20) < 1e-9, purchDraft.lines[0]);
    await pvSave('purch'); const S = await stored(), p = S.purchases.find(x => x.iid === 'I1');
    ok('A3 purchase saved: 24 pieces at 20, stock 24 (stored copy)', p && p.q === 24 && p.r === 20 && S.items.find(i => i.id === 'I1').stock === 24, { p, st:S.items.find(i => i.id === 'I1').stock });
    const s1 = await sell('C1', '2026-12-02', [ln('I1', 5, 30)]); const S2 = await stored();
    ok('A4 5 pieces sold: stock 19 (stored copy), shown as 1 Box + 7', s1 && S2.items.find(i => i.id === 'I1').stock === 19 && /Box/.test(altQty(itemById('I1'), 19)), [S2.items.find(i => i.id === 'I1').stock, altQty(itemById('I1'), 19)]);
    window._b1 = s1.no;`);
  await open();
  await run(`
    const it = itemById('I1'), b = db.invoices.find(i => i.lines.some(l => l.iid === 'I1'));
    ok('A5 opened again: stock 19, the bill keeps 5 at 30', it.stock === 19 && b.lines[0].q === 5 && b.lines[0].r === 30, [it.stock, b.lines[0]]);
    window._bno = b.no; window._cost0 = b.lines[0].saleCost; window._tot0 = b.total;`);

  /* B. rate by quantity, offer dates, wholesale and party rate, MRP */
  await run(`
    const it = itemById('I1'); editingNo = null; cur = Object.assign(blankInv(), { cid:'C1', cn:'Kamla Devi', cd:'2026-12-05', lines:[] });
    ok('B1 rate for 1 piece 30, for 12 pieces 28 (10 or more)', itemRate(it, 1) === 30 && itemRate(it, 12) === 28, [itemRate(it, 1), itemRate(it, 12)]);
    cur.lines = [Object.assign(ln('I1', 1, itemRate(it, 1)))]; cur.lines[0].q = 12; schemeFq(0); const r12 = cur.lines[0].r; cur.lines[0].q = 3; schemeFq(0); const r3 = cur.lines[0].r;
    cur.lines[0].r = 29; cur.lines[0].q = 12; schemeFq(0); const hand = cur.lines[0].r;
    ok('B2 typing the quantity moves the filled rate (12 → 28, 3 → 30); a rate typed by hand (29) stays', r12 === 28 && r3 === 30 && hand === 29, [r12, r3, hand]);
    { const put = (r, f, v) => { const e = document.querySelector('#newView [data-r="' + r + '"][data-f="' + f + '"]'); e.focus(); e.value = v; e.dispatchEvent(new Event('input', { bubbles:true })); e.dispatchEvent(new Event('change', { bubbles:true })); };
      LIST.new = false; showTab('new'); cur.lines = [ln('I1', 1, itemRate(it, 1)), ln('I1', 1, itemRate(it, 1))]; pvDraw('sale');
      put(0, 'r', '30'); put(0, 'q', '12'); put(1, 'q', '12'); const h30 = cur.lines[0].r, a28 = cur.lines[1].r;
      ok('B2b on the bill screen: ₹30 typed by hand (same as the app rate 30), quantity 12 → stays ₹30; the line not typed → ₹28', h30 === 30 && a28 === 28, [h30, a28]); }
    it.off = { r:25, f:'2026-12-10', t:'2026-12-20' }; cur.cd = '2026-12-15'; const inO = itemRate(it, 1); cur.cd = '2026-12-25'; const outO = itemRate(it, 1); cur.cd = '2026-12-09'; const befO = itemRate(it, 1); delete it.off;
    ok('B3 offer 25 from 10 to 20 Dec: 25 on 15 Dec, 30 on 25 Dec and 9 Dec', inO === 25 && outO === 30 && befO === 30, [inO, outO, befO]);
    cur.rl = 'w'; const w = itemRate(it, 12); cur.rl = ''; cur.cid = 'C2'; const pr = itemRate(it, 12); cur.cid = 'C1';
    ok('B4 wholesale list gives 26 and Ravi\\'s own rate 27, even for 12 pieces', w === 26 && pr === 27, [w, pr]);
    cur.lines = [ln('I1', 2, 36)]; let W = saleWarnings(), st = W.find(x => x.stop && /MRP/.test(x.t));
    cur.lines = [ln('I1', 2, 35)]; const W2 = saleWarnings().find(x => /MRP/.test(x.t));
    cur.lines = [ln('I3', 1, 101)]; const W3 = saleWarnings().find(x => /MRP/.test(x.t)); cur.lines = [ln('I3', 1, 100)]; const W4 = saleWarnings().find(x => /MRP/.test(x.t));
    ok('B5 MRP: Soap at 36 (MRP 35) stops, at 35 passes; Tea 101 + 18% = 119.18 (MRP 118) stops, 100 + 18% = 118 passes', !!st && !W2 && !!W3 && !W4, { st:st && st.m, W2, W3:W3 && W3.m, W4 });
    const n0 = (await stored()).invoices.length; _warns = []; const nb = await sell('C1', '2026-12-05', [ln('I1', 2, 36)]);
    ok('B6 a bill above MRP is not saved (stored copy unchanged)', !nb && (await stored()).invoices.length === n0 && _warns.some(w => w.some(x => /^STOP .*MRP/.test(x))), _warns);
    const b10 = await sell('C1', '2026-12-05', [ln('I1', 12, itemRate(it, 12))]); ok('B7 a 12-piece bill at 28 saved, stock 7', b10 && b10.lines[0].r === 28 && (await stored()).items.find(i => i.id === 'I1').stock === 7, b10 && b10.lines[0]);`);

  /* C. item window: new fields saved; a rate change leaves the old bill and its profit */
  await run(`
    openItemEd('I1'); await sleep(50); const set = (id, v) => { const e = $id(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles:true })); };
    set('ie_qr', '10:28, 50:26'); set('ie_or', '24'); set('ie_of', '2026-12-10'); set('ie_ot', '2026-12-31'); IED.sale = 40; _al = []; saveItemEd(0); await sleep(200); const refused = _al.length === 1 && /MRP/.test(_al[0]) && (await stored()).items.find(i => i.id === 'I1').sale === 30;
    ok('C0 retail rate 40 above MRP 35 in the item window: told, not saved', refused, _al);
    IED.sale = 34; IED.buy = 25; saveItemEd(0); await sleep(300);
    const S = await stored(), it = S.items.find(i => i.id === 'I1'), b = S.invoices.find(i => i.no === _bno);
    ok('C1 item window saves rate by quantity (10:28, 50:26) and the offer 24 for 10–31 Dec; MRP, size, colour kept', JSON.stringify(it.qr) === '[{"q":10,"r":28},{"q":50,"r":26}]' && it.off && it.off.r === 24 && it.off.f === '2026-12-10' && it.off.t === '2026-12-31' && it.mrp === 35 && it.size === '100 g' && it.clr === 'Red', it);
    ok('C2 rate 30 → 34 and buy 20 → 25: the saved bill keeps 5 × 30 = 150 and its cost per piece', b.lines[0].r === 30 && b.total === _tot0 && b.lines[0].saleCost === _cost0, [b.lines[0].r, b.total, b.lines[0].saleCost, _cost0]);`);
  await open();
  await run(`
    const it = itemById('I1'), b = db.invoices[0];
    const rows = totals(b).rows, prof = r2p(rows[0].pre - rows[0].q * (b.lines[0].saleCost ?? 20));
    ok('C3 opened again: offer and quantity rates kept; old bill 150, profit 50 (5 × (30 − 20))', it.off && it.off.r === 24 && it.qr.length === 2 && b.total === 150 && prof === 50, { off:it.off, qr:it.qr, tot:b.total, prof, cost:b.lines[0].saleCost });`);

  /* D. a sale return goes back to the same godown and batch */
  await run(`
    const P = async (gd, batch, q, r, bill) => { purchDraft = Object.assign(blankPurch(), { supplier:'Mehta Supply', date:'2026-12-03', bill, gd, lines:[{ iid:'I2', n:'Oil Can', unit:'pcs', q, r, gst:0, batch, exp:'2027-06-30' }] }); await savePurch(); await stored(); };
    await P('G2', 'B1', 10, 60, 'MS-21'); await P('', 'B2', 10, 62, 'MS-22');
    const b = await sell('C1', '2026-12-06', [Object.assign(ln('I2', 3, 100), { bt:'B1' })], { gd:'G2' });
    const row = () => btRows('I2').find(r => r.gd === 'G2' && r.bt === 'B1') || {};
    ok('D1 3 cans sold from Back Store batch B1: 7 left there, main B2 still 10', b && row().left === 7 && (btRows('I2').find(r => r.gd === 'main' && r.bt === 'B2') || {}).left === 10, btRows('I2').map(r => [r.gd, r.bt, r.left]));
    noteDraft.cn = { pid:'C1', iid:'I2', q:1, r:100, date:'2026-12-07', inv:b.no, reason:'' }; await saveNote('cn'); const S = await stored(), n = S.notes.find(x => x.ty === 'cn' && x.iid === 'I2');
    ok('D2 1 can returned on that bill: the note is in Back Store, batch B1; 8 there now (stored copy)', n && n.gd === 'G2' && n.bt === 'B1' && row().left === 8, { n, rows:btRows('I2').map(r => [r.gd, r.bt, r.left]) });`);
  await open();
  await run(`
    const r = btRows('I2'), a = r.find(x => x.gd === 'G2' && x.bt === 'B1') || {}, m = r.find(x => x.gd === 'main' && x.bt === 'B2') || {};
    ok('D3 opened again: Back Store B1 8, main B2 10, total stock 18', a.left === 8 && m.left === 10 && itemById('I2').stock === 18, r.map(x => [x.gd, x.bt, x.left]));`);
  await T.close();
})();
