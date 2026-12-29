# Phase 02: changes

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

**New screens:** Multi-line Voucher, Settle Many Bills, Loans & EMI, Assets & Depreciation, Prepaid & Outstanding, Bad Debts & Provision, Accounts Check, Voucher Settings.

**Changed:** stock value at real cost; returns are asked about; service items; money of foreign bills; notes close their bills; one line in the cash and bank book for one voucher.

**For users:** both Help guides (Hindi 114 pages, English 124) and "What is new" name every change.

| Commit | Work |
|---|---|
| `2718925` | Phase 01.2 |
| `b98a76f` | baseline and golden company |
| `6047bd8` | engine corrections and the new accounting parts |
| `2aca33f`, `dfe5f7c` | tests 01 to 100, returns |
| `e33b0cd` | new screens by keyboard |
| `ee274df`, `5db9fa7`, `adeed6c`, `942f073`, `15dc57d` | fixes from regression and reviews, guides |

Advanced vouchers, loans and assets share one checker and one save, so they came in one commit and not in three.

**Files:** `index.html`, `release.json`, `guide-pc-hi.pdf`, `guide-pc-en.pdf`, `lekha-tests/` (golden, lx, independent50, r68, r70 to r77 new; kb, r64, r65 changed), `docs/`.
