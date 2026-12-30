'use strict';
/* What must never travel with a complaint: passwords, codes, card and identity numbers. The same text is used by the app (before the person sees the preview) and by the server (once more, when it arrives). */
function spClean(s, tech){ const X = '[हटाया गया]', luhn = d => { let t = 0; for(let i = 0; i < d.length; i++){ let n = +d[d.length - 1 - i]; if(i % 2){ n *= 2; if(n > 9) n -= 9; } t += n; } return t % 10 === 0; };
  s = String(s == null ? '' : s).replace(/\b(bearer|basic)\s+[\w.~+/=-]{8,}/gi, '$1 ' + X).replace(/\b[a-z]{2,5}_(live|test)_\w{6,}/gi, X).replace(/\beyJ[\w-]{10,}(\.[\w-]+)*/g, X);
  s = s.replace(/(pass\s?word|pass\s?code|passwd|paswd|pswd|psw|पासवर्ड|otp|ओटीपी|ओ\.टी\.पी\.?|cvv|m?pin|पिन|secret|token|api\s?key|recovery code|रिकवरी कोड|चाबी)(\s*(?:is|hai|है|no\.?|number|नंबर)?\s*[:=\-–]\s*|\s+(?:is\s+|hai\s+|है\s+)?(?=[^\s,;]*\d))(?!\[हटाया)([^\s,;]{3,})/giu, (m, k, sep) => k + (/[:=\-–]/.test(sep) ? sep : ' ') + X);
  s = s.replace(/(?<![\w-])(?:[0-9A-Z]{4}-){2,}[0-9A-Z]{4}(?![\w-])/g, X).replace(/(?<!\d)\d(?:[ -]?\d){11,18}(?!\d)/g, m => { const d = m.replace(/\D/g, ''); return d.length === 12 || d.length >= 13 && luhn(d) ? X : m; }).replace(/(?<![0-9A-Za-z])[A-Z]{5}\d{4}[A-Z](?![0-9A-Za-z])/g, X);
  if(tech) s = s.replace(/[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}/gi, X).replace(/(?<!\d)(?:\+?91[ -]?)?[6-9]\d{4}[ -]?\d{5}(?!\d)/g, X).replace(/(?<![0-9A-Z])\d{2}[A-Z]{5}\d{4}[A-Z][0-9A-Z]Z[0-9A-Z](?![0-9A-Z])/g, X).replace(/[\w+/=-]{40,}/g, X);
  return s; }
if(typeof module !== 'undefined') module.exports = { spClean };
