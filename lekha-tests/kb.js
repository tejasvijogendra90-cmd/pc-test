// Shared by the keyboard tests (r50 to r59). A new empty browser profile, a local copy of the app, no internet address is contacted, invented data only.
// Keys are sent to the browser as real key presses; nothing here calls the app's own key handling.
const two = require('../pr3-tests/two.js'), LIB = require('../pr3-tests/lib.js'), fs = require('fs'), path = require('path');
const VK = { Enter:13, Escape:27, Tab:9, Backspace:8, Delete:46, Insert:45, ArrowLeft:37, ArrowUp:38, ArrowRight:39, ArrowDown:40, Home:36, End:35, PageUp:33, PageDown:34, ' ':32, '=':187, '-':189, '/':191, '.':190, ',':188, '?':191 };
for(let i = 1; i <= 12; i++) VK['F' + i] = 111 + i;
const NP = { '0':96, '1':97, '2':98, '3':99, '4':100, '5':101, '6':102, '7':103, '8':104, '9':105, '*':106, '+':107, '-':109, '.':110, '/':111 }, NC = { '*':'Multiply', '+':'Add', '-':'Subtract', '.':'Decimal', '/':'Divide' };
/* the licence screen is not part of these tests: with no server address the app runs as before */
const PRE = `(() => { const f = () => { try{ if(typeof SUB !== 'undefined'){ SUB.api = ''; SUB_OK = true; } localStorage.setItem('rejobahi-guide-seen', '1'); localStorage.setItem('rejobahi-acc-seen', '1'); const w = document.getElementById('subWall'); if(w) w.style.display = 'none'; const b = document.getElementById('subBar'); if(b) b.style.display = 'none'; }catch(e){} }; const t = setInterval(f, 5); setTimeout(() => { clearInterval(t); const u = setInterval(f, 200); setTimeout(() => clearInterval(u), 60000); }, 6000); })();`;
module.exports = async function(name, opt = {}){
  process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.stack || e)); process.exit(1); });
  const T = await two(1), W = T.W[0], url = 'http://127.0.0.1:' + (process.env.PORT || 8771) + '/app/index.html', res = []; let bad = 0;
  if(process.env.SLOW) await W.send('Emulation.setCPUThrottlingRate', { rate:Number(process.env.SLOW) }); await W.send('Network.enable'); await W.send('Network.setBlockedURLs', { urls:['*tejsoftware*'] }); await W.send('Page.addScriptToEvaluateOnNewDocument', { source:PRE });
  const K = { T, W, res, wait:T.wait,
    say:(n, c, x) => { if(!c) bad++; const l = (c ? 'PASS ' : 'FAIL ') + n + (x === undefined ? '' : ' :: ' + (typeof x === 'string' ? x : JSON.stringify(x)).slice(0, 500)); res.push(l); console.log(l); return !!c; },
    ev:async c => { const r = await W.ev('await (async()=>{ ' + c + ' })()'); if(typeof r === 'string' && r.startsWith('ERR')) throw Error(r + '\n in: ' + c.slice(0, 200)); return r; },
    j:async c => JSON.parse(await K.ev('const _r = await (async()=>{ ' + c + ' })(); return JSON.stringify(_r === undefined ? null : _r)')),
    open:async (sh, go) => { await W.go(url); await T.wait(700); for(let i = 0; i < 60 && (await W.ev(`document.readyState === 'complete' && typeof normalize === 'function' && typeof knFirst === 'function'`)) !== true; i++) await T.wait(250); /* a busy computer needs longer to open the page */ await W.ev(LIB); await W.ev(`window.confirm = m => { (window._cf = window._cf || []).push(String(m)); return true; }; window._ts = []; { const o = toast; toast = window.toast = m => { _ts.push(String(m)); return o(m); }; } 0`); if(sh){ await K.ev(`db = ${sh}; await writeBook(db); return 1`); await K.open(); } },
    /* one real key press; hold = extra repeats while it is held down */
    key:async (k, o = {}) => { const np = o.np, let1 = k.length === 1 && /[a-z]/i.test(k), dig = k.length === 1 && /[0-9]/.test(k), vk = np ? (k === 'Enter' ? 13 : NP[k]) : VK[k] || (let1 || dig ? k.toUpperCase().charCodeAt(0) : 0);
      const code = np ? 'Numpad' + (k === 'Enter' ? 'Enter' : NC[k] || k) : let1 ? 'Key' + k.toUpperCase() : dig ? 'Digit' + k : k === ' ' ? 'Space' : k === '=' ? 'Equal' : k === '?' || k === '/' ? 'Slash' : k;
      const mod = (o.alt ? 1 : 0) | (o.ctrl ? 2 : 0) | (o.shift ? 8 : 0), text = k === 'Enter' ? '\r' : k.length === 1 && !o.alt && !o.ctrl ? k : '', b = { key:k, code, windowsVirtualKeyCode:vk, nativeVirtualKeyCode:vk, modifiers:mod, isKeypad:!!np, location:np ? 3 : 0 };
      const dn = r => W.send('Input.dispatchKeyEvent', Object.assign({ type:text ? 'keyDown' : 'rawKeyDown', autoRepeat:!!r }, b, text ? { text } : {}, k === 'a' && o.ctrl ? { commands:['selectAll'] } : {}));
      await dn(); for(let i = 0; i < (o.hold || 0); i++) await dn(1); await W.send('Input.dispatchKeyEvent', Object.assign({ type:'keyUp' }, b)); if(o.wait !== 0) await T.wait(o.wait || 25); },
    keys:async (l, o) => { for(const k of l.split(' ')) await K.key(k, o); },
    type:async (s, o) => { for(const c of String(s)) if(/[\x20-\x7e]/.test(c)) await K.key(c, Object.assign({ wait:0 }, o)); else await W.send('Input.insertText', { text:c }); await T.wait(30); },
    click:async (sel, n = 1) => { const p = await K.j(`const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({ block:'nearest' }); const r = e.getBoundingClientRect(); return { x:r.left + r.width / 2, y:r.top + r.height / 2 };`); for(const t of ['mousePressed', 'mouseReleased']) await W.send('Input.dispatchMouseEvent', { type:t, x:p.x, y:p.y, button:'left', clickCount:n }); await T.wait(80); },
    at:() => K.j(`const a = document.activeElement, r = a.getBoundingClientRect(); return { tag:a.tagName, id:a.id, d:Object.assign({}, a.dataset), v:a.value === undefined ? '' : String(a.value), t:(a.innerText || '').trim().slice(0, 60), cls:a.className, seen:r.width > 0 && r.top >= 0 && r.bottom <= innerHeight + 1, tab }`),
    size:(w, h, s = 1) => W.send('Emulation.setDeviceMetricsOverride', { width:Math.round(w / s), height:Math.round(h / s), deviceScaleFactor:s, mobile:false }),
    shot:async n => { if(!process.env.SHOT) return; const r = await W.send('Page.captureScreenshot', { format:'png' }); fs.writeFileSync(path.join(process.env.SHOT, n + '.png'), Buffer.from(r.result.data, 'base64')); },
    end:async () => { const lg = W.log.splice(0).filter(x => !/ERR_BLOCKED|Failed to fetch|NetworkError/i.test(x)); K.say('no error in the browser console', !lg.length, lg.slice(0, 4)); console.log(`== ${name}: ${res.length - bad} of ${res.length} passed`); await T.close(); process.exit(bad ? 1 : 0); } };
  { const e0 = K.end; K.end = async () => { if(bad) try{ await K.shot('fail-' + name); }catch(e){} return e0(); }; }
  if(!opt.long) setTimeout(() => { console.log('FAIL timeout'); process.exit(1); }, (opt.max || 110) * 1000).unref();
  return K;
};
/* a middle-sized shop: 2 customers and suppliers, a few items, accounts */
module.exports.SHOP = `normalize({ settings:{ name:'Keyboard Test Shop', st:'08', lang:'hi', next:1, ro:true, zipOn:false, bkAsked:true }, obs:{ 'sys:cash':50000, 'sys:bank':100000 },
  customers:[{ id:'C1', name:'Mohan Kirana', phone:'9000000301', st:'08' }, { id:'C2', name:'सीता जनरल स्टोर', phone:'9000000302', st:'08' }], suppliers:[{ id:'S1', name:'Gita Traders', phone:'9000000401', st:'08' }, { id:'S2', name:'गणेश सप्लायर', phone:'9000000402', st:'08' }],
  accounts:[{ id:'RENT', name:'Shop Rent', group:'Indirect Expenses' }, { id:'CAP', name:'Capital', group:'Capital Account' }], godowns:[{ id:'G2', name:'Back Store' }],
  items:[...Array(25)].map((_, i) => ({ id:'I' + (i + 1), name:['Almond', 'Biscuit', 'Cashew', 'Daliya', 'Elaichi', 'Fennel', 'Ghee', 'Haldi', 'Imli', 'Jeera', 'Kesar', 'Laung', 'Mustard', 'Noodles', 'Oats', 'Papad', 'Quinoa', 'Rajma', 'Sugar', 'Tea', 'Urad', 'Vinegar', 'Wheat', 'Yeast', 'चावल बासमती'][i], hsn:String(1001 + i), bc:'89000000' + (100 + i), unit:'pcs', sale:100 + i * 10, buy:70 + i * 8, stock:500, openingCost:70 + i * 8, gst:[0, 5, 12, 18][i % 4] })) })`;
