'use strict';
/* The plans. An id never changes and is never used again for something else; prices are in the store (with the date from which they hold), these are only the first ones, as the owner set them on 2026-12-30, with the days of 2026-12-31. All of them include GST.
   A plan with a base has no price of its own: it is the price of the base less the percentage of CONFIG.pro, always worked out afresh.
   A product by REJOTEJ SOFTWARE. */
const DAY = 864e5;
const PLANS = {
  P01_DEMO:{ hi:'डेमो', en:'Demo', paise:0, tier:0, sell:false },
  P02_TRIAL:{ hi:'15 दिन का ट्रायल', en:'15-day trial', paise:100, days:15, tier:1, once:true, sell:true },
  P03_SINGLE_MONTH:{ hi:'एक व्यक्ति, मासिक', en:'Single user, monthly', paise:44900, months:1, per:'month', days:31, tier:1, sell:true },
  P04_SINGLE_YEAR:{ hi:'एक व्यक्ति, सालाना', en:'Single user, yearly', paise:399900, months:12, per:'year', days:372, tier:1, sell:true },
  P05_BUSINESS_YEAR:{ hi:'व्यवसाय, कई व्यक्ति, सालाना', en:'Business, several users, yearly', paise:1100000, months:12, per:'year', days:372, tier:2, multi:true, sell:true },
  P06_ACCOUNTANT_YEAR:{ hi:'सत्यापित अकाउंटेंट, कई व्यक्ति, सालाना', en:'Verified accountant, several users, yearly', base:'P05_BUSINESS_YEAR', months:12, per:'year', days:372, tier:2, multi:true, pro:'ACC', sell:true },
  P07_CA_YEAR:{ hi:'सत्यापित CA, कई व्यक्ति, सालाना', en:'Verified CA, several users, yearly', base:'P05_BUSINESS_YEAR', months:12, per:'year', days:372, tier:2, multi:true, pro:'CA', sell:true } };
/* What only the owner may decide. null = not decided yet: nothing is refused because of it, and the panel shows it as open. */
const CONFIG = {
  limits:{ P02_TRIAL:{ users:3, companies:1, devices:null }, P03_SINGLE_MONTH:{ users:1, companies:null, devices:1 }, P04_SINGLE_YEAR:{ users:1, companies:null, devices:1 }, P05_BUSINESS_YEAR:{ users:null, companies:null, devices:15 }, P06_ACCOUNTANT_YEAR:{ users:null, companies:null, devices:15 }, P07_CA_YEAR:{ users:null, companies:null, devices:15 } }, /* devices of a plan for several users = computers for EACH licence */
  rights:{ business:{ ownBusinessOnly:true, clientBooks:false }, professional:{ ownBusinessOnly:false, clientBooks:true, resale:false } },
  /* the only place of the rate. gstin is the seller's own number: while it is empty no GST bill can be given, only a receipt */
  gst:{ mode:'included', rate:18, gstin:'', state:'Rajasthan', sac:'' },
  upgrade:{ mode:'value', note:'value = the unused time of the smaller plan becomes days of the bigger one, by price; after = the new plan starts when the old one ends' },
  offlineDays:7,
  /* the next period can be paid for from this many days before the last day of the running one */
  renew:{ openDays:3 },
  /* approve = a new computer waits for a yes from one that is joined already; browsers = how many browsers one computer may have on one place */
  device:{ approve:true, browsers:3 },
  trial:{ needEmail:true, needMobile:false, reviewSameDevice:2 }, pro:{ months:12, alertPerCa:10, alertDays:30, maxMB:5, pctACC:25, pctCA:40 }, retention:{ daysAfterDecision:null, daysRejected:null, daysPictures:null }, notices:[7, 3, 1, 0], capWarnDays:30,
  /* discounts: best = the one discount that is best for the customer; two are joined only when the owner has switched that on here and on the offer itself. floor = the lowest price of a plan that any offer may reach (null = not decided) */
  stack:{ mode:'best', proPlusOffer:false, couponPlusOffer:false }, orderMinutes:30, floor:{ P03_SINGLE_MONTH:null, P04_SINGLE_YEAR:null, P05_BUSINESS_YEAR:null, P06_ACCOUNTANT_YEAR:null, P07_CA_YEAR:null },
  support:{ days:[], from:'', to:'', away:false, awayHi:'', awayEn:'', holidays:[], closeDays:7, lateDays:7 } };
/* Days are the days of India (Asia/Kolkata): a day starts at midnight there. The day on which a plan starts is its first day, and it runs to the end of its last day; "until" is the midnight after that.
   whole = the time goes on from an earlier one that ended in the middle of a day: that rest of a day is not counted */
const IST = 5.5 * 36e5, dayNo = t => Math.floor((t + IST) / DAY), dayAt = n => n * DAY - IST;
function addPlan(from, p, whole){ const n = dayNo(from); return dayAt(n + (whole && dayAt(n) !== from ? 1 : 0) + p.days); }
module.exports = { PLANS, CONFIG, addPlan, DAY, dayNo, dayAt };
