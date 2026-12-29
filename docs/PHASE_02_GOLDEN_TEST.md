# Phase 02: golden test company

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

The expected figures come from `lekha-tests/golden.js`: a small ledger of its own in whole paise that uses nothing of the app. `lekha-tests/r70.js` makes the same entries in the app.

| Figure | Expected | Actual | Difference |
|---|---:|---:|---:|
| Cash | 1,05,000 | 1,05,000 | 0 |
| Bank | 3,00,000 | 3,00,000 | 0 |
| Closing stock | 15,000 | 15,000 | 0 |
| Customer | 5,000 | 5,000 | 0 |
| Supplier | 15,000 | 15,000 | 0 |
| Loan | 96,000 | 96,000 | 0 |
| Sales | 55,000 | 55,000 | 0 |
| Cost of goods sold | 35,000 | 35,000 | 0 |
| Gross profit | 20,000 | 20,000 | 0 |
| Shop expense | 5,000 | 5,000 | 0 |
| Interest | 1,000 | 1,000 | 0 |
| Net profit | 14,000 | 14,000 | 0 |
| Equity | 3,14,000 | 3,14,000 | 0 |
| Assets | 4,25,000 | 4,25,000 | 0 |
| Liabilities and equity | 4,25,000 | 4,25,000 | 0 |
| Total debit | 4,66,000 | 4,66,000 | 0 |
| Total credit | 4,66,000 | 4,66,000 | 0 |

20 of 20 checks PASS, also after closing and opening the app. No figure was changed to make a test pass.
