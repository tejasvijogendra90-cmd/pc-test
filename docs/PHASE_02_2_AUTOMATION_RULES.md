# Phase 02.2: automations

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

**Rule = when + if + then.** All are off at first. 25 ready ones:

| Automation | How often | Time | Makes | Seen by |
|---|---|---|---|---|
| Items below their minimum | every day | 10:00 | a notice | everybody |
| Stock about to run out | every day | 10:00 | a notice | everybody |
| Before the expiry date | every day | 10:00 | a notice | everybody |
| Stock below zero | every day | 20:00 | a notice | everybody |
| Purchase suggestion (from low stock) | every day | 10:00 | a notice | everybody |
| What sells again and again | every week | 10:00 | a notice | everybody |
| A customer's payment date is near | every day | 09:00 | a notice | who may see the accounts |
| A supplier is to be paid | every day | 09:00 | a notice | who may see the accounts |
| Overdue bills | every day | 09:00 | a notice | who may see the accounts |
| EMI is due | every day | 09:00 | a notice | who may see the accounts |
| Draft entry for the rent | every month | 10:00 | a draft voucher | who may see the accounts |
| Electricity, internet and other regular costs | every month | 10:00 | a notice | everybody |
| Sales report of the day | every day | 21:00 | a notice | everybody |
| Purchase report of the day | every day | 21:00 | a notice | who may see purchase rates |
| Expense report of the day | every day | 21:00 | a notice | who may see the accounts |
| Cash and bank of the day | every day | 21:00 | a notice | who may see the accounts |
| Estimated profit of the day | every day | 21:00 | a notice | who may see the profit |
| A supplier bill entered twice | every day | 19:00 | a notice | everybody |
| Wrong or missing GST details | every day | 19:00 | a notice | everybody |
| A rate far from the last one | every day | 19:00 | a notice | who may see purchase rates |
| Doubtful bills read from PDF | every day | 19:00 | a notice | everybody |
| Unfinished vouchers at the end of the day | every day | 20:30 | a notice | who may see the accounts |
| Backup reminder | every day | 20:00 | a notice | everybody |
| Automatic backup to the chosen folder | every day | 21:30 | a backup file | everybody |
| Important work of today | every day | 09:00 | a notice | who may see the accounts |

Own rules: at a set time, or when a sale, purchase, receipt or payment is saved, or stock changes; up to 5 conditions; then a notice, a piece of work, a draft voucher or a backup.

## Safety
- Nothing is posted for good, nobody is written to, nothing is paid, nothing is filed. A draft voucher waits for a person.
- A rule that makes a draft or a backup and was made by staff waits for the owner.
- One time of a rule runs once, also with two windows or two computers.
- After a fault: again after 5 and 15 minutes, then a notice with the reason. More than 60 runs in an hour stop the rule.

## When it runs
| | |
|---|---|
| App open | runs |
| App closed | **nothing runs.** No service or scheduled task is installed |
| Opened again | the last missed check runs once; daily reports for each missed day, at most 7 |

The backup writes only to the folder the person chose before; if the browser has withdrawn the permission, a notice tells it. The older "repeat bill every month" is another feature: it makes real bills when the person set it so, as before.
