# Phase 02.1: what is left

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

## For later phases, as asked
- Sharing freight and other charges over the cost of goods: phase 03.
- Revision number, fixed ID of a bill, work on many computers: phase 02.2.
- The switch between normal and pro: only prepared.

## Limits
1. Credit that is not allowed is not moved to expense by itself; there is a ready journal nature for it.
2. Matching with the portal is filled by hand; the hidden portal part is not joined to it.
3. A bill with GST inside the rate prints the rate without GST; the total is right.
4. Batches of goods in another godown are carried into a new year by quantity, not by batch.
5. Notes for goods keep their old numbers (CN-, DN-); notes received have their own series.
6. A GST amount to be received stands as a minus among the dues in the balance sheet, as before.
7. A note with GST but without goods has no HSN.
8. Which supplies are under reverse charge is not known to the app; notifications were not read.

## Not tested here
Playwright (would have to be downloaded), Windows 10, a paper printer, a real barcode scanner, the windows of Windows for choosing a file, online login.

## Older faults, not from this phase
- run: 3 check(s), the same before phase 01.
- r2-extra: 1 check(s), the same before phase 01.
- r12: 2 check(s), the same before phase 01.
- r24: 1 check(s), the same before phase 01.
- r27: 2 check(s), the same before phase 01.
- r19: 1 check(s), the same before phase 01.
- r23: 1 check(s), the same before phase 01.
- r45: 3 check(s), the same before phase 01.
- r49: 1 check(s), the same before phase 01.
- r42: 2 check(s), the same before phase 01.
