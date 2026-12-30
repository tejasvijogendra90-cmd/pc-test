// BROWSER=<path> PORT=<n> node lekha-tests/r27.js : the support address is the same everywhere a user can meet it. Invented data only.
process.on('unhandledRejection', e => { console.log('FAIL stopped: ' + (e && e.message || e)); process.exit(1); });
const two = require('../pr3-tests/two.js'), fs = require('fs'), M = 'support@tejsoftware.com';
(async () => {
  const T = await two(1), W = T.W[0], base = 'http://127.0.0.1:' + (process.env.PORT || 8875) + '/app/'; let bad = 0; const say = (n, c, x) => { if(!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' :: ' + JSON.stringify(x))); };
  const J = async s => JSON.parse(await W.ev(`JSON.stringify(await (async () => { ${s} })())`));
  await W.go(base + 'index.html'); await T.wait(2500); await W.ev(`document.getElementById('lamp').classList.remove('show'); db.settings.onb = true; 0`);
  for(const l of ['hi', 'en']){
    const x = await J(`db.settings.lang = '${l}'; showTab('help'); await new Promise(r => setTimeout(r, 300)); return [...document.querySelectorAll('#helpView a[href^="mailto:"]')].map(a => a.getAttribute('href'))`); say(l + ' Help: the mail link', x.length > 0 && x.every(h => h.startsWith('mailto:' + M)), x);
    const n = await J(`newsOpen(true); await new Promise(r => setTimeout(r, 400)); return document.body.innerText`).catch(() => ''); say(l + ' What is new names the address', n.includes(M), String(n).slice(0, 200)); await W.ev(`document.getElementById('modal').style.display === 'block' && closePreview(); 0`);
  }
  const src = fs.readFileSync('index.html', 'utf8'), m = [...src.matchAll(/mailto:([^?"'`&]+@[^?"'`&]+)/g)].map(a => a[1]).filter(a => !/\$\{/.test(a)); say('every mail link in the app goes to the new address', m.length >= 4 && m.every(a => a === M), m);
  for(const p of ['privacy-policy.html', 'terms.html']){ await W.go(base + p); await T.wait(600); /* the date on the page must be the day its words last changed (kept by git) */ const day = require('child_process').execFileSync('git', ['log', '-1', '--format=%ad', '--date=format:%d %B %Y', '--', p]).toString().trim().replace(/^0/, ''); const x = await J(`return [document.body.innerText, [...document.querySelectorAll('a[href^="mailto:"]')].map(a => a.getAttribute('href'))]`); say(p + ' shows it, with the new date', x[0].includes(M) && x[0].includes('Last updated: ' + day) && x[1].length && x[1].every(h => h === 'mailto:' + M), x[1]); }
  say('no page errors', !W.log.length, W.log.slice(0, 3)); await T.close(); console.log(bad ? bad + ' FAILED' : 'ALL PASSED'); process.exit(bad ? 1 : 0);
})();
