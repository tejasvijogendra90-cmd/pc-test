// a fuller invented shop: old-year bill of ₹600 (31 March), a ₹400 payment on 5 April, stock with cost, a PDF kept with a bill
module.exports = String.raw`
if(typeof withDb === 'undefined') window.withDb = (x, f) => { const o = db; db = x; try{ return f(); } finally { db = o; } };
window.shopB = () => { const d = normalize({ settings:{ name:'Test Shop B', st:'08', lang:'hi', next:3 },
  customers:[{ id:'C1', name:'Ram Traders', phone:'9000000101' }, { id:'C2', name:'Shyam Stores', phone:'9000000102' }], suppliers:[{ id:'S1', name:'Deep Wholesale', phone:'9000000201' }],
  items:[{ id:'I1', name:'LED Bulb 9W', unit:'pcs', sale:120, buy:80, stock:25, openingCost:75, stockDate:'2025-04-01', gst:0 }],
  accounts:[{ id:'AR', name:'Shop Rent', group:'Indirect Expenses' }, { id:'AC', name:'Owner Capital', group:'Capital Account' }],
  obs:{ 'sys:cash':5000, 'a:AC':-5750 },
  purchases:[{ id:'P1', pno:'PUR-1', bill:'DW-77', date:'2026-03-01', sid:'S1', supplier:'Deep Wholesale', iid:'I1', n:'LED Bulb 9W', unit:'pcs', q:20, r:80, gst:0 }],
  invoices:[{ no:'INV-1', cid:'C1', cn:'Ram Traders', cd:'2026-03-31', lines:[{ iid:'I1', n:'LED Bulb 9W', unit:'pcs', q:5, r:120, gst:0 }], paid:false, total:600 },
    { no:'INV-2', cid:'C2', cn:'Shyam Stores', cd:'2026-02-10', lines:[{ iid:'I1', n:'LED Bulb 9W', unit:'pcs', q:0.5, r:120, gst:0 }], paid:true, total:60 }],
  payments:[{ id:'R2', ty:'c', pid:'C2', amt:60, date:'2026-02-10', mode:'Cash', inv:'INV-2', rno:'RCPT-0001' }, { id:'R5', ty:'c', pid:'C1', amt:400, date:'2026-04-05', mode:'UPI', inv:'INV-1', rno:'RCPT-0002' },
    { id:'Y1', ty:'s', pid:'S1', amt:1000, date:'2026-03-15', mode:'Bank', rno:'PAY-0001' }],
  journals:[{ id:'J1', date:'2026-01-05', dr:'a:AR', cr:'sys:cash', amt:500, note:'rent' }] });
  d.items[0].stock = 25 - 0.5; d.invoices.forEach(v => { v.total = withDb(d, () => totals(v).total); }); return d; };
/* a stand-in PDF: real header, invented content */
window.fakePdf = (mb, seed) => { const n = Math.round(mb * 1048576), b = new Uint8Array(n); let x = seed || 7; for(let i = 0; i < n; i += 4){ x = (x * 1103515245 + 12345) >>> 0; b[i] = x & 255; b[i + 1] = (x >> 8) & 255; b[i + 2] = (x >> 16) & 255; b[i + 3] = x >>> 24; } b.set(new TextEncoder().encode('%PDF-1.4\n% test\n'), 0); return new Blob([b], { type:'application/pdf' }); };
window.optsOf = sel => [...sel.options].map(o => o.value);
0`;
