'use strict';
/* The plans. An id never changes and is never used again for something else; prices are in the store (with the date from which they hold), these are only the first ones, as the owner set them on 2026-12-30.
   A product by REJOTEJ SOFTWARE. */
const DAY = 864e5;
const PLANS = {
  P01_DEMO:{ hi:'डेमो', en:'Demo', paise:0, tier:0, sell:false },
  P02_TRIAL:{ hi:'15 दिन का ट्रायल', en:'15-day trial', paise:100, days:15, tier:1, once:true, sell:true },
  P03_SINGLE_MONTH:{ hi:'एक व्यक्ति, मासिक', en:'Single user, monthly', paise:44900, months:1, tier:1, sell:true },
  P04_SINGLE_YEAR:{ hi:'एक व्यक्ति, सालाना', en:'Single user, yearly', paise:399900, months:12, tier:1, sell:true },
  P05_BUSINESS_YEAR:{ hi:'व्यवसाय, कई व्यक्ति, सालाना', en:'Business, several users, yearly', paise:1100000, months:12, tier:2, multi:true, sell:true },
  P06_ACCOUNTANT_YEAR:{ hi:'सत्यापित अकाउंटेंट, कई व्यक्ति, सालाना', en:'Verified accountant, several users, yearly', paise:750000, months:12, tier:2, multi:true, pro:'ACC', sell:true },
  P07_CA_YEAR:{ hi:'सत्यापित CA, कई व्यक्ति, सालाना', en:'Verified CA, several users, yearly', paise:750000, months:12, tier:2, multi:true, pro:'CA', sell:true } };
/* What only the owner may decide. null = not decided yet: nothing is refused because of it, and the panel shows it as open. */
const CONFIG = {
  limits:{ P02_TRIAL:{ users:3, companies:1, devices:null }, P03_SINGLE_MONTH:{ users:1, companies:null, devices:1 }, P04_SINGLE_YEAR:{ users:1, companies:null, devices:1 }, P05_BUSINESS_YEAR:{ users:null, companies:null, devices:null }, P06_ACCOUNTANT_YEAR:{ users:null, companies:null, devices:null }, P07_CA_YEAR:{ users:null, companies:null, devices:null } },
  rights:{ business:{ ownBusinessOnly:true, clientBooks:false }, professional:{ ownBusinessOnly:false, clientBooks:true, resale:false } },
  gst:{ mode:'undecided', rate:null, note:'included | extra | undecided. While undecided the announced price is charged and nothing is added.' },
  upgrade:{ mode:'value', note:'value = the unused time of the smaller plan becomes days of the bigger one, by price; after = the new plan starts when the old one ends' },
  offlineDays:7, trial:{ needEmail:true, needMobile:false, reviewSameDevice:2 }, pro:{ months:12, alertPerCa:10, alertDays:30, maxMB:5 }, retention:{ daysAfterDecision:null, daysRejected:null }, notices:[7, 3, 1, 0] };
/* the end of a paid time: the same date of the later month; a month is never less than 30 days, a year never less than 365 */
function addPlan(from, p){ if(p.days) return from + p.days * DAY; const d = new Date(from), day = d.getUTCDate(), e = new Date(from); e.setUTCDate(1); e.setUTCMonth(e.getUTCMonth() + p.months); e.setUTCDate(Math.min(day, new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth() + 1, 0)).getUTCDate())); return Math.max(e.getTime(), from + (p.months === 12 ? 365 : 30 * p.months) * DAY); }
module.exports = { PLANS, CONFIG, addPlan, DAY };
