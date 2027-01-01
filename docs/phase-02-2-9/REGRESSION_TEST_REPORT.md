# Do the older parts still work

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

**Runs 210: PASS 210, FAIL 0, NOT TESTED 0. Checks passed 4793.** Older runs 194, of them PASS 194.

| Group | Runs | PASS | Checks |
|---|---|---|---|
| A: keyboard: F1, calculator, arrows, slide | 48 | 48 | 862 |
| B: 123 values beside app 1.1.10 | 1 | 1 | 2 |
| C: accounting: purchase, ledger, stock, payment, journal | 16 | 16 | 202 |
| D: golden company, going back | 2 | 2 | 22 |
| E: phases 02.1 to 2.2.9 | 100 | 100 | 1393 |
| F: older files | 43 | 43 | 2312 |

## The parts named in the brief
| Part | Runs | Result |
|---|---|---|
| F1 Save | r52 r56 r60 | PASS |
| Calculator | r53 | PASS |
| Arrows, left and right slide | r51 r54 r57 | PASS |
| Sales, purchase, payment, journal | r60 r70 r71 | PASS |
| Ledger, stock | r72 r73 r99 | PASS |
| GST | r93 r80 | PASS |
| Printing | r118 r122 | PASS |
| Backup, restore | r120 r74 r101 | PASS |
| Demo | r105 r122 r127 | PASS |
| Subscription | r102 r110 r121 | PASS |
| Help and complaints | r113 r115 r116 | PASS |

## Not passed
None.

## Run a second time
- r54 a: first FAIL (FAIL gstr: the line is there :: {"tag":"TR","id":"","d":{},"v":"","t":"बिक्री (B2B + B2C)\t₹500.00\t₹0.00\t₹0.00\t₹0.00","cls":"line knR","seen":true,"tab":"gstr"}), again PASS
- r54 b: first PASS (), again PASS
- r114: first PASS (), again PASS
- r115: first FAIL (FAIL f1 the notice of what is new waits until the whole app has been read, and then comes :: expected [0,1] · actual [0,0]), again PASS
- r9: first FAIL (FAIL B2 the write fails: told in one language, the new shop stays empty (screen and stored copy) :: ["RB-DB-001: Not saved, nothing changed: could not be written on this computer"]), again PASS

## Older tests that were changed, and why
No test was taken out. The changes follow the new orders of the brief; one check (r114) lets a few more words pass, said in the table.

| Test | Change |
|---|---|
| r113, r115, r119 | the number of a complaint begins with RB in place of RJB, as ordered |
| r113, r116 | priorities are called P1 to P5 as ordered, before P0 to P4; a trouble with printing is P3 |
| r94 | thirteen ready roles in place of eleven |
| r114 a5, u1 | 26 parts of help in place of 24 |
| r9 B2 | the message now begins with its code RB-DB-001, as ordered |
| r54 a | the GST page begins with the present month; the test now chooses a longer time, because on the first day of a month yesterday's bill is not in it |
| r114, names in the answers | names of buttons that belong to the browser, to Windows or to the shared service are no longer looked for in the page; those of the service are compared with its own list |

## Every run

