# Phase 02.1: tests in real browsers

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

## One command
```
set BROWSER=<full path of the browser program>
node lekha-tests/all.js
```
- **Needed:** Node 22 or newer and one browser built on Chromium. **No package is installed, nothing is downloaded.** The list of dependencies is therefore empty.
- **Only a part:** `node lekha-tests/all.js E` (groups A to F) or `node lekha-tests/all.js r84 r87`.
- **Going back to an older app:** give `OLD_APP` = a folder with commit `2739d89` (`git worktree add ../old 2739d89`) and `OLD_APP2` = a folder with app 1.1.10 (`git worktree add ../old2 a3bbfcb`). Without them those tests are written as NOT TESTED, never as passed.
- **Results:** folder `test-results` beside the repository (or `OUT`): `result-<group>.json` with **commit ID, fingerprint of index.html, browser version**, every file and its status; `rows` with input, expected, actual and difference of each accounting test; `text` with every line; `pictures` with screens, and `fail-<file>.png` when a check fails.
- **Test company:** `lekha-tests/lx.js` (`S.reset`, `S.buy`, `S.sale`, `S.vch` …) makes the invented shop and its entries through the same functions the buttons call; `kb.SHOP` in `lekha-tests/kb.js` is the shop of the keyboard tests. Each test has its own empty browser profile, deleted after it. The licence and account server is blocked.
- **Comparison:** `cmp50.js` (123 values beside 1.1.10), `golden.js` and `independent50.js` (ledgers that use nothing of the app).

## What was run
| Surrounding | Status | Proof |
|---|---|---|
| Chromium engine, driven directly (real key presses, real pages) | PASS | every file |
| First installed browser | PASS | Google Chrome, version 159.0.8154.113; 136 runs: PASS 132, FAIL 0, KNOWN FAIL 4, NOT TESTED 0; 3432 checks passed |
| Second installed browser | PASS | Microsoft Edge, version 159.0.4402.78; 136 runs: PASS 133, FAIL 0, KNOWN FAIL 3, NOT TESTED 0; 3431 checks passed |
| App installed on the desktop | PASS | r64 b: installed into a test profile, opened in its own window without internet, a bill saved, closed, opened, taken off again |
| Without internet | PASS | r87 test 57: page opened with no internet, a whole business entered, closed, opened again; r56, r64, r74 |
| Playwright | NOT TESTED | It is not on this computer and would have to be downloaded, which needs the owner's yes. The tests speak to the same browsers directly, so nothing is left out by this |
| Windows 10, a paper printer, a real barcode scanner, the windows of Windows for choosing a file, online login | NOT TESTED | the things are not here |

The result files, the rows and some pictures of this run are kept in `lekha-tests/results`.

A picture alone is no proof of accounts: every accounting test compares figures.
