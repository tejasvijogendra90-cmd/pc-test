# Room on the server (20 GB)

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

## Measured on this computer

Invented customers in the service of this repository (`node lekha-tests/cap.js 500`), files on the disk counted:

| | 100 customers | 500 customers |
|---|---|---|
| Account, for each | 1,229 bytes | 1,221 bytes |
| One payment with its licence | 2,171 bytes | 2,277 bytes |
| One complaint with two messages | 2,376 bytes | 2,589 bytes |
| All records together | 0.6 MB | 2.9 MB |
| First page of the owner's panel | 45 ms | 190 ms |
| The one search | 1 ms | 4 ms |

A locked backup of a shop, packed: 1,000 bills 0.1 MB; 10,000 bills 0.5 MB; 50,000 bills 2.6 MB; 1,00,000 bills 5.3 MB; 5,00,000 bills 26.6 MB.

**Not measured:** the real server, its speed and its own files. Nothing was put on the internet.

## Estimated, not measured

Assumed for one customer in the first year: two payments, three complaints, the records doubled to be safe (computers, log, indexes); one picture of 0.5 MB; papers for verification from 5 in 100 customers, 1.5 MB each; seven daily copies of the records. The online backup exists in the live app already: locked with the customer's key, the last three are kept, here taken as a shop of 10,000 bills that uses it.

| Customers | Records | Pictures | Papers | Copies and log | Online backups | Together | Without online backups | Traffic a month (backups) |
|---|---|---|---|---|---|---|---|---|
| 100 | 0.00 GB | 0.05 GB | 0.01 GB | 0.22 GB | 0.15 GB | **0.43 GB** | 0.28 GB | 2.6 GB |
| 500 | 0.01 GB | 0.26 GB | 0.04 GB | 0.29 GB | 0.75 GB | **1.4 GB** | 0.61 GB | 13.0 GB |
| 1,000 | 0.03 GB | 0.52 GB | 0.08 GB | 0.39 GB | 1.5 GB | **2.5 GB** | 1.0 GB | 26.0 GB |
| 5,000 | 0.14 GB | 2.6 GB | 0.39 GB | 1.1 GB | 7.5 GB | **11.8 GB** | 4.3 GB | 130.0 GB |
| 10,000 | 0.27 GB | 5.2 GB | 0.79 GB | 2.1 GB | 15.0 GB | **23.4 GB** | 8.4 GB | 260.0 GB |

**What it means.** Keep a fifth of the disk empty: 16 GB can be used. By this estimate that is enough for about **6,800 customers** in the first year. Shops with a lakh of bills need ten times the room for their online backup, so the real number has to be watched: the first page of the panel shows the space.

**When to grow:** at 12 GB used look at it, at 16 GB enlarge the disk. Pictures of later years are added to these figures.

## Cleaning and attachments
- A picture may have 5 MB, a recording 20 MB, a paper 5 MB; other kinds of file are refused.
- Papers are erased by themselves after the number of days that the owner sets. None is set, so nothing is erased today.
- **Pictures of old complaints are not erased by themselves yet.** A rule for this needs the owner's decision (OWNER_DECISIONS_REQUIRED).
- Accounts, payments and bills are not part of any automatic cleaning.
- The whole book of a customer is not needed for any part of this phase and is not asked for. Only the online backup, which the customer can switch off, holds a locked copy.

## Q: Server and costs

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| Q01 | Measured: account, payment, complaint, first page of the panel | COMPLETE | lekha-tests/cap.js | SERVER_CAPACITY_REPORT.md |
| Q02 | Estimate for 100, 500, 1,000, 5,000 and 10,000 customers | COMPLETE | docs/phase-02-2-9/SERVER_CAPACITY_REPORT.md | the document |
| Q03 | What costs nothing more, what may cost | COMPLETE | docs/phase-02-2-9/ESTIMATED_RUNNING_COST.md | the document |
| Q04 | When the server has to grow | COMPLETE | docs/phase-02-2-9/SERVER_CAPACITY_REPORT.md | the document |
| Q05 | Safe cleaning and limits for attachments (limits work and papers are erased after a set time; pictures of old complaints are not erased by themselves yet, the owner has to decide) | PARTIAL | commercial-service/support.js, pro.js | r113, r115, r103 |
| Q06 | Books of customers are not stored on this server by these parts | COMPLETE | commercial-service | r129 i10, r113 s1 |
| Q07 | Load on the real server (measured on this computer only; nothing was put on the internet) | NOT TESTED | - | - |
