# Phase 02: the rules the app follows

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

| # | Rule | Test |
|---|---|---|
| 1 | Debit is equal to credit in every entry; otherwise it is not saved | 11 |
| 2 | The same thing is never posted twice | 27, 31, 36, 51 |
| 3 | Moving money between own accounts is not income | 10 |
| 4 | Money received for an old bill is not a new sale | 06, 07 |
| 5 | Money paid for an old bill is not a new purchase | 08, 09 |
| 6 | A loan is not income; principal is not an expense | 26, 27 |
| 7 | Capital is not a sale; drawings are not an expense | 21, 22 |
| 8 | GST that comes back is not in the profit; GST that does not is part of the cost | 30, 71 to 73 |
| 9 | Opening balances are not income or expense of the year | 01, 60 |
| 10 | Moving stock makes no profit | 76 |
| 11 | A cancelled voucher has no effect, but stays in the list | 57 |
| 12 | A changed voucher has only its new effect | 55, 96 |
| 13 | No amount is ever "not a number" or endless | 63, 67, 82 |
| 14 | The app makes no entry to hide a difference; it shows the difference | 82 |

## Rounding
Amounts are kept in rupees with two places and added in whole paise. Quantity and rate may have more places. A line is rounded after quantity x rate; the round off of a bill is its own line. Shares of months and depreciation are rounded so that the parts always add up to the whole.

## Examples
| What happened | Dr | Cr |
|---|---|---|
| EMI of 5,000 with 1,000 interest | Loan 4,000; Interest 1,000 | Bank 5,000 |
| Asset for 60,000, first full year | Depreciation 12,000 | Accumulated depreciation 12,000 |
| Bad debt of 3,000 | Bad debts 3,000 | Customer 3,000 |
| Provision goes from 1,000 to 1,400 | Provision (expense) 400 | Provision (balance sheet) 400 |
| 100 USD billed at 83, paid at 85 | Bank 8,500 | Customer 8,300; Exchange gain 200 |
| Staff got 2,000, spent 1,650, gave back 350 | Expense 1,650; Cash 350 | Staff advance 2,000 |
| Insurance of 12,000 for 12 months, each month | Insurance 1,000 | Prepaid 1,000 |

## Left to the user, not guessed
Rates of depreciation for tax, per cent of provisions, GST on bad debts, and which GST does not come back.
