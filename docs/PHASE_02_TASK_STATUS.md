# Phase 02: the 20 tasks

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

All of it is in `index.html`. The tests are in `lekha-tests/r70.js` to `r76.js`; expected and actual figures are in PHASE_02_TEST_REPORT.md.

Total: 20. PASS: 20. PARTIAL: 0. FAIL: 0. "What is left" names the limits.

## 01 Double entry: PASS
- There before: Single entries with one Dr and one Cr account.
- What was wrong: No entry of many lines; no list of old broken entries.
- Done: Every new entry goes through one checker: not balanced means not saved, with the accounts and the difference named. Old broken entries are listed, never changed.
- Functions: `lxNet` 13768, `lxEven` 13770, `lxMake` 13772, `lxPost` 13779.
- Tests: 01 to 25, 80 to 82. Result: every figure as expected, difference 0.
- What is left: none.

## 02 Report reconciliation: PASS
- There before: Reports without a check between them.
- What was wrong: The stock report used the last price, the balance sheet another cost, so they could differ.
- Done: New screen "Accounts check": every entry is added up again and laid beside cash book, bank book, day book, ledgers, trial balance, P&L, balance sheet, stock and outstanding, with the difference and the entry to open. One stock value for all reports.
- Functions: `rcCalc` 14132, `renderRecon` 14157, `stockValues` 6450.
- Tests: 77 to 82, 99, 100. Result: every figure as expected, difference 0.
- What is left: about 2 seconds with 4,000 bills.

## 03 Optional voucher: PASS
- There before: Not there.
- Done: Kept in the list, in no report until it is made regular, and then once.
- Functions: `lvSave` 13888, `lvConv` 13914, `lvPostNow` 13913.
- Tests: 44. Result: every figure as expected, difference 0.
- What is left: none.

## 04 Memorandum voucher: PASS
- There before: Not there.
- Done: Memo without money, or real advance in its own account; spending, return, what is left, final settlement.
- Functions: `lvMemo` 13920, `lvMemoPut` 13922.
- Tests: 45. Result: every figure as expected, difference 0.
- What is left: none.

## 05 Reversing journal: PASS
- There before: Not there.
- Done: Turned back on its date by itself or by hand, once, tied to the first entry.
- Functions: `lvReverse` 13917, `lxDue` 13929.
- Tests: 46, 46b. Result: every figure as expected, difference 0.
- What is left: such a journal can not be put against a bill, on purpose.

## 06 Post-dated voucher: PASS
- There before: Dated cheques only.
- Done: Counted in nothing before its date; posted once on that date when the app is open, or at the next opening.
- Functions: `lxDueList` 13928, `lxDue` 13929, `lvPostNow` 13913.
- Tests: 47. Result: every figure as expected, difference 0.
- What is left: works only when the app is opened; no server does it.

## 07 Number series: PASS
- There before: One prefix.
- What was wrong: No series by type or year.
- Done: Several series with prefix, suffix, start, length, yearly start, own typing; no number twice, cancelled ones listed; old numbers never change.
- Functions: `lxNo` 11982, `lxNos` 11978, `srSave` 13957, `lxKeepNos` 11986.
- Tests: 48, 60, 94, 95. Result: every figure as expected, difference 0.
- What is left: none.

## 08 Own voucher types: PASS
- There before: Not there.
- Done: A type stands on receipt, payment, contra or journal, so its Dr/Cr rule can not be made wrong.
- Functions: `vtSave` 13960.
- Tests: 49. Result: every figure as expected, difference 0.
- What is left: none.

## 09 Voucher class: PASS
- There before: Not there.
- Done: Shares by per cent, fixed amount or the rest, tax taken out; the whole entry is seen before saving; a wrong share is refused.
- Functions: `clFill` 13885, `clSave` 13965.
- Tests: 49. Result: every figure as expected, difference 0.
- What is left: none.

## 10 Saved words: PASS
- There before: Not there.
- Done: Save, search, edit, delete, favourite, by voucher type, Hindi and English, chosen by keyboard.
- Functions: `lxNarPick` 13936, `narSave` 13938.
- Tests: 83 (r76). Result: every figure as expected, difference 0.
- What is left: none.

