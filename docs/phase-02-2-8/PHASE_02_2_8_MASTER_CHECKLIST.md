# Phase 2.2.8: every task with its state

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

**256 tasks: COMPLETE 243, PARTIAL 5, FAILED 0, BLOCKED 5, NOT TESTED 2, FUTURE PHASE 1.** COMPLETE means built and checked on this development branch; it does not mean live.

## A: Backups and books

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| A01 | The old fault repeated in a separate test (seen in app 1.1.10) | COMPLETE | index.html | r120 with REPRO=1 |
| A02 | The correction of the earlier phase tested independently | COMPLETE | index.html | r120 A1 to A4, r92 81 |
| A03 | Each company has a lasting identity of its own | COMPLETE | index.html | r120 A6 |
| A04 | Each book and financial year has an identity | COMPLETE | index.html | r120 A13 |
| A05 | Identity does not rest on date and time only | COMPLETE | index.html | r120 A1 A3 |
| A06 | Books of different companies are kept from being joined | COMPLETE | index.html | r120 A7 A8 A18 |
| A07 | Company, year and dates are shown and confirmed before a restore | COMPLETE | index.html | r120 A7 A20 |
| A08 | A safe copy is made before a restore | COMPLETE | index.html | r120 A8 A10 |
| A09 | A restore that fails leaves the old book | COMPLETE | index.html | r120 A14 A19 |
| A10 | A cut or damaged backup is refused | COMPLETE | index.html | r120 A11 A19 |
| A11 | Two restores at one time are stopped | COMPLETE | index.html | r120 A12 |
| A12 | Older backups can still be used | COMPLETE | index.html | r120 A6 A11, r90 |
| A13 | Case: clock put back | COMPLETE | index.html | r120 A1 |
| A14 | Case: clock put forward | COMPLETE | index.html | r120 A3 |
| A15 | Case: two companies with the same name | COMPLETE | index.html | r120 A6 |
| A16 | Case: two backups of the same day | COMPLETE | index.html | r120 A9 |
| A17 | Case: backup of an earlier financial year | COMPLETE | index.html | r120 A13 A18 |
| A18 | Case: app closed in the middle of a restore | COMPLETE | index.html | r120 A14 A15 |
| A19 | Case: power cut in the middle (browser ended by force) | COMPLETE | index.html | r120 A16 A17 |
| A20 | Case: restore with several users | COMPLETE | data-service/store.js | r99, r101 |
| A21 | Case: backup of another company | COMPLETE | index.html | r120 A7 A8 A20 |
| A22 | Case: the same backup again and again | COMPLETE | index.html | r120 A10 |

## B: Prices

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| B01 | Demo ₹0, no limit | COMPLETE | commercial-service/plans.js | r121 g7, r105 |
| B02 | Trial ₹1, 15 days | COMPLETE | commercial-service/plans.js | r121 g7, r102 t3 |
| B03 | Single user monthly ₹449, 31 days | COMPLETE | commercial-service/plans.js | r121 g7 d1 |
| B04 | Single user yearly ₹3,999, 372 days | COMPLETE | commercial-service/plans.js | r121 g7 d1 |
| B05 | Several users yearly ₹11,000, 372 days | COMPLETE | commercial-service/plans.js | r121 g7 d1 |
| B06 | Verified accountant ₹8,250, 372 days | COMPLETE | commercial-service/plans.js, price.js | r110 p2, r121 g7 |
| B07 | Verified CA ₹6,600, 372 days | COMPLETE | commercial-service/plans.js, price.js | r110 p3, r121 g7 |
| B08 | GST is inside every price; nothing is added on top | COMPLETE | commercial-service/price.js | r110 g7 g8 |
| B09 | 25% and 40% worked out from the business price | COMPLETE | commercial-service/price.js | r110 p2 p3 p10 |
| B10 | Price and discount are changed only in the owner's panel, and written down | COMPLETE | commercial-service/admin.js, panel.js | r121 n4, r110 p11 p12 |
| B11 | A price sent by the customer's computer is not looked at | COMPLETE | commercial-service/service.js | r110 p8, r102 p3 |
| B12 | The server decides the final amount | COMPLETE | commercial-service/service.js | r110 p7 p8 g8 |
| B13 | Amounts are whole paise | COMPLETE | commercial-service/price.js | r110 g7 |
| B14 | GST rate, GSTIN and tax code as confirmed by the owner (the owner has to give the GSTIN and code and have the rate confirmed; 18% is only a value for trying) | BLOCKED | commercial-service/plans.js | r110 g9 |
| B15 | No wrong GST bill while the tax setting is unfinished | COMPLETE | commercial-service/service.js | r121 n3, r110 g10 |

