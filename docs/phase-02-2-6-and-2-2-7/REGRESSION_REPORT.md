# Do the older parts still work

A product by REJOTEJ SOFTWARE. Version 1.1.11, not live, not merged.

Written by `tools/test-report.js` from `lekha-tests/results/phase-02-2-6`; nothing here is typed by hand. `node tools/test-report.js --check` compares the numbers again.

- App build tested (SHA-256 of index.html): `ff60251f7bcf66d8fbdf358bca3569d477ba164025ffba4d8c95cd98e91725f8`
- Commit of the tests: `f08d1b8`, `2af1ca8`
- Started 2026-12-31T01:44:46.440Z, Node v26.13.0, Google Chrome, version 159.0.8154.113
- All people, shops, payments and papers in the tests are invented. Tests with several "computers" are simulated on one computer.

**Runs 183: PASS 183, FAIL 0, KNOWN FAIL 0, NOT TESTED 0. Checks passed 4408. Older runs 171: PASS 171. New different checks 356.**

| Group | Runs | PASS | FAIL | KNOWN FAIL | NOT TESTED | Checks passed |
|---|---|---|---|---|---|---|
| A: keyboard (phase 01) | 48 | 48 | 0 | 0 | 0 | 862 |
| B: 123 values beside app 1.1.10 | 1 | 1 | 0 | 0 | 0 | 2 |
| C: accounting (phase 02) | 16 | 16 | 0 | 0 | 0 | 202 |
| D: golden company, and going back | 2 | 2 | 0 | 0 | 0 | 22 |
| E: phases 02.1, 02.2 and 2.2.1 to 2.2.7 | 73 | 73 | 0 | 0 | 0 | 1048 |
| F: files older than these | 43 | 43 | 0 | 0 | 0 | 2272 |

## Run again

The first result is kept and shown. Same app build.

| Run | In the whole run | Again, alone |
|---|---|---|
| r95 a | PASS 9 | PASS 9 |
| r95 b | PASS 7 | PASS 7 |
| r95 c | PASS 5 | PASS 5 |
| r95 d | FAIL 3, 1 failed | PASS 4 |

## Every run