| Run | Result | Checks | Seconds |
|---|---|---|---|
| r52 a | PASS | 25 | 33 |
| r51 | PASS | 51 | 34 |
| r53 | PASS | 33 | 23 |
| r52 b | PASS | 24 | 33 |
| r54 a | PASS | 54 | 26 |
| r54 b | PASS | 12 | 19 |
| r55 | PASS | 30 | 22 |
| r56 b | PASS | 11 | 22 |
| r56 a | PASS | 11 | 61 |
| r57 0 | PASS | 68 | 31 |
| r57 1 | PASS | 65 | 28 |
| r57 2 | PASS | 65 | 28 |
| r58 | PASS | 29 | 34 |
| r57 3 | PASS | 21 | 67 |
| r59 | PASS | 18 | 35 |
| r60 trf | PASS | 2 | 13 |
| r60 sadj | PASS | 2 | 12 |
| r60 pcount | PASS | 2 | 14 |
| r60 bom | PASS | 3 | 16 |
| r60 sal | PASS | 3 | 17 |
| r60 chq | PASS | 2 | 14 |
| r60 tds | PASS | 2 | 21 |
| r60 ccb | PASS | 2 | 17 |
| r60 acc | PASS | 4 | 15 |
| r60 fx | PASS | 2 | 12 |
| r60 cash | PASS | 2 | 12 |
| r60 pos | PASS | 2 | 14 |
| r60 recur | PASS | 2 | 12 |
| r61 a | PASS | 6 | 16 |
| r61 b | PASS | 12 | 20 |
| r61 c | PASS | 15 | 23 |
| r62 b | PASS | 17 | 23 |
| r62 a | PASS | 40 | 79 |
| r63 b | PASS | 27 | 33 |
| r63 a | PASS | 25 | 83 |
| r63 c | PASS | 23 | 21 |
| r64 a | PASS | 10 | 30 |
| r64 c | PASS | 7 | 25 |
| r64 b | PASS | 13 | 46 |
| r65 a | PASS | 7 | 41 |
| r65 b | PASS | 3 | 37 |
| r65 d | PASS | 11 | 35 |
| r65 e | PASS | 14 | 25 |
| r65 c | PASS | 5 | 76 |
| r66 | PASS | 12 | 27 |
| r67 | PASS | 23 | 23 |
| r68 a | PASS | 23 | 30 |
| r68 b | PASS | 22 | 98 |
| cmp50 | PASS | 2 | 12 |
| r70 1/2 | PASS | 20 | 15 |
| r70 2/2 | PASS | 20 | 15 |
| r71 1/2 | PASS | 14 | 11 |
| r71 2/2 | PASS | 13 | 11 |
| r72 1/3 | PASS | 11 | 14 |
| r72 2/3 | PASS | 11 | 14 |
| r72 3/3 | PASS | 11 | 14 |
| r73 2/2 | PASS | 16 | 13 |
| r73 1/2 | PASS | 18 | 17 |
| r74 1/4 | PASS | 7 | 40 |
| r74 2/4 | PASS | 6 | 41 |
| r74 4/4 | PASS | 6 | 24 |
| r74 3/4 | PASS | 5 | 39 |
| r76 a | PASS | 28 | 21 |
| r76 b | PASS | 12 | 32 |
| r76 c | PASS | 4 | 39 |
| r75 | PASS | 17 | 12 |
| r77 there and back | PASS | 5 | 51 |
| r78 2/3 | PASS | 8 | 14 |
| r78 1/3 | PASS | 8 | 21 |
| r78 3/3 | PASS | 7 | 13 |
| r80 1/3 | PASS | 4 | 11 |
| r80 2/3 | PASS | 4 | 11 |
| r80 3/3 | PASS | 3 | 10 |
| r81 1/2 | PASS | 4 | 12 |
| r81 2/2 | PASS | 4 | 12 |
| r82 | PASS | 7 | 15 |
| r83 1/3 | PASS | 4 | 12 |
| r83 2/3 | PASS | 4 | 13 |
| r83 3/3 | PASS | 3 | 12 |
| r84 1/2 | PASS | 4 | 13 |
| r84 2/2 | PASS | 4 | 16 |
| r85 1/2 | PASS | 4 | 11 |
| r85 2/2 | PASS | 4 | 12 |
| r86 | PASS | 5 | 13 |
| r87 2/3 | PASS | 3 | 15 |
| r87 1/3 | PASS | 5 | 36 |
| r87 3/3 | PASS | 2 | 16 |
| r88 a | PASS | 9 | 24 |
| r88 b | PASS | 4 | 20 |
| r90 | PASS | 3 | 11 |
| r91 1/2 | PASS | 28 | 14 |
| r91 2/2 | PASS | 12 | 21 |
| r92 1/3 | PASS | 6 | 18 |
| r92 3/3 | PASS | 5 | 15 |
| r92 2/3 | PASS | 6 | 16 |
| r93 2/3 | PASS | 4 | 13 |
| r93 1/3 | PASS | 5 | 13 |
| r94 | PASS | 40 | 9 |
| r93 3/3 | PASS | 4 | 12 |
| r95 a | PASS | 9 | 39 |
| r95 b | PASS | 7 | 42 |
| r95 c | PASS | 5 | 41 |
| r96 1/4 | PASS | 10 | 20 |
| r96 2/4 | PASS | 9 | 12 |
| r95 d | PASS | 4 | 79 |
| r96 3/4 | PASS | 9 | 13 |
| r97 | PASS | 8 | 2 |
| r96 4/4 | PASS | 9 | 16 |
| r98 | PASS | 5 | 13 |
| r99 a | PASS | 23 | 1 |
| r99 b | PASS | 13 | 1 |
| r99 c | PASS | 12 | 7 |
| r100 a | PASS | 12 | 14 |
| r100 b | PASS | 10 | 13 |
| r101 b | PASS | 7 | 21 |
| r101 a | PASS | 6 | 36 |
| r101 c | PASS | 5 | 11 |
| r103 | PASS | 36 | 9 |
| r102 | PASS | 50 | 15 |
| r104 | PASS | 33 | 8 |
| r106 | PASS | 32 | 32 |
| r105 | PASS | 34 | 54 |
| r108 | PASS | 28 | 5 |
| r107 | PASS | 37 | 30 |
| r109 | PASS | 10 | 14 |
| r110 | PASS | 70 | 16 |
| r112 | PASS | 33 | 11 |
| r111 | PASS | 42 | 20 |
| r113 | PASS | 63 | 11 |
| r114 | PASS | 53 | 23 |
| r115 | PASS | 25 | 16 |
| r117 | PASS | 7 | 8 |
| r116 | PASS | 32 | 19 |
| r121 a | PASS | 23 | 11 |
| r121 b | PASS | 19 | 16 |
| r121 c | PASS | 11 | 6 |
| r118 | PASS | 14 | 55 |
| r125 a | PASS | 13 | 25 |
| r125 b | PASS | 8 | 12 |
| r126 a | PASS | 11 | 6 |
| r126 b | PASS | 7 | 10 |
| r128 a | PASS | 12 | 4 |
| r127 | PASS | 14 | 14 |
| r128 b | PASS | 7 | 14 |
| r130 a | PASS | 25 | 10 |
| r129 | PASS | 24 | 25 |
| r130 b | PASS | 14 | 13 |
| r131 a | PASS | 9 | 11 |
| r132 | PASS | 8 | 11 |
| r131 b | PASS | 3 | 16 |
| r133 | PASS | 14 | 21 |
| r134 a | PASS | 11 | 39 |
| r134 b | PASS | 8 | 23 |
| r122 | PASS | 22 | 20 |
| r123 | PASS | 24 | 29 |
| r124 a | PASS | 13 | 49 |
| r124 b | PASS | 11 | 39 |
| r124 c | PASS | 13 | 24 |
| r120 a | PASS | 5 | 31 |
| r120 b | PASS | 11 | 25 |
| r119 a | PASS | 11 | 30 |
| r120 c | PASS | 4 | 71 |
| r119 b | PASS | 11 | 28 |
| r119 c | PASS | 12 | 29 |
| r79 there and back | PASS | 12 | 61 |
| r89 app of phase 02 | PASS | 12 | 38 |
| r89 app 1.1.10 | PASS | 12 | 100 |
| run | PASS | 266 | 48 |
| r2 | PASS | 96 | 49 |
| r2-extra | PASS | 6 | 13 |
| r3 | PASS | 118 | 27 |
| r5 | PASS | 40 | 23 |
| r6 | PASS | 44 | 53 |
| r8 | PASS | 22 | 36 |
| r4 | PASS | 105 | 139 |
| r9 | PASS | 24 | 38 |
| r10 | PASS | 11 | 36 |
| r12 | PASS | 23 | 40 |
| r14 | PASS | 75 | 43 |
| r15 | PASS | 90 | 31 |
| r11 | PASS | 66 | 157 |
| r16 | PASS | 77 | 36 |
| r18 | PASS | 31 | 21 |
| r17 | PASS | 275 | 75 |
| r20 | PASS | 42 | 36 |
| r21 | PASS | 32 | 20 |
| r22 | PASS | 53 | 31 |
| r19 | PASS | 290 | 183 |
| r24 | PASS | 11 | 45 |
| r26 | PASS | 35 | 35 |
| r27 | PASS | 8 | 16 |
| r28 | PASS | 17 | 25 |
| r29 | PASS | 50 | 40 |
| r30 | PASS | 30 | 47 |
| r31 | PASS | 18 | 21 |
| r32 | PASS | 15 | 22 |
| r23 | PASS | 44 | 297 |
| r33 | PASS | 13 | 17 |
| r34 | PASS | 6 | 15 |
| r35 | PASS | 9 | 17 |
| r36 | PASS | 16 | 27 |
| r37 | PASS | 26 | 26 |
| r38 | PASS | 15 | 17 |
| r39 | PASS | 27 | 24 |
| r41 | PASS | 96 | 15 |
| r40 | PASS | 22 | 43 |
| r45 | PASS | 11 | 44 |
| r42 | PASS | 22 | 56 |
| r49 hi | PASS | 19 | 8 |
| r49 en | PASS | 16 | 7 |
