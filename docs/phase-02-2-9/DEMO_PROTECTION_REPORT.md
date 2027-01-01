# The practice mode

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `a44efb3`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

**Is business use prevented completely? No, and no promise of it is made.** All ordinary ways are closed: own name, logo, QR, bank, signature, backup, taking data out and bringing it in. Every print carries the marks. Somebody who changes the program inside the own browser can still get around it.

**Is the practice data gone after uninstalling?** Only if it was put on with our own Setup and the erasing was chosen: the uninstaller opens a page that erases the practice data of that browser. With an app installed from the browser itself no app is told of it; there "Reset Demo Data" has to be used. Real data is never touched. The finished Setup is NOT TESTED.

## F: The practice mode

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| F01 | DEMO in the names of the sixteen kinds in the brief | COMPLETE | index.html | r127 n1 f1 |
| F02 | Amounts, quantities and dates are not touched | COMPLETE | index.html | r127 f2 |
| F03 | Real company name, logo, payment QR, bank, signature and stamp | COMPLETE | index.html | r127 f3, r122 |
| F04 | Backup, taking data out, bringing data in | COMPLETE | index.html | r127 f4 |
| F05 | Messages to others, government site | COMPLETE | index.html | r127 f4 |
| F06 | Practice data into a paid company | COMPLETE | index.html | r127 f5 |
| F07 | The three marks on each print, a large dark watermark, each page | COMPLETE | index.html | r118, r122 |
| F08 | Private details masked, other details lighter | COMPLETE | index.html | r118, r122 |
| F09 | The same in preview, PDF and black and white | COMPLETE | index.html | r118, r122 |
| F10 | Business use of the practice mode made fully impossible (the ordinary ways are closed; a person who changes the program in the own browser can still get around it) | PARTIAL | index.html | r127 |
| F11 | Erasing practice data while taking the program off (tested in parts with a stand-in for the finished Setup) | PARTIAL | computer-key/RejobahiSetup.cs | r125 c5 to c7 |
| F12 | Only the practice data is erased; real data stays | COMPLETE | index.html | r125 c6 c7 |
| F13 | "Reset Demo Data" is easy to find | COMPLETE | index.html | r105, r122 |
| F14 | No false promise, no Setup of its own for the practice mode | COMPLETE | index.html | r125 b8 c6 |
| F15 | Eleven exercises for students | COMPLETE | index.html | r127 f6 to f12 |
| F16 | Exercises are invented and work without internet | COMPLETE | index.html | r127 f6 f11 |

## The checks

**r127: PASS, 14 checks**

- PASS n1 every sample customer, supplier, item and store carries DEMO in its name
- PASS f1 group, sub-group, salesman, employee, cost centre, bank, item group, user, transporter, driver note: all carry the word
- PASS f2 amounts, dates and the books are not touched by it
- PASS f3 real name, logo, QR, bank, signature typed into the book are gone at the next save
- PASS f4 backup, restore, export, import, sending, the government site, other pages: all refused
- PASS f5 the practice books cannot reach the real ones: other names in the store, no way back into a paid company
- PASS f6 the exercises: eleven, and what is done in the books is ticked by itself
- PASS f7 stock: a wrong count is said, the right one is ticked
- PASS f8 ledger
- PASS f9 GST: 9 % of the amount in the question
- PASS f10 trial balance and balance sheet: the totals of the reports
- PASS f11 every "open this page" opens a page, in Hindi and English, without a fault
- PASS f12 a new practice company, a receipt and a payment finish the last ones
- PASS console no error in the browser console
