# Phase 01.2: test report

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

Command: `node lekha-tests/r68.js a` and `node lekha-tests/r68.js b` (BROWSER and PORT set). Storage failures are imitated in a real browser; keys are real key events.

| Asked for | How | Status |
|---|---|---|
| Normal save | Alt+J chosen: stored, in use, works | PASS |
| Storage full | reason told, old shortcut in both places | PASS |
| Storage blocked | the same, also for "restore defaults" | PASS |
| Read failure | every read fails; the read back fails | PASS |
| Write failure | the same, also for "restore defaults" | PASS |
| First check good, second read fails | reads 5, 6 and 7 made to fail one by one | PASS |
| Putting in use fails | with an error, and quietly without one | PASS |
| Going back fails | no word of success; both states named | PASS |
| App opened again | the same shortcut works | PASS |
| Restore defaults | stored and in use, also after opening again | PASS |
| Several windows | change followed; both changes kept; defaults in both | PASS |
| Damaged settings | 20 kinds: object, list, number, true, null, empty, nested, reserved, double, not JSON | PASS |
| Books | counts of items, customers and suppliers unchanged | PASS |

Part a: 23 of 23 checks. Part b: 22 of 22 checks. The 50 keyboard tests of phase 01.1 were run again: see PHASE_02_REGRESSION_REPORT.md.
