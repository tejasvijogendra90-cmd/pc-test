# Phase 02.1: what changed

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

## New
- Godown on every entry, with a default for the company, the computer or the user.
- Types of sale and purchase; rate with GST inside; one rate for a bill.
- List of GST natures; nature in payment, journal and notes.
- Debit and credit notes without goods.
- Check of the input credit, by bill and by item, with history, claims, last date and the 180 days.
- Charges and deductions from a list; tax summary while typing.
- Short note for each line, saved words, repeat the last.
- Beside the bill: party, item and voucher information; code of a party.
- Reference and date of the supplier's own bill on a purchase.
- Three sheets more in the accountant's workbook.
- One command for all tests.

## Repaired
See PHASE_02_1_FIX_REPORT.md.

## Also
Both Help guides, the notice of what is new. Version and build date are the same.

## Files
`index.html`, `release.json`, `guide-pc-hi.pdf`, `guide-pc-en.pdf`, `lekha-tests/` (all, cmp50, kb, r78 to r89), `docs/PHASE_02_1_*`.
