# Phase 02.2: cost and what is needed

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

**Extra cost now: ₹0 at the start and ₹0 each month.** Nothing was bought or installed.

| Part | Needed | Licence | Cost |
|---|---|---|---|
| App on one computer, automations | nothing new | | ₹0 |
| Data service | Node 22 or newer on one computer of the shop | open, MIT style | ₹0 |
| Database | SQLite, comes inside Node | public domain | ₹0 |
| Packages from outside | none | | ₹0 |

## Why this way
| Way | For | Against |
|---|---|---|
| **One service with SQLite in the shop (chosen)** | real transactions, one file, works without internet, no monthly cost | one computer must be on |
| A larger database program | many hundred clients | has to be installed and looked after |
| A database on the internet | from anywhere | monthly cost, internet always needed, data leaves the shop |

Later: one computer of the shop with 4 GB of memory that stays on is likely to be enough for about 10 counters; this is an estimate, only 10 simulated clients were measured.
