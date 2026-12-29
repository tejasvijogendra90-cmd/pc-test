# Phase 02.1: earlier tests run again

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

No expected result was made weaker. Two browsers, the same commits.

| Group | First browser | Second browser |
|---|---|---|
| A: 50 keyboard tests of phase 01.1 | 48 runs: PASS 48, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 853 checks passed | 48 runs: PASS 48, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 853 checks passed |
| B: 123 values beside app 1.1.10 | 1 runs: PASS 1, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 2 checks passed | 1 runs: PASS 1, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 2 checks passed |
| C: 100 accounting tests of phase 02 | 16 runs: PASS 16, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 202 checks passed | 16 runs: PASS 16, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 202 checks passed |
| D: golden company, and going back | 2 runs: PASS 2, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 22 checks passed | 2 runs: PASS 2, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 22 checks passed |
| E: 60 tests of this phase | 26 runs: PASS 26, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 143 checks passed | 26 runs: PASS 26, FAIL 0, KNOWN FAIL 0, NOT TESTED 0; 143 checks passed |
| F: files older than these | 43 runs: PASS 39, FAIL 0, KNOWN FAIL 4, NOT TESTED 0; 2210 checks passed | 43 runs: PASS 40, FAIL 0, KNOWN FAIL 3, NOT TESTED 0; 2209 checks passed |

## Values that changed
**Group B.** 123 values: 120 the same as in app 1.1.10, 3 changed, all of them already in phase 02 (closing stock 63,497.63 to 62,845.77, gross and net profit by the same amount). Cause: the older app valued stock before the discount of a purchase. Independent calculation without the app: `node lekha-tests/independent50.js`. **This phase changed none of the 123 values.**

## The commits
The full run was made on `7aefe43`. It found the loan window below; after the repair the changed parts and every file that had failed were run again on `e2cf149`. The other files were not run again: between the two only the EMI box of the loan window and the name of one function changed. `f261574` changes three tests and nothing in the app; those three were run again in both browsers.

**Changed expectations while writing the new tests** (slips of the test, not of the app; each worked out again by hand):
- 28: sales 3,400 and not 4,400: the repair of 1,000 on the bill goes to its own income account.
- 60: balance sheet total 307,742, not 308,156. GST of 414 to be received stands as -414 among the dues, on both sides the same: 300,000 + 5,556 + 2,600 - 414.
- 60: ten pieces sent back to the supplier are again open on the purchase order (100 - 100 + 10).
- 60c: supplier 5,556 + one more bill of 12,036 = 17,592.

