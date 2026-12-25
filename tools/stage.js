// node tools/stage.js <folder of the live address> try   : puts this release in next/ of that folder, to be tried by the owner first, then key holders. The address itself does not change.
// node tools/stage.js <folder of the live address> pass  : moves the release in next/ to the address itself; only after the owner has opened it for everybody.
// The licence server is asked which version is open for everybody (SERVER=<address> for tests). Nothing is sent anywhere: commit and push stay a separate step.
const fs = require('fs'), p = require('path'), c = require('crypto'), [, , D, W] = process.argv, SRC = p.join(__dirname, '..'), N = D && p.join(D, 'next'), rd = d => JSON.parse(fs.readFileSync(p.join(d, 'release.json'), 'utf8'));
const cmp = (a, b) => { const q = x => { const [d, n] = String(x).split('.'); return [d, +(n || 0)]; }, [x, m] = q(a), [y, n] = q(b); return x < y ? -1 : x > y ? 1 : m - n; };
const copy = (from, to) => { const r = rd(from); for(const f of r.files) if(c.createHash('sha256').update(fs.readFileSync(p.join(from, f.p))).digest('hex') !== f.sha) throw Error(f.p + ' is not the file named in release.json: run tools/release.js'); fs.mkdirSync(to, { recursive:true }); for(const f of [...r.files.map(x => x.p), 'sw.js', 'release.json']) fs.copyFileSync(p.join(from, f), p.join(to, f)); return r; };
(async () => {
  if(!D || !/^(try|pass)$/.test(W || '')) throw Error('use: node tools/stage.js <folder> try|pass');
  const root = rd(D), all = (await (await fetch((process.env.SERVER || 'https://khata.tejsoftware.com') + '/api/release')).json()).all; if(!all) throw Error('the server names no version open for everybody');
  if(W === 'try'){ if(cmp(root.v, all) !== 0) throw Error('the address has ' + root.v + ' but ' + all + ' is open for everybody: first "pass" that one'); if(cmp(rd(SRC).v, all) <= 0) throw Error('this release is not newer than ' + all); console.log('to try:', copy(SRC, N).show, '| address stays', root.show); }
  else { const n = rd(N); if(cmp(n.v, all) !== 0) throw Error(n.v + ' is not open for everybody yet (' + all + ' is)'); console.log('passed:', copy(N, D).show, '| was', root.show); }
})().catch(e => { console.error('STOPPED: ' + e.message); process.exit(1); });
