# Do the older parts still work

A product by REJOTEJ SOFTWARE. Version 1.1.11, not live, not merged.

Written by `tools/test-report.js` from `lekha-tests/results/commercial`; nothing here is typed by hand. `node tools/test-report.js --check` compares the numbers again.

- App build tested (SHA-256 of index.html): `04754745f7caee93acf09013442614798399813d1a283595f21b5860196d9e97`
- Commit of the tests: `9734d04`, `1e4f708`
- Started 2026-12-30T13:15:27.307Z, Node v26.13.0, Google Chrome, version 159.0.8154.113
- All people, shops, payments and papers in the tests are invented. Tests with several "computers" are simulated on one computer.

**Runs 171: PASS 171, FAIL 0, KNOWN FAIL 0, NOT TESTED 0. Checks passed 4015. Older runs 155: PASS 155. New different checks 338.**

| Group | Runs | PASS | FAIL | KNOWN FAIL | NOT TESTED | Checks passed |
|---|---|---|---|---|---|---|
| A: keyboard (phase 01) | 48 | 48 | 0 | 0 | 0 | 859 |
| B: 123 values beside app 1.1.10 | 1 | 1 | 0 | 0 | 0 | 2 |
| C: accounting (phase 02) | 16 | 16 | 0 | 0 | 0 | 202 |
| D: golden company, and going back | 2 | 2 | 0 | 0 | 0 | 22 |
| E: phases 02.1, 02.2 and 2.2.1 to 2.2.5 | 61 | 61 | 0 | 0 | 0 | 674 |
| F: files older than these | 43 | 43 | 0 | 0 | 0 | 2256 |

## Run again

The first result is kept and shown. Same app build.

| Run | In the whole run | Again, alone |
|---|---|---|
| r56 b | PASS 11 | PASS 11 |
| r56 a | PASS 11 | PASS 11 |
| r88 a | PASS 9 | PASS 9 |
| r88 b | PASS 4 | PASS 4 |
| r92 1/3 | PASS 6 | PASS 6 |
| r92 2/3 | PASS 5 | PASS 5 |
| r92 3/3 | PASS 5 | PASS 5 |
| r2 | PASS 96 | PASS 96 |
| r24 | FAIL 0, 1 failed | PASS 11 |
| r23 | PASS 44 | PASS 44 |

## Every run