## C: Length of a plan

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| C01 | Every monthly plan is 31 calendar days | COMPLETE | commercial-service/plans.js | r121 d1 |
| C02 | 31 days also in February, a month of 30 days and a leap year | COMPLETE | commercial-service/plans.js | r121 d1 d2, r102 d1 |
| C03 | Every yearly plan is 372 days: single, several users, accountant, CA | COMPLETE | commercial-service/plans.js | r121 d1 g7 |
| C04 | Days are the days of India | COMPLETE | commercial-service/plans.js | r121 d1, r123 g2 |
| C05 | The time of the server decides | COMPLETE | commercial-service/service.js | r121 g6 |
| C06 | A changed clock gives no extra day | COMPLETE | index.html, commercial-service/service.js | r121 g6, r106 f3 |
| C07 | Time that is already bought is never shortened | COMPLETE | commercial-service/store.js | r121 e8, r102 o1 |
| C08 | First and last day are shown before buying | COMPLETE | index.html | r121 d4, r123 b1 |
| C09 | The first day counts and the last day works to its end | COMPLETE | commercial-service/plans.js, index.html | r121 d3, r123 b3 g2 |

## D: My Plan & Subscription

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| D01 | Section in Settings | COMPLETE | index.html | r123 b2, r124 s7 |
| D02 | Current plan | COMPLETE | index.html | r123 b2 |
| D03 | Plan status | COMPLETE | index.html | r123 b2 |
| D04 | Activation date | COMPLETE | index.html | r123 b2 |
| D05 | Expiry date | COMPLETE | index.html | r123 b3 |
| D06 | Remaining days | COMPLETE | index.html | r123 b2 |
| D07 | Registered computers | COMPLETE | index.html | r123 b2 e1 |
| D08 | Free places | COMPLETE | index.html | r123 b2 |
| D09 | Purchase history | COMPLETE | index.html | r123 c5 |
| D10 | Payment history | COMPLETE | index.html | r123 c5 |
| D11 | Invoice to open and keep | COMPLETE | index.html | r123 c5, r106 e3 |
| D12 | Renewal status | COMPLETE | index.html | r123 c1 c4 |
| D13 | Change plan | COMPLETE | index.html | r123 c2 d1 |
| D14 | Next plan | COMPLETE | index.html | r123 c4 |
| D15 | Support | COMPLETE | index.html | r123 b2, r115 |
| D16 | Badge "✓ Active Plan" | COMPLETE | index.html | r123 b2 |
| D17 | Only plans that this customer may buy are shown | COMPLETE | index.html, commercial-service/service.js | r121 h1, r123 a1 |

## E: Renewal

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| E01 | Opens only three days before the last day (21 closed; 22, 23, 24 open) | COMPLETE | commercial-service/renew.js | r121 e1, r123 c1 c2 |
| E02 | Paid on the 22nd, starts on the 26th | COMPLETE | commercial-service/renew.js | r121 e2 |
| E03 | Paying early takes no day away | COMPLETE | commercial-service/renew.js | r121 e2 |
| E04 | Receipt at once | COMPLETE | commercial-service/service.js | r121 e2 |
| E05 | The date of the next plan is shown | COMPLETE | index.html | r123 c4 |
| E06 | No second payment for the same renewal | COMPLETE | commercial-service/renew.js | r121 e3 e5 |
| E07 | "Renewal Scheduled" is shown | COMPLETE | index.html | r123 c4, r121 e3 |
| E08 | Paid after the end: starts with the payment | COMPLETE | commercial-service/renew.js | r121 e7 |
| E09 | A failed payment changes nothing | COMPLETE | commercial-service/service.js | r121 e6, r123 c3 |
| E10 | The rule of three days holds on the server too | COMPLETE | commercial-service/renew.js | r121 e1 |
| E11 | After the end nothing is deleted | COMPLETE | index.html | r106 d1, r123 g1 |
| E12 | Old data can be seen | COMPLETE | index.html | r106 d2, r123 g1 |
| E13 | Backup and export stay open | COMPLETE | index.html | r106 d2 |
| E14 | New business entries stop | COMPLETE | index.html | r106 d1, r123 g1 |
| E15 | After renewing all is open again | COMPLETE | index.html | r106 e1, r124 n3 |