## Known failures of older files
- run: KNOWN FAIL, 3 check(s): FAIL H1 Help shows app and guide version 2026-12-27, its shown links, and no hidden GST portal link :: मदद
- r12: KNOWN FAIL, 2 check(s): FAIL [hi] all 14 Help buttons open their own page of the guide :: [["पहला बिल बनाएँ",33],["आसान शुरुआत (पहला दिन)",12],["ख़रीद PDF लाएँ",52],["बैंक स्टेटमेंट (शीट फ़ाइल / CSV / PDF)",28],["बैकअप वापस लाएँ",88],["पुराना ब
- r24: KNOWN FAIL, 1 check(s): FAIL 3 wrong PIN: still the login alone :: "show lit/toast"
- r27: KNOWN FAIL, 2 check(s): FAIL privacy-policy.html shows it, with the new date :: ["mailto:support@tejsoftware.com","mailto:support@tejsoftware.com"]

"KNOWN FAIL" was the same before phase 01, in the app that is live; the numbers are in PHASE_02_REGRESSION_REPORT.md. r13, r43, r44, r46, r47, r48 need files that are not in this repository (server, installer, picture tools): NOT TESTED.

## Failed in the full run, then run again

Causes, looked at one by one:
- **A fault of the app:** r76 b. A new loan window asked "not saved yet" although nothing was typed. Repaired in `lnLive`.
- **A name used twice:** r49. A new function had the name of the list in the guide window that the test reads; the function has another name now. The guide itself worked.
- **Runner:** r42 and r45 look at the first welcome, which the runner had hidden. r19 and r23 need more than 240 seconds.
- **Expected result changed:** r2-extra asked for 13 sheets; the three new ones of this phase are now asked for by name (16).
- **Keys lost by the test tool:** r65 e and r76 a, second browser only. When Tab leaves the page for the browser's own bar, that browser then drops test keys. It does the same on a plain page without the app, and with the app of phase 02. The tests now bring the page to the front again.
- **Two Enters too close:** r52 a. When the second Enter comes before the menu has opened (measured: 0 ms between them), it is spent on the first line; one more Enter goes on. The test now waits for the open menu.
- **Speed:** r39 failed once in the second browser on a full computer and passed in the next run.

First browser:
- r52 a: first FAIL customers screen by the menu :: {"tag":"BUTTON","id":"","d":{"k":"cust"},"v":"","t":"👥\nग्राहक","cls":"mi","seen":true,"tab":"home"}; then: PASS (25 checks), PASS (25 checks)
- r76 b: first FAIL new loan window: keys stay inside, nothing behind opens, Esc closes and the place comes back :: {"inn":true,"out":0,"hid":0,"same":true,"asked":false,"from":"SELECTlvf_stAll\nRegular (in the ","t; then: PASS (12 checks), PASS (12 checks)
- r2-extra: first FAIL X5 accountant sheet file: 13 sheets, sales register has the bill with its total :: {"sheets":16,"names":["Sales register","Sale items","Purchase register","Bill charges","Input credit check","Mul; then: PASS (6 checks)
- r19: first FAIL the test did not end in 240 seconds; then: PASS (244 checks)
- r23: first FAIL the test did not end in 240 seconds; then: PASS (44 checks)
- r45: first FAIL a first open shows it, at 1366; then: PASS (11 checks)
- r42: first FAIL a shop with no folder is asked where to keep its backup :: undefined; then: PASS (22 checks)

Second browser:
- r52 a: first FAIL customers screen by the menu :: {"tag":"BUTTON","id":"","d":{"k":"cust"},"v":"","t":"👥\nग्राहक","cls":"mi","seen":true,"tab":"home"}; then: FAIL (24 checks), PASS (25 checks)
- r65 e: first FAIL select all, copy and paste in a box :: Counter One; then: FAIL (12 checks), PASS (14 checks)
- r76 a: first FAIL vouchers: the arrows move :: SELECTlvf_stAll; then: FAIL (27 checks), PASS (28 checks)
- r76 b: first FAIL new loan window: keys stay inside, nothing behind opens, Esc closes and the place comes back :: {"inn":true,"out":0,"hid":0,"same":true,"asked":false,"from":"SELECTlvf_stAll\nRegular (in the ","t; then: PASS (12 checks), PASS (12 checks)
- r2-extra: first FAIL X5 accountant sheet file: 13 sheets, sales register has the bill with its total :: {"sheets":16,"names":["Sales register","Sale items","Purchase register","Bill charges","Input credit check","Mul; then: PASS (6 checks)
- r19: first FAIL hi read how add10 ran to the end :: stopped after 20 s     at <anonymous>:1:398 /     at async <anonymous>:1:55 /     at async <anonymous>:1:1; then: PASS (244 checks)
- r23: first FAIL the test did not end in 240 seconds; then: PASS (44 checks)
- r39: first FAIL F544b Enter opens that account with its bill INV-0001 :: "Mohan Kirana Store\nSundry Debtors\n₹0.00\n↑ ↓ चुनें · Enter खोलें · Esc बंद करें"; then: PASS (27 checks)
- r45: first FAIL a first open shows it, at 1366; then: PASS (11 checks)
- r42: first FAIL a shop with no folder is asked where to keep its backup :: undefined; then: PASS (22 checks)

## Every file, first browser
| File | Status | Checks passed | Failed | Note |
|---|---|---:|---:|---|
| r51 | PASS | 51 | 0 |  |
| r52 a | PASS | 25 | 0 |  |
| r52 b | PASS | 24 | 0 |  |
| r53 | PASS | 33 | 0 |  |
| r54 a | PASS | 54 | 0 |  |
| r54 b | PASS | 12 | 0 |  |
| r55 | PASS | 30 | 0 |  |
| r56 b | PASS | 11 | 0 |  |
| r57 0 | PASS | 65 | 0 |  |
| r57 1 | PASS | 62 | 0 |  |
| r56 a | PASS | 11 | 0 |  |
| r57 2 | PASS | 62 | 0 |  |
| r58 | PASS | 29 | 0 |  |
| r60 trf | PASS | 2 | 0 |  |
| r59 | PASS | 18 | 0 |  |
| r60 sadj | PASS | 2 | 0 |  |
| r60 pcount | PASS | 2 | 0 |  |
| r57 3 | PASS | 21 | 0 |  |
| r60 bom | PASS | 3 | 0 |  |
| r60 sal | PASS | 3 | 0 |  |
| r60 chq | PASS | 2 | 0 |  |
| r60 tds | PASS | 2 | 0 |  |
| r60 ccb | PASS | 2 | 0 |  |
| r60 fx | PASS | 2 | 0 |  |
| r60 acc | PASS | 4 | 0 |  |
| r60 cash | PASS | 2 | 0 |  |
| r60 recur | PASS | 2 | 0 |  |
| r60 pos | PASS | 2 | 0 |  |
| r61 a | PASS | 6 | 0 |  |
| r61 b | PASS | 12 | 0 |  |
| r61 c | PASS | 15 | 0 |  |
| r62 b | PASS | 17 | 0 |  |
| r63 b | PASS | 27 | 0 |  |
| r62 a | PASS | 40 | 0 |  |
| r63 c | PASS | 23 | 0 |  |
| r63 a | PASS | 25 | 0 |  |
| r64 a | PASS | 10 | 0 |  |
| r64 c | PASS | 7 | 0 |  |
| r64 b | PASS | 13 | 0 |  |
| r65 a | PASS | 7 | 0 |  |
| r65 b | PASS | 3 | 0 |  |
| r65 e | PASS | 14 | 0 |  |
| r65 d | PASS | 11 | 0 |  |
| r65 c | PASS | 5 | 0 |  |
| r67 | PASS | 23 | 0 |  |
| r66 | PASS | 12 | 0 |  |
| cmp50 | PASS | 2 | 0 |  |
| r68 a | PASS | 23 | 0 |  |
| r70 1/2 | PASS | 20 | 0 |  |
| r71 1/2 | PASS | 14 | 0 |  |
| r70 2/2 | PASS | 20 | 0 |  |
| r71 2/2 | PASS | 13 | 0 |  |
| r72 1/3 | PASS | 11 | 0 |  |
| r72 2/3 | PASS | 11 | 0 |  |
| r72 3/3 | PASS | 11 | 0 |  |
| r73 2/2 | PASS | 16 | 0 |  |
| r73 1/2 | PASS | 18 | 0 |  |
| r68 b | PASS | 22 | 0 |  |
| r74 1/4 | PASS | 7 | 0 |  |
| r74 2/4 | PASS | 6 | 0 |  |
| r74 3/4 | PASS | 5 | 0 |  |
| r76 a | PASS | 28 | 0 |  |
| r74 4/4 | PASS | 6 | 0 |  |
| r75 | PASS | 17 | 0 |  |
| r76 b | PASS | 12 | 0 |  |
| r76 c | PASS | 4 | 0 |  |
| r78 1/3 | PASS | 8 | 0 |  |
| r78 2/3 | PASS | 8 | 0 |  |
| r78 3/3 | PASS | 7 | 0 |  |
| r80 1/3 | PASS | 4 | 0 |  |
| r80 2/3 | PASS | 4 | 0 |  |
| r77 there and back | PASS | 5 | 0 |  |
| r80 3/3 | PASS | 3 | 0 |  |
| r81 1/2 | PASS | 4 | 0 |  |
| r81 2/2 | PASS | 4 | 0 |  |
| r82 | PASS | 7 | 0 |  |
| r83 1/3 | PASS | 4 | 0 |  |
| r83 2/3 | PASS | 4 | 0 |  |
| r83 3/3 | PASS | 3 | 0 |  |
| r84 1/2 | PASS | 4 | 0 |  |
| r84 2/2 | PASS | 4 | 0 |  |
| r85 1/2 | PASS | 4 | 0 |  |
| r85 2/2 | PASS | 4 | 0 |  |
| r86 | PASS | 5 | 0 |  |
| r87 2/3 | PASS | 3 | 0 |  |
| r87 3/3 | PASS | 2 | 0 |  |
| r87 1/3 | PASS | 5 | 0 |  |
| r88 a | PASS | 9 | 0 |  |
| r90 | PASS | 3 | 0 |  |
| r88 b | PASS | 4 | 0 |  |
| r89 app of phase 02 | PASS | 12 | 0 |  |
| r79 there and back | PASS | 12 | 0 |  |
| run | KNOWN FAIL | 263 | 3 | FAIL H1 Help shows app and guide version 2026-12-27, its shown links, and no hidden GST portal link :: मदद |
| r89 app 1.1.10 | PASS | 12 | 0 |  |
| r2-extra | PASS | 6 | 0 |  |
| r2 | PASS | 96 | 0 |  |
| r3 | PASS | 118 | 0 |  |
| r5 | PASS | 40 | 0 |  |
| r8 | PASS | 22 | 0 |  |
| r6 | PASS | 44 | 0 |  |
| r9 | PASS | 24 | 0 |  |
| r4 | PASS | 105 | 0 |  |
| r10 | PASS | 11 | 0 |  |
| r14 | PASS | 75 | 0 |  |
| r15 | PASS | 90 | 0 |  |
| r12 | KNOWN FAIL | 19 | 2 | FAIL [hi] all 14 Help buttons open their own page of the guide :: [["पहला बिल बनाएँ",33],["आसान शुरुआत (पहला दिन)",12],["ख़रीद PDF लाएँ",52],["बैंक स्टेटमेंट (श |
| r16 | PASS | 77 | 0 |  |
| r11 | PASS | 66 | 0 |  |
| r18 | PASS | 31 | 0 |  |
| r17 | PASS | 229 | 0 |  |
| r20 | PASS | 42 | 0 |  |
| r21 | PASS | 32 | 0 |  |
| r22 | PASS | 53 | 0 |  |
| r24 | KNOWN FAIL | 10 | 1 | FAIL 3 wrong PIN: still the login alone :: "show lit/toast" |
| r26 | PASS | 35 | 0 |  |
| r27 | KNOWN FAIL | 6 | 2 | FAIL privacy-policy.html shows it, with the new date :: ["mailto:support@tejsoftware.com","mailto:support@tejsoftware.com"] |
| r28 | PASS | 17 | 0 |  |
| r19 | PASS | 244 | 0 |  |
| r29 | PASS | 50 | 0 |  |
| r31 | PASS | 18 | 0 |  |
| r30 | PASS | 30 | 0 |  |
| r32 | PASS | 15 | 0 |  |
| r23 | PASS | 44 | 0 |  |
| r33 | PASS | 13 | 0 |  |
| r34 | PASS | 6 | 0 |  |
| r35 | PASS | 9 | 0 |  |
| r36 | PASS | 16 | 0 |  |
| r38 | PASS | 15 | 0 |  |
| r37 | PASS | 26 | 0 |  |
| r39 | PASS | 27 | 0 |  |
| r41 | PASS | 96 | 0 |  |
| r45 | PASS | 11 | 0 |  |
| r40 | PASS | 22 | 0 |  |
| r42 | PASS | 22 | 0 |  |
| r49 hi | PASS | 19 | 0 |  |
| r49 en | PASS | 16 | 0 |  |

## Every file, second browser
| File | Status | Checks passed | Failed | Note |
|---|---|---:|---:|---|
| r51 | PASS | 51 | 0 |  |
| r52 b | PASS | 24 | 0 |  |
| r52 a | PASS | 25 | 0 |  |
| r53 | PASS | 33 | 0 |  |
| r54 a | PASS | 54 | 0 |  |
| r54 b | PASS | 12 | 0 |  |
| r55 | PASS | 30 | 0 |  |
| r56 b | PASS | 11 | 0 |  |
| r57 0 | PASS | 65 | 0 |  |
| r57 1 | PASS | 62 | 0 |  |
| r56 a | PASS | 11 | 0 |  |
| r57 2 | PASS | 62 | 0 |  |
| r58 | PASS | 29 | 0 |  |
| r59 | PASS | 18 | 0 |  |
| r60 trf | PASS | 2 | 0 |  |
| r60 sadj | PASS | 2 | 0 |  |
| r60 pcount | PASS | 2 | 0 |  |
| r57 3 | PASS | 21 | 0 |  |
| r60 bom | PASS | 3 | 0 |  |
| r60 sal | PASS | 3 | 0 |  |
| r60 chq | PASS | 2 | 0 |  |
| r60 tds | PASS | 2 | 0 |  |
| r60 ccb | PASS | 2 | 0 |  |
| r60 acc | PASS | 4 | 0 |  |
| r60 fx | PASS | 2 | 0 |  |
| r60 cash | PASS | 2 | 0 |  |
| r60 pos | PASS | 2 | 0 |  |
| r60 recur | PASS | 2 | 0 |  |
| r61 a | PASS | 6 | 0 |  |
| r61 b | PASS | 12 | 0 |  |
| r61 c | PASS | 15 | 0 |  |
| r62 b | PASS | 17 | 0 |  |
| r63 b | PASS | 27 | 0 |  |
| r62 a | PASS | 40 | 0 |  |
| r63 c | PASS | 23 | 0 |  |
| r63 a | PASS | 25 | 0 |  |
| r64 a | PASS | 10 | 0 |  |
| r64 c | PASS | 7 | 0 |  |
| r64 b | PASS | 13 | 0 |  |
| r65 a | PASS | 7 | 0 |  |
| r65 b | PASS | 3 | 0 |  |
| r65 d | PASS | 11 | 0 |  |
| r65 e | PASS | 14 | 0 |  |
| r66 | PASS | 12 | 0 |  |
| r67 | PASS | 23 | 0 |  |
| r65 c | PASS | 5 | 0 |  |
| cmp50 | PASS | 2 | 0 |  |
| r68 a | PASS | 23 | 0 |  |
| r70 1/2 | PASS | 20 | 0 |  |
| r70 2/2 | PASS | 20 | 0 |  |
| r71 1/2 | PASS | 14 | 0 |  |
| r71 2/2 | PASS | 13 | 0 |  |
| r72 1/3 | PASS | 11 | 0 |  |
| r72 2/3 | PASS | 11 | 0 |  |
| r72 3/3 | PASS | 11 | 0 |  |
| r73 1/2 | PASS | 18 | 0 |  |
| r73 2/2 | PASS | 16 | 0 |  |
| r68 b | PASS | 22 | 0 |  |
| r74 1/4 | PASS | 7 | 0 |  |
| r74 2/4 | PASS | 6 | 0 |  |
| r74 3/4 | PASS | 5 | 0 |  |
| r74 4/4 | PASS | 6 | 0 |  |
| r76 a | PASS | 28 | 0 |  |
| r76 b | PASS | 12 | 0 |  |
| r75 | PASS | 17 | 0 |  |
| r78 1/3 | PASS | 8 | 0 |  |
| r76 c | PASS | 4 | 0 |  |
| r78 2/3 | PASS | 8 | 0 |  |
| r78 3/3 | PASS | 7 | 0 |  |
| r80 1/3 | PASS | 4 | 0 |  |
| r80 2/3 | PASS | 4 | 0 |  |
| r77 there and back | PASS | 5 | 0 |  |
| r81 1/2 | PASS | 4 | 0 |  |
| r80 3/3 | PASS | 3 | 0 |  |
| r81 2/2 | PASS | 4 | 0 |  |
| r83 1/3 | PASS | 4 | 0 |  |
| r82 | PASS | 7 | 0 |  |
| r83 2/3 | PASS | 4 | 0 |  |
| r83 3/3 | PASS | 3 | 0 |  |
| r84 1/2 | PASS | 4 | 0 |  |
| r84 2/2 | PASS | 4 | 0 |  |
| r85 1/2 | PASS | 4 | 0 |  |
| r85 2/2 | PASS | 4 | 0 |  |
| r86 | PASS | 5 | 0 |  |
| r87 2/3 | PASS | 3 | 0 |  |
| r87 3/3 | PASS | 2 | 0 |  |
| r87 1/3 | PASS | 5 | 0 |  |
| r88 a | PASS | 9 | 0 |  |
| r90 | PASS | 3 | 0 |  |
| r88 b | PASS | 4 | 0 |  |
| r89 app of phase 02 | PASS | 12 | 0 |  |
| r79 there and back | PASS | 12 | 0 |  |
| run | KNOWN FAIL | 263 | 3 | FAIL H1 Help shows app and guide version 2026-12-27, its shown links, and no hidden GST portal link :: मदद |
| r89 app 1.1.10 | PASS | 12 | 0 |  |
| r2-extra | PASS | 6 | 0 |  |
| r2 | PASS | 96 | 0 |  |
| r3 | PASS | 118 | 0 |  |
| r5 | PASS | 40 | 0 |  |
| r8 | PASS | 22 | 0 |  |
| r6 | PASS | 44 | 0 |  |
| r9 | PASS | 24 | 0 |  |
| r4 | PASS | 105 | 0 |  |
| r10 | PASS | 11 | 0 |  |
| r14 | PASS | 75 | 0 |  |
| r15 | PASS | 90 | 0 |  |
| r12 | KNOWN FAIL | 19 | 2 | FAIL [hi] all 14 Help buttons open their own page of the guide :: [["पहला बिल बनाएँ",33],["आसान शुरुआत (पहला दिन)",12],["ख़रीद PDF लाएँ",52],["बैंक स्टेटमेंट (श |
| r11 | PASS | 66 | 0 |  |
| r16 | PASS | 77 | 0 |  |
| r18 | PASS | 31 | 0 |  |
| r17 | PASS | 229 | 0 |  |
| r20 | PASS | 42 | 0 |  |
| r21 | PASS | 32 | 0 |  |
| r22 | PASS | 53 | 0 |  |
| r24 | PASS | 9 | 0 |  |
| r26 | PASS | 35 | 0 |  |
| r27 | KNOWN FAIL | 6 | 2 | FAIL privacy-policy.html shows it, with the new date :: ["mailto:support@tejsoftware.com","mailto:support@tejsoftware.com"] |
| r19 | PASS | 244 | 0 |  |
| r28 | PASS | 17 | 0 |  |
| r29 | PASS | 50 | 0 |  |
| r31 | PASS | 18 | 0 |  |
| r30 | PASS | 30 | 0 |  |
| r23 | PASS | 44 | 0 |  |
| r33 | PASS | 13 | 0 |  |
| r32 | PASS | 15 | 0 |  |
| r34 | PASS | 6 | 0 |  |
| r35 | PASS | 9 | 0 |  |
| r37 | PASS | 26 | 0 |  |
| r36 | PASS | 16 | 0 |  |
| r38 | PASS | 15 | 0 |  |
| r39 | PASS | 27 | 0 |  |
| r41 | PASS | 96 | 0 |  |
| r40 | PASS | 22 | 0 |  |
| r45 | PASS | 11 | 0 |  |
| r42 | PASS | 22 | 0 |  |
| r49 hi | PASS | 19 | 0 |  |
| r49 en | PASS | 16 | 0 |  |
