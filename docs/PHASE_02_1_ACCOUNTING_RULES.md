# Phase 02.1: rules used in the accounts

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

## Goods returned and notes without goods
| Paper | Party | Account | Stock | GST |
|---|---|---|---|---|
| Sale return | customer owes less | sales return | comes back to its godown | output less |
| Purchase return | we owe less | purchase return | leaves its godown | input less |
| Credit note to customer, amount only | owes less | chosen account | no change | none |
| The same with GST | owes less | chosen account | no change | output less, at a rate that is on the bill |
| Debit note to customer | owes more | chosen account | no change | as chosen |
| Debit note to supplier, or credit note from supplier | we owe less | chosen account | no change | as chosen |
| Debit note from supplier | we owe more | chosen account | no change | as chosen |

A note never makes more than what is left of the bill. A note only for the accounts stays out of the GST report.

## Charges and deductions of a bill
- Worked from top to bottom; a percent looks only at the goods and the lines above it. Function: `bsFix` 14420.
- "At the rates of the goods" shares the amount over the rates in proportion to value. "After tax" does not change GST.
- With an account of its own the charge goes there; without one it stays in sales or purchases.
- Example, by hand: goods 10,000 - trade discount 500 + freight 200 = 9,700; 18% = 1,746; bill 11,446 (test 50).

## Rate with GST inside
Taxable = rate × 100 / (100 + GST%). 118 at 18% = 100 + 18. A discount in ₹ on the whole bill is before GST.

## Freight and the cost of stock
**What happens now.** Freight, loading and other charges of a purchase are an expense (or stay in purchases). They are **not** added to the cost of a piece; stock is valued at the rate of the goods less their own discount.
Example, by hand: 100 pieces at 100 and freight 200: stock 10,000, freight 200 in expenses, profit is lower by 200 at once.
**Ready for later.** Each kind of charge carries its account, its order and the mark "add to cost of goods". Today the mark is only kept.
**Left for phase 03.** Sharing the charge over the goods by value, quantity or weight, moving it from expense to stock, and doing it again when goods go back.

## Input credit and the accounts
The check of the credit makes **no entry by itself**. When credit is not allowed, the person moves it to expense with the journal nature "Input credit reversal".

## Closing a year
Balances, open bills, checks of credit and stock by godown go on. Batches of goods lying in another godown are carried by quantity, not by batch.
