# Phase 02: how the books work, and what the check found

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `942f073`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

## The path of an amount
The app stores entries, not balances. Every report is worked out from the same entries each time.

| Entry | Where it is kept | Read by |
|---|---|---|
| Opening balances | `obs`, stock and cost in `items` | `accBal` 6378, `stockValues` 6450 |
| Sale | `invoices` | `totals` 1246, `profitLoss` 6465 |
| Purchase | `purchases` | `pVal`, `pTax` |
| Credit and debit notes | `notes` | the same functions |
| Receipt, payment | `payments` | bill dues, `cashRows` 5309, `bankRows` 6939 |
| Shop expense and income | `cashbook` | cash book, P&L |
| Contra, journal, new vouchers | `journals` | `accBal` |
| New lists: vouchers, loans, assets, shares, provisions, series | `lx` | their screens; the money itself is in `journals` and `payments` |

Stock is by the periodic way: opening stock + net purchases + direct costs - closing stock = cost of goods sold. Nothing posts the cost a second time.

## What was found, and put right
| # | Found | Root cause | Solution |
|---|---|---|---|
| 1 | Stock was valued above its real cost | the price before discount was taken, and extra goods without a price were left out | `buyCost` 11927: what was really charged, over all pieces received |
| 2 | Stock report and dashboard differed from the balance sheet | they used the last price | one value for all: `stockValues` |
| 3 | Cost was rounded per piece before multiplying | early rounding | rounding only at the end |
| 4 | A minus quantity typed by mistake was saved as a return | nobody asked | the app stops; a real return is confirmed. An old bill with a minus stays as it is and is counted |
| 5 | More could come back than was sold, without a word | no check | `lxOverRet` 13815 tells |
| 6 | A credit note did not close its bill | notes were not joined to the dues | `lxAdj` 11940 |
| 7 | A bill of which every quantity is 0 could be saved | no check | stopped |
| 8 | A copied entry could carry the mark of the first | whole record copied | marks are taken off |
| 9 | A deleted bill left its settlement behind | | `lxFreed` 11991 |

## Found in my own new code by the tests and reviews, and put right
| Found by | Problem | Solution |
|---|---|---|
| r54 | ledgers opened from a report had no lines: a new function had the name of an old one | renamed; a tool now looks for double names after each build |
| r74 | some fields were lost after closing and opening | the reader knows them; test 87 compares every field |
| review A | a reversing journal put against a bill left the bill paid after it was turned back | it can not be tied to a bill; test 46b |
| r74, 86 | on a busy computer the copy of the old books could come after the first save | it is taken before the very first save of a start |

## The same result worked out in two places
Dues of a bill, stock value, voucher numbers and money on bills now each have one function that all screens use. The old engine itself was not rewritten.

## Reviews
- **A, accounting:** Dr/Cr, classes of accounts, stock, cost, gross and net profit, dues, balance sheet, journals, returns, rounding. Found: rows 1 to 9 and the reversing journal.
- **B, software:** double names, events, broken records, errors, data change, storage, offline, keys, rights, speed. With 4,000 bills, 1,500 purchases and 2,000 receipts: saving a bill 0.17 s (before 0.16), balance sheet 0.6 s (before 0.4), P&L 0.14 s (before 0.05), accounts check about 2 s.
- **C, a whole year:** test 100, a shop from opening balance to the next year, beside a second ledger kept by the test.
