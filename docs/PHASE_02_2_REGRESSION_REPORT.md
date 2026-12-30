# Phase 02.2: do the older parts still work

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

| Group | Runs | PASS | FAIL | KNOWN FAIL | NOT TESTED | Checks passed |
|---|---|---|---|---|---|---|
| A: keyboard tests of phase 01 | 48 | 48 | 0 | 0 | 0 | 859 |
| B: 123 values beside app 1.1.10 | 1 | 1 | 0 | 0 | 0 | 2 |
| C: 100 accounting tests of phase 02 | 16 | 16 | 0 | 0 | 0 | 202 |
| D: golden company, and going back | 2 | 2 | 0 | 0 | 0 | 22 |
| E: phases 02.1 and 02.2 | 45 | 45 | 0 | 0 | 0 | 326 |
| F: files older than these | 43 | 43 | 0 | 0 | 0 | 2240 |
| **All** | 155 | 155 | 0 | 0 | 0 | 3651 |

Every file passed.

After the whole run only the first-time setup of `data-service/`, its test r97 and the waiting time in r24 changed. `index.html` stayed the same, so only these and the shared-work tests were run again on `18506d3`: r94 PASS, r95 a PASS, r95 c PASS, r95 b PASS, r97 PASS, r95 d PASS, r24 PASS.

| Older part (tasks 241 to 260) | Tests |
|---|---|
| F1, wrong entry not saved, arrows and Enter, lists, bar of shortcuts | r51 to r60 |
| Alt + =, Enter in the calculator puts the amount and does not save the bill | r53 r55 r61 |
| No sideways sliding of the bill | r58 r90 |
| Both languages | r49 r12 r19 |
| PDF: supplier, many suppliers in one file, HSN 4 and full | group F |
| Bills, backups, customers and suppliers of older books | r50 r62 r63 r74 r79 r87 |
| Without internet, installed app | r56 r64 r87 |
| Plan and licence | code not changed |

