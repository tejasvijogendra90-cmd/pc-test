# What was left from phase 2.2.8

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

## A: What was left from phase 2.2.8

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| A01 | H19 Time for keeping verification papers: set in the panel, erased by itself after it (the owner has to say how many days) | BLOCKED | commercial-service/pro.js, admin.js | r103, r121 h |
| A02 | I08 Program that lets the app know the computer itself (works and is tested in parts; the finished Setup is not signed and was not run on this computer (see B)) | PARTIAL | computer-key | r125 b1 b2 b4 to b7 |
| A03 | J09 The word DEMO in every name field | COMPLETE | demo.css, index.html | r127 n1 f1 |
| A04 | J31 Practice data after taking the program off (only when it was put on with our own Setup, and only in the browser in which the page opens) | PARTIAL | computer-key/RejobahiSetup.cs, index.html | r125 c5 to c7 |
| A05 | L11 Lowest price of an offer: a page for it (works; the owner has to give the lowest price of each plan) | BLOCKED | commercial-service/admin.js, panel.js | r128 b1 to b6 |
| A06 | B14 GST number, code and rate of the seller (the owner has to give them and have them confirmed; until then only a receipt is made) | BLOCKED | commercial-service/plans.js | r110 g9 |
| A07 | H09 Words of the letter and the UDIN rule confirmed by an expert (a chartered accountant has to confirm them) | BLOCKED | commercial-service/pro.js | r103 |
| A08 | K10 The page about the practice mode on the website (after 1.1.11 is live and with the owner's yes) | FUTURE PHASE | docs/phase-02-2-8/demo-page | r122 |
| A09 | M08 Test mode of a real payment gateway (test access is needed) | BLOCKED | commercial-service/gateway.js | r102, r121 n (practice gateway) |
| A10 | M14 A real mail service (the owner has to choose one; nothing was sent) | BLOCKED | commercial-service/mail.js | r121 m (practice box) |
| A11 | J26 Real paper (no printer was used) | NOT TESTED | index.html | r118 (PDF pages only) |
| A12 | O13 Another computer and another make of browser (only one computer and one make of browser were used) | NOT TESTED | lekha-tests | - |
| A13 | M21 Later help and automation (the ways that need no paid service are built; paid help and remote control stay off) | COMPLETE | commercial-service, lekha18.js part of index.html | r129, r130, r131 |

Found and put right on the way:
- With a book of 50,000 bills the page for the next bill took several seconds; now about a twentieth of a second. With more than about a lakh of numbers in one series the same place could stop with an error (r132 v6 v7).
- The ledger of one customer and the stock report took 8 and 4 seconds with a lakh of bills; now well below one second, with the same sums (r132 v1 to v4).
- When the disk of the server computer is full the bill is refused as a whole with a plain message (r133 f1 f2).
