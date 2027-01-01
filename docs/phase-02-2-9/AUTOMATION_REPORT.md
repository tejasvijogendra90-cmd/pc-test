# Automations of the shop

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `a44efb3`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

Everything is off until the shop switches it on. No automation changes an entry, pays or sends a message.

| Work | While the app is closed |
|---|---|
| Notices and checks | do not run; what was missed is checked once at the next opening |
| Daily reports | are made at the next opening, for up to 7 days |
| Backup into a folder of this computer | is not made |
| Backup of the master computer of several users | works as long as that computer and its service are on |

## N: Automations of the shop

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| N01 | Low stock, payments, due dates, expiry, backup, summary of the day | COMPLETE | index.html | r96, r131 a |
| N02 | Unfinished bills | COMPLETE | index.html | r96, r131 a |
| N03 | Unusual entry (needs at least ten entries in 90 days to know what is usual) | COMPLETE | index.html | r131 a |
| N04 | The same bill twice | COMPLETE | index.html | r131 a |
| N05 | Stock below zero | COMPLETE | index.html | r96 |
| N06 | Difference in the cash box | COMPLETE | index.html | r131 a p1 p2 |
| N07 | Waiting for the owner's approval | COMPLETE | index.html, data-service | r131 p3 |
| N08 | Switch on and off, time and how often | COMPLETE | index.html | r96 |
| N09 | The same notice does not come again and again | COMPLETE | index.html | r96, r131 a |
| N10 | No entry changed, nothing paid, no message sent | COMPLETE | index.html | r96, r131 a |
| N11 | No paid service needed | COMPLETE | index.html | r96 |
| N12 | History of the automations | COMPLETE | index.html | r96, r99 068 |
| N13 | What works while the app is closed is said | COMPLETE | index.html | r131 a, r134 a5 |
| N14 | Work while the app is closed on a single computer (a page in a browser does not run when it is closed; this needs a program that is always on) | FUTURE PHASE | index.html | - |

## The checks

**r96 1/4: PASS, 10 checks**

- PASS 201 stock at or below its minimum
- PASS 205 a supplier is to be paid
- PASS 210 EMI near its date
- PASS 218-227 a supplier bill entered twice
- PASS 224 the important work of today in one notice, on the first screen too
- PASS 185 an own rule on stock tells when the line is crossed, not at every sale
- PASS 195 no rule starts itself or another without end
- PASS 200 the main switch stops everything; switched on again it goes on
- PASS 71 the close of a year keeps the rules, their history, what ran and the notices
- PASS no error in the browser console

**r96 2/4: PASS, 9 checks**

- PASS 202 stock about to run out
- PASS 207-208 purchase suggestion and what sells again and again
- PASS 211 regular costs
- PASS 219 wrong or missing GST details
- PASS 225 a rate far from the last one
- PASS 186-187 every day, every week, every month
- PASS 196 the preview shows and saves nothing
- PASS 228-230 notices: the bell, read and unread, search, old ones stay
- PASS no error in the browser console

**r96 3/4: PASS, 9 checks**

- PASS 203 before the expiry: each step told once
- PASS 209 the rent: a proposal, never in the accounts by itself
- PASS 212-216 the reports of the day
- PASS 220-222 backup: reminder, a real copy, and a clear word when it fails
- PASS 226 doubtful bills read from PDF
- PASS 190-193 the app was closed: the last missed check runs once, a report for each missed day; nothing runs twice
- PASS 197-189 a rule that writes a voucher waits for the owner when staff makes it; staff without the right sees no screen
- PASS 181-191 the screens: list, switch on, last and next run, own rule by the form
- PASS no error in the browser console

**r96 4/4: PASS, 9 checks**

- PASS 204-206 a customer is to pay; overdue; the part already paid is taken off
- PASS 209b three months closed: three rent proposals, each on its own date; a cancelled one does not come back
- PASS 217 stock below zero
- PASS 223 unfinished at the end of the day
- PASS 183-184 an own rule: when a bill is saved, if above 5000 and to Mohan, then a notice
- PASS 192-194 a fault: tried again after 5 and 15 minutes, then a clear notice; "try again" works after the cause is gone
- PASS 198-199 each has its own identity; every change stays in its history; a deleted one keeps it
- PASS single nothing is on until the person switches it on, and without the right nothing can be changed
- PASS no error in the browser console

**r131 a: PASS, 9 checks**

- PASS n1 the counted cash beside the book: figures, words, and not one entry of the accounts
- PASS n2 not counted today: told; counted and equal: nothing; 50 short: told with the words; the forgotten expense written later: agrees by itself
- PASS n3 a wrong amount, no amount, or a day to come is refused
- PASS n4 the same sale under two numbers: found; another quantity, another day, and walk-in cash customers: not
- PASS n5 far from the usual: 12 bills of 150, one of 3000 (20 times); a discount of 50%; with fewer than 10 bills nothing is called large
- PASS n6 waiting for the owner: the entry is named; after the yes there is nothing
- PASS n7 all twelve kinds of the brief can be switched on, changed in time and switched off; the page says what works while the app is closed
- PASS n8 the counted cash comes back after a save, a backup and a restore
- PASS no error in the browser console

**r131 b: PASS, 3 checks**

- PASS p1 counted at counter 1 by the owner, seen by the accountant at counter 2
- PASS p2 the cashier, who may not see the cash book, does not get it from the network either, and cannot write it
- PASS p3 an entry above the limit waits with the service: the rule of the owner names it; after the yes there is nothing
