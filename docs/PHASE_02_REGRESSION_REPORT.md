# Phase 02: what stayed the same

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

## Group A: the 50 keyboard tests
Total 50. PASS 50. All files r51 to r68 were run again on this build: 857 checks passed, 0 failed.

One older check was changed, with a reason: r65 e expected a sale of -3 to be saved without a word, and called that "an older matter of the accounts". Task 27 of this phase asks for a question first. The check now expects the question, and that nothing is saved by itself.

## Group B: 123 values of the old and the new app (r50)
Total 123. Matched 120. Changed with a verified reason 3. Unexplained 0.

| Value | Old app | New app | Difference |
|---|---:|---:|---:|
| Closing stock | 63,497.63 | 62,845.77 | -651.86 |
| Gross profit | -19,072.46 | -19,724.31 | -651.85 |
| Net profit | -23,442.45 | -24,094.31 | -651.86 |

**Reason.** The old app valued stock at the price before the discount and did not spread the cost over pieces received without a price. So stock, and with it the profit, was too high. **Independent calculation:** `node lekha-tests/independent50.js` uses nothing of the app. By the old way it gives 63,497.63, by the right way 62,845.77. The one paisa in gross profit is rounding of the whole: each figure is rounded once, at the end.

## Group C: new tests
100 of 100 PASS, returns 16 of 16 PASS, phase 01.2: 45 of 45 checks PASS, golden company 20 of 20, going back to the old app: every figure compared is the same (r77).

## Older tests (r2 to r49, run)
| File | Result |
|---|---|
| r2 to r6, r8 to r11, r14 to r23, r26, r28 to r42, r45, r49, r2-extra | PASS |
| r12: 2 checks | the same in 1.1.10: they look for three GST pages that are left out of the guide while that part is hidden |
| r24: 1 check | the same in the phase before: the check about a wrong PIN |
| r27: 2 checks | the same in 1.1.10: they compare a date on the website's pages, which are in another folder |
| run: 3 checks | the same in 1.1.10: they expect an older version number |
| r13, r43, r44, r46, r47, r48 | NOT TESTED: they need files that are not in this folder |

r64 b (the installed app without internet) lost a receipt when its window was covered by other windows: the browser then slows the clock of the page, and the test typed too early. The app of the phase before fails in the same way with a covered window. The test now keeps its window awake: 13 of 13.

r19, r23 and r40 failed once while the app's files were being rebuilt or many programs ran at the same time; run again on the finished build they pass.
