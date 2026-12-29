# Phase 02: where the work stands

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

- Phase 01.2: 2 of 2 done. Phase 02: 20 of 20 tasks PASS, 100 of 100 tests PASS.
- Open points: PHASE_02_PENDING_ISSUES.md. Going back: PHASE_02_ROLLBACK.md.
- Phase 03 is not started. Merge and going live need the owner's yes.

## Final figures
| | |
|---|---|
| Keyboard tests | 50: 50 PASS |
| Old and new values | 123: 120 matched, 3 changed with a verified reason, 0 unexplained |
| New accounting tests | 100: 100 PASS |
| Golden company | cash 1,05,000; bank 3,00,000; stock 15,000; net profit 14,000; debit 4,66,000 = credit 4,66,000; difference 0 |
| Data | old data kept, backup, restore, change of form and going back tested |
| Screens by keyboard | the old ones and 8 new ones |

## Going on from here
Read PHASE_02_ACCOUNTING_AUDIT.md first. The base of the new part is before `lkNorm` in `index.html` (from `buyCost`); screens and vouchers are the last script block. After any change: both guides when users see it, `node tools/release.js`, then the tests that bear on it.

Tests: BROWSER=<path of a browser> PORT=<free number> node lekha-tests/<file>.js
