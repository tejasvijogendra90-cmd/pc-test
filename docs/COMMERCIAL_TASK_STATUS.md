# The 430 tasks one by one

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

**430 tasks: COMPLETE 423, BLOCKED 1, PARTIAL 6.**

COMPLETE means built and checked on this development branch. It does not mean live.

| Tasks | Status | What is true | Proof |
|---|---|---|---|
| 1 to 25 | COMPLETE | Rules kept: own branch, no merge, nothing deployed, version and dates unchanged, no paid service, no real payment, invented data only | git log; release.json |
| 26 to 40 | COMPLETE | Only an empty temporary browser profile, only this computer, no Windows setting touched, own programs closed | lekha-tests/all.js |
| 41 to 50 | COMPLETE | One stock rule in the app and the service; goods given along come back with a return, in part, after an edit and a cancel, godown by godown | r99 a b, r100 |
| 51 to 66 | COMPLETE | Below-zero check on every voucher in the app and in the service; a refused entry changes nothing; the last piece is sold once | r99 b c, r100, r94 |
| 67 to 75 | COMPLETE | States of each automation run, take-up after a cut, three tries, nothing twice, the reason is shown | r101 a, r99 c, r96 |
| 76 to 89 | COMPLETE | Backup, restore and year close for shared work: owner only, notice, stop of entries, copy before, check after, last year open for reading | r101 b c, r99 c |
| 90 | COMPLETE | The counter name is shown whole in the login box | r101 |
| 91 | COMPLETE | Cause found: the run of all tests counted 3650. One test (r97) got one more check afterwards (6 to 7) and was run again; the table mixed the two runs and said 3651 | docs/FULL_TEST_REPORT.md |
| 92 | COMPLETE | Both reports are written by one program from the result files; it refuses results of different app builds and can check the written numbers | tools/test-report.js --check |
| 93 | COMPLETE | Cause reproduced: when a port was in use by another app folder, the helper silently tested the wrong app and ended with an error. Such a port is now told at once and r95 d takes a free port of its own | pr3-tests/two.js, r95 d |
| 94 to 95 | COMPLETE | No older test was removed; the whole run was made on the last app build | docs/REGRESSION_REPORT.md |
| 96 to 117 | COMPLETE | Seven plans with lasting ids; the price is set by the service, a changed amount from the page has no effect; licence only after the payment is proved; receipts, renewals, refunds; no automatic charge | r102, r106 |
| 118 to 120 | COMPLETE | Read in the gateway's own documentation: ₹1 (100 paise) is the least amount and is allowed; the usual fee is 2% and 18% GST on that fee. ₹1 is not changed to anything else | docs/PAYMENT_INTEGRATION.md |
| 121 to 122 | COMPLETE | GST mode is a setting that waits for the owner; until then the announced price is charged and nothing is added | r104, r107 h3 |
| 123 to 145 | COMPLETE | Licence and customer numbers, devices, seats, limits as settings, change of computer, reading after the end, 7 days without internet, clock put back, separate from the shop's data service; not called live | r102, r106 |
| 146 to 179 | COMPLETE | Kind of business asked; application of a CA and of an accountant; letter in two languages with number and QR; papers locked and seen only by the checker | r103, r106 h1 to h3, r107 e |
| 180 | BLOCKED | A CA has to confirm the wording of the letter and the UDIN rule before real use | owner and a CA |
| 181 to 195 | COMPLETE | Checked by a person, no reading of official sites by a program; warnings; all states; reason; appeal; record of each decision | r103, r104, r107 |
| 196 to 233 | COMPLETE | DEMO without end or account, own store, name always DEMO, nothing goes out, reset with a question | r105 |
| 234 to 237 | COMPLETE | A browser gives no sign when an installed app is taken off, so the own store and the erase button are there and this limit is written down; a real backup cannot be put into the DEMO | r105 c1, r2; docs/DEMO_MODE_RULES.md |
| 238 to 246 | COMPLETE | Large dark slanted DEMO, top and foot of each page, drawn as content and not as background | r105 |
| 247 to 248 | PARTIAL | Seen as PDF pages in colour and by grey value. Not yet printed on real paper | needs a printer |
| 249 to 258 | COMPLETE | A4, A5, Letter, dot, 80 mm, 58 mm, many pages, reports, PDF made by the app; no claim that a changed PDF can be prevented | r105 |
| 259 to 276 | COMPLETE | ₹1 once, 15 days counted by the service from the proved payment, own company, no DEMO mark, 3 people and one company as a setting, a new installation or an older clock gives no new days | r102, r106 |
| 277 | PARTIAL | The email is proved by a code. The mobile number is confirmed by a person in the panel; a code by phone message would need a paid service and the owner decided against it | r102, r107 |
| 278 to 297 | COMPLETE | Days left, notices at 7, 3 and 1 day and on the last day, reading only after the end, same data after buying, state of the application, difference of DEMO and trial | r102, r106 |
| 298 to 350 | COMPLETE | Owner's panel on its own door with password, code and roles; all lists, papers, decisions, money, prices, limits, records; search, filter, pages; empty, waiting and error are shown; not public | r104, r107 |
| 351 | PARTIAL | The network door is built and tested on one computer at a second address. Two real computers were not available | r108, r109 |
| 352 to 353 | COMPLETE | Closed by default; opens only with an address of the shop's own network; locked connection with the shop's own certificate; each computer is joined with a code | r108 |
| 354 | PARTIAL | No internet is needed for the shared work. Not proved in a real shop network | r108, r109 |
| 355 to 363 | COMPLETE | All computers go through the service; clear notice when it is off; nothing half, nothing twice; counters; two changes of one voucher; rights; no firewall or server setting touched | r94, r95, r108, r109 |
| 364 to 365 | COMPLETE | Simulated tests are named as such everywhere; setup guide in Hindi | docs/MULTIUSER_NETWORK_SETUP_HI.md |
| 366 to 390 | COMPLETE | Older parts work as before | docs/REGRESSION_REPORT.md |
| 391 to 400 | COMPLETE | All older runs repeated; new checks with different names; DEMO and trial prints | docs/FULL_TEST_REPORT.md |
| 401 | PARTIAL | Tested with a practice gateway of our own that behaves like a real one (signature, late, double and false notices). The gateway's own test mode was not used: it needs the owner's test key | r102 |
| 402 to 430 | COMPLETE | Every named case has its own check | docs/FULL_TEST_REPORT.md |
