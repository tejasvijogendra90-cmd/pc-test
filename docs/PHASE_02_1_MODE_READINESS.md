# Phase 02.1: ready for a normal and a pro screen later

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

There is no switch yet. **Everything is shown to everyone, as before.**

- One engine and one form of data. A screen may only hide a field.
- A field of the pro screen carries the mark `data-md="pro"`. A ready rule hides marked fields when the page has the class `mdN`; nothing sets this class today.
- A hidden field keeps its value: calculation reads the entry, not the screen (`ttPick`, `totals`).
- Rights are another matter: `can()` decides what a person may see and do, and stays above any mode.

| Part | Normal | Pro |
|---|---|---|
| Party, date, items, rate, GST, total, payment | shown | shown |
| Godown | the one chosen before is used | chosen on the bill |
| Sale / purchase type | worked out by the app | chosen, own types |
| ITC on the purchase | "to be checked" | chosen, item by item |
| Charges and deductions | freight, packing, discount | all, with account and base |
| Notes without goods | amount and reason | nature, GST, account |
| GST nature, voucher series, short note | not shown | shown |
| Beside the bill | balance, stock | also rates, voucher details |
| Reports | sale, dues, stock, GST | also credit check, checks of the books |

Marked now: godown, type and ITC on the bill. To be marked when the mode is made: the rest of the table.
