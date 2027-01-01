'use strict';
/* REJOBAHI data service: who may do what. A product by REJOTEJ SOFTWARE.
   The service itself asks these questions for every request; a hidden button in the app is never the only guard. */
const PERMS = ['view', 'create', 'edit', 'cancel', 'delete', 'print', 'export', 'import', 'backup', 'restore', 'discount', 'rate', 'prate', 'profit', 'ledger', 'adj', 'fyclose', 'users', 'auto'];
/* further rights the work needs: approve = says yes to waiting entries, back = older dates, audit = reads the audit trail, setup = company settings */
/* and for the printed bills: reprint = a bill again, dzv, dzn, dze, dzd = see, make, change, delete a design, dzx = choose the default one, c... = change the logo, the bank, the payment QR, the signature and stamp, the terms */
const DESIGN = ['dzv', 'dzn', 'dze', 'dzd', 'dzx', 'clogo', 'cbank', 'cqr', 'csign', 'cterms'];
const MORE = ['approve', 'back', 'audit', 'setup', 'reprint'].concat(DESIGN);
const MODS = ['sale', 'purchase', 'receipt', 'payment', 'journal', 'stock', 'master', 'settings', 'other'];
const all = PERMS.concat(MORE), r = (id, hi, en, perms, mods) => ({ id, hi, en, perms, mods });
const ROLES = [
  r('owner', 'मालिक', 'Owner', all, MODS),
  r('admin', 'प्रशासक', 'Administrator', all, MODS),
  r('accountant', 'अकाउंटेंट', 'Accountant', ['view', 'create', 'edit', 'cancel', 'print', 'export', 'import', 'backup', 'discount', 'rate', 'prate', 'profit', 'ledger', 'back', 'audit', 'dzv', 'reprint'], ['sale', 'purchase', 'receipt', 'payment', 'journal', 'master', 'other']),
  r('manager', 'मैनेजर', 'Manager', ['view', 'create', 'edit', 'cancel', 'print', 'export', 'discount', 'rate', 'prate', 'profit', 'ledger', 'adj', 'approve', 'back', 'audit', 'auto', 'dzv', 'dzn', 'dze', 'dzx', 'cterms', 'reprint'], ['sale', 'purchase', 'receipt', 'payment', 'stock', 'master', 'other']),
  r('cashier', 'कैशियर', 'Cashier', ['view', 'create', 'print', 'dzv', 'reprint'], ['sale', 'receipt']),
  r('sales', 'बिक्री ऑपरेटर', 'Sales Operator', ['view', 'create', 'edit', 'print', 'discount', 'dzv', 'reprint'], ['sale', 'receipt', 'master', 'other']),
  r('purchase', 'ख़रीद ऑपरेटर', 'Purchase Operator', ['view', 'create', 'edit', 'print', 'prate', 'dzv', 'reprint'], ['purchase', 'payment', 'master', 'other']),
  r('stock', 'स्टॉक मैनेजर', 'Stock Manager', ['view', 'create', 'edit', 'print', 'adj', 'dzv', 'reprint'], ['stock', 'master']),
  r('entry', 'डेटा एंट्री ऑपरेटर', 'Data Entry Operator', ['view', 'create'], ['sale', 'purchase', 'receipt', 'payment', 'master', 'other']),
  r('biller', 'बिलिंग ऑपरेटर', 'Billing Operator', ['view', 'create', 'edit', 'print', 'discount', 'dzv', 'reprint'], ['sale', 'receipt']),
  r('salesmgr', 'बिक्री मैनेजर', 'Sales Manager', ['view', 'create', 'edit', 'cancel', 'print', 'export', 'discount', 'rate', 'profit', 'prate', 'approve', 'back', 'dzv', 'reprint'], ['sale', 'receipt', 'master', 'other']),
  r('auditor', 'ऑडिटर', 'Auditor', ['view', 'print', 'export', 'prate', 'profit', 'ledger', 'audit', 'dzv', 'reprint'], []),
  r('reader', 'सिर्फ़ देखने वाला', 'Read Only User', ['view'], [])
];
/* which part of the work a list of the book belongs to, whether its records are vouchers, and the field that carries the date */
const COLS = {
  invoices:{ m:'sale', v:1, d:'cd', no:'no', own:'id' }, purchases:{ m:'purchase', v:1, d:'date', no:'pno', own:'pno' }, payments:{ m:x => x.ty === 's' ? 'payment' : 'receipt', v:1, d:'date', no:'rno', own:'id' }, notes:{ m:x => x.ty === 'dn' ? 'purchase' : 'sale', v:1, d:'date', no:'no', own:'id' },
  journals:{ m:x => x.kind === 'pay' ? 'payment' : x.kind === 'rec' ? 'receipt' : 'journal', v:1, d:'date', no:'vno', own:x => x.gp || x.id }, cashbook:{ m:'receipt', v:1, d:'date' }, stockadj:{ m:'stock', v:1, d:'date', p:'adj' }, transfers:{ m:'stock', v:1, d:'date' }, prods:{ m:'stock', v:1, d:'date' },
  items:{ m:'master' }, customers:{ m:'master' }, suppliers:{ m:'master' }, accounts:{ m:'master' }, godowns:{ m:'master' }, settings:{ m:'settings', p:'setup' }, obs:{ m:'journal' }, quotes:{ m:'other', d:'date' }, audit:{ m:'any' }, users:{ m:'none' }
};
const colOf = c => COLS[c] || (/^lx\./.test(c) ? LX[c.slice(3)] || { m:'other' } : { m:'other' });
const LX = { pv:{ m:'journal', v:1, d:'d', no:'no', own:'id' }, fn:{ m:'journal', v:1, d:'d' }, ln:{ m:'journal' }, fa:{ m:'journal' }, it:{ m:'purchase' }, tt:{ m:'settings', p:'setup' }, sr:{ m:'settings', p:'setup' }, vt:{ m:'settings', p:'setup' }, cl:{ m:'settings', p:'setup' }, acc:{ m:'any' }, use:{ m:'settings', p:'setup' }, au:{ m:'settings', p:'auto' }, cc:{ m:'receipt', v:1, d:'d', p:'ledger' } };
/* settings that need a right of their own, and the lists of the designs */
const OWN = { logo:'clogo', bank:'cbank', upi:'cqr', sign:'csign', stamp:'csign', terms:'cterms' };
const DZ = /^lx\.(dz|dh|ds|im|ms|xf|bz|dc)$/;
/* numbers a person without the right never receives, so they cannot be read from the network either */
const HIDE = {
  prate:{ purchases:['r', 'gross', 'uc', 'da', 'dp', 'tx', 'v'], items:['buy', 'openingCost', 'lastBuy'], prods:['uc', 'cost'] },
  ledger:['journals', 'obs', 'accounts', 'cashbook', 'lx.pv', 'lx.fn', 'lx.ln', 'lx.fa', 'lx.cc']
};
module.exports = { PERMS, MORE, DESIGN, OWN, DZ, MODS, ROLES, COLS, colOf, HIDE };
