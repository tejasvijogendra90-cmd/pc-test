# The education demo

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

**Uninstalling, said openly.** The app is installed from the browser. When it is uninstalled the browser gives the app no message, so the app cannot promise that the practice data is erased. Ways that work: "Start empty" or "Reset Demo Data" before uninstalling, or clearing the data of the address in the browser. A real promise needs an installer of our own.

**Names.** The word DEMO is put before names of customers, suppliers, items, accounts, banks, stores and people, and before notes. Names of groups, salesmen and cost centres do not get it in the data. Paper, PDF and preview carry the marks in every case.

**Page about the demo.** `demo-page/index.html` in this folder is a draft: it is not on the website and is closed for search engines. When 1.1.11 is live and the owner says yes: put the folder at `/demo/` of the website, take out the `noindex` line, add the address to the sitemap. No place in a search can be promised.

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

## The checks

**r122: PASS, 22 checks**

- PASS n1 every sample customer, supplier, item and store carries DEMO in its name
- PASS n2 a real name typed for a customer, supplier, item, bank or account is given the word; taking it out does not help
- PASS n3 the word is not given twice, and Cash stays Cash
- PASS n4 the box in the window shows it as soon as it is left
- PASS n5 dates, amounts, quantities and rates stay plain numbers, and the books agree
- PASS n6 a receipt, a payment, a journal, a contra, both notes and a store transfer are practised; notes carry the word
- PASS p-a4 a bill for a real person on a4: the three lines on every page, the identity is ****, no picture
- PASS p-a5 a bill for a real person on a5: the three lines on every page, the identity is ****, no picture
- PASS p-thermal a bill for a real person on thermal: the three lines on every page, the identity is ****, no picture
- PASS p-th58 a bill for a real person on th58: the three lines on every page, the identity is ****, no picture
- PASS p-dot a bill for a real person on dot: the three lines on every page, the identity is ****, no picture
- PASS p-land sideways paper carries the same marks
- PASS p-scr reports and ledgers printed from the screen hide the same identity
- PASS p-prev the preview on the screen shows the same marks and hides the same identity
- PASS p-draw a PDF drawn by the app hides a name that is written into it
- PASS p-pay no payment QR and no usable bank details can be made
- PASS c1 three practice companies: DEMO-002, DEMO-003 …, each with its own books
- PASS c2 the company window offers the list, a new one and the reset, but no box for a name, logo or bank
- PASS c3 no needed update interrupts practice
- PASS o1 without internet practice goes on: a sale is saved
- PASS r1 a new person sees the button; after a paid plan nothing of the practice mode is on the plan page, in the news or in the help
- PASS console no error in the browser console
