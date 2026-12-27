// The master key by email from My account, after the PIN: a customer, a free-key user, an agent and the owner. Local server, invented data.
// BROWSER=<chrome> SRV=<server folder> [SHOT=<folder>] node lekha-tests/r48.js [customer|key|agent|owner]
const http = require('http'), fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), two = require('../pr3-tests/two.js'), R = path.join(__dirname, '..'), P = +(process.env.API_PORT || 9571), PIN = '482913';
setTimeout(() => { console.log('TIMEOUT'); process.exit(1); }, 150000);
(async () => {
  const { createApp } = await import(pathToFileURL(path.join(process.env.SRV, 'server/app.js'))), API = 'http://127.0.0.1:' + P, APP = 'http://127.0.0.1:' + (P + 1);
  const S = createApp({ dbPath:':memory:', payMode:'test', adminKey:'dev-admin-key-0123456789abcdef', webhookSecret:'dev-webhook-0123456789abcdef', publicUrl:API, origins:'*', ownerMobile:'9000000001', ownerEmail:'malik@example.test' });
  await new Promise(r => S.server.listen(P, '127.0.0.1', r));
  const web = http.createServer((q, r) => { if(q.url.startsWith('/api/')){ const b = []; return q.on('data', d => b.push(d)).on('end', () => { const h = { ...q.headers }; delete h['transfer-encoding']; http.request({ host:'127.0.0.1', port:P, path:q.url, method:q.method, headers:h }, x => { r.writeHead(x.statusCode, x.headers); x.pipe(r); }).end(Buffer.concat(b)); }); } const f = path.join(R, decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'); if(!f.startsWith(R) || !fs.existsSync(f) || !fs.statSync(f).isFile()){ r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type':{ '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.json':'application/json' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => web.listen(P + 1, '127.0.0.1', r));
  const T = await two(1), A = T.W[0], w = T.wait; let bad = 0;
  const say = (n, c, x) => { if(c !== true) bad++; console.log((c === true ? 'PASS ' : 'FAIL ') + n + (c === true ? '' : ' :: ' + JSON.stringify(x === undefined ? c : x))); };
  const ev = async c => { const r = await A.ev(c); if(typeof r === 'string' && r.startsWith('ERR')) console.log(r.slice(0, 200), c.slice(0, 90)); return r; };
  const until = async (c, ms = 12000) => { for(const z = Date.now(); Date.now() - z < ms; await w(150)) if(await ev(c) === true) return true; return false; };
  const click = async s => { const r = JSON.parse(await ev(`(()=>{const e=${s};if(!e)return 'null';e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return JSON.stringify({x,y,top:h&&(h.id||h.className||h.tagName)+':'+(h.closest('[id]')||{}).id,ok:!!h&&(h===e||e.contains(h)||h.contains(e))&&!e.disabled})})()`)); if(!r || !r.ok) { await shot('0-stuck'); throw Error('press ' + s + ' ' + JSON.stringify(r)); } for(const type of ['mousePressed', 'mouseReleased']) await A.send('Input.dispatchMouseEvent', { type, x:r.x, y:r.y, button:'left', clickCount:1 }); await w(250); };
  const type = async (id, v) => { await click(`document.getElementById('${id}')`); await A.send('Input.insertText', { text:v }); };
  const btn = x => `[...document.querySelectorAll('#subCard button')].find(b=>b.offsetWidth&&b.textContent.includes('${x}'))`, shot = async n => { if(process.env.SHOT){ await w(300); fs.writeFileSync(path.join(process.env.SHOT, n + '.png'), Buffer.from((await A.send('Page.captureScreenshot', { format:'png' })).result.data, 'base64')); } };
  const api = async (p, b) => (await fetch(API + p, { method:'POST', headers:{ 'content-type':'application/json', 'x-admin-key':'dev-admin-key-0123456789abcdef' }, body:JSON.stringify(b) })).json(), last = () => S.outbox[S.outbox.length - 1];
  await A.send('Emulation.setDeviceMetricsOverride', { width:1366, height:700, deviceScaleFactor:1, mobile:false });
  const load = async () => { await A.go(APP + '/index.html'); await until(`typeof subWall==='function'&&typeof db==='object'`); if(await ev('SUB.api') !== APP){ console.log('STOP: not the local server'); process.exit(1); } };
  const signup = async (m, fk) => {
    await A.go(APP + '/release.json'); await ev(`localStorage.clear();sessionStorage.clear();localStorage.setItem('rejobahi-bk-ask','1');localStorage.setItem('rejobahi-guide-seen','1');localStorage.setItem('rejobahi-sub-test',JSON.stringify({api:'${APP}',jwk:${JSON.stringify(S.publicJwk())}}));1`); await load(); await until(`!!document.getElementById('subStart')`);
    await click(btn('हिन्दी')); if(fk){ await click(`document.getElementById('subHasKey')`); await type('subFk', fk); await click(btn('आगे बढ़ें')); } else await click(`document.getElementById('subIsNew')`);
    await type('subMob', m); await type('subName', 'नमूना किराना'); await type('subPass', 'Namuna#2026'); await click(`document.getElementById('subTerms')`); await click(`document.getElementById('subGoReg')`); await until(`document.getElementById('subWall').dataset.v==='recovery'`);
    const k = await ev(`[...document.querySelectorAll('#subCard p')].map(p=>p.textContent.trim()).find(t=>/^[A-Z0-9]{4}(-[A-Z0-9]{4}){2}$/.test(t))`); if(!k) throw Error('no key screen: ' + await ev(`document.getElementById('subCard').innerText.slice(0,500)`)); await type('subTail', k.slice(-4)); await click(`document.getElementById('subGo')`); await w(500); return k; };
  const pinOn = () => ev(`await (async()=>{const s=db.settings;s.pinOn=true;s.pinSalt=randHex();s.pinHash=await pbkdf2hex('${PIN}',s.pinSalt);s.pinVer=2;save();return 1})()`);
  /* long waits made short: 30 s -> 2 s, 570 s -> 3 s */
  const quick = () => ev(`(()=>{const o=window.setTimeout;window.setTimeout=(f,ms,...a)=>o(f,ms===30000?2000:ms===570000?3000:ms,...a);return 1})()`);
  const show = async key => { await ev(`await subAccount();1`); await w(700); /* the online backup list below loads late and moves the page */ await click(`document.getElementById('keyBtn')`); await until(`!!document.getElementById('keyPin')`); await type('keyPin', PIN); if(key) await type('keyIn', key); await click(`document.querySelector('#keyForm button')`); return until(`!!document.getElementById('subMailBtn')`, 8000); };
  const mail = async (who, m, k) => {
    const n = S.outbox.length; await click(`document.getElementById('subMailBtn')`); await type('subMail', 'dukan@example.test'); await click(`document.getElementById('subMailGo')`); say(who + ': without the tick nothing goes', S.outbox.length === n);
    await click(`document.getElementById('subMailOk')`); await click(`document.getElementById('subMailGo')`); await until(`!!document.getElementById('subMailC')`); say(who + ': first only a code comes, without the key', S.outbox.length === n + 1 && !last().text.includes(k)); const code = /code: (\d{6})/.exec(last().text)[1];
    await type('subMailC', code === '111111' ? '222222' : '111111'); await click(`document.getElementById('subMailSend')`); await w(400); say(who + ': a wrong code sends nothing', S.outbox.length === n + 1); await ev(`subMailC.value='';1`); await type('subMailC', code); if(who === 'customer') await shot('2-form'); await click(`document.getElementById('subMailSend')`);
    say(who + ': number and key arrive, no password', await until(`!!document.getElementById('subMailDone')`) && last().to === 'dukan@example.test' && last().text.includes(m) && last().text.includes(k) && !last().text.includes('Namuna#2026'), last()); };

  const run = async (who, m, fk) => {
    const k = await signup(m, fk);
    if(who === 'customer' || who === 'agent') await api('/api/admin/grant', { mobile:m, days:30, reason:'नमूना जाँच' });
    if(who === 'agent') say('agent made', !!(await api('/api/admin/partner', { name:'नमूना', mobile:m, code:'NAMUNA1', month:100, year:1200 })).code);
    if(who === 'owner'){ const o = /code: (\d{6})/.exec(last().text) || /(\d{6})/.exec(last().text); say('owner: code screen', await until(`!!document.querySelector('#subCard input')`)); await ev(`(()=>{const i=[...document.querySelectorAll('#subCard input')].find(x=>x.offsetWidth);i.focus();return 1})()`); await A.send('Input.insertText', { text:o[1] }); await click(`document.querySelector('#subCard button.green')`); await w(800); }
    await ev(`subRefresh();1`); say(who + ': the app is open', await until('SUB_OK===true')); await ev(`subClose();1`);
    if(who === 'customer'){ await ev(`subAccount();1`); await until(`!!document.getElementById('keyBtn')`); await click(`document.getElementById('keyBtn')`); say('no PIN set: told to set one, no email button', await ev(`/PIN लॉक/.test(keyForm.textContent||document.getElementById('keyForm').textContent)&&!document.getElementById('subMailBtn')`)); }
    await pinOn(); await w(1200); await load(); await until('SUB_OK===true');
    /* after a reload the key is not kept in memory: an older account types it once */
    await until(`document.getElementById('lamp').classList.contains('show')`); await w(1500); await ev(`(()=>{const i=[...document.querySelectorAll('#lamp input')].find(x=>x.offsetWidth&&x.type==='password');i.focus();return 1})()`); await A.send('Input.insertText', { text:PIN }); await ev(`[...document.querySelectorAll('#lamp button')].find(b=>b.offsetWidth&&/खोलें/.test(b.textContent)).click();1`); if(!await until(`!document.getElementById('lamp').classList.contains('show')`)) throw Error('PIN screen stays'); await w(400);
    say(who + ': PIN, then the key and the email button', await show(k), await ev(`document.getElementById('subCard').innerText.slice(-300)`)); say(who + ': the right key shows', await ev(`document.getElementById('keyTxt').textContent`) === k);
    if(who === 'customer') await shot('1-button');
    await mail(who, m, k); return k; };
  const W = process.argv[2] || 'all', on = x => W === 'all' || W === x;
  if(on('customer')){ const K = await run('customer', '9000000811');
  await ev(`document.getElementById('keyBtn').click();1`); await type('keyPin', '000000'); await click(btn('चाबी दिखाएँ')); await w(900); say('wrong PIN: no key, no email button', await ev(`document.getElementById('keyTxt').textContent.startsWith('*')&&!document.getElementById('subMailBtn')`));
  await quick(); await show(); say('second time the PIN alone is enough', await ev(`document.getElementById('keyTxt').textContent`) === K); await w(2300); say('key hides after its time, the button too', await ev(`document.getElementById('keyTxt').textContent.startsWith('*')&&!document.getElementById('subMailBtn')`));
  await show(); await click(`document.getElementById('subMailBtn')`); await type('subMail', 'dukan@example.test'); await w(2200); say('a form being filled stays when the key hides', await ev(`document.getElementById('keyTxt').textContent.startsWith('*')&&document.getElementById('subMail').value==='dukan@example.test'`)); await w(3200); say('a form left open closes in the end', await ev(`!document.getElementById('subMail')&&SUB_ML===null`)); }
  if(on('key')) await run('free key', '9000000812', (await api('/api/admin/free-key', { label:'नमूना', days:0, features:[] })).code);
  if(on('agent')) await run('agent', '9000000813');
  if(on('owner')) await run('owner', '9000000001');
  await ev(`db.settings.lang='en';setLang&&setLang('en');1`); await show(); say('English button', await ev(`/Send to my email/.test(document.getElementById('subMailBtn').textContent)`)); await shot('3-english');
  say('no page errors', JSON.stringify(A.log).length < 4, A.log); console.log('bad', bad); await T.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERR', e); process.exit(1); });
