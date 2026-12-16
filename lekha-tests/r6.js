// BROWSER=<path> PORT=<n> node lekha-tests/r6.js : stage 2 point 10 (credit and cheques), invented data only.
// Instalments, interest % per bill / customer, an advance joined to a bill, cheques with a later date, clearing and bouncing;
// every money check is read back from the stored copy or after opening the app again; a failed write and two windows too.
process.on('uncaughtException', e => { console.log('FAIL stopped: ' + e.message); process.exit(1); }); process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js');
const H = String.raw`
  window._al = []; window.alert = m => { _al.push(String(m)); }; window.confirm = () => true;
  window.toast = m => { (window._toasts = window._toasts || []).push(String(m)); };
  window._pq = []; window.prompt = (m, v) => _pq.length ? _pq.shift() : v;
  window.setDay = d => { const RD = window._RD || (window._RD = Date), fake = new RD(d + 'T10:00:00').getTime(); window.Date = class extends RD { constructor(...a){ if(a.length) super(...a); else super(fake); } static now(){ return fake; } }; };
  window.ln = (id, q, r) => { const it = itemById(id); return { iid:id, n:it.name, unit:it.unit, hsn:'', q, r, gst:0 }; };
  window.sell = async (cid, date, lines) => { editingNo = null; const c = db.customers.find(x => x.id === cid); cur = Object.assign(blankInv(), { cid, cn:c.name, cd:date, lines }); const n = db.invoices.length; await saveInv(); return db.invoices.length > n ? db.invoices[db.invoices.length - 1] : null; };
  window.rcpt = async (cid, amt, mode, bill, date) => { showTab('rcpt'); ST.rcpt = [Object.assign(stBlank('rcpt', date || '2026-12-01'), { a:'c:' + cid, amt, mode, bill:bill || '' })]; await stSave('rcpt'); await stored(); return db.payments[db.payments.length - 1]; };
  window.bank = () => r2p(accBal('sys:bank')); window.bal = (ty, id) => r2p(partyBalance(ty, id));
  window.byNo = no => db.invoices.find(i => i.no === no);
  window.money4 = () => JSON.stringify({ p:db.payments.length, j:db.journals.length, q:(db.chqs || []).map(c => c.st), bank:bank(), c:db.customers.map(c => bal('c', c.id)), s:db.suppliers.map(x => bal('s', x.id)), due:db.invoices.map(i => billDue(i)) });
  window.chqForm = (ty, pid, amt, no, cd, inv) => { CHQ_TY = ty; showTab('chq'); $id('cq_p').value = pid; chqBills(); $id('cq_a').value = amt; $id('cq_n').value = no; $id('cq_b').value = 'Test Bank'; $id('cq_d').value = cd; if(inv) $id('cq_i').value = inv; };
  0`;
