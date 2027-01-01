# Speed before and after

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

Measured alone on one computer (8 GB, a small laptop processor). Milliseconds, if not said otherwise. "Before" is commit `0b81c53`.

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
| opening the app until the first page stands | 3148 | 3173 |
| memory of the page at rest | 25 | 25 |
| find a customer in the search box | 4 | 5 |
| list of bills | 59 | 32 |
| stock report | 49 | 58 |
| ledger of one customer | 53 | 56 |
| customer money left | 94 | 30 |
| trial balance | 109 | 65 |
| first page | 12 | 11 |
| saving a bill, until the screen is ready | 73 | 391 |
| writing it down in the store | 124 | 24 |
| the empty bill for the next customer | 27 | 35 |
| making the backup text | 23 | 29 |
| packing the backup | 90 | 104 |
| restore with the safe copy before and the check after | 804 | 937 |

### 50,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 3146 | 3143 |
| memory of the page at rest | 95 | 95 |
| find a customer in the search box | 22 | 24 |
| list of bills | 222 | 46 |
| stock report | 305 | 172 |
| ledger of one customer | 273 | 152 |
| customer money left | 624 | 90 |
| trial balance | 980 | 188 |
| first page | 61 | 26 |
| saving a bill, until the screen is ready | 290 | 658 |
| writing it down in the store | 344 | 1 |
| the empty bill for the next customer | 73 | 59 |
| making the backup text | 138 | 120 |
| packing the backup | 837 | 561 |
| restore with the safe copy before and the check after | 3817 | 3446 |

### 1,00,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 3188 | 3203 |
| memory of the page at rest | 184 | 184 |
| find a customer in the search box | 46 | 47 |
| list of bills | 337 | 65 |
| stock report | 482 | 329 |
| ledger of one customer | 393 | 253 |
| customer money left | 977 | 236 |
| trial balance | 1736 | 446 |
| first page | 175 | 41 |
| saving a bill, until the screen is ready | 361 | 554 |
| writing it down in the store | 139 | 203 |
| the empty bill for the next customer | 114 | 122 |
| making the backup text | 229 | 215 |
| packing the backup | 1826 | 1131 |
| restore with the safe copy before and the check after | 7011 | 5891 |

### 5,00,000 bills

| Work | Before | After |
|---|---|---|
| opening the app until the first page stands | 13487 | 5488 |
| memory of the page at rest | 1395 | 896 |
| find a customer in the search box | 233 | 397 |
| list of bills | 979 | 278 |
| stock report | 1641 | 1503 |
| ledger of one customer | 2376 | 2055 |
| customer money left | 6299 | 2453 |
| trial balance | not finished in 10 minutes | 2281 |
| first page | not measured | 242 |
| saving a bill, until the screen is ready | not measured | 4024 |
| writing it down in the store | not measured | 979 |
| the empty bill for the next customer | not measured | 537 |
| making the backup text | not measured | 979 |
| packing the backup | not measured | 7870 |
| restore with the safe copy before and the check after | not measured | 49801 |

## Five lakh bills against the wishes of the brief

| Work | Wished | Now | State |
|---|---|---|---|
| opening the app until the first page stands | about 5,000 ms | 5488 ms | reached |
| saving a bill, until the screen is ready | about 500 ms | 4024 ms | not reached |
| find a customer in the search box | about 200 ms | 397 ms | not reached |
| stock report | below 2,000 ms | 1503 ms | reached |
| trial balance | about 5,000 ms | 2281 ms | reached |

## What was done
- Names and groups of accounts are found by their key; the place is checked each time, so a changed list can never give a wrong record.
- One report reads the book once: money on each bill, journals by account, tax of each bill. This lives only while that report is being made.
- The plain way is still there. `r144` makes every report both ways after every twenty entries of random work and compares all figures.
- The book is turned into text once for a saving.
- Above 30,000 bills the next bill can be begun at once while the last one is being written. "Saved" still comes only when it is stored, and a failure brings the warning (r145 g).
- Long lists are drawn only where they are looked at.

Ten lakh bills: NOT TESTED; the memory of this computer is not enough for the one-text store.
