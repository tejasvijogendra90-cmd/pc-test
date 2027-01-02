# Speed before and after

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

Measured alone on one computer (8 GB, a small laptop processor). Milliseconds, if not said otherwise. "Before" is commit `0b81c53`. "After" was measured on commit `33d1330`; after it only the answers of three silent buttons were added to the app (AUD-020, 021, 022).

### 1,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 3181 | 3130 |
| memory of the page at rest | 10 | 10 |
| find a customer in the search box | 5 | 4 |
| list of bills | 34 | 22 |
| stock report | 19 | 12 |
| ledger of one customer | 24 | 15 |
| customer money left | 27 | 7 |
| trial balance | 24 | 12 |
| first page | 7 | 6 |
| saving a bill, until the screen is ready | 46 | 138 |
| writing it down in the store | 83 | 8 |
| the empty bill for the next customer | 16 | 14 |
| making the backup text | 3 | 2 |
| packing the backup | 10 | 9 |
| restore with the safe copy before and the check after | 326 | 292 |

### 10,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 3148 | 3131 |
| memory of the page at rest | 25 | 25 |
| find a customer in the search box | 4 | 4 |
| list of bills | 59 | 33 |
| stock report | 49 | 38 |
| ledger of one customer | 53 | 34 |
| customer money left | 94 | 21 |
| trial balance | 109 | 44 |
| first page | 12 | 8 |
| saving a bill, until the screen is ready | 73 | 273 |
| writing it down in the store | 124 | 18 |
| the empty bill for the next customer | 27 | 27 |
| making the backup text | 23 | 16 |
| packing the backup | 90 | 76 |
| restore with the safe copy before and the check after | 804 | 697 |

### 50,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 3146 | 3129 |
| memory of the page at rest | 95 | 95 |
| find a customer in the search box | 22 | 16 |
| list of bills | 222 | 43 |
| stock report | 305 | 173 |
| ledger of one customer | 273 | 134 |
| customer money left | 624 | 87 |
| trial balance | 980 | 175 |
| first page | 61 | 20 |
| saving a bill, until the screen is ready | 290 | 86 |
| writing it down in the store | 344 | 144 |
| the empty bill for the next customer | 73 | 54 |
| making the backup text | 138 | 89 |
| packing the backup | 837 | 495 |
| restore with the safe copy before and the check after | 3817 | 2434 |

### 1,00,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 3188 | 3137 |
| memory of the page at rest | 184 | 184 |
| find a customer in the search box | 46 | 37 |
| list of bills | 337 | 65 |
| stock report | 482 | 338 |
| ledger of one customer | 393 | 289 |
| customer money left | 977 | 309 |
| trial balance | 1736 | 401 |
| first page | 175 | 49 |
| saving a bill, until the screen is ready | 361 | 170 |
| writing it down in the store | 139 | 188 |
| the empty bill for the next customer | 114 | 102 |
| making the backup text | 229 | 229 |
| packing the backup | 1826 | 1211 |
| restore with the safe copy before and the check after | 7011 | 5232 |

### 5,00,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 13487 | 5687 |
| memory of the page at rest | 1395 | 896 |
| find a customer in the search box | 233 | 355 |
| list of bills | 979 | 228 |
| stock report | 1641 | 1246 |
| ledger of one customer | 2376 | 2223 |
| customer money left | 6299 | 1250 |
| trial balance | not finished in 10 minutes | 2044 |
| first page | not measured | 193 |
| saving a bill, until the screen is ready | not measured | 694 |
| writing it down in the store | not measured | 1192 |
| the empty bill for the next customer | not measured | 712 |
| making the backup text | not measured | 911 |
| packing the backup | not measured | 8716 |
| restore with the safe copy before and the check after | not measured | 33141 |

## Five lakh bills against the wishes of the brief

| Work | Wished | Now | State |
|---|---|---|---|
| opening the app until the first page stands | about 5,000 ms | 5687 ms | reached |
| saving a bill, until the screen is ready | about 500 ms | 694 ms | not reached |
| find a customer in the search box | about 200 ms | 355 ms | not reached |
| stock report | below 2,000 ms | 1246 ms | reached |
| trial balance | about 5,000 ms | 2044 ms | reached |

## What was done
- Names and groups of accounts are found by their key; the place is checked each time, so a changed list can never give a wrong record.
- One report reads the book once: money on each bill, journals by account, tax of each bill. This lives only while that report is being made.
- The plain way is still there. `r144` makes every report both ways after every twenty entries of random work and compares all figures.
- The book is turned into text once for a saving.
- Above 30,000 bills the next bill can be begun at once while the last one is being written. "Saved" still comes only when it is stored, and a failure brings the warning (r145 g).
- Long lists are drawn only where they are looked at.
- **Saving in a small book looks slower (about 50 to 140 ms more) than before.** That is on purpose: the number now includes the real writing, because "saved" is said only afterwards. Before, it ended while the writing was still going on.

Ten lakh bills: NOT TESTED; the memory of this computer is not enough for the one-text store.
