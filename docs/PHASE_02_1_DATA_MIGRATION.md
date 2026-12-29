# Phase 02.1: data

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

Nothing old is changed and nothing is guessed: an old bill has no type, no godown name and no answer about credit until a person gives one. New lists stand in `lx`; new fields stand in the entry they belong to and are empty when not used.

| New data | Where |
|---|---|
| copy of the type of a bill | `tt` in the sale or purchase |
| charges: kind, value, percent, base, account | `ch` in a sale, rows of a purchase |
| godown | `gd` (existing field, now on all entries) |
| check of the credit | `lx.it` |
| own changes to natures, types and charges | `lx.gn`, `lx.tt`, `lx.bsm` |
| nature, reference, short note of a voucher | `nat`, `nref`, `n` of the line |
| maker and last change | `by`, `cts`, `mby`, `mts` |
| code of a party | `code` |

Functions: `normalize` 928, `lxNorm` 11999, `lxClean` 11993, `lxXF` 11978.

| Step | Status | Proof |
|---|---|---|
| Save, edit, copy, cancel, delete | PASS | 18, 19, 37, 42, 48, 60c |
| Close and open | PASS | 57, 60, 87 |
| No internet | PASS | 57 |
| Backup and restore, wrong password | PASS | 56 |
| No room on the disk: nothing half written | PASS | 89 (vouchers, loans); notes and credit checks use the same way of saving |
| Workbook for the accountant | PASS | 60c: types, reference, code, charges, credit check, voucher lines |
| PDF | PASS | 52, r76 |
| Next year | PASS | 60b |
| Another company | PASS | r87 test 57b: each company has its own books, lists and chosen godown |
| Books of app 1.1.10 and of phase 02 | PASS | 55 to 55d: every figure and the bills on paper word for word |
| To the older app and back | PASS | 55e, r79 |
| New masters do not move old papers | PASS | 55d, 50, 25 |
