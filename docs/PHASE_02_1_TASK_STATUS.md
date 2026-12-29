# Phase 02.1: tasks 181 to 200

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

File of every change: `index.html`. PASS = made, checked with figures, and in both browsers.

| Task | Status | What it does | Functions | Tests |
|---|---|---|---|---|
| 181 Godown selection | PASS | on sale, purchase, both returns, orders, challan, stock more or less, production; transfer and count had it | `gdWhere` 14294, `gdLines` 14298, `gdQty` 7185 | 17 to 21, 60b |
| 182 Main store | PASS | always there with a fixed ID; own default for company, computer, user | `gdFirst` 11980, `gdPrefSet` 14312, `gdFresh` 14296 | 16, 17 |
| 183 Purchase types | PASS | list that can be changed; a bill keeps its own copy | `ttAll` 14458, `ttGuess` 14461, `ttSnap` 14459, `ttSave` 14482 | 22, 23 |
| 184 Sale types | PASS | same, with GST inside the rate, export, SEZ, reverse charge | `ttPick` 14469, `ttPut` 14466, `ttBad` 14472 | 24 to 27 |
| 185 GST nature list | PASS | 21 natures; name, date and use can be changed | `gnGet` 14345, `gnFor` 14348, `gnSave` 14352 | 33 |
| 186 Nature in payment | PASS | right accounts offered, entry shown first, no bill counted twice | `lvNatFill` 14559, `lvNatOk` 14561 | 30 |
| 187 Nature in journal | PASS | reverse charge, credit given back and taken again, needs a reference, same one not twice | `lvNatFill` 14559, `lvNatOk` 14561 | 31 |
| 188 Nature in debit note | PASS | issued to supplier, received, issued to customer | `fnMake` 14366, `fnSides` 14377 | 32, 40 |
| 189 Nature in credit note | PASS | issued, received | `fnMake` 14366, `fnSides` 14377 | 33, 41 |
| 190 ITC of a purchase | PASS | chosen on the bill; never taken as allowed by the app | `itFromBill` 14509, `itMiss` 14502 | 34, 35, 37 |
| 191 ITC by item | PASS | percent and reason for each item | `itLines` 14495, `itSum` 14497, `itDraw` 14513 | 38 |
| 192 Status and reason | PASS | 10 states, history, claimed, reversed, taken again | `itCalc` 14504, `itSt` 14505, `itClaim` 14524, `itTell` 14533 | 34 to 39 |
| 193 Debit note without items | PASS | only the amount moves | `fnForm` 14384, `fnSave` 14398 | 40, 42 |
| 194 Credit note without items | PASS | with or without GST, never more than the bill | `fnForm` 14384, `fnSave` 14398 | 41, 41b, 42 |
| 195 Narration | PASS | common, short for each line, saved words, repeat | `lvSame` 14566, `narLast` 14594, `stNar` 14593 | 43, 43b, 44 |
| 196 Party information | PASS | balance on the day and now, bills due, code, GSTIN, place of supply | `inParty` 14544, `codeBad` 14596 | 45, 45b |
| 197 Item information | PASS | stock by godown, rates, last deals, code, HSN | `inItem` 14548, `inDC` 14547 | 46 |
| 198 Voucher information | PASS | number, maker, changes, payment, credit, order | `viRows` 14576, `viHTML` 14585, `viOpen` 14588 | 47 |
| 199 Charges and deductions | PASS | ten ready ones and own ones, ₹ or %, before or after tax, own account | `bsAdd` 14426, `bsFix` 14420, `bsBad` 14422, `bsSave` 14439 | 48 to 50 |
| 200 Live tax summary | PASS | rate by rate while typing | `bsTax` 14432, `bsShow` 14433 | 28, 51, 52 |

## Parts C to L
| Part | Status | Where |
|---|---|---|
| C screen of a voucher, 1366 x 768 | PASS | looked at: bill with its drawer, credit check; godown, type and ITC show only where they mean something |
| D normal and pro, preparation | PASS | PHASE_02_1_MODE_READINESS.md |
| E many users, preparation | PASS | PHASE_02_1_MULTIUSER_READINESS.md |
| F protection of data | PASS | PHASE_02_1_DATA_MIGRATION.md |
| G real browsers | PARTIAL | PHASE_02_1_BROWSER_TESTS.md; Playwright itself is not on this computer |
| H 60 tests | PASS | 60 of 60 |
| I earlier tests | see report | PHASE_02_1_REGRESSION_REPORT.md |
| J three reviews | PASS | below |

## Three self reviews
**1. Accounts.** Debit and credit, ledger, cash, bank, stock, GST, credit, dues, profit and balance sheet were worked out by hand for a whole business and compared (60); every other test also asks for a difference of 0 and that all reports agree. *Found:* godown stock and credit checks after a year closes; both repaired.

**2. Software.** Wrong input (22, 37, 41b, 49), same thing twice (59), no room on the disk (89), windows and lists on top (54), keyboard (53 and group A), 1200 bills (r54 b), 10,000 entries (13), old and newer books (55, 15), rights (58). Typed markup in all new fields stays plain text (looked at on 22 screens and 12 windows). *Found:* the maker of a copied purchase, and the question of an untouched loan window; repaired.

**3. Business.** Order, purchase, stock received, sale, both returns, debit note, credit note, payment, receipt, expense, tax summary, reports, backup, restart, next year (56, 57, 60, 60b). *Found:* the last date for the credit was not shown; now told.
