# Phase 02: data

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

- Nothing old is changed: bills, numbers, dates and amounts stay. One new part, `lx`, is added to the books, with its own number of form (1).
- Before the very first save, the books as they are stored are kept once on the same device (`lxKeepOld` 11994). The owner can bring them back: Voucher settings, Rules, "Bring the old books back" (`lxOldBack` 14160). Entries made after that are not in it, and the app keeps a copy of the present books before going back.
- Reading the books twice gives the same result (test 86). A list with broken records opens; only the broken records are left out.
- Every record has an id of its own. An entry is stored whole or not at all, and "saved" is said after it is read back (`lxRun` 13784).
- Changes and cancellations keep a history in the voucher.

| Check | Test | Status |
|---|---|---|
| Books of the version before: figures and counts the same | 86 | PASS |
| Going back to the kept copy | 86b | PASS |
| Backup made, locked, brought back | 84, 85, 85b | PASS |
| Closed and opened again, every field | 87 | PASS |
| New books opened in the app of the phase before | r77 | PASS |

**One figure can change:** the value of stock, and so the profit, where purchases had a discount or goods without a price. See PHASE_02_REGRESSION_REPORT.md.