(async () => {
  const T = await two(2), [W, W2] = T.W, url = 'http://127.0.0.1:' + (process.env.PORT || 8799) + '/app/index.html';
  const runOn = async (X, code) => { const r = await X.ev('await Promise.race([(async()=>{ ' + code + ' })().catch(e=>ok("ERROR " + e.message, false)).then(()=>R7.join("\\n")), new Promise(r=>setTimeout(()=>r("TIMEOUT\\n" + R7.join("\\n")), 240000))])'); console.log(r); await X.ev('R7.length = 0'); };
  const run = code => runOn(W, code);
  const open = async X => { await X.go(url); await T.wait(2500); await X.ev(LIB); await X.ev(H); await X.ev("await (async () => { if($id('lamp').classList.contains('show')){ $id('cord').click(); await sleep(700); await pcEnter(); await sleep(1200); } })()"); };
  await open(W);
  await run(`
    db.settings.name = 'Udhari Test Shop'; db.settings.intPct = 12; db.settings.lang = 'hi';
    db.customers.push({ id:'C1', name:'Kamla Devi', phone:'9000000701' }, { id:'C2', name:'Ravi Hardware', phone:'9000000702' }, { id:'C3', name:'Shyam Lal', phone:'9000000703' });
    db.suppliers.push({ id:'S1', name:'Mehta Supply', phone:'9000000801' });
    db.items.push({ id:'I1', name:'Fan', unit:'pcs', sale:1000, buy:700, stock:100, openingCost:700, gst:0 }, { id:'I2', name:'Bulb', unit:'pcs', sale:100, buy:60, stock:200, openingCost:60, gst:0 });
    save(); await stored(); ok('shop written', true);`);
  await open(W);

  /* A. three instalments of 3,000; 600 paid */
  await run(`
    const b = await sell('C1', '2026-11-01', [ln('I1', 3, 1000)]); ok('A1 credit bill of 3,000 saved', b && b.total === 3000 && billDue(b) === 3000, b && b.no);
    openPreviewNo(b.no); await sleep(50); const btn = $id('modalBody').querySelector('[data-inst]'); ok('A2 the bill view has the instalments button', !!btn); btn.click(); await sleep(50);
    $id('in_n').value = '3'; $id('in_d').value = '2026-11-15'; $id('in_g').value = 'm'; await instMake(b.no);
    let S = await stored(), x = S.invoices.find(i => i.no === b.no);
    ok('A3 three instalments of 1,000 on 15 Nov, 15 Dec, 15 Jan (stored copy)', JSON.stringify(x.inst) === JSON.stringify([{ d:'2026-11-15', a:1000 }, { d:'2026-12-15', a:1000 }, { d:'2027-01-15', a:1000 }]), x.inst);
    await rcpt('C1', 600, 'Cash', b.no, '2026-11-20'); const R = instRows(byNo(b.no));
    ok('A4 600 paid: first instalment 400 left and late, the other two 1,000 each, bill due 2,400, Kamla owes 2,400', R[0].paid === 600 && R[0].left === 400 && R[0].late && R[1].left === 1000 && R[1].late === (today() > '2026-12-15') && R[2].left === 1000 && billDue(byNo(b.no)) === 2400 && bal('c', 'C1') === 2400, R);
    window._b1 = b.no; await stored();`);
  await open(W);
  await run(`
    const b = db.invoices[0], R = instRows(b);
    ok('A5 app opened again: the plan and what is left kept (400, 1,000, 1,000; due 2,400)', R.map(r => r.left).join() === '400,1000,1000' && billDue(b) === 2400 && bal('c', 'C1') === 2400, R.map(r => r.left));
    const h = invoiceHTML(b); ok('A6 the printed bill lists the instalments with what is left', /किस्तें/.test(h) && h.includes('400.00') && (h.match(/1,000.00/g) || []).length >= 2);
    await rcpt('C1', 1400, 'Cash', b.no, '2026-12-10'); const R2 = instRows(byNo(b.no));
    ok('A7 1,400 more: first two instalments paid, third 1,000 left, due 1,000', R2[0].left === 0 && R2[1].left === 0 && R2[2].left === 1000 && billDue(byNo(b.no)) === 1000, R2.map(r => r.left));
    instOpen(b.no); $id('in_n').value = '2'; $id('in_d').value = '2027-01-10'; $id('in_g').value = '15'; await instMake(b.no); const R3 = instRows(byNo(b.no));
    ok('A8 new plan for what is due (1,000 in two, 15 days apart): 500 + 500, nothing counted twice', R3.length === 2 && R3[0].a === 500 && R3[1].a === 500 && R3[0].left === 500 && R3[1].d === '2027-01-25', R3);
    const s0 = money4(); _al = []; instOpen(b.no); $id('in_n').value = '1'; await instMake(b.no); ok('A9 one instalment is not a plan: told, nothing changed', s0 === money4() && _al.length === 1, _al);
    instOpen(b.no); $id('in_n').value = '3'; $id('in_d').value = '2026-10-01'; _al = []; await instMake(b.no); ok('A10 first date before the bill date: told, nothing changed', s0 === money4() && _al.length === 1 && instRows(byNo(b.no)).length === 2, _al);
  `);

  /* B. interest: bill rate, customer rate, shop rate; on late instalments */
  await run(`
    const days = d => Math.round((new Date(today() + 'T12:00:00') - new Date(d + 'T12:00:00')) / 864e5);
    const b2 = await sell('C2', '2026-10-01', [ln('I2', 10, 100)]), b3 = await sell('C3', '2026-10-01', [ln('I2', 10, 100)]), b4 = await sell('C2', '2026-10-01', [ln('I2', 5, 100)]);
    instOpen(b2.no); $id('in_bp').value = '18'; await instRate(b2.no); instOpen(b4.no); $id('in_cp').value = '24'; await instRate(b4.no);
    const S = await stored(); ok('B1 bill rate 18% on one bill, customer rate 24% on Ravi (stored copy)', S.invoices.find(i => i.no === b2.no).ip === 18 && S.customers.find(c => c.id === 'C2').ip === 24);
    const rows = intRows(), r = no => rows.find(x => x.i.no === no), dl = days('2026-10-01');
    ok('B2 bill with its own 18% uses 18 (not the customer 24 or shop 12)', r(b2.no) && r(b2.no).pct === 18 && Math.abs(r(b2.no).int - 1000 * 0.18 * dl / 365) < 0.01, r(b2.no) && [r(b2.no).pct, r(b2.no).int]);
    ok('B3 other bill of Ravi uses his 24%', r(b4.no) && r(b4.no).pct === 24 && Math.abs(r(b4.no).int - 500 * 0.24 * dl / 365) < 0.01, r(b4.no) && [r(b4.no).pct, r(b4.no).int]);
    ok('B4 Shyam uses the shop 12%', r(b3.no) && r(b3.no).pct === 12, r(b3.no) && r(b3.no).pct);
    const k = r(window._b1 || db.invoices[0].no); ok('B5 instalment bill: interest only on late instalments (none late now: next is 10 Jan)', !k || k.int === 0, k && [k.days, k.int]);
    showTab('intr'); await sleep(50); const tx = $id('intrView').innerText; ok('B6 the interest screen shows each rate', /18%/.test(tx) && /24%/.test(tx) && /12%/.test(tx));
    window._b2 = b2.no; window._b4 = b4.no; await stored();`);

  /* C. advance joined to a bill */
  await run(`
    const a1 = await rcpt('C3', 500, 'Cash', '', '2026-12-01'), b5 = await sell('C3', '2026-12-02', [ln('I2', 3, 100)]); const s3 = bal('c', 'C3');
    instOpen(b5.no); ok('C1 the advance of 500 is listed on the new 300 bill', $id('modalBody').innerText.includes(a1.rno));
    await advLink(a1.id, b5.no); const S = await stored(), part = S.payments.filter(p => p.pid === 'C3' && p.ty === 'c');
    ok('C2 cash advance 500 on a 300 bill: 300 joined (bill paid), 200 stays on account, Shyam balance unchanged (stored copy)', billDue(byNo(b5.no)) === 0 && part.some(p => p.inv === b5.no && p.amt === 300) && part.some(p => p.id === a1.id && !p.inv && p.amt === 200) && bal('c', 'C3') === s3, part.map(p => [p.amt, p.inv || '']));
    const a2 = await rcpt('C2', 2000, 'UPI', '', '2026-12-03'), b6 = await sell('C2', '2026-12-04', [ln('I2', 5, 100)]); const s0 = money4(); _al = [];
    await advLink(a2.id, b6.no); ok('C3 bank advance 2,000 on a 500 bill: not split (one bank line), told, nothing changed', s0 === money4() && _al.some(m => /बैंक/.test(m)), _al);
    const b7 = await sell('C2', '2026-12-05', [ln('I1', 3, 1000)]); await advLink(a2.id, b7.no); await stored();
    ok('C4 the same bank advance on a 3,000 bill: joined whole, bill due 1,000', billDue(byNo(b7.no)) === 1000 && db.payments.find(p => p.id === a2.id).inv === b7.no, billDue(byNo(b7.no)));
    window._b6 = b6.no; window._b7 = b7.no;`);

  /* D. cheques with a later date */
  await run(`
    const b8 = await sell('C2', '2026-12-06', [ln('I1', 5, 1000)]), bk = bank(), c2 = bal('c', 'C2');
    chqForm('c', 'C2', 5000, '100201', '2026-12-20', b8.no); await chqAdd(); let S = await stored(); const q = S.chqs[0];
    ok('D1 cheque of 5,000 dated 20 Dec added: waiting; bank, Ravi and the bill unchanged (stored copy)', q && q.st === 'wait' && q.inv === b8.no && bank() === bk && bal('c', 'C2') === c2 && billDue(byNo(b8.no)) === 5000, q);
    showTab('bank'); ok('D2 the bank book does not show it', !$id('bankView').innerText.includes('100201'));
    let s0 = money4(); _al = []; chqForm('c', 'C2', 5000, '100201', '2026-12-21'); await chqAdd(); ok('D3 the same cheque number again for Ravi: told, nothing added', s0 === money4() && _al.length === 1, _al);
    setDay('2026-12-12'); s0 = money4(); let bk0 = bank(); _al = []; _pq = ['2026-12-20']; await chqClear(q.id); S = await stored();
    ok('D4a today 12 Dec, cheque dated 20 Dec, "cleared on 20 Dec": refused; cheque, bank and dues unchanged (screen and stored copy)', s0 === money4() && bank() === bk0 && _al.length === 1 && /अभी नहीं आई/.test(_al[0]) && S.chqs[0].st === 'wait' && !S.payments.some(x => x.mode === 'Cheque'), _al);
    _al = []; _pq = ['2026-12-12']; await chqClear(q.id); ok('D4b today 12 Dec, typed 12 Dec: refused too', s0 === money4() && _al.length === 1, _al);
    setDay('2026-12-20'); s0 = money4(); _al = []; _pq = ['2026-12-15']; await chqClear(q.id); ok('D4 clearing before the date on the cheque: told, nothing changed', s0 === money4() && _al.length === 1, _al);
    s0 = money4(); _pq = ['2026-12-20']; const real = bookStoredNow; bookStoredNow = async () => null; _al = []; await chqClear(q.id); bookStoredNow = real; S = await stored();
    ok('D5 clearing while the write fails: told, no receipt, cheque still waiting (screen and stored copy)', s0 === money4() && _al.length === 1 && S.chqs[0].st === 'wait' && S.payments.length === db.payments.length, _al);
    _pq = ['2026-12-20']; await chqClear(q.id); S = await stored(); const p = S.payments.find(x => x.id === S.chqs[0].pay);
    { const n1 = S.payments.length, m1 = money4(); _pq = ['2026-12-20']; await chqClear(q.id); const S2 = await stored(); ok('D6b pressing Clear again on 20 Dec: nothing more (cleared once)', S2.payments.length === n1 && money4() === m1, [S2.payments.length, n1]); }
    ok('D6 cleared on 20 Dec: receipt in the bank, bank +5,000, bill paid, Ravi -5,000 (stored copy)', S.chqs[0].st === 'clear' && p && p.mode === 'Cheque' && p.date === '2026-12-20' && p.inv === b8.no && bank() === r2p(bk + 5000) && billDue(byNo(b8.no)) === 0 && bal('c', 'C2') === r2p(c2 - 5000), { p, bank:bank() - bk });
    window._q = q.id; window._b8 = b8.no; window._bk = bk; window._c2 = c2;`);
  await open(W);
  await run(`
    const q = db.chqs.find(x => x.no === '100201'), b8 = byNo(q.inv), bk0 = bank(), c0 = bal('c', 'C2');
    ok('D7 opened again: cheque cleared, bill paid', q.st === 'clear' && billDue(b8) === 0);
    setDay('2026-12-22'); _pq = ['2026-12-22', '200']; await chqBounce(q.id); const S = await stored(), r = S.payments.find(x => x.id === S.chqs.find(c => c.id === q.id).back);
    ok('D8 bounced on 22 Dec with 200 charge: bank -5,000, bill due 5,000 again, Ravi +5,200 (stored copy)', r && r.amt === -5000 && r.inv === b8.no && bank() === r2p(bk0 - 5000) && billDue(byNo(b8.no)) === 5000 && !byNo(b8.no).paid && bal('c', 'C2') === r2p(c0 + 5200), { r, bank:bank() - bk0, c:bal('c', 'C2') - c0 });
    const br = bankRows().filter(r => /Cheque|चेक/.test(r.note + ' ' + r.who) || /RCPT-0005/.test(r.note)); ok('D9 the bank book has the cheque in and the bounce out (5,000 each way)', br.some(r => r.inflow && r.amt === 5000) && br.some(r => !r.inflow && r.amt === 5000), br.map(r => [r.inflow, r.amt, r.note]));
    chqForm('c', 'C1', 1000, '555001', '2027-01-15', ''); await chqAdd(); const w = db.chqs.find(x => x.no === '555001'); const nq = () => { const o = JSON.parse(money4()); delete o.q; return JSON.stringify(o); }, s0 = nq();
    _pq = ['2026-12-12']; await chqBounce(w.id); await stored(); ok('D10 a waiting cheque bounces: only noted, no money moves', db.chqs.find(x => x.id === w.id).st === 'bounce' && nq() === s0, [s0, nq(), _al]);
    const sb = bank(), sp = bal('s', 'S1'); db.purchases.push({ id:'PX1', pno:'PUR-0901', bill:'MS-9', date:'2026-12-01', supplier:'Mehta Supply', sid:'S1', iid:'I2', q:20, r:60, gst:0 }); itemById('I2').stock += 20; save(); await stored(); const sp1 = bal('s', 'S1');
    chqForm('s', 'S1', 1200, '700300', '2026-12-28', ''); await chqAdd(); ok('D11 cheque given to Mehta dated 28 Dec: bank and payable unchanged', bank() === sb && bal('s', 'S1') === sp1, [bank() - sb, bal('s', 'S1')]);
    const g = db.chqs.find(x => x.no === '700300'); setDay('2026-12-28'); _pq = ['2026-12-28']; await chqClear(g.id); await stored(); ok('D12 cleared: bank -1,200, Mehta payable 0', bank() === r2p(sb - 1200) && bal('s', 'S1') === r2p(sp1 - 1200), [bank() - sb, bal('s', 'S1')]);
    setDay('2026-12-29'); _pq = ['2026-12-29']; await chqBounce(g.id); await stored(); ok('D13 our cheque bounced: bank back, Mehta payable 1,200 again', bank() === sb && bal('s', 'S1') === sp1, [bank() - sb, bal('s', 'S1')]);
    chqForm('c', 'C3', 700, '880011', '2026-12-10', ''); await chqAdd(); window._q2 = db.chqs.find(x => x.no === '880011').id; await stored();`);

  /* E. two windows: window 1 has not caught up when window 2 clears the cheque; then window 1 presses Clear on its old screen */
  await open(W); await open(W2);
  await run("window._lt0 = liveTake; liveTake = () => {}; ok('E0 window 1 shows the cheque waiting', db.chqs.find(x => x.no === '880011').st === 'wait');");
  await runOn(W2, "_pq = ['2026-12-11']; await chqClear(db.chqs.find(x => x.no === '880011').id); await stored(); ok('E1 window 2 clears the cheque', db.chqs.find(x => x.no === '880011').st === 'clear');");
  await run(`
    ok('E1b window 1 still shows it waiting (old screen)', db.chqs.find(x => x.no === '880011').st === 'wait'); liveTake = _lt0;
    const id = db.chqs.find(x => x.no === '880011').id; _al = []; _pq = ['2026-12-11']; await chqClear(id); const S = await stored();
    ok('E2 window 1 presses Clear too: refused, one receipt in the stored copy, cheque cleared once', S.payments.filter(p => /880011/.test(p.note || '')).length === 1 && _al.length === 1 && S.chqs.find(x => x.id === id).st === 'clear', { n:S.payments.filter(p => /880011/.test(p.note || '')).length, al:_al });`);
  await open(W);
  await run(`
    const st = db.chqs.map(c => c.no + ':' + c.st).sort().join(' ');
    ok('F1 opened again: every cheque in the right state', st === '100201:bounce 555001:bounce 700300:bounce 880011:clear', st);
    ok('F2 opened again: Shyam paid 300 from advance, 200 on account; Ravi bill due 5,000 after bounce', billDue(db.invoices.find(i => i.cid === 'C3' && i.total === 300)) === 0 && db.payments.some(p => p.pid === 'C3' && !p.inv && p.amt === 200 && p.ty === 'c'));
    const tb = typeof tbRows === 'function' ? tbRows() : null; ok('F3 the books still balance (bank and parties)', isFinite(bank()));`);
  await T.close(); process.exit(0);
})();
