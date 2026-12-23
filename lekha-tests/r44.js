// SRV=<server folder> BROWSER=<path> PORT=<n> node lekha-tests/r44.js : the code of the person who brought the customer, from the sign-up form to the owner's page. All names and numbers are made up.
process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.stack || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), http = require('http'), fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), ROOT = path.join(__dirname, '..'), TY = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.json':'application/json', '.png':'image/png' };
(async () => {
  const { createApp } = await import(pathToFileURL(path.join(process.env.SRV, 'server/app.js'))), P = +(process.env.PORT || 8871) + 1, API = 'http://127.0.0.1:' + P, APP = 'http://127.0.0.1:' + (P + 1); let bad = 0, last = null;
  const S = createApp({ dbPath:':memory:', payMode:'test', adminKey:'dev-admin-key-0123456789abcdef', webhookSecret:'dev-webhook-0123456789abcdef', publicUrl:API, origins:'*', ownerMobile:'9000000001', ownerEmail:'malik@example.test' });
  await new Promise(r => S.server.listen(P, '127.0.0.1', r));
  const web = http.createServer((q, r) => { if(/^\/api\//.test(q.url)){ let b = ''; q.on('data', d => b += d).on('end', () => { if(q.url === '/api/register') last = JSON.parse(b); const h = { ...q.headers }; delete h['transfer-encoding']; const u = http.request({ host:'127.0.0.1', port:P, path:q.url, method:q.method, headers:h }, x => { r.writeHead(x.statusCode, x.headers); x.pipe(r); }); u.end(b); }); return; }
    const p = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html', f = path.join(ROOT, p); if(p.includes('..') || !fs.existsSync(f) || !fs.statSync(f).isFile()){ r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type':TY[path.extname(f)] || 'application/octet-stream', 'cache-control':'no-store' }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => web.listen(P + 1, '127.0.0.1', r));
  const say = (n, c, x) => { if(!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || x === undefined ? '' : ' :: ' + JSON.stringify(x).slice(0, 500))); };
  const T = await two(2), [A, O] = T.W, w = T.wait, q = JSON.stringify, ev = async (X, c) => { const r = await X.ev(c); if(typeof r === 'string' && r.startsWith('ERR')) throw Error(r + ' <- ' + c.slice(0, 100)); return r; };
  const until = async (X, c, ms = 8000) => { for(const t = Date.now(); Date.now() - t < ms; await w(150)) if(await ev(X, c)) return true; return false; }, shot = async (X, n) => { if(process.env.SHOTS) fs.writeFileSync(path.join(process.env.SHOTS, n + '.png'), Buffer.from((await X.send('Page.captureScreenshot', { format:'png' })).result.data, 'base64')); };

  // the owner logs in and makes two codes on the page
  await O.go(API + '/admin'); await ev(O, `am.value = '9000000001'; ae.value = 'malik@example.test'; askCode()`); await w(600);
  await ev(O, `ao.value = ${q(S.outbox.pop().text.match(/\d{6}/)[0])}; useCode()`); say('the owner page shows the new part', await until(O, `!!document.getElementById('pn')`));
  say('the rates are filled in: 100 and 1200', await ev(O, `p1.value + '/' + p2.value`) === '100/1200');
  const press = (t, n = 0) => ev(O, `[...document.querySelectorAll('#pt button')].filter(b => b.textContent.trim() === ${q(t)})[${n}].click(); 1`), row = () => ev(O, `[...document.querySelectorAll('#pt table')[0].rows].slice(1).map(r => r.innerText).join('\\n').replace(/\\s+/g, ' ')`);
  await ev(O, `pn.value = 'रमेश <b>नमूना'; pm.value = '9811111100'; pc.value = 'ramesh01'; 1`); await press('code बनाएँ');
  say('a code is made from the page', await until(O, `/RAMESH01/.test(pr.textContent)`)); say('a name with HTML in it is shown as text', await ev(O, `!document.querySelector('#pt td b b') && /रमेश <b>नमूना/.test(document.getElementById('pt').textContent)`));

  // the customer signs up
  const card = async lang => { await A.go(APP + '/index.html'); await w(1500); await ev(A, `document.getElementById('lamp').classList.remove('show'); db.settings.onb = true; db.settings.lang = '${lang}'; save(); (document.getElementById('welcomeBox') || { remove(){} }).remove(); localStorage.setItem('rejobahi-guide-seen', '1'); localStorage.setItem('rejobahi-sub-test', JSON.stringify({ api:${q(APP)}, jwk:${q(S.publicJwk())} })); 1`); await w(900); await A.go(APP + '/index.html'); await w(1500); await ev(A, `document.getElementById('lamp').classList.remove('show'); subWall('register'); 1`); };
  await card('en'); say('English form has the box and the note', await ev(A, `/told you about the app/.test(subPcode.placeholder) && /your price stays the same/.test(subPcodeNote.textContent)`));
  await card('hi'); await shot(A, 'form');
  await ev(A, `subWall('login'); 1`); say('the login form does not have it', await ev(A, `!document.getElementById('subPcode')`)); await ev(A, `subWall('register'); 1`);
  const fill = (m, c) => ev(A, `subMob.value = '${m}'; subName.value = 'नमूना दुकान'; subPass.value = subPass2.value = 'nakli-1234'; subPcode.value = '${c}'; subPcode.dispatchEvent(new Event('input')); subTerms.checked = true; subTerms.onchange(); subGoReg.click(); 1`);
  await fill('9811111111', 'galat99'); say('a wrong code: told plainly, no account, everything typed stays', await until(A, `/code सही नहीं/.test(subErr.textContent)`) && await ev(A, `subName.value === 'नमूना दुकान' && subPcode.value === 'GALAT99'`), await ev(A, `subErr.textContent`));
  await fill('9811111111', 'ramesh-01'); say('the right code (small letters, a dash): the account is made', await until(A, `document.getElementById('subWall').dataset.v === 'recovery'`) && last.partnerCode === 'RAMESH01', last && last.partnerCode);
  const tok = await ev(A, `subLoad().token`), post = (p, b) => fetch(API + p, { method:'POST', headers:{ 'content-type':'application/json', authorization:'Bearer ' + tok }, body:JSON.stringify(b) }).then(r => r.json()), pay = async k => { const o = await post('/api/pay/start', { kind:k }); S.applyPayment(o.orderId, true, o.paise, 'pay_NAKLI'); return o.orderId; };
  await pay('trial'); await pay('month'); const yr = await pay('year'); await ev(O, `people()`); say('trial 0 + month 100 + year 1200 = 1,300 due', await until(O, `/₹1,300\\s+₹0/.test(document.querySelectorAll('#pt table')[0].innerText)`), await row());
  await press('पूरा हिसाब'); say('the full account lists the customer and the order number', await until(O, `/9811111111/.test(pl.textContent) && pl.textContent.includes('${yr}')`)); await O.send('Emulation.setDeviceMetricsOverride', { width:1280, height:900, deviceScaleFactor:1, mobile:false }); await ev(O, `document.getElementById('pt').scrollIntoView(); 1`); await shot(O, 'owner');
  await ev(O, `window.prompt = t => (window._p = t, 'नमूना 77'); window.confirm = () => true; 1`); await press('पैसे दे दिए');
  say('"paid" moves 1,300 from due to paid, and says no money leaves from here', await until(O, `/₹0\\s+₹1,300/.test(document.querySelectorAll('#pt table')[0].innerText)`) && await ev(O, `/सिर्फ़ लिखा जाता है/.test(_p)`), await row());

  // no code at all, then the owner sets it
  await ev(A, `localStorage.removeItem('rejobahi-sub'); 1`); await card('hi'); await fill('9811111112', ''); say('an empty box works as before and sends nothing', await until(A, `document.getElementById('subWall').dataset.v === 'recovery'`) && !('partnerCode' in last), last);
  await ev(O, `lm.value = '9811111112'; lc.value = 'ramesh01'; plink()`); say('the owner sets a forgotten code', await until(O, `/लग गया/.test(lr.textContent)`)); await press('बंद करें'); say('closing shows it as closed', await until(O, `/RAMESH01 \\(बंद\\)/.test(document.getElementById('pt').textContent)`));
  say('no page errors', !A.log.length && !O.log.length, [A.log, O.log]); await T.close(); S.server.close(); web.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASS'); process.exit(bad ? 1 : 0);
})();
