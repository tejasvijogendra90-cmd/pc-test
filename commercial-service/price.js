'use strict';
/* The one place where a price is worked out. Whole paise only, never fractions of a rupee. A product by REJOTEJ SOFTWARE. */
const { PLANS, DAY } = require('./plans.js');
const off = (paise, pct) => paise - Math.round(paise * pct / 100), codeOf = c => String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 24);
/* GST that is already inside the price. Central and state part are equal and all of it adds up to the paid amount to the paisa */
function tax(paise, rate){ if(!(rate > 0)) return { rate:0, taxable:paise, gst:0, cgst:0, sgst:0 }; const half = Math.round(paise * rate / (100 + rate) / 2); return { rate, taxable:paise - 2 * half, gst:2 * half, cgst:half, sgst:half }; }
/* what an offer makes of a price: d = { kind:'pct'|'fixed', val, maxOff, minFinal }; low = the owner's lowest price for the plan. Never zero, never less */
function cut(from, d, low){ let o = d.kind === 'fixed' ? d.val : Math.round(from * d.val / 100); if(d.maxOff) o = Math.min(o, d.maxOff); const least = Math.max(100, d.minFinal || 0, low || 0); return Math.min(from, Math.max(from - o, least)); }
/* C = every discount this person may have: { k:'pro'|'personal'|'offer'|'coupon', id, hi, en, d|paise, prio, stack }. The default is one discount, the best for the customer */
function best(list, C, rule, low){ const one = C.map(c => Object.assign({}, c, { paise:c.k === 'pro' ? off(list, c.pct) : c.k === 'personal' ? Math.min(c.paise, list) : cut(list, c.d, low) })).filter(c => c.paise < list), rank = { pro:0, personal:1, offer:2, coupon:3 }, by = (a, b) => a.paise - b.paise || rank[a.k] - rank[b.k] || (b.prio || 0) - (a.prio || 0) || String(a.id).localeCompare(String(b.id));
  let O = one.filter(c => c.k === 'offer'); if(rule.mode === 'priority' && O.length){ const p = Math.max(...O.map(c => c.prio || 0)); O = O.filter(c => (c.prio || 0) === p); } const pick = [...one.filter(c => c.k !== 'offer'), ...O].sort(by)[0], sets = pick ? [{ paise:pick.paise, use:[Object.assign({}, pick, { off:list - pick.paise })] }] : [{ paise:list, use:[] }];
  /* two together: only with the owner's switch here and on the offer itself; the second counts on what the first has left */
  const join = (A, B) => { const L = [A, B]; let p = list; const use = []; for(const c of L){ const n = c.k === 'pro' ? off(p, c.pct) : cut(p, c.d, low); use.push(Object.assign({}, c, { off:p - n })); p = n; } sets.push({ paise:p, use }); }, pro = one.find(c => c.k === 'pro'), co = one.filter(c => c.k === 'coupon' && c.stack), of = O.filter(c => c.stack); if(rule.proPlusOffer && pro) [...of, ...co].forEach(c => join(pro, c)); if(rule.couponPlusOffer) of.forEach(a => co.forEach(b => join(a, b)));
  return sets.sort((a, b) => a.paise - b.paise || a.use.length - b.use.length)[0]; }
module.exports = { off, codeOf, tax, cut, best, PLANS, DAY };
