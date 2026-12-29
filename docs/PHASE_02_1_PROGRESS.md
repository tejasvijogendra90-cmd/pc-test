# Phase 02.1: where the work stands

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Branch: `feature/pc-advanced-vouchers-phase-02-1`, made from phase 02 at `2739d89`.
- First sitting: 2026-12-29, 7:47 to about 9:05 in the morning. The rest goes on in the evening when the owner says so.
- All data in the tests is invented.

## Done, with tests that pass
| Task | What | Tests |
|---|---|---|
| Fix 01 to 05 | loans, depreciation, rounding, year-end rate, going back to an older app | r78, r79 (tests 01 to 15) |
| 181, 182 | godown in every voucher, main store, own default | r80 (16 to 21) |
| 183, 184 | types of purchase and sale; each bill keeps its own copy | r83 (22 to 27, 29) |
| 185, 186, 187 | list of GST natures; nature in payment and journal, both sides shown before saving | r86 (30, 31), r81 |
| 188, 189, 193, 194 | debit and credit notes, with and without goods | r81 (32, 33, 40 to 42) |
| 190, 191, 192 | input credit bill by bill and item by item, status, history, claims | r84 (34 to 39) |
| 195 | common and short narration, repeat the last one (multi-line voucher) | r86 (43, 44) |
| 199, 200 | charges and deductions from a list; live tax summary | r82 (28, 48 to 52) |

## Partly done
- 196, 197: more about the party and the item beside the bill (r85: tests 45, 46, 58). Left: a code for each party, credit limit wording, discount and party rate in one place.
- 195: the same short notes in the single-line payment, receipt, contra and journal screens.
- 05 D: how freight touches the cost of stock is to be written down; the choice "add to cost of goods" is only noted for now.
- 192: the credit register is not yet joined with the matching of the hidden portal part.

## Not started
- 198 voucher information panel (test 47).
- Tests 53 to 57, 59, 60; parts C to J (screen at 1366 x 768, normal and pro tags, readiness for many users, data protection of the new lists, real browser run, one command for all, three self reviews).
- Both guides, the notice of what is new, the change log, and the other 14 documents of this phase.
- Whole regression: r60, r74, r76, r77, the 123 old and new values, the 50 keyboard tests as one set.

## Known points
- The drawer "Charges, transport and more" is still a little wider than its place on a 1366 screen.
- A bill whose rate has GST inside prints the rate without GST.
- Export and SEZ with tax: the app only tells the person when the bill shows CGST + SGST; it does not change the tax by itself.
- Older apps drop the new fields of charges in a bill; they are kept apart and put back (test 15). A case with charges in a sale bill is still to be added to that test.
- The words used for blocked credit, time limit and reverse charge are only names; the rules are still to be checked against the text of the law. No tax is posted by itself.

## Run again this morning after the changes
r51 to r59, r61, r62, r65 to r68 (keyboard), r70 to r73, r75, r78 to r86: all pass. r63 and r64 were not run.