## 11 Bad debts: PASS
- There before: By a hand-made journal.
- What was wrong: The bill stayed open.
- Done: Full or part, by bill or customer, reason, owner's approval, recovery later as income, list.
- Functions: `bdSave` 14080, `bdPut` 14078, `bdRecover` 14082.
- Tests: 33, 34. Result: every figure as expected, difference 0.
- What is left: GST is not changed by itself; the user is told to ask the accountant.

## 12 Provision for doubtful debts: PASS
- There before: Not there.
- Done: By age with own per cent, by customer, by hand; only the change is posted; customer dues stay.
- Functions: `prCalc` 14085, `prSave` 14087, `prDrop` 14088.
- Tests: 35. Result: every figure as expected, difference 0.
- What is left: the per cent are the user's own.

## 13 Outstanding, prepaid, accrued, advance: PASS
- There before: Not there.
- Done: Each month gets its share, equal or by days, to the last paisa; early end; payment or receipt later.
- Functions: `adRows` 14059, `acSave` 14062, `acPost` 14063, `acSettle` 14068.
- Tests: 36 to 39. Result: every figure as expected, difference 0.
- What is left: none.

## 14 Loans: PASS
- There before: By hand.
- Done: Lender, rate, reducing or flat interest, schedule, part payment, charges, penalty, closing, statement, own figures of the lender.
- Functions: `lnSave` 13991, `lnDue` 13987, `lnPay` 14008.
- Tests: 26 to 29. Result: every figure as expected, difference 0.
- What is left: interest not yet paid is shown in the schedule, it is not posted by itself.

## 15 EMI split: PASS
- There before: Whole EMI easily became an expense.
- Done: Principal lowers the loan, interest is the expense. An instalment already in the books (such as from the bank statement) is found and joined, not posted twice.
- Functions: `lnPut` 14001, `lxTwin` 13980, `lxTakeOver` 13981.
- Tests: 27, 27b, 27c. Result: every figure as expected, difference 0.
- What is left: the match goes by amount, bank and date; the user confirms.

## 16 Asset register: PASS
- There before: Account only.
- Done: All fields of the brief, installation and tax in the cost or apart, sale with gain or loss.
- Functions: `faSave` 14032, `faBuy` 14038, `faSell` 14043.
- Tests: 30, 32. Result: every figure as expected, difference 0.
- What is left: none.

## 17 Depreciation: PASS
- There before: By hand.
- Done: Straight line and reduced value, by days, months or years, never twice for the same days; tax depreciation apart, not posted.
- Functions: `faDep` 14027, `faPost` 14040, `faTax` 14050.
- Tests: 31, 31b. Result: every figure as expected, difference 0.
- What is left: no legal rate is built in.

## 18 Foreign currency: PASS
- There before: Bills with a rate.
- What was wrong: The difference at payment stayed on the bill.
- Done: The bill clears at its own rate; the difference is gain or loss; parts; purchases the other way round; the sale does not change.
- Functions: `fsSettle` 14120, `fxTag` 14124.
- Tests: 40, 41. Result: every figure as expected, difference 0.
- What is left: only realised differences; no revaluation at year end.

## 19 Services: PASS
- There before: Every item had stock.
- What was wrong: A service made stock below zero.
- Done: Item kind "Service": SAC, own income and expense accounts, no stock; goods stay goods.
- Functions: `svcRows` 11931, `lxSvcOk` 13822.
- Tests: 42, 43. Result: every figure as expected, difference 0.
- What is left: none.

## 20 Many bills and accounts: PASS
- There before: One bill for one receipt.
- Done: One amount over many bills, oldest first or by hand; advance and notes on bills; several accounts in one voucher; cancelling gives the dues back.
- Functions: `slPay` 14106, `slAdjust` 14108, `lxGot` 11948.
- Tests: 50, 97. Result: every figure as expected, difference 0.
- What is left: none.
