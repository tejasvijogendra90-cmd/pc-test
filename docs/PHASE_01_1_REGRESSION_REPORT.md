# Phase 01.1: did anything old break?

## Accounts
`lekha-tests/r50.js` on the same invented shop, compared with the file saved from 1.1.10 before any change. The expected values were not touched.

**123 values compared, 0 different.**

| Figure | 1.1.10 | Now |
|---|---:|---:|
| Total sales | 20240.00 | 20240.00 |
| Total purchase | 38367.00 | 38367.00 |
| Cash | 39361.00 | 39361.00 |
| Bank | 101604.50 | 101604.50 |
| Closing stock | 63497.63 | 63497.63 |
| GST on sales | 1556.91 | 1556.91 |
| GST on purchases | 3053.83 | 3053.83 |
| Discount | 574.96 | 574.96 |
| Gross profit | -19072.46 | -19072.46 |
| Net profit | -23442.45 | -23442.45 |
| Balance sheet, both sides | 239268.08 | 239268.08 |
| Trial balance, difference | 0 | 0 |

Every customer, supplier, item, ledger line and bill number is in the 123 values; `lekha-tests/base/accounts-1.1.10.json` holds them.

Seven more totals, worked out on both versions, are the same: debit 260198.09, credit 260198.09, income 19433.09, expenses 40433.17, owed to suppliers 29825.00, tax 1496.92, capital 85940.00.

## Older tests
All 42 older test files that can run in this folder were run: 2119 checks passed, 7 did not. The 7 are the known ones below; new failures: none. r4, r19, r28, r29 and `run` ran on the final code, the others just before the last edit of four sentences.

These fail in the same way on 1.1.10, because they expect older texts or an older guide:
- `r12`: 2 (Help buttons), `run`: 3 (guide version), `r27`: 2 (an e-mail address in two web pages).
- `r13`, `r43`, `r44`, `r46`, `r47`, `r48` need a server folder or an older guide: NOT TESTED here. They cover online accounts, keys and payment, which were not touched.

## The three reviews
1. **Code:** the whole difference was read line by line. Looked for: a second listener, a way past the table, "done" without storing, a lost error. One doubt was tested and added to r61 c: save and print keys in a window that has nothing to save leave the half bill behind it alone.
2. **Function:** every point of the brief against a test. The guide pages of both languages were looked at. Four English sentences were reworded.
3. **Regression:** all keyboard tests again on the final code, the older tests, the accounts.

## Older matter of the accounts
A sale with a quantity below zero is saved. The same in 1.1.10. Kept for the next phase, see PHASE_01_1_PENDING_TESTS.md.