## F: Change of plan

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| F01 | Monthly to yearly | COMPLETE | commercial-service/renew.js | r121 f1 |
| F02 | Single to several users | COMPLETE | commercial-service/renew.js | r121 f2, r123 d1 d2 |
| F03 | Several users to single | COMPLETE | commercial-service/renew.js | r121 f4, r112 a5 |
| F04 | Professional plan after verification | COMPLETE | commercial-service/renew.js | r121 h4 |
| F05 | A normal change holds from the next renewal | COMPLETE | commercial-service/renew.js | r121 f1 |
| F06 | A separate choice for a bigger plan at once | COMPLETE | index.html | r123 d1 |
| F07 | The rest of the old plan is worth money | COMPLETE | commercial-service/renew.js | r121 f2 |
| F08 | The full working is shown before paying | COMPLETE | index.html | r123 d1, r121 f2 |
| F09 | A smaller plan starts after the present one | COMPLETE | commercial-service/renew.js | r112 a5 |
| F10 | Old data stays | COMPLETE | index.html | r123 d2 |
| F11 | The customer chooses which computers go on | COMPLETE | index.html, commercial-service/devices.js | r121 f4, r112 a6 |
| F12 | Data is never deleted by itself | COMPLETE | index.html | r123 d2 g1 |

## G: The ₹1 trial

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| G01 | Only 15 days | COMPLETE | commercial-service/plans.js | r102 t3 |
| G02 | Once for a customer | COMPLETE | commercial-service/store.js | r121 g3 g4, r102 t5 |
| G03 | Buying a paid plan first ends the right to the trial | COMPLETE | commercial-service/store.js | r121 g1 |
| G04 | A failed payment does not end it | COMPLETE | commercial-service/store.js | r121 g2 |
| G05 | The right is kept on the server | COMPLETE | commercial-service/store.js | r121 g1 g3 |
| G06 | Installing again gives no new trial | COMPLETE | commercial-service/store.js | r121 g3 |
| G07 | Another browser gives no new trial | COMPLETE | commercial-service/store.js | r121 g3 |
| G08 | Shared computer: different people are let in, from the third on somebody looks | COMPLETE | commercial-service/store.js | r121 g5 |
| G09 | "You did not use your ₹1 trial." in both languages, no button to buy it | COMPLETE | index.html | r123 b4 |

## H: Accountants and chartered accountants

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| H01 | Their prices are not on the ordinary price page | COMPLETE | index.html, commercial-service/service.js | r123 a1, r121 h1 |
| H02 | Small line "For Accountants & Chartered Accountants" below the plans | COMPLETE | index.html | r123 a2 |
| H03 | It opens the application | COMPLETE | index.html | r124 s5 |
| H04 | CA: name, mobile, email, membership number, papers | COMPLETE | index.html, commercial-service/pro.js | r103 a2 a3 b2 b3 |
| H05 | CA: state of the application and check by the owner | COMPLETE | commercial-service/pro.js | r103 a4 a6 a7 |
| H06 | Accountant: own details, name and number of the CA | COMPLETE | commercial-service/pro.js | r103 b1 b2 |
| H07 | Accountant: letter to print, signed and stamped paper sent back, check by the owner | COMPLETE | commercial-service/pro.js | r106 h1 to h3, r103 d1 d2 |
| H08 | Form of the letter in Hindi and English | COMPLETE | docs/ACCOUNTANT_CERTIFICATE_HI.pdf, _EN.pdf | r103 c1 c2 |
| H09 | Words of the letter and the UDIN rule confirmed by an expert (a CA has to confirm them) | BLOCKED | docs | none |
| H10 | Applying alone gives no lower price | COMPLETE | commercial-service/pro.js | r103 a1 a4, r121 h4 |
| H11 | The price shows after approval | COMPLETE | commercial-service/service.js | r121 h4 |
| H12 | An accountant sees only the own price, a CA only the own | COMPLETE | commercial-service/service.js | r110 p6, r121 h4 |
| H13 | The plan stands in Settings after buying | COMPLETE | index.html | r106 h3 |
| H14 | An ordinary paying customer sees no application in Settings; the way is the support | COMPLETE | index.html, commercial-service/pro.js | r106 h0, r121 h2 h3 |
| H15 | The rule holds on the server, not only on the screen | COMPLETE | commercial-service/service.js | r121 h1 h2, r110 p4 |
| H16 | Papers are not public | COMPLETE | commercial-service/pro.js | r103 b9 |
| H17 | Locked store and limited access | COMPLETE | commercial-service/pro.js | r103 b7 b8 b10 |
| H18 | No personal detail is asked that is not needed | COMPLETE | commercial-service/pro.js | read through |
| H19 | Time after which papers are deleted can be set (the way is ready; the owner has to give the number of days) | PARTIAL | commercial-service/pro.js | r103 g1 |
| H20 | No real paper or customer data in the repository | COMPLETE | all | git, read through |