| Run | Result | Checks | Seconds |
|---|---|---|---|
| r51 | PASS | 51 | 34 |
| r52 a | PASS | 25 | 47 |
| r52 b | PASS | 24 | 36 |
| r53 | PASS | 33 | 25 |
| r54 b | PASS | 12 | 34 |
| r54 a | PASS | 54 | 38 |
| r55 | PASS | 30 | 28 |
| r56 b | PASS | 11 | 21 |
| r57 0 | PASS | 65 | 32 |
| r56 a | PASS | 11 | 42 |
| r57 2 | PASS | 65 | 33 |
| r57 1 | PASS | 65 | 38 |
| r58 | PASS | 29 | 36 |
| r59 | PASS | 18 | 46 |
| r60 trf | PASS | 2 | 16 |
| r57 3 | PASS | 21 | 116 |
| r60 sadj | PASS | 2 | 27 |
| r60 pcount | PASS | 2 | 33 |
| r60 bom | PASS | 3 | 47 |
| r60 sal | PASS | 3 | 40 |
| r60 chq | PASS | 2 | 20 |
| r60 tds | PASS | 2 | 16 |
| r60 ccb | PASS | 2 | 17 |
| r60 acc | PASS | 4 | 16 |
| r60 fx | PASS | 2 | 14 |
| r60 cash | PASS | 2 | 12 |
| r60 pos | PASS | 2 | 15 |
| r60 recur | PASS | 2 | 14 |
| r61 a | PASS | 6 | 18 |
| r61 b | PASS | 12 | 32 |
| r61 c | PASS | 15 | 31 |
| r62 b | PASS | 17 | 21 |
| r62 a | PASS | 40 | 77 |
| r63 b | PASS | 27 | 37 |
| r63 a | PASS | 25 | 90 |
| r63 c | PASS | 23 | 30 |
| r64 a | PASS | 10 | 38 |
| r64 c | PASS | 7 | 29 |
| r64 b | PASS | 13 | 53 |
| r65 a | PASS | 7 | 44 |
| r65 b | PASS | 3 | 41 |
| r65 d | PASS | 11 | 36 |
| r65 e | PASS | 14 | 24 |
| r65 c | PASS | 5 | 77 |
| r66 | PASS | 12 | 24 |
| r67 | PASS | 23 | 24 |
| r68 a | PASS | 23 | 29 |
| r68 b | PASS | 22 | 99 |
| cmp50 | PASS | 2 | 11 |
| r70 1/2 | PASS | 20 | 14 |
| r70 2/2 | PASS | 20 | 14 |
| r71 1/2 | PASS | 14 | 12 |
| r71 2/2 | PASS | 13 | 12 |
| r72 1/3 | PASS | 11 | 13 |
| r72 2/3 | PASS | 11 | 14 |
| r72 3/3 | PASS | 11 | 14 |
| r73 2/2 | PASS | 16 | 13 |
| r73 1/2 | PASS | 18 | 19 |
| r74 1/4 | PASS | 7 | 44 |
| r74 2/4 | PASS | 6 | 43 |
| r74 4/4 | PASS | 6 | 25 |
| r74 3/4 | PASS | 5 | 38 |
| r76 a | PASS | 28 | 21 |
| r76 b | PASS | 12 | 34 |
| r76 c | PASS | 4 | 39 |
| r75 | PASS | 17 | 12 |
| r77 there and back | PASS | 5 | 52 |
| r78 2/3 | PASS | 8 | 15 |
| r78 1/3 | PASS | 8 | 18 |
| r78 3/3 | PASS | 7 | 14 |
| r80 1/3 | PASS | 4 | 14 |
| r80 2/3 | PASS | 4 | 12 |
| r80 3/3 | PASS | 3 | 12 |
| r81 1/2 | PASS | 4 | 13 |
| r81 2/2 | PASS | 4 | 14 |
| r82 | PASS | 7 | 13 |
| r83 1/3 | PASS | 4 | 13 |
| r83 2/3 | PASS | 4 | 13 |
| r83 3/3 | PASS | 3 | 12 |
| r84 1/2 | PASS | 4 | 13 |
| r84 2/2 | PASS | 4 | 14 |
| r85 1/2 | PASS | 4 | 13 |
| r85 2/2 | PASS | 4 | 13 |
| r86 | PASS | 5 | 14 |
| r87 2/3 | PASS | 3 | 17 |
| r87 1/3 | PASS | 5 | 38 |
| r87 3/3 | PASS | 2 | 20 |
| r88 a | PASS | 9 | 20 |
| r88 b | PASS | 4 | 17 |
| r90 | PASS | 3 | 13 |
| r91 1/2 | PASS | 28 | 17 |
| r92 1/3 | PASS | 6 | 11 |
| r91 2/2 | PASS | 12 | 32 |
| r92 2/3 | PASS | 5 | 11 |
| r92 3/3 | PASS | 5 | 11 |
| r93 1/3 | PASS | 5 | 14 |
| r93 2/3 | PASS | 4 | 12 |
| r93 3/3 | PASS | 4 | 13 |
| r94 | PASS | 40 | 13 |
| r95 a | PASS | 9 | 34 |
| r95 b | PASS | 7 | 43 |
| r95 c | PASS | 5 | 34 |
| r96 1/4 | PASS | 10 | 45 |
| r96 2/4 | PASS | 9 | 33 |
| r96 3/4 | PASS | 9 | 20 |
| r95 d | PASS | 4 | 127 |
| r97 | PASS | 8 | 3 |
| r96 4/4 | PASS | 9 | 21 |
| r99 a | PASS | 23 | 2 |
| r99 b | PASS | 13 | 2 |
| r98 | PASS | 5 | 14 |
| r99 c | PASS | 12 | 9 |
| r100 a | PASS | 12 | 12 |
| r100 b | PASS | 10 | 15 |
| r101 b | PASS | 7 | 31 |
| r101 c | PASS | 5 | 14 |
| r101 a | PASS | 6 | 57 |
| r103 | PASS | 36 | 11 |
| r102 | PASS | 50 | 19 |
| r104 | PASS | 33 | 12 |
| r106 | PASS | 31 | 34 |
| r105 | PASS | 34 | 72 |
| r107 | PASS | 37 | 34 |
| r108 | PASS | 28 | 7 |
| r109 | PASS | 10 | 16 |
| r89 app of phase 02 | PASS | 12 | 48 |
| r79 there and back | PASS | 12 | 69 |
| r89 app 1.1.10 | PASS | 12 | 109 |
| run | PASS | 266 | 72 |
| r2-extra | PASS | 6 | 13 |
| r2 | PASS | 96 | 49 |
| r3 | PASS | 118 | 29 |
| r5 | PASS | 40 | 24 |
| r6 | PASS | 44 | 57 |
| r8 | PASS | 22 | 38 |
| r4 | PASS | 105 | 150 |
| r9 | PASS | 24 | 39 |
| r10 | PASS | 11 | 82 |
| r12 | PASS | 23 | 48 |
| r14 | PASS | 75 | 44 |
| r11 | PASS | 66 | 167 |
| r15 | PASS | 90 | 32 |
| r16 | PASS | 77 | 36 |
| r18 | PASS | 31 | 21 |
| r17 | PASS | 247 | 70 |
| r20 | PASS | 42 | 37 |
| r21 | PASS | 32 | 23 |
| r22 | PASS | 53 | 33 |
| r19 | PASS | 262 | 220 |
| r24 | PASS | 11 | 45 |
| r26 | PASS | 35 | 36 |
| r27 | PASS | 8 | 16 |
| r28 | PASS | 17 | 26 |
| r29 | PASS | 50 | 41 |
| r30 | PASS | 30 | 48 |
| r31 | PASS | 18 | 21 |
| r23 | PASS | 44 | 298 |
| r32 | PASS | 15 | 23 |
| r33 | PASS | 13 | 19 |
| r34 | PASS | 6 | 16 |
| r35 | PASS | 9 | 17 |
| r36 | PASS | 16 | 28 |
| r37 | PASS | 26 | 26 |
| r38 | PASS | 15 | 18 |
| r39 | PASS | 27 | 26 |
| r41 | PASS | 96 | 16 |
| r40 | PASS | 22 | 44 |
| r45 | PASS | 11 | 44 |
| r42 | PASS | 22 | 58 |
| r49 hi | PASS | 19 | 8 |
| r49 en | PASS | 16 | 8 |
