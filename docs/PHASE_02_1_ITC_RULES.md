# Phase 02.1: input tax credit

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

## What the app does
1. Every bill with GST starts as **Pending**. An old bill is never marked by the app.
2. The person gives a percent for each item and a reason where it is below 100.
3. **Eligible** or **Partially eligible** only when every item has an answer, the person has confirmed, and nothing is missing: GSTIN of the supplier and of the company, number and date of the bill. Otherwise **Under review**.
4. Claimed, reversed and taken again are written with the month, the amount and the reason. Never more than allowed, never twice; every change stays in the history.
5. Goods sent back lower the credit in proportion, and the amount to be reversed is shown.
6. If the bill changes after the check, it goes back to review.
7. It makes no entry in the accounts. Functions: `itMiss` 14502, `itCalc` 14504, `itClaim` 14524, `itBack` 14500, `itTell` 14533.

Example, by hand: 1,800 at 100%, 900 at 0%, 1,000 at 50% = 2,300 allowed, 1,400 not (test 38). 20 of 100 pieces go back: 360 of 1,800 to be reversed (39).

## Reminders shown, from the law
| Shown | Section |
|---|---|
| Last date: 30 November after the financial year of the bill, or the annual return if earlier | CGST Act 16(4) |
| Bill older than 180 days and not fully paid: credit may have to go back with interest, and comes again after payment (not for reverse charge) | 16(2), second and third proviso |
| What credit is blocked on, in short words | 17(5) |

Other conditions read but left to the person: goods received, supplier has filed and paid, credit not restricted, no depreciation on the tax (16(2), 16(3)); sharing between business and other use, taxable and exempt (17(1) to 17(3)). Reasons for all of them are in the list.

Read on the official site taxinformation.cbic.gov.in on 29 December 2026. This is help for the shopkeeper, not advice; the screen says that an accountant should confirm.

**Limits.** Matching with the portal is a field filled by hand. The date for the 180 days is the date on the supplier's bill.
