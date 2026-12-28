# Phase 01: old and new accounts on the same data

Test `lekha-tests/r50.js` makes one shop with invented data (sales, purchases, receipts, payments, contra, journals, credit and debit notes, cash entry, different tax rates and discounts) and writes all totals to a file. It ran on the old version `a3bbfcb` before any change (`lekha-tests/base/accounts-1.1.10.json`) and on 1.1.11.

**123 values compared, 0 different.**

| Figure | 1.1.10 | 1.1.11 |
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
| Trial balance, 17 lines, difference | 0 | 0 |
| Customer: Mohan Kirana | 4082.00 | 4082.00 |
| Customer: Sita General | 2626.50 | 2626.50 |
| Customer: Punjab Store | 4654.00 | 4654.00 |
| Supplier: Gita Traders | 10105.00 | 10105.00 |
| Supplier: Delhi Mills | 19720.00 | 19720.00 |
| Sales bills | 14 | 14 |
| Purchase bills | 6 | 6 |
| Receipts and payments | 9 | 9 |
| Journal and contra entries | 5 | 5 |
| Cash entries | 1 | 1 |

The loss is only the shape of the invented data. What matters is that both versions agree.

To run it again: `node lekha-tests/r50.js new.json`, then compare with the file in `base/`.
