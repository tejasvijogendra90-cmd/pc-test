# The 450 tasks one by one

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

**450 tasks: COMPLETE 436, PARTIAL 6, BLOCKED 2, FUTURE PHASE 6.**

COMPLETE means built and checked on this development branch. It does not mean live.

| Tasks | Status | What is true | Proof |
|---|---|---|---|
| 1 to 30 | COMPLETE | Rules kept: own branch from 1f19dc6, no merge, nothing deployed, version and dates unchanged, nothing bought, no real payment or message, invented data, empty temporary browser profile, no Windows setting touched | git log; release.json; lekha-tests/all.js |
| 31 to 44 | COMPLETE | Three prices fixed by the owner, two worked out by percent from the base; GST is inside; whole paise; one place for the rate; an old payment keeps its amount and an old open order at the earlier price is closed. Without a GSTIN only a receipt is made, not a GST bill | r110 p g, r112 o |
| 45 to 54 | COMPLETE | The service alone sets the price and looks at the right to a reduced price again when the order is made | r110 p4 to p8 p13 |
| 55 to 60 | COMPLETE | App, plan page, help, both guides and receipts carry the new prices with "GST included", cost by month and by computer. Reports of earlier phases keep the price of their day | r106 a4 h3, r110 p9; search for the earlier price |
| 61 to 72 | COMPLETE | 15 computers for each licence, 30 with two, 45 with three; people, companies and computers are three separate things; "more time" and "more computers" are two separate buttons | r111 k r |
| 73 to 80 | COMPLETE | Each licence has its own number, payment, start, end and renewal | r111 k7 to k9 r1 r2 |
| 81 to 91 | COMPLETE | Total, used and free places; name, state and last use of each computer; replace, take off, block; the book is not touched; twenty at once never take more than fifteen places | r111 s1 d1 to d7 |
| 92 to 96 | COMPLETE | A licence over: a notice before, the first computers work on, the others can look, nobody is logged out, the owner chooses which go on | r111 e1 to e8 |
| 97 to 100 | COMPLETE | A further licence costs the price that the customer has a right to that day. Limits of companies and people stay open until the owner decides, and the panel says so | r111 r5 p2 p3 |
| 101 to 113 | COMPLETE | Trial, plan of today, plan that follows and whole cover are shown apart; every change of plan is worked out and shown before paying | r112 a1 to a10 |
| 114 to 123 | COMPLETE | Waiting, refused, and "paid but licence still to be made" are said clearly; one payment gives one licence; comparison finds a lost message; refund is a wish that a person with the right decides; no automatic charge; one trial of 15 days | r112 p m, r111 s2 |
| 124 | PARTIAL | The sender of mail is a separate part and tested with a practice box. A real mail service is not joined: it needs the owner to choose and give access | r112 v1 |
| 125 to 127 | COMPLETE | A mobile is confirmed only by a person; nothing claims to be sent when it is not; practice and real gateway are two separate parts and the real one is locked | r112 v1 to v4 |
| 128 | BLOCKED | The gateway's own test mode was not used: no test access was given for this work | PAYMENT_READINESS.md |
| 129 to 130 | COMPLETE | Written as BLOCKED and NOT TESTED; no real payment | PAYMENT_READINESS.md |
| 131 to 170 | COMPLETE | Offer management in the owner's panel: kinds, names, banner, percent or amount, dates by India time on the service clock, plans, customers, counts, least prices, coupons, pause, copy, look before publishing, estimate, history, record | r110 f t w c o, r116 o |
| 171 to 190 | COMPLETE | One best discount as the rule; two together only with the owner's switch in two places; all examples of the brief; never zero; true end time only; report of money, discount and trials that became customers | r110 f1 to f13 c4 o8 o9 |
| 191 | COMPLETE | Checklist for the printer | PREVIOUS_FIX_REPORT.md |
| 192 to 196 | PARTIAL | A4, A5, 58 mm and 80 mm in colour and in grey: DEMO is on every page and readable in grey. These are PDF pages drawn as dots, not real paper | r118, r105, print-samples/ |
| 197 to 200 | COMPLETE | Demo has its own store; emptying it leaves the real shop as it was; no backup or data export from the demo; the real app prints without the mark | r105, r118 |
| 201 to 204 | COMPLETE | Setup guide, plans for 15 and 30 computers, simulated and real kept apart in every report | docs/MULTIUSER_NETWORK_SETUP_HI.md, PREVIOUS_FIX_REPORT.md |
| 205 to 210 | COMPLETE | Service killed three times while 15 clients were saving; line cut; same bill by many; three godowns; goods without charge in sale, purchase and return; year and backup of shared work. Simulated on one computer | r117, r94, r95, r99, r100, r101 |
| 211 to 213 | COMPLETE | Days to keep are settings (the owner has not decided them yet); only people with the right see papers; papers of refused applications can be cleaned after the chosen days | r103, r104, r107 h2 h3 |
| 214 | BLOCKED | A CA has to confirm the words of the letter and the UDIN rule | PENDING_ISSUES.md |
| 215 to 217 | COMPLETE | Plan to keep the service in a private place; who can see the repository was not changed; no key, password or customer paper in the changes | NEXT_PHASE_READINESS.md; search of the changed files |
| 218 to 220 | COMPLETE | No older test was removed or made weaker; r107 a3 counts 10 pages because two new ones were added on purpose; the whole run was made on the last app build | REGRESSION_REPORT.md |
| 221 to 250 | COMPLETE | Help centre in Hindi and English, from the first page, from every screen and by Alt + S; F1 stays Save; search in Hindi, English and Hindi in English letters with wrong spelling; works without internet; solved or not, favourites, history, wrong content, edition for a version; a place for a later assistant | r114 |
| 251 to 261 | COMPLETE | 124 different articles, matched with the buttons and menu of the real app; each has a number, edition and last change | r114 a1 to a9 |
| 262 to 266 | COMPLETE | The places for a video, a picture, a guided tour and a voice are in the article form and empty today; the help itself is text and small | help/build.js, r114 |
| 267 to 270 | COMPLETE | Ten most needed tasks, eight lessons, articles made by the owner in the panel and from a complaint | r114 u1 u9, r113 r2 r3 |
| 271 to 300 | COMPLETE | Complaints from the app with number, pictures, technical part only with the person's yes and seen before, secrets taken out here and on the service, locked files, own complaints only, history, answer, open again, waiting without internet with the person's yes to send later, no double | r113, r115 |
| 301 to 320 | COMPLETE | Five priorities found from kind, words and payments; serious ones on top and closed only by the customer; groups with one answer, sent apart to each | r113 p g |
| 321 to 350 | COMPLETE | Morning page, all counts, search and filters, private notes, ready answers, look before sending, hours, holiday, absence, no promise of a person at every hour | r113 d h r, r116 s |
| 351 to 359 | COMPLETE | Summary of the morning, payment complaints apart, article beside a complaint, groups, repair report without the person; nothing is sent out by itself | r113 d2 g r5, r116 |
| 360 to 362 | FUTURE PHASE | Not built. The data of a complaint is kept so that a later summary, suggested answer or help from a distance can be added; nobody is called today | r114 v3 |
| 363 | COMPLETE | No remote control is installed or switched on | source |
| 364 | COMPLETE | An article can carry an https link to a video; none is there today | help/build.js |
| 365 | FUTURE PHASE | Service partners are not built | NEXT_PHASE_READINESS.md |
| 366 | COMPLETE | A helper with only the support right sees complaints, not offers, money or settings | r116 p2, r113 h3 |
| 367 to 368 | FUTURE PHASE | A private training academy and its own training data are not built; the demo shop is separate already | NEXT_PHASE_READINESS.md |
| 369 to 370 | COMPLETE | Rule: each new feature brings its article, both guides and the owner guide. Added cost ₹0 a month | OWNER_SUPPORT_GUIDE_HI.md, SUPPORT_COST_ESTIMATE.md |
| 371 to 399 | COMPLETE | Older features were run again on the last build: Save with F1, calculator, keyboard, GST nature, credit, godowns, notes, supplier PDF, HSN, charges, instalments, depreciation, year, rights, automations, backup, expiry, languages, offline, going back | REGRESSION_REPORT.md |
| 400 | COMPLETE | What is not built is written as FUTURE PHASE, never as complete | this list |
| 401 | COMPLETE | All 171 earlier runs again | REGRESSION_REPORT.md |
| 402 to 423 | COMPLETE | New tests of prices, licences, computers, offers, coupons, trial, plan changes and clock | r110, r111, r112 |
| 424 to 425 | COMPLETE | Mark on every printed form (as PDF pages); no backup from the demo | r105, r118 |
| 426 to 440 | COMPLETE | Complaints, secrets, files, search, real screen names, groups, notes, summary | r113, r114, r115, r116 |
| 441 to 446 | COMPLETE | A real browser with its real screens; four sizes, each at three zooms, new pages in both languages | r119, r114, r115, r116 |
| 447 to 448 | COMPLETE | The earlier service file and earlier books opened by the new program; reports compared with the earlier app | r112 o, r79, r89, cmp50, r75, r77 |
| 449 to 450 | COMPLETE | Only invented data; the whole run on the last code | FULL_TEST_REPORT.md |
