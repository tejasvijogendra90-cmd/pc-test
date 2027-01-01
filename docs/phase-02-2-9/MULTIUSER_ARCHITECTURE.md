# How several people work on one company

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

One computer of the shop is the **master computer**. The data service (`data-service`) runs there and holds the one true book in a database file. The others open the app in a browser and talk to it over the network of the shop.

| Question | Answer |
|---|---|
| Who gives the bill number? | The service, in the same step in which the bill is saved. |
| How is a save made? | Everything of one entry in one step: all of it or nothing. |
| The answer is lost on the way | The entry carries its own mark. Sent again it is recognised and not written twice. |
| Two people change the same entry | The first is saved. The second is told and has to open it again. |
| Stock | Looked at by the service at the moment of saving, for each store. |
| Rights | Looked at by the service for each request; hiding a button is only a help for the eye. |
| The network is gone | One entry waits on the computer. New ones are not taken, because number and stock could be wrong. The person is told. |
| The service stops | What was answered is on the disk. |
| Record of changes | Each line is tied to the one before; a change in the file is seen. |

Files: `service.js` (requests), `store.js` (saving), `rights.js` (roles), `book.js`, `net.js` (locked connection). On the side of the app: `index.html`.

## C: Several people at the same time

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| C01 | Several people in one company at once | COMPLETE | data-service | r95 106 123, r133 m2 to m45 |
| C02 | Bills by several employees | COMPLETE | data-service | r95 127, r133 |
| C03 | Stock is brought up to date for all | COMPLETE | data-service/store.js | r95 127 133, r99 |
| C04 | Ledger is brought up to date for all | COMPLETE | data-service/store.js | r95 voucher |
| C05 | Payments and receipts | COMPLETE | data-service | r95 voucher, r126 c1 |
| C06 | Several material centres | COMPLETE | data-service/store.js | r99 046 055 060 |
| C07 | Several counters | COMPLETE | data-service | r95, r117 |
| C08 | Own bill series of counters | COMPLETE | data-service, index.html | r95 127, r101 |
| C09 | Rights of each employee | COMPLETE | data-service/rights.js | r126 d1 to d5 |
| C10 | One central record of all work | COMPLETE | data-service/store.js | r126 e1 to e3 |
| C11 | No bill number twice | COMPLETE | data-service/store.js | r95 127, r133 |
| C12 | No payment twice | COMPLETE | data-service/store.js | r126 c1 |
| C13 | Nobody changes the unfinished bill of another | COMPLETE | data-service/store.js | r95 124-125 |
| C14 | Stock is right when several sell at once | COMPLETE | data-service/store.js | r99 066, r95 133 |
| C15 | No entry saved twice | COMPLETE | data-service/store.js | r117, r126 c1 |
| C16 | Data of one computer never written over that of another | COMPLETE | data-service/store.js | r95 124-125, r133 m0 |
| C17 | No half entry when the network breaks | COMPLETE | data-service, index.html | r95 138-140, r126 n3 |
| C18 | No double entry when it comes back | COMPLETE | data-service, index.html | r95 129-131, r126 n4 |
| C19 | Data stays whole when the server stops | COMPLETE | data-service/store.js | r117 cut, r133 w1 |
| C20 | Each entry has its own mark and is saved in one step | COMPLETE | data-service/store.js | r99 064-065, r117 |
| C21 | State of network and master computer is shown | COMPLETE | index.html | r126 n1 n2 |
| C22 | Last time in line, entries that wait, reason of a failure | COMPLETE | index.html | r126 n1 n2 n3 |
| C23 | Safe trying again | COMPLETE | index.html | r126 n4 n5 |
| C24 | Two change the same entry: the later one is told | COMPLETE | data-service, index.html | r95 124-125, r101 conflict |
| C25 | Going off and coming back tested | COMPLETE | lekha-tests | r95 138-140, r126 n2 to n5 |
| C26 | A clear warning where work without the server is not safe | COMPLETE | index.html | r126 n2 n3 |
