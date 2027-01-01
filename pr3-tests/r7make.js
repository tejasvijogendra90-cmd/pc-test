// node pr3-tests/r7make.js <browser path> : makes the round-7 sample PDFs again (they are already here) (all names, GSTINs and numbers are invented)
const fs = require('fs'), path = require('path'), os = require('os'), { spawn } = require('child_process'), D = __dirname; fs.mkdirSync(D, { recursive:true });
const BR = process.argv[2] || process.env.BROWSER, wait = ms => new Promise(r => setTimeout(r, ms)); if(!BR){ console.log('give the browser path'); process.exit(1); }
const f2 = v => v.toLocaleString('en-IN', { minimumFractionDigits:2, maximumFractionDigits:2 });
const OWN = { n:'MY DEMO SHOP', g:'08AAAAA1111A1Z5' }, SA = { n:'SHAKTI DEMO TRADERS', g:'08BBBBB2222B1Z3' };
const css = '<style>@page{margin:10mm}body{text-rendering:geometricPrecision;font-kerning:none;font-family:"Courier New";font-size:10px;margin:0}table{border-collapse:collapse;width:100%}td,th{padding:3px 5px;vertical-align:top;text-align:left}.b td,.b th{border:1px solid #000}.r{text-align:right}.c{text-align:center}.pb{page-break-after:always}h2{font-size:20px;margin:2px}</style>';
/* one bill: items [name, hsn, qty, rate, gst%]; tax lines as printed; total as printed */
const bill = (o) => { const amt = o.it.map(i => Math.round(i[2] * i[3] * 100) / 100), sub = amt.reduce((a, v) => a + v, 0);
  return `<div class=pb><div class=c><b>TAX INVOICE</b><h2>${SA.n}</h2>Station Road, Jaipur<br>GSTIN : ${SA.g}</div><table><tr><td>Billed to :<br><b>${OWN.n}</b><br>Main Market, Ajmer<br>GSTIN / UIN : ${OWN.g}<td class=r>${o.no ? 'Invoice No. : ' + o.no + '<br>' : ''}Dated : ${o.d.split('-').reverse().join('-')}<br>Place of Supply : Rajasthan (08)</table>
  <table class=b><tr><th>Sr<th>Description of Goods<th>HSN/SAC<th class=r>Qty<th>Unit<th class=r>Rate<th class=r>GST%<th class=r>Amount</tr>${o.it.map((i, k) => `<tr><td>${k + 1}<td>${i[0]}<td>${i[1]}<td class=r>${i[2]}<td>Pcs<td class=r>${f2(i[3])}<td class=r>${i[4]}%<td class=r>${f2(amt[k])}`).join('')}</table>
  <table><tr><td class=r>Sub Total<td class=r style="width:110px">${f2(sub)}${o.tax.map(t => `<tr><td class=r>${t[0]}<td class=r>${f2(t[1])}`).join('')}<tr><td class=r><b>Grand Total</b><td class=r><b>${f2(o.tot)}</b></table><p class=r>For ${SA.n}<br><br>Authorised Signatory</p></div>`; };
const LED = ['LED Bulb 9W', '94051090'], FAN = ['Ceiling Fan 48 inch', '84145120'];
const P = {
  /* supplier bills far apart (7, 480, 1650) and one whose number cannot be read */
  r7_far: [{ no:'7', d:'2026-05-02', it:[[...LED, 10, 50, 18]], tax:[['CGST @ 9.00 %', 45], ['SGST @ 9.00 %', 45]], tot:590 },
    { no:'480', d:'2026-06-11', it:[[...FAN, 2, 1500, 18]], tax:[['CGST @ 9.00 %', 270], ['SGST @ 9.00 %', 270]], tot:3540 },
    { no:'1650', d:'2026-08-19', it:[[...LED, 4, 25, 18]], tax:[['CGST @ 9.00 %', 9], ['SGST @ 9.00 %', 9]], tot:118 },
    { no:'', d:'2026-08-20', it:[[...LED, 2, 50, 18]], tax:[['CGST @ 9.00 %', 9], ['SGST @ 9.00 %', 9]], tot:118 }].map(bill).join(''),
  /* total tax printed as 0.00 although the goods carry 18%: the app works out ₹18 */
  r7_tax0a: bill({ no:'TZ-1', d:'2026-07-03', it:[[...LED, 2, 50, 18]], tax:[['Total Tax', 0]], tot:118 }),
  r7_tax0b: bill({ no:'TZ-2', d:'2026-07-04', it:[[...LED, 2, 50, 18]], tax:[['Total Tax', 0]], tot:100 }),
  /* a real bill without tax: 0% goods, total tax 0.00 printed */
  r7_tax0ok: bill({ no:'TZ-3', d:'2026-07-05', it:[['Wheat Seed', '01012100', 4, 25, 0]], tax:[['Total Tax', 0]], tot:100 }),
};
(async () => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mk7-')), port = 9900 + Math.floor(Math.random() * 90), p = spawn(BR, ['--headless=new', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1 , EXCLUDE localhost , EXCLUDE *.localhost', '--remote-debugging-port=' + port, '--user-data-dir=' + dir, '--no-first-run', 'about:blank'], { stdio:'ignore' }); let l;
  for(let i = 0; i < 40 && !l; i++){ await wait(300); try{ l = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); }catch(e){} }
  const ws = new WebSocket(l.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const cb = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if(d.id && cb[d.id]) cb[d.id](d); };
  const send = (m, q) => new Promise(r => { cb[++id] = r; ws.send(JSON.stringify({ id, method:m, params:q || {} })); }); const fid = (await send('Page.getFrameTree')).result.frameTree.frame.id;
  for(const n of Object.keys(P)){ await send('Page.setDocumentContent', { frameId:fid, html:'<!doctype html><meta charset=utf-8>' + css + P[n] }); await wait(150); const r = await send('Page.printToPDF', { preferCSSPageSize:true }); fs.writeFileSync(path.join(D, n + '.pdf'), Buffer.from(r.result.data, 'base64')); }
  await send('Browser.close'); p.kill(); console.log(Object.keys(P).length, 'samples in', D); process.exit(); })();
