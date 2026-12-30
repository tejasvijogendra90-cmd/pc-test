# Phase 02.2: who may do what

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

Checked by the service at every request (`rights.js`). The owner can make own roles and give or take one right for one person.

| Right | Owner | Administrator | Accountant | Manager | Cashier | Sales Operator | Purchase Operator | Stock Manager | Data Entry Operator | Auditor | Read Only User |
|---|---|---|---|---|---|---|---|---|---|---|---|
| view | yes | yes | yes | yes | yes | yes | yes | yes | yes | yes | yes |
| create | yes | yes | yes | yes | yes | yes | yes | yes | yes |  |  |
| edit | yes | yes | yes | yes |  | yes | yes | yes |  |  |  |
| cancel | yes | yes | yes | yes |  |  |  |  |  |  |  |
| delete | yes | yes |  |  |  |  |  |  |  |  |  |
| print | yes | yes | yes | yes | yes | yes | yes | yes |  | yes |  |
| export | yes | yes | yes | yes |  |  |  |  |  | yes |  |
| import | yes | yes | yes |  |  |  |  |  |  |  |  |
| backup | yes | yes | yes |  |  |  |  |  |  |  |  |
| restore | yes | yes |  |  |  |  |  |  |  |  |  |
| discount | yes | yes | yes | yes |  | yes |  |  |  |  |  |
| rate | yes | yes | yes | yes |  |  |  |  |  |  |  |
| prate | yes | yes | yes | yes |  |  | yes |  |  | yes |  |
| profit | yes | yes | yes | yes |  |  |  |  |  | yes |  |
| ledger | yes | yes | yes | yes |  |  |  |  |  | yes |  |
| adj | yes | yes |  | yes |  |  |  | yes |  |  |  |
| fyclose | yes | yes |  |  |  |  |  |  |  |  |  |
| users | yes | yes |  |  |  |  |  |  |  |  |  |
| auto | yes | yes |  | yes |  |  |  |  |  |  |  |
| approve | yes | yes |  | yes |  |  |  |  |  |  |  |
| back | yes | yes | yes | yes |  |  |  |  |  |  |  |
| audit | yes | yes | yes | yes |  |  |  |  |  | yes |  |
| setup | yes | yes |  |  |  |  |  |  |  |  |  |
| **Parts of the work** | all | all | sale, purchase, receipt, payment, journal, master, other | sale, purchase, receipt, payment, stock, master, other | sale, receipt | sale, receipt, master, other | purchase, payment, master, other | stock, master | sale, purchase, receipt, payment, master, other | none | none |

- Without `prate` these fields are never sent: purchases (r, gross, uc, da, dp, tx, v); items (buy, openingCost, lastBuy); prods (uc, cost). Without `ledger` these lists are never sent: journals, obs, accounts, cashbook, lx.pv, lx.fn, lx.ln, lx.fa.
- A role that is changed or a person who is switched off counts at the next request. The last owner cannot be switched off.
- **Limits:** a person who may see something can always copy it by hand; "print" and "export" are asked at the service, but cannot stop that. `restore` and `fyclose` exist as rights; both works are switched off in shared work for now.