## Every file
| Test | Status | Checks |
|---|---|---|
| r52 b | PASS | 24 |
| r51 | PASS | 51 |
| r52 a | PASS | 25 |
| r53 | PASS | 33 |
| r54 b | PASS | 12 |
| r54 a | PASS | 54 |
| r55 | PASS | 30 |
| r56 b | PASS | 11 |
| r57 0 | PASS | 65 |
| r57 1 | PASS | 65 |
| r56 a | PASS | 11 |
| r57 2 | PASS | 65 |
| r59 | PASS | 18 |
| r58 | PASS | 29 |
| r60 trf | PASS | 2 |
| r60 sadj | PASS | 2 |
| r60 pcount | PASS | 2 |
| r60 bom | PASS | 3 |
| r60 sal | PASS | 3 |
| r57 3 | PASS | 21 |
| r60 chq | PASS | 2 |
| r60 tds | PASS | 2 |
| r60 ccb | PASS | 2 |
| r60 acc | PASS | 4 |
| r60 fx | PASS | 2 |
| r60 cash | PASS | 2 |
| r60 pos | PASS | 2 |
| r60 recur | PASS | 2 |
| r61 a | PASS | 6 |
| r61 b | PASS | 12 |
| r61 c | PASS | 15 |
| r62 b | PASS | 17 |
| r63 b | PASS | 27 |
| r62 a | PASS | 40 |
| r63 c | PASS | 23 |
| r63 a | PASS | 25 |
| r64 a | PASS | 10 |
| r64 b | PASS | 13 |
| r64 c | PASS | 7 |
| r65 a | PASS | 7 |
| r65 b | PASS | 3 |
| r65 e | PASS | 14 |
| r65 d | PASS | 11 |
| r65 c | PASS | 5 |
| r66 | PASS | 12 |
| r67 | PASS | 23 |
| cmp50 | PASS | 2 |
| r68 a | PASS | 23 |
| r70 1/2 | PASS | 20 |
| r70 2/2 | PASS | 20 |
| r71 1/2 | PASS | 14 |
| r71 2/2 | PASS | 13 |
| r72 1/3 | PASS | 11 |
| r72 2/3 | PASS | 11 |
| r72 3/3 | PASS | 11 |
| r73 1/2 | PASS | 18 |
| r73 2/2 | PASS | 16 |
| r68 b | PASS | 22 |
| r74 1/4 | PASS | 7 |
| r74 2/4 | PASS | 6 |
| r74 3/4 | PASS | 5 |
| r74 4/4 | PASS | 6 |
| r76 a | PASS | 28 |
| r75 | PASS | 17 |
| r76 b | PASS | 12 |
| r76 c | PASS | 4 |
| r78 1/3 | PASS | 8 |
| r78 2/3 | PASS | 8 |
| r78 3/3 | PASS | 7 |
| r80 1/3 | PASS | 4 |
| r80 2/3 | PASS | 4 |
| r77 there and back | PASS | 5 |
| r80 3/3 | PASS | 3 |
| r81 1/2 | PASS | 4 |
| r81 2/2 | PASS | 4 |
| r82 | PASS | 7 |
| r83 1/3 | PASS | 4 |
| r83 2/3 | PASS | 4 |
| r83 3/3 | PASS | 3 |
| r84 1/2 | PASS | 4 |
| r84 2/2 | PASS | 4 |
| r85 1/2 | PASS | 4 |
| r85 2/2 | PASS | 4 |
| r86 | PASS | 5 |
| r87 2/3 | PASS | 3 |
| r87 3/3 | PASS | 2 |
| r87 1/3 | PASS | 5 |
| r88 a | PASS | 9 |
| r88 b | PASS | 4 |
| r90 | PASS | 3 |
| r91 1/2 | PASS | 28 |
| r92 1/3 | PASS | 6 |
| r91 2/2 | PASS | 12 |
| r92 2/3 | PASS | 5 |
| r92 3/3 | PASS | 5 |
| r93 1/3 | PASS | 5 |
| r93 2/3 | PASS | 4 |
| r94 | PASS | 40 |
| r93 3/3 | PASS | 4 |
| r95 a | PASS | 9 |
| r95 c | PASS | 5 |
| r95 b | PASS | 7 |
| r96 2/4 | PASS | 9 |
| r96 1/4 | PASS | 10 |
| r96 3/4 | PASS | 9 |
| r97 | PASS | 7 |
| r96 4/4 | PASS | 9 |
| r98 | PASS | 5 |
| r95 d | PASS | 4 |
| r89 app of phase 02 | PASS | 12 |
| r79 there and back | PASS | 12 |
| run | PASS | 266 |
| r2-extra | PASS | 6 |
| r89 app 1.1.10 | PASS | 12 |
| r2 | PASS | 96 |
| r3 | PASS | 118 |
| r5 | PASS | 40 |
| r8 | PASS | 22 |
| r6 | PASS | 44 |
| r9 | PASS | 24 |
| r10 | PASS | 11 |
| r4 | PASS | 105 |
| r12 | PASS | 23 |
| r14 | PASS | 75 |
| r15 | PASS | 90 |
| r16 | PASS | 77 |
| r18 | PASS | 31 |
| r11 | PASS | 66 |
| r17 | PASS | 239 |
| r21 | PASS | 32 |
| r20 | PASS | 42 |
| r22 | PASS | 53 |
| r24 | PASS | 11 |
| r26 | PASS | 35 |
| r27 | PASS | 8 |
| r28 | PASS | 17 |
| r29 | PASS | 50 |
| r19 | PASS | 254 |
| r30 | PASS | 30 |
| r31 | PASS | 18 |
| r33 | PASS | 13 |
| r32 | PASS | 15 |
| r34 | PASS | 6 |
| r35 | PASS | 9 |
| r23 | PASS | 44 |
| r36 | PASS | 16 |
| r37 | PASS | 26 |
| r38 | PASS | 15 |
| r39 | PASS | 27 |
| r41 | PASS | 96 |
| r40 | PASS | 22 |
| r49 hi | PASS | 19 |
| r49 en | PASS | 16 |
| r45 | PASS | 11 |
| r42 | PASS | 22 |