| Run | Result | Checks | Seconds |
|---|---|---|---|
| r51 | PASS | 51 | 28 |
| r52 a | PASS | 25 | 30 |
| r53 | PASS | 33 | 19 |
| r52 b | PASS | 24 | 27 |
| r54 a | PASS | 54 | 28 |
| r54 b | PASS | 12 | 24 |
| r55 | PASS | 30 | 22 |
| r56 b | PASS | 11 | 20 |
| r56 a | PASS | 11 | 47 |
| r57 0 | PASS | 68 | 26 |
| r57 1 | PASS | 65 | 25 |
| r57 2 | PASS | 65 | 23 |
| r58 | PASS | 29 | 32 |
| r57 3 | PASS | 21 | 61 |
| r60 trf | PASS | 2 | 11 |
| r59 | PASS | 18 | 28 |
| r60 sadj | PASS | 2 | 13 |
| r60 pcount | PASS | 2 | 12 |
| r60 bom | PASS | 3 | 13 |
| r60 sal | PASS | 3 | 14 |
| r60 chq | PASS | 2 | 11 |
| r60 ccb | PASS | 2 | 12 |
| r60 tds | PASS | 2 | 17 |
| r60 acc | PASS | 4 | 13 |
| r60 fx | PASS | 2 | 13 |
| r60 cash | PASS | 2 | 11 |
| r60 pos | PASS | 2 | 12 |
| r60 recur | PASS | 2 | 10 |
| r61 a | PASS | 6 | 14 |
| r61 b | PASS | 12 | 18 |
| r61 c | PASS | 15 | 20 |
| r62 b | PASS | 17 | 23 |
| r62 a | PASS | 40 | 72 |
| r63 b | PASS | 27 | 32 |
| r63 a | PASS | 25 | 77 |
| r63 c | PASS | 23 | 20 |
| r64 a | PASS | 10 | 29 |
| r64 c | PASS | 7 | 25 |
| r64 b | PASS | 13 | 42 |
| r65 a | PASS | 7 | 37 |
| r65 b | PASS | 3 | 35 |
| r65 d | PASS | 11 | 34 |
| r65 e | PASS | 14 | 23 |
| r65 c | PASS | 5 | 67 |
| r66 | PASS | 12 | 24 |
| r67 | PASS | 23 | 25 |
| r68 a | PASS | 23 | 27 |
| r68 b | PASS | 22 | 96 |
| cmp50 | PASS | 2 | 10 |
| r70 1/2 | PASS | 20 | 14 |
| r70 2/2 | PASS | 20 | 14 |
| r71 1/2 | PASS | 14 | 11 |
| r71 2/2 | PASS | 13 | 11 |
| r72 1/3 | PASS | 11 | 13 |
| r72 2/3 | PASS | 11 | 13 |
| r72 3/3 | PASS | 11 | 13 |
| r73 1/2 | PASS | 18 | 16 |
| r73 2/2 | PASS | 16 | 13 |
| r74 1/4 | PASS | 7 | 41 |
| r74 2/4 | PASS | 6 | 40 |
| r74 4/4 | PASS | 6 | 23 |
| r74 3/4 | PASS | 5 | 37 |
| r76 a | PASS | 28 | 21 |
| r76 b | PASS | 12 | 32 |
| r76 c | PASS | 4 | 37 |
| r75 | PASS | 17 | 12 |
| r77 there and back | PASS | 5 | 50 |
| r78 2/3 | PASS | 8 | 14 |
| r78 1/3 | PASS | 8 | 16 |
| r78 3/3 | PASS | 7 | 12 |
| r80 1/3 | PASS | 4 | 10 |
| r80 3/3 | PASS | 3 | 11 |
| r80 2/3 | PASS | 4 | 11 |
| r81 1/2 | PASS | 4 | 11 |
| r81 2/2 | PASS | 4 | 12 |
| r82 | PASS | 7 | 11 |
| r83 1/3 | PASS | 4 | 11 |
| r83 2/3 | PASS | 4 | 11 |
| r83 3/3 | PASS | 3 | 10 |
| r84 1/2 | PASS | 4 | 11 |
| r84 2/2 | PASS | 4 | 12 |
| r85 1/2 | PASS | 4 | 10 |
| r85 2/2 | PASS | 4 | 11 |
| r86 | PASS | 5 | 12 |
| r87 2/3 | PASS | 3 | 14 |
| r87 1/3 | PASS | 5 | 34 |
| r87 3/3 | PASS | 2 | 16 |
| r88 a | PASS | 9 | 21 |
| r88 b | PASS | 4 | 17 |
| r90 | PASS | 3 | 11 |
| r91 1/2 | PASS | 28 | 13 |
| r92 1/3 | PASS | 6 | 12 |
| r91 2/2 | PASS | 12 | 19 |
| r92 2/3 | PASS | 6 | 14 |
| r92 3/3 | PASS | 5 | 12 |
| r93 1/3 | PASS | 5 | 12 |
| r93 2/3 | PASS | 4 | 11 |
| r94 | PASS | 40 | 7 |
| r93 3/3 | PASS | 4 | 11 |
| r95 a | PASS | 9 | 23 |
| r95 b | PASS | 7 | 29 |
| r95 c | PASS | 5 | 26 |
| r96 1/4 | PASS | 10 | 18 |
| r96 2/4 | PASS | 9 | 10 |
| r96 3/4 | PASS | 9 | 12 |
| r95 d | PASS | 4 | 60 |
| r97 | PASS | 8 | 1 |
| r96 4/4 | PASS | 9 | 14 |
| r98 | PASS | 5 | 12 |
| r99 a | PASS | 23 | 1 |
| r99 b | PASS | 13 | 1 |
| r99 c | PASS | 12 | 4 |
| r100 a | PASS | 12 | 11 |
| r100 b | PASS | 10 | 14 |
| r101 b | PASS | 7 | 15 |
| r101 c | PASS | 5 | 7 |
| r101 a | PASS | 6 | 33 |
| r103 | PASS | 36 | 7 |
| r102 | PASS | 50 | 11 |
| r104 | PASS | 33 | 6 |
| r106 | PASS | 31 | 29 |
| r105 | PASS | 34 | 46 |
| r108 | PASS | 28 | 6 |
| r107 | PASS | 37 | 23 |
| r109 | PASS | 10 | 13 |
| r110 | PASS | 70 | 11 |
| r112 | PASS | 33 | 9 |
| r111 | PASS | 42 | 15 |
| r113 | PASS | 63 | 10 |
| r115 | PASS | 25 | 17 |
| r114 | PASS | 53 | 26 |
| r117 | PASS | 7 | 5 |
| r116 | PASS | 32 | 17 |
| r119 a | PASS | 11 | 24 |
| r118 | PASS | 14 | 57 |
| r119 b | PASS | 11 | 25 |
| r119 c | PASS | 12 | 29 |
| r79 there and back | PASS | 12 | 61 |
| r89 app of phase 02 | PASS | 12 | 39 |
| r89 app 1.1.10 | PASS | 12 | 101 |
| run | PASS | 266 | 56 |
| r2 | PASS | 96 | 49 |
| r2-extra | PASS | 6 | 13 |
| r3 | PASS | 118 | 28 |
| r5 | PASS | 40 | 23 |
| r6 | PASS | 44 | 54 |
| r8 | PASS | 22 | 37 |
| r4 | PASS | 105 | 143 |
| r9 | PASS | 24 | 38 |
| r10 | PASS | 11 | 49 |
| r12 | PASS | 23 | 40 |
| r14 | PASS | 75 | 43 |
| r15 | PASS | 90 | 31 |
| r11 | PASS | 66 | 156 |
| r16 | PASS | 77 | 36 |
| r18 | PASS | 31 | 20 |
| r17 | PASS | 255 | 71 |
| r20 | PASS | 42 | 36 |
| r21 | PASS | 32 | 21 |
| r22 | PASS | 53 | 30 |
| r19 | PASS | 270 | 177 |
| r24 | PASS | 11 | 45 |
| r26 | PASS | 35 | 35 |
| r27 | PASS | 8 | 16 |
| r28 | PASS | 17 | 25 |
| r29 | PASS | 50 | 40 |
| r30 | PASS | 30 | 47 |
| r31 | PASS | 18 | 21 |
| r23 | PASS | 44 | 297 |
| r32 | PASS | 15 | 22 |
| r34 | PASS | 6 | 15 |
| r33 | PASS | 13 | 17 |
| r35 | PASS | 9 | 17 |
| r36 | PASS | 16 | 27 |
| r37 | PASS | 26 | 25 |
| r38 | PASS | 15 | 17 |
| r39 | PASS | 27 | 24 |
| r41 | PASS | 96 | 15 |
| r40 | PASS | 22 | 43 |
| r45 | PASS | 11 | 44 |
| r42 | PASS | 22 | 56 |
| r49 hi | PASS | 19 | 7 |
| r49 en | PASS | 16 | 7 |
