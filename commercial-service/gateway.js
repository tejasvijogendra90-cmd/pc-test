'use strict';
/* The payment side. Only the practice gateway is here: it takes no money and lives inside this service. A real one is joined later through the same four functions, with its secret given from outside; it is switched off until the owner says so. */
const crypto = require('node:crypto');
class Practice { constructor(o = {}){ this.name = 'practice'; this.live = false; this.secret = o.secret || crypto.randomBytes(24).toString('hex'); this.min = o.min ?? 100; this.now = o.now || Date.now; this.L = new Map(); this.down = false; }
  need(){ if(this.down) throw Object.assign(Error('gateway not reached'), { code:'GATEWAY' }); }
  create({ ref, paise }){ this.need(); if(paise < this.min) throw Object.assign(Error('below the least amount'), { code:'BLOCKED' }); const id = 'gw_' + crypto.randomBytes(9).toString('hex'); this.L.set(id, { id, ref, paise, st:'created', pays:[], refunds:[] }); return { id }; }
  /* what the person does on the payment page: used by the practice page and by the tests */
  act(id, how, paise){ const o = this.L.get(id); if(!o) throw Error('no such order'); const p = { id:'pay_' + crypto.randomBytes(9).toString('hex'), order:id, paise:paise ?? o.paise, st:how === 'pay' ? 'captured' : how === 'fail' ? 'failed' : 'pending' }; o.pays.push(p); if(o.st !== 'paid') o.st = how === 'pay' ? 'paid' : how === 'fail' ? 'failed' : 'pending'; return this.event(p); }
  event(p){ const body = JSON.stringify({ id:'evt_' + p.id + '_' + p.st, type:'payment.' + p.st, payment:p, at:this.now() }); return { body, sig:this.sign(body) }; }
  sign(body){ return crypto.createHmac('sha256', this.secret).update(body).digest('hex'); }
  check(body, sig){ const a = Buffer.from(this.sign(body)), b = Buffer.from(String(sig || '')); return a.length === b.length && crypto.timingSafeEqual(a, b); }
  look(id){ this.need(); const o = this.L.get(id); return o ? { st:o.st, pays:o.pays.map(p => Object.assign({}, p)) } : null; }
  refund(pay, paise){ this.need(); for(const o of this.L.values()){ const p = o.pays.find(x => x.id === pay); if(p){ const done = o.refunds.filter(r => r.pay === pay).reduce((a, r) => a + r.paise, 0); if(done + paise > p.paise) throw Object.assign(Error('more than was paid'), { code:'BAD' }); const r = { id:'rf_' + crypto.randomBytes(9).toString('hex'), pay, paise }; o.refunds.push(r); return r; } } throw Error('no such payment'); } }
module.exports = { Practice };
