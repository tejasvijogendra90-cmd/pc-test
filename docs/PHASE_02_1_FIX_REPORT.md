# Phase 02.1: the five repairs of phase 02

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

File: `index.html`. Every row of proof is in PHASE_02_1_TEST_REPORT.md.

## Fix 01: EMI of a loan at a fixed rate
**Problem.** An instalment typed by hand was not used in the list of instalments. **Cause.** The list always worked the instalment out again. **Solution.** The loan remembers whether the instalment is typed or worked out; a typed one is obeyed, the last instalment takes what is left, and the difference is told before saving. Functions: `lnMode` 14042, `lnDue` 14044, `lnSum` 14047, `lnEd` 14084, `lnSave` 14062. **Proof:** tests 01, 01b, 02, 04, 04b.

## Fix 02: instalments left
**Problem.** After some payments the count of instalments left could be wrong. **Cause.** One number was used for both "all" and "left". **Solution.** Paid ones are kept apart; a changed number writes a history and never touches the past. Functions: `lnDue` 14044, `lnNo` 14038, `lnSave` 14062. **Proof:** 03, 03b, 05, 05b, 06.

## Fix 03: depreciation before the asset is used
**Problem.** Depreciation could be entered for days before the asset was put to use. **Solution.** It starts on that day; an opening amount before it is refused; wrong old records are told, not changed. Functions: `faSave` 14111, `faDepGo` 14120. **Proof:** 07 to 10.

## Fix 04: one way of rounding
**Problem.** Half a paisa could go up in one place and down in another, and minus amounts rounded differently. **Solution.** Every posting goes through whole paise, half away from zero, the same for plus and minus. A real difference is still refused. Functions: `r2p` 1239, `lxP` 13821, `lxNet` 13819, `lxDiff` 13821. **Proof:** 11, 12, 13.

## Fix 05: other limits written down in phase 02
- **A. Other currency.** Year-end rate with a choice of policy, reversed on the next day, never twice for the same day, realised and unrealised kept apart. Nothing is posted without the person. Functions: `rvSave` 14252, `rvDrop` 14255. Proof: 14, 14b.
- **B. Loss in the balance sheet.** Capital, drawings and the loss of the year are shown as separate steps of the owner's share; no made-up entry. Function: `bsOwn` 14264. Proof: 14c.
- **C. Going back.** The books carry the number of their form; a book of a newer app is only looked at, never written; what an older app drops is kept apart and put back. Functions: `lxNewer` 11998, `lxNewAsk` 14284, `lxXRaw` 11967, `lxKeepNow` 14270, `lxLostBack` 14277. Proof: 15 (r79), 55 (r89).
- **D. Cost of stock.** See PHASE_02_1_ACCOUNTING_RULES.md, "Freight and the cost of stock". Allocation to goods is left for phase 03.

## Faults found while testing this phase
| Fault | Cause | Repair | Proof |
|---|---|---|---|
| After closing a year the goods of every godown showed in the main store | the entries that said where goods lie go into the old year | the new year begins with a move into each godown, checked before the year closes: `gdYear` 14603, `fyPlan` 1760 | 60b |
| The credit check of a bill was lost from view when its year was closed | the bill leaves the running books | the check goes on with its bill: `itYear` 14528, `itOld` 14529 | 60b |
| SEZ, export and import inside the own state took CGST + SGST | only the state was looked at | always IGST (IGST Act 7 and 8): `ttInter` 7644, `splitTax` 7646 | 25b |
| A copied purchase kept the maker and reference of the first | whole record copied | the copy has its own: `dupOne` 9997 | 60c |
| A new loan window asked "not saved yet" when nothing was typed | the EMI worked out by the app was taken as typed | the box now starts from the worked out amount: `lnLive` 14088 | r76 b |
| Tables of the phase 02 chapters in the Help guide were printed wrongly | words written in pairs, the guide wants rows | guide tool | both PDFs made again |