## I: Several computers

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| I01 | 15, 30, 45 and 60 computers for one to four licences | COMPLETE | commercial-service/devices.js | r111 k1 to k13 |
| I02 | Another browser of the same computer takes no further place | COMPLETE | commercial-service/devices.js, index.html | r121 i5 i9, r123 e2 e3 |
| I03 | Safe registration of a computer | COMPLETE | commercial-service/devices.js, index.html | r121 i1 to i3 |
| I04 | A new computer needs a yes | COMPLETE | commercial-service/devices.js | r121 i4, r123 e1 |
| I05 | Changing and removing a computer | COMPLETE | commercial-service/devices.js | r111 d2 d3 |
| I06 | A copied registration is refused | COMPLETE | commercial-service/seal.js, devices.js | r121 i1 i2 |
| I07 | No needless tracking of persons | COMPLETE | computer-key, devices.js | read through; only system, number of cores and size of screen in coarse form |
| I08 | Joining with a code, or a small installed program (the code is ready; the program "computer-key" is a prototype without an installer) | PARTIAL | commercial-service/devices.js, computer-key/computer-key.js | r121 i5 to i8, i14 i15 |
| I09 | Computer name, short number, registration date, last active, online, user | COMPLETE | commercial-service/devices.js, index.html | r121 i12, r123 e1 |
| I10 | Remove, block, replace | COMPLETE | commercial-service/devices.js | r111 d2 to d4, r121 i13 |
| I11 | Free places | COMPLETE | index.html | r111 k13, r123 e1 |
| I12 | The 16th computer is offered a second licence | COMPLETE | commercial-service/devices.js, index.html | r111 k3 k6 |
| I13 | Two computers want the last place at one moment: one gets it | COMPLETE | commercial-service/store.js | r121 i11, r111 s1 |

