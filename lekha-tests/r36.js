// BROWSER=<path> PORT=<n> node lekha-tests/r36.js : round 4a of the per-control checks - home screen buttons and amount tiles, and the help screen links. Invented data only.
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
  /* round 4a: home screen buttons and tiles, and the help screen links */
  const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
  let x;
  await fresh(`db.items[1].minQty = 100`); await sale(1, 100); await key('F1'); await pur(40); await key('F1'); await clr();
  const home = async () => { await W.ev(`showTab('home'); 0`); await T.wait(500); };
  const press = async re => { await home(); const r = await J(`const b = [...document.querySelectorAll('#homeView button, #homeView [onclick]')].find(b => ${re}.test(b.innerText.replace(/\\s+/g, ' '))); if(!b) return null; const txt = b.innerText.replace(/\\s+/g, ' ').trim(); b.click(); return txt`); await T.wait(600); return [r, await J(`return tab`), await J(`return document.getElementById('modal').style.display`)]; };
  const money2 = s => Number(String(s).replace(/[^0-9.]/g, '').replace(/^\./, ''));
  for(const [nm, re, want] of [['H260 purchase', '/^ख़रीद/', 'purch'], ['H261 receipt', '/^रसीद/', 'rcpt'], ['H262 payment', '/^पेमेंट/', 'pay'], ['H263 new bill', '/नया बिल/', 'new']]){
    x = await press(re); say(`${nm} button opens its screen`, x[0] && x[1] === want, x); }
  x = await press('/डैशबोर्ड/'); say('H259 dashboard button opens the owner dashboard', x[0] && x[1] !== 'home' || x[2] === 'block', x);
  const tile = async (re, amt, nm) => { await home(); const t0 = await J(`const b = [...document.querySelectorAll('#homeView button, #homeView [onclick]')].find(b => ${re}.test(b.innerText.replace(/\\s+/g, ' '))); return b ? b.innerText.replace(/\\s+/g, ' ').trim() : null`);
    const ok = t0 && Math.abs(money2(t0.replace(/^[^₹]*₹/, '')) - amt) < 0.01; const y = await press(re); say(`${nm}: shows ₹${amt} and opens its details`, ok && (y[1] !== 'home' || y[2] === 'block'), [t0, y]); };
  await tile('/आज बिक्री/', 118, 'H265 today sale'); await tile('/इस महीने/', 118, 'H266 this month'); await tile('/लेना है/', 118, 'H267 to receive');
  await tile('/देना है/', 94.4, 'H268 to pay'); await tile('/हाथ में कैश/', 0, 'H269 cash in hand'); await tile('/बैंक में/', 0, 'H270 in bank');
  await home(); x = await J(`const b = [...document.querySelectorAll('#homeView button, #homeView [onclick]')].find(b => /स्टॉक कम/.test(b.innerText)); return b ? b.innerText.replace(/\\s+/g, ' ').trim() : null`);
  const y = await press('/स्टॉक कम/'); say('H272 low-stock button shows 1 (Biscuit under its minimum) and opens the list', !!x && /1/.test(x) && (y[1] !== 'home' || y[2] === 'block'), [x, y]);
  await W.ev(`showTab('help'); 0`); await T.wait(500); x = await J(`return [...document.querySelectorAll('#helpView a')].map(a => a.getAttribute('href') || '')`);
  say('P374 help email link goes to the support address of the business domain', x.includes('mailto:support@tejsoftware.com') && !x.some(h => /gmail/.test(h)), x.filter(h => /mailto/.test(h)));
  say('P375 help privacy link is there and the page exists', x.some(h => /privacy-policy\.html$/.test(h)) && fs.existsSync(path.join(ROOT, 'privacy-policy.html')));
  say('P376 help terms link is there and the page exists', x.some(h => /terms\.html$/.test(h)) && fs.existsSync(path.join(ROOT, 'terms.html')));
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
