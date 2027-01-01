# Employees and rights

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `e33e6f5`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

Thirteen ready roles, among them the eleven of the brief, and own roles. A most discount can be written for one person. Bringing back a backup and closing a company are special permissions.

## D: Employees and rights

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| D01 | The eleven roles of the brief | COMPLETE | data-service/rights.js | r126 d1 n7 |
| D02 | Own role | COMPLETE | data-service/rights.js, index.html | r95 141-143 |
| D03 | Make, change and delete a bill | COMPLETE | data-service/rights.js | r126 d1 |
| D04 | Entries with an old date | COMPLETE | data-service/rights.js | r126 d5 |
| D05 | Discount with a limit for each person | COMPLETE | data-service/rights.js | r126 d3 d4 |
| D06 | See purchase rate and profit | COMPLETE | data-service/rights.js | r126 d1, r95 145 |
| D07 | Change stock | COMPLETE | data-service/rights.js | r126 d1 |
| D08 | Reports, taking data out, backup | COMPLETE | data-service/rights.js | r126 d2 |
| D09 | Bringing a backup back: special permission | COMPLETE | data-service/store.js | r126 d2, r101 077-079 |
| D10 | Closing a company: special permission (the company is closed and kept; nothing is erased for ever) | COMPLETE | data-service/store.js | r126 d6 |
| D11 | Rights hold on the server too, not only on the buttons | COMPLETE | data-service/rights.js | r95 146, r126 d1 d2, r131 p2 |

## The checks

**r126 a: PASS, 11 checks**

- PASS d1 nine roles: make a bill, change it, delete it, purchase, receipt, stock, settings, see the purchase rate
- PASS d2 export, backup, bringing back, people and the record: only who may
- PASS d3 the most discount of one person: 5 % passes, 6 % waits for the owner; another person with the rule of the shop (10 %) passes 6 %
- PASS d4 the limit is seen with the person and may be taken away again; a wrong number is not taken
- PASS d5 an old date: allowed, refused by days, allowed for who has the right
- PASS e1 found by kind of work: made, changed, cancelled, stock, discount, people
- PASS e2 found by computer, person, voucher and day; the line says who, where, when, before and after
- PASS e3 nobody can change or wipe the record: not through the service, not in the file itself
- PASS e4 no password in the record, also when one is changed
- PASS c1 one receipt, its button pressed ten times and the answer lost twice: written once
- PASS d6 a company is closed only by the owner, with its name and the password; a checked backup first; nothing is erased; the server computer opens it again
