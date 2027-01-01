# Who did what

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `e33e6f5`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

Each line has: who, which computer, when, what kind of work, which voucher, before and after, reason. Passwords and codes are never written.

## E: Who did what

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| E01 | Employee, computer, date and time | COMPLETE | data-service/store.js | r126 e2 |
| E02 | What it was before and after | COMPLETE | data-service/store.js | r126 e2, r95 177-180 |
| E03 | Who made, changed, cancelled a bill | COMPLETE | data-service/store.js | r126 e1 |
| E04 | Who changed stock, who gave a discount | COMPLETE | data-service/store.js | r126 e1 |
| E05 | Who made and brought back a backup | COMPLETE | data-service/store.js | r126 e1 d2 |
| E06 | Who changed rights | COMPLETE | data-service/store.js | r126 e1 |
| E07 | Report by date, employee, computer, voucher and kind of work | COMPLETE | index.html | r126 e1 e2 n6 |
| E08 | An employee cannot wipe the own history | COMPLETE | data-service/store.js | r126 e3 |
| E09 | No password or code in the record | COMPLETE | data-service/store.js | r126 e4 |
| E10 | A shop on one computer alone has the same protection (the record is kept, but whoever can open the browser's own tools on that computer could change it; only the server for several computers keeps it apart) | PARTIAL | index.html | r37, run |