## J: Education demo

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| J01 | Same app and same installer | COMPLETE | index.html | r122 r1, r124 w-2 |
| J02 | Existing logo, no other brand | COMPLETE | index.html | read through |
| J03 | "OPEN WITH DEMO" on top of the price page with its line in both languages | COMPLETE | index.html | r123 a1 |
| J04 | No payment, time limit, mobile, email, registration or licence check | COMPLETE | index.html | r105 a1, r122 c3 |
| J05 | No forced update | COMPLETE | index.html | r122 c3 |
| J06 | Works without internet after installing | COMPLETE | index.html, sw.js | r122 o1 |
| J07 | As many practice companies as wanted: DEMO-001, DEMO-002 … | COMPLETE | index.html | r122 c1, r105 a6 |
| J08 | No renaming, logo or identity, also by other ways | COMPLETE | index.html | r105 a3 to a6, r122 c2 |
| J09 | Word DEMO in names of customers, suppliers, items, banks, accounts, stores and in notes (names of groups, salesmen and cost centres do not get the word in the data; paper and screen carry the DEMO marks everywhere) | PARTIAL | index.html | r122 n1 to n4 |
| J10 | Dates, amounts, quantities and rates stay plain numbers | COMPLETE | index.html | r122 n5 |
| J11 | Sales, purchase and both returns | COMPLETE | index.html | r105 b1 |
| J12 | Receipt, payment, journal, contra, both notes, stock transfer | COMPLETE | index.html | r122 n6 |
| J13 | Inventory, physical stock, production and all other parts are open | COMPLETE | index.html | r105 b2 |
| J14 | GST, trial balance, balance sheet, profit and loss, reports | COMPLETE | index.html | r105 a2 b3 |
| J15 | Keyboard and calculator | COMPLETE | index.html | r105 b2, r53 |
| J16 | Real payment, government filing and messages are only shown, never done | COMPLETE | index.html | r105 c5 |
| J17 | Three lines on every page: DEMO, educational, not valid | COMPLETE | index.html | r122 p-a4 to p-dot, p-land |
| J18 | Big dark slanting mark on every page | COMPLETE | index.html | r118, r122 p-a4 to p-dot |
| J19 | Marks at the top and at the foot | COMPLETE | index.html | r122 p-a4 to p-dot |
| J20 | Real identity is shown as **** | COMPLETE | index.html | r122 p-a4 to p-dot, p-scr, p-draw |
| J21 | Other business details are light | COMPLETE | index.html | r118, looked at |
| J22 | No real payment QR, bank details, signature or stamp | COMPLETE | index.html | r122 p-pay, r105 a4 |
| J23 | The same in the preview and in PDF | COMPLETE | index.html | r122 p-prev p-draw |
| J24 | The mark does not need "background graphics" | COMPLETE | index.html | r122 (printed with backgrounds off) |
| J25 | A4, A5, 58 mm, 80 mm, black and white, colour, upright, sideways, several pages (as PDF) | COMPLETE | index.html | r118, r122 p-* |
| J26 | The same sizes on real paper (no printer was used) | NOT TESTED | none | none |
| J27 | Demo data apart from every real company | COMPLETE | index.html | r105 d2 d3 d4 |
| J28 | Backup, restore, export, cloud, mail and sharing are off | COMPLETE | index.html | r105 c1 to c6 |
| J29 | Demo data cannot become a paid company, nor the other way | COMPLETE | index.html | r105 a5 d4 |
| J30 | "Reset Demo Data", without touching real data | COMPLETE | index.html | r105 r1 r2, r122 c2 |
| J31 | Demo data removed when the app is uninstalled (an app installed from the browser gets no message when it is uninstalled; the button to erase the data has to be used first, or the browser's own "clear data") | PARTIAL | index.html | none |
| J32 | After a paid plan no word of the demo in dashboard, settings, billing, reports, invoice, print, help, menu, renewal or after login | COMPLETE | index.html | r122 r1, r123 b5 |
| J33 | At the end of a plan nobody is sent to the demo | COMPLETE | index.html | r123 g1 |

## K: Page about the demo (not published)

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| K01 | Separate page with logo and information on the software | COMPLETE | docs/phase-02-2-8/demo-page/index.html | r124 w-hi w-en |
| K02 | Use for students and for institutes | COMPLETE | same | r124 w-4 |
| K03 | Button to the same original app, not another file | COMPLETE | same | r124 w-2 |
| K04 | How to install, use without internet | COMPLETE | same | r124 w-4 |
| K05 | Difference of practice and real use | COMPLETE | same | r124 w-4 |
| K06 | Questions and answers | COMPLETE | same | r124 w-5 |
| K07 | Hindi and English | COMPLETE | same | r124 w-4 |
| K08 | Words of the five searches | COMPLETE | same | r124 w-1 |
| K09 | Closed for search engines, no promise of a place | COMPLETE | same | r124 w-3 |
| K10 | Putting the page on the website (after 1.1.11 is live and with the owner's yes) | BLOCKED | none | none |

## L: Offers

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| L01 | Festival offer (| no real festival offer is on) | COMPLETE | commercial-service/offers.js | r110 t1, r116 |
| L02 | Offer for new customers | COMPLETE | commercial-service/offers.js | r110 w1 |
| L03 | Offer for renewals | COMPLETE | commercial-service/offers.js | r110 w3 |
| L04 | Offer for a limited time | COMPLETE | commercial-service/offers.js | r110 t1 to t5 |
| L05 | Coupon code | COMPLETE | commercial-service/offers.js | r110 c1 to c10 |
| L06 | Percentage and fixed amount | COMPLETE | commercial-service/offers.js | r110 f7 f8 |
| L07 | Start and end | COMPLETE | commercial-service/offers.js | r110 t1 o6 |
| L08 | Largest number of uses | COMPLETE | commercial-service/offers.js | r110 c4 c5 |
| L09 | Uses for each customer | COMPLETE | commercial-service/offers.js | r110 c6 |
| L10 | Plans that may have it | COMPLETE | commercial-service/offers.js | r110 f6 f9 |
| L11 | Lowest selling price (works; the owner has to give the lowest price of each plan) | PARTIAL | commercial-service/offers.js | r110 f8 |
| L12 | On, off, and history | COMPLETE | commercial-service/offers.js | r110 t5 o4 |
| L13 | The best single offer; no adding up by itself | COMPLETE | commercial-service/offers.js | r110 f11 |
| L14 | Professional price with an offer only by the owner's permission | COMPLETE | commercial-service/offers.js | r110 f13 |
| L15 | No payment at a wrong price after the end | COMPLETE | commercial-service/offers.js | r110 t3 t4 c8 |
| L16 | Real old price, saving and final price are shown | COMPLETE | index.html | r110 f10 p5 |
| L17 | No false discount or countdown | COMPLETE | commercial-service/offers.js | r110 o8 |
| L18 | No real offer switched on without the owner | COMPLETE | none | list of offers is empty |

## M: Payment, email, support

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| M01 | Payment succeeds, fails, waits | COMPLETE | commercial-service/service.js | r102 m1 m2 (practice) |
| M02 | Paid twice | COMPLETE | commercial-service/service.js | r102 m7 (practice) |
| M03 | Trying again | COMPLETE | commercial-service/service.js | r102 m1, r121 e6 (practice) |
| M04 | State of a refund | COMPLETE | commercial-service/admin.js | r112 m1 to m5 (practice) |
| M05 | Messages of the gateway are checked, a second one does nothing | COMPLETE | commercial-service/service.js | r102 m3 m4 (practice) |
| M06 | Comparison with the gateway | COMPLETE | commercial-service/service.js | r102 m5 m6, r112 p4 p5 (practice) |
| M07 | One payment, one licence | COMPLETE | commercial-service/store.js | r102 m3, r111 s2 (practice) |
| M08 | The same with the test mode of a real gateway (test access of the gateway is needed for this new service) | BLOCKED | commercial-service/gateway | none |
| M09 | Mail: payment and invoice | COMPLETE | commercial-service/mail.js | r121 m1 m2 |
| M10 | Mail: renewal | COMPLETE | commercial-service/mail.js | r121 m1 |
| M11 | Mail: reminder before the end | COMPLETE | commercial-service/mail.js | r121 m6 |
| M12 | Mail: complaint and state of verification | COMPLETE | commercial-service/mail.js | r121 m7 |
| M13 | Mail that failed is tried again | COMPLETE | commercial-service/mail.js | r121 m3 m4 |
| M14 | Mail through a real mail service (the owner has to choose the service and give access; no mail was sent to anybody) | BLOCKED | commercial-service/messages.js | none |
| M15 | Complaint, number, state, screenshot | COMPLETE | commercial-service/support.js, index.html | r113 n1 f1 t6, r115 a5 a8 b1 |
| M16 | Answers by themselves, then a request | COMPLETE | index.html | r114 u1 to u10 |
| M17 | Priority for the owner | COMPLETE | commercial-service/support.js | r113 p1 to p7 |
| M18 | Repeated problems and ready answers | COMPLETE | commercial-service/support.js | r113 g1 to g5 r1 |
| M19 | Close and open again | COMPLETE | commercial-service/support.js | r113 t4 t5, r115 b3 b4 |
| M20 | Made so that one owner can look after many customers | COMPLETE | commercial-service/panel.js | r113 d1 to d8, r116 |
| M21 | A paid assistant or remote control (not switched on, as ordered) | FUTURE PHASE | none | none |

## N: 15 situations

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| N01 | Clock of the computer changed | COMPLETE | index.html | r121 g6, r106 f3 |
| N02 | App installed again | COMPLETE | commercial-service/store.js | r121 g3 |
| N03 | Login from another browser | COMPLETE | commercial-service/devices.js | r123 e3, r121 i5 |
| N04 | The same payment used again | COMPLETE | commercial-service/service.js | r121 n2 |
| N05 | Two payments at one time | COMPLETE | commercial-service/renew.js | r121 e5, r102 m7 |
| N06 | 15th and 16th computer | COMPLETE | commercial-service/devices.js | r111 k2 k3 |
| N07 | Second licence for several users | COMPLETE | commercial-service/devices.js | r111 k7 |
| N08 | 30th and 31st computer | COMPLETE | commercial-service/devices.js | r111 k10 k11 |
| N09 | Internet off when the plan ends | COMPLETE | index.html | r124 n3 |
| N10 | Internet off while paying | COMPLETE | index.html | r124 n2, r121 n1 |
| N11 | App closed while renewing | COMPLETE | index.html | r124 n1 |
| N12 | From the demo to a real company | COMPLETE | index.html | r105 a6 d4 |
| N13 | From a real company to the demo | COMPLETE | index.html | r105 a5 d4 |
| N14 | Professional price without the right | COMPLETE | commercial-service/service.js | r110 p4, r121 h1 |
| N15 | Second ₹1 trial | COMPLETE | commercial-service/store.js | r121 g3 g4 |

## O: Looking at the real screens

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| O01 | Prices, demo and first pages | COMPLETE | index.html | r124 s1 to s4 d1 |
| O02 | New company, real and demo | COMPLETE | index.html | r124 t3 d3 |
| O03 | Subscription settings and renewal | COMPLETE | index.html | r124 s7 s8 |
| O04 | Change of plan | COMPLETE | index.html | r124 s9 |
| O05 | Application of an accountant and of a CA | COMPLETE | index.html | r124 s5, r106 h1 |
| O06 | Computers | COMPLETE | index.html | r124 s10 |
| O07 | Payment | COMPLETE | index.html | r124 s6, r106 b2 i1 i2 |
| O08 | Support | COMPLETE | index.html | r124 t1 t2, r115 |
| O09 | Invoice and print preview | COMPLETE | index.html | r124 t6 d4, r106 e3 |
| O10 | Lists, buttons, messages and questions | COMPLETE | index.html | r124, r106, r115 |
| O11 | Shortcuts | COMPLETE | index.html | r63, r114 k1 to k4 |
| O12 | Five sizes of window, each at 100, 125 and 150% | COMPLETE | index.html | r124 |
| O13 | The same on real screens of other computers and on another make of browser (sizes and scaling were set inside one browser) | NOT TESTED | none | none |

## P: Older work

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| P01 | All older automatic tests | COMPLETE | all | REGRESSION_TEST_REPORT.md |
| P02 | New tests for the new rules | COMPLETE | lekha-tests/r120.js to r124.js | FULL list in REGRESSION_TEST_REPORT.md |
| P03 | Sums of sales and purchases | COMPLETE | index.html | r70 to r76, r80 to r86 |
| P04 | Ledger and stock | COMPLETE | index.html | r75, r84, r92 |
| P05 | GST and charges | COMPLETE | index.html | r83, r85, r95 |
| P06 | F1 saves | COMPLETE | index.html | r51, r114 k3 |
| P07 | Calculator | COMPLETE | index.html | r53, r61 |
| P08 | Left and right slide | COMPLETE | index.html | r56, r57 |
| P09 | Data of older customers | COMPLETE | index.html | r77, r79, r89, r90 |
| P10 | Without internet | COMPLETE | index.html | r87, r124 n3 |
| P11 | No older test taken out or made weaker | COMPLETE | lekha-tests | REGRESSION_TEST_REPORT.md, table of changed tests |

## Q: Handover

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| Q01 | 18 documents | COMPLETE | docs/phase-02-2-8 | this folder |
| Q02 | Branch pushed and draft pull request | COMPLETE | git | FINAL_REVIEW_HANDOVER.md |
| Q03 | Version 1.1.11 kept; no merge, nothing live | COMPLETE | release.json | git |
