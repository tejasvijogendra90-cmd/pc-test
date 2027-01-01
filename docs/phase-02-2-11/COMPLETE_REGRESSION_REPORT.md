# Every test on one and the same version

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**Runs 274: PASS 261, FAIL 13, KNOWN FAIL 0, NOT TESTED 0. Checks passed 5491.**

| Group | Runs | PASS | Other | Checks |
|---|---|---|---|---|
| A | 48 | 48 | 0 | 867 |
| B | 1 | 1 | 0 | 2 |
| C | 16 | 16 | 0 | 202 |
| D | 2 | 2 | 0 | 22 |
| E | 117 | 110 | 7 | 1586 |
| F | 43 | 40 | 3 | 2260 |
| G | 47 | 44 | 3 | 552 |

## Not passed
- r83 1/3: FAIL. FAIL 24 type of a sale inside the state :: {"D":{"reg":"differs","un":"differs","sv":"differs","n":"differs","cg":"differs","bal":"differs","tb":"differs","bs":"differs","check":"differs"},"E":{"reg":"Auto: Local · registered (B2B)","un":"Auto: Local · no GSTIN (B2C)","sv":"tt_sl","n":2,"cg":18,"bal
- r83 2/3: FAIL. FAIL 25 type of a sale to another state :: {"D":{"auto":"differs","ig":"differs","told":"differs","saved":"differs","name":"differs","loc":"differs","edit":"differs","tb":"differs","bs":"differs","check":"differs"},"E":{"auto":"Auto: Interstate · no GSTIN (B2C)","ig":18,"told":true,"saved":1,"name":
- r83 3/3: FAIL. FAIL 27 rate without GST, and going from one meaning to the other :: {"D":{"x":"differs","i":"differs","back":"differs","shown":"differs","ex":"differs","taxBack":"differs","rc":"differs","tb":"differs","bs":"differs","check":"differs"},"E":{"x":118,"i":100,"back":118,"shown":"100/100/100","ex":100,
- r115: FAIL. FAIL f1 the notice of what is new waits until the whole app has been read, and then comes :: expected [0,1] · actual [0,0]
- r114: FAIL. FAIL a7 every button and box named in an article (in quotation marks) is really in the app :: expected [] · actual ["RCV-05 the seals were checked, all fit"]
- r125 b: FAIL. FAIL c7b the real books beside it are the same, store by store :: expected "[[[\"bepctest4\",\"{\\\"settings\\\":{\\\"name\\\":\\\"\\\",\\\"addr\\\":\\\"\\\",\\\"city\\\":\\\"\\\",\\\"phone\\\":\\\"\\\",\\\"gstin\\\":\\\"\\\",\\\"upi\\\":\\\"\\\",\\\"gst\\\":0,\\\"next\\\":1,\\\"lang\\\":\\\"en\\\",
- r124 b: FAIL. FAIL t1 help centre: 15 sizes :: expected [] · actual ["1024x768 100%: [\"covered: 📘 Full guide, videos and po by #modal ← Back ✕ 📁 Where should thi\"]","1024x768 125%: [\"covered: 📘 Full guide, videos and po by #modal ← Back ✕ 📁 Where should thi\"]","1024x768 150%: [\"covered: 📘 Full guide, vi
- run: FAIL. FAIL H5 no forbidden words in the guides :: ["Free"]
- r10: FAIL. FAIL trial balance on 2027-01-01 same as the old way (139 ms now, 1164 ms before)
- r19: FAIL. FAIL hi read how add2 ran to the end :: stopped after 20 s     at <anonymous>:1:396 /     at async <anonymous>:1:55 /     at async <anonymous>:1:1 / FAIL hi read how add1 ran to the end :: stopped after 20 s     at <anonymous>:1:395 /     at async <anonymous>:1:55 /     at async <anonymous>:1:1 / FA
- r146 3/16: FAIL. FAIL timeout
- r146 13/16: FAIL. FAIL ui every control of 4 screens (124 controls) does something and nothing breaks :: expected [] · actual [["cust","शेयर करें","NOTHING HAPPENS"]]
- r146 11/16: FAIL. FAIL timeout

## Run a second time
None.

## Every run

| Run | Group | Result | Checks | Seconds |
|---|---|---|---|---|
| cmp50 | B | PASS | 2 | 11 |
| r2 | F | PASS | 96 | 56 |
| r2-extra | F | PASS | 6 | 13 |
| r3 | F | PASS | 118 | 30 |
| r4 | F | PASS | 105 | 144 |
| r5 | F | PASS | 40 | 24 |
| r6 | F | PASS | 44 | 55 |
| r8 | F | PASS | 22 | 36 |
| r9 | F | PASS | 24 | 38 |
| r10 | F | FAIL | 10 | 40 |
| r11 | F | PASS | 66 | 163 |
| r12 | F | PASS | 23 | 46 |
| r14 | F | PASS | 75 | 45 |
| r15 | F | PASS | 90 | 31 |
| r16 | F | PASS | 77 | 36 |
| r17 | F | PASS | 293 | 80 |
| r18 | F | PASS | 31 | 21 |
| r19 | F | FAIL | 222 | 540 |
| r20 | F | PASS | 42 | 36 |
| r21 | F | PASS | 32 | 28 |
| r22 | F | PASS | 53 | 35 |
| r23 | F | PASS | 44 | 359 |
| r24 | F | PASS | 11 | 56 |
| r26 | F | PASS | 35 | 50 |
| r27 | F | PASS | 8 | 32 |
| r28 | F | PASS | 17 | 33 |
| r29 | F | PASS | 50 | 49 |
| r30 | F | PASS | 30 | 63 |
| r31 | F | PASS | 18 | 26 |
| r32 | F | PASS | 15 | 31 |
| r33 | F | PASS | 13 | 25 |
| r34 | F | PASS | 6 | 22 |
| r35 | F | PASS | 9 | 20 |
| r36 | F | PASS | 16 | 30 |
| r37 | F | PASS | 26 | 28 |
| r38 | F | PASS | 15 | 19 |
| r39 | F | PASS | 27 | 30 |
| r40 | F | PASS | 22 | 46 |
| r41 | F | PASS | 96 | 24 |
| r42 | F | PASS | 22 | 60 |
| r45 | F | PASS | 11 | 45 |
| r49 en | F | PASS | 16 | 11 |
| r49 hi | F | PASS | 19 | 10 |
| r51 | A | PASS | 51 | 29 |
| r52 a | A | PASS | 25 | 30 |
| r52 b | A | PASS | 24 | 25 |
| r53 | A | PASS | 33 | 19 |
| r54 a | A | PASS | 54 | 26 |
| r54 b | A | PASS | 12 | 19 |
| r55 | A | PASS | 30 | 19 |
| r56 a | A | PASS | 11 | 40 |
| r56 b | A | PASS | 11 | 20 |
| r57 0 | A | PASS | 68 | 25 |
| r57 1 | A | PASS | 68 | 27 |
| r57 2 | A | PASS | 65 | 21 |
| r57 3 | A | PASS | 21 | 54 |
| r58 | A | PASS | 29 | 30 |
| r59 | A | PASS | 20 | 30 |
| r60 acc | A | PASS | 4 | 12 |
| r60 bom | A | PASS | 3 | 12 |
| r60 cash | A | PASS | 2 | 11 |
| r60 ccb | A | PASS | 2 | 11 |
| r60 chq | A | PASS | 2 | 11 |
| r60 fx | A | PASS | 2 | 11 |
| r60 pcount | A | PASS | 2 | 11 |
| r60 pos | A | PASS | 2 | 11 |
| r60 recur | A | PASS | 2 | 10 |
| r60 sadj | A | PASS | 2 | 11 |
| r60 sal | A | PASS | 3 | 12 |
| r60 tds | A | PASS | 2 | 11 |
| r60 trf | A | PASS | 2 | 11 |
| r61 a | A | PASS | 6 | 14 |
| r61 b | A | PASS | 12 | 18 |
| r61 c | A | PASS | 15 | 20 |
| r62 a | A | PASS | 40 | 71 |
| r62 b | A | PASS | 17 | 19 |
| r63 a | A | PASS | 25 | 77 |
| r63 b | A | PASS | 27 | 30 |
| r63 c | A | PASS | 23 | 18 |
| r64 a | A | PASS | 10 | 27 |
| r64 b | A | PASS | 13 | 40 |
| r64 c | A | PASS | 7 | 26 |
| r65 a | A | PASS | 7 | 37 |
| r65 b | A | PASS | 3 | 32 |
| r65 c | A | PASS | 5 | 60 |
| r65 d | A | PASS | 11 | 33 |
| r65 e | A | PASS | 14 | 24 |
| r66 | A | PASS | 12 | 25 |
| r67 | A | PASS | 23 | 24 |
| r68 a | A | PASS | 23 | 28 |
| r68 b | A | PASS | 22 | 96 |
| r70 1/2 | C | PASS | 20 | 14 |
| r70 2/2 | C | PASS | 20 | 14 |
| r71 1/2 | C | PASS | 14 | 12 |
| r71 2/2 | C | PASS | 13 | 12 |
| r72 1/3 | C | PASS | 11 | 13 |
| r72 2/3 | C | PASS | 11 | 14 |
| r72 3/3 | C | PASS | 11 | 14 |
| r73 1/2 | C | PASS | 18 | 16 |
| r73 2/2 | C | PASS | 16 | 13 |
| r74 1/4 | C | PASS | 7 | 42 |
| r74 2/4 | C | PASS | 6 | 39 |
| r74 3/4 | C | PASS | 5 | 35 |
| r74 4/4 | C | PASS | 6 | 24 |
| r75 | D | PASS | 17 | 12 |
| r76 a | C | PASS | 28 | 19 |
| r76 b | C | PASS | 12 | 30 |
| r76 c | C | PASS | 4 | 37 |
| r77 there and back | D | PASS | 5 | 51 |
| r78 1/3 | E | PASS | 8 | 15 |
| r78 2/3 | E | PASS | 8 | 14 |
| r78 3/3 | E | PASS | 7 | 12 |
| r79 there and back | E | PASS | 12 | 60 |
| r80 1/3 | E | PASS | 4 | 10 |
| r80 2/3 | E | PASS | 4 | 10 |
| r80 3/3 | E | PASS | 3 | 10 |
| r81 1/2 | E | PASS | 4 | 11 |
| r81 2/2 | E | PASS | 4 | 12 |
| r82 | E | PASS | 7 | 11 |
| r83 1/3 | E | FAIL | 2 | 10 |
| r83 2/3 | E | FAIL | 2 | 10 |
| r83 3/3 | E | FAIL | 2 | 10 |
| r84 1/2 | E | PASS | 4 | 12 |
| r84 2/2 | E | PASS | 4 | 11 |
| r85 1/2 | E | PASS | 4 | 10 |
| r85 2/2 | E | PASS | 4 | 10 |
| r86 | E | PASS | 5 | 12 |
| r87 1/3 | E | PASS | 5 | 34 |
| r87 2/3 | E | PASS | 3 | 14 |
| r87 3/3 | E | PASS | 2 | 15 |
| r88 a | E | PASS | 9 | 19 |
| r88 b | E | PASS | 4 | 16 |
| r89 app 1.1.10 | E | PASS | 12 | 104 |
| r89 app of phase 02 | E | PASS | 12 | 39 |
| r90 | E | PASS | 3 | 10 |
| r91 1/2 | E | PASS | 28 | 12 |
| r91 2/2 | E | PASS | 12 | 17 |
| r92 1/3 | E | PASS | 6 | 11 |
| r92 2/3 | E | PASS | 6 | 16 |
| r92 3/3 | E | PASS | 5 | 11 |
| r93 1/3 | E | PASS | 5 | 12 |
| r93 2/3 | E | PASS | 4 | 11 |
| r93 3/3 | E | PASS | 4 | 12 |
| r94 | E | PASS | 40 | 7 |
| r95 a | E | PASS | 9 | 24 |
| r95 b | E | PASS | 7 | 35 |
| r95 c | E | PASS | 5 | 31 |
| r95 d | E | PASS | 4 | 72 |
| r96 1/4 | E | PASS | 10 | 17 |
| r96 2/4 | E | PASS | 9 | 10 |
| r96 3/4 | E | PASS | 9 | 13 |
| r96 4/4 | E | PASS | 9 | 14 |
| r97 | E | PASS | 8 | 1 |
| r98 | E | PASS | 5 | 12 |
| r99 a | E | PASS | 23 | 1 |
| r99 b | E | PASS | 13 | 1 |
| r99 c | E | PASS | 12 | 2 |
| r100 a | E | PASS | 12 | 10 |
| r100 b | E | PASS | 10 | 11 |
| r101 a | E | PASS | 6 | 32 |
| r101 b | E | PASS | 7 | 18 |
| r101 c | E | PASS | 5 | 11 |
| r102 | E | PASS | 50 | 13 |
| r103 | E | PASS | 36 | 7 |
| r104 | E | PASS | 33 | 6 |
| r105 | E | PASS | 34 | 45 |
| r106 | E | PASS | 32 | 30 |
| r107 | E | PASS | 37 | 25 |
| r108 | E | PASS | 28 | 6 |
| r109 | E | PASS | 10 | 11 |
| r110 | E | PASS | 70 | 9 |
| r111 | E | PASS | 42 | 17 |
| r112 | E | PASS | 33 | 8 |
| r113 | E | PASS | 64 | 9 |
| r114 | E | FAIL | 52 | 30 |
| r115 | E | FAIL | 24 | 27 |
| r116 | E | PASS | 32 | 18 |
| r117 | E | PASS | 7 | 6 |
| r118 | E | PASS | 14 | 61 |
| r119 a | E | PASS | 11 | 24 |
| r119 b | E | PASS | 11 | 23 |
| r119 c | E | PASS | 12 | 28 |
| r120 a | E | PASS | 5 | 30 |
| r120 b | E | PASS | 11 | 23 |
| r120 c | E | PASS | 4 | 69 |
| r121 a | E | PASS | 23 | 6 |
| r121 b | E | PASS | 19 | 10 |
| r121 c | E | PASS | 11 | 3 |
| r122 | E | PASS | 22 | 17 |
| r123 | E | PASS | 24 | 25 |
| r124 a | E | PASS | 13 | 44 |
| r124 b | E | FAIL | 10 | 34 |
| r124 c | E | PASS | 13 | 23 |
| r125 a | E | PASS | 13 | 26 |
| r125 b | E | FAIL | 9 | 17 |
| r126 a | E | PASS | 11 | 6 |
| r126 b | E | PASS | 7 | 15 |
| r127 | E | PASS | 14 | 14 |
| r128 a | E | PASS | 12 | 5 |
| r128 b | E | PASS | 7 | 13 |
| r129 | E | PASS | 24 | 22 |
| r130 a | E | PASS | 25 | 7 |
| r130 b | E | PASS | 14 | 13 |
| r131 a | E | PASS | 9 | 12 |
| r131 b | E | PASS | 3 | 13 |
| r132 | E | PASS | 8 | 10 |
| r133 | E | PASS | 14 | 18 |
| r134 a | E | PASS | 11 | 38 |
| r134 b | E | PASS | 8 | 22 |
| r135 a | E | PASS | 6 | 11 |
| r135 b | E | PASS | 7 | 20 |
| r135 c | E | PASS | 31 | 13 |
| r136 a | E | PASS | 19 | 15 |
| r136 b | E | PASS | 15 | 11 |
| r137 a | E | PASS | 10 | 15 |
| r137 b | E | PASS | 12 | 14 |
| r138 a | E | PASS | 11 | 11 |
| r138 b | E | PASS | 15 | 13 |
| r138 d | E | PASS | 5 | 7 |
| r139 | E | PASS | 13 | 1 |
| r140 a | E | PASS | 4 | 20 |
| r140 b | E | PASS | 6 | 23 |
| r140 c | E | PASS | 4 | 20 |
| r141 | E | PASS | 21 | 11 |
| r142 | E | PASS | 14 | 13 |
| r143 | E | PASS | 6 | 12 |
| r144 1 | G | PASS | 20 | 26 |
| r144 2 | G | PASS | 20 | 27 |
| r144 3 | G | PASS | 20 | 29 |
| r144 4 | G | PASS | 20 | 28 |
| r144 5 | G | PASS | 20 | 25 |
| r144 6 | G | PASS | 20 | 26 |
| r144 7 | G | PASS | 20 | 29 |
| r144 8 | G | PASS | 20 | 26 |
| r145 a | G | PASS | 8 | 19 |
| r145 b | G | PASS | 10 | 30 |
| r145 c | G | PASS | 6 | 15 |
| r145 d | G | PASS | 7 | 25 |
| r145 e | G | PASS | 4 | 20 |
| r145 f | G | PASS | 5 | 11 |
| r145 g | G | PASS | 5 | 19 |
| r146 1/1 self | G | PASS | 2 | 17 |
| r146 1/16 | G | PASS | 2 | 159 |
| r146 2/16 | G | PASS | 2 | 34 |
| r146 3/16 | G | FAIL | 0 | 171 |
| r146 4/16 | G | PASS | 2 | 36 |
| r146 5/16 | G | PASS | 2 | 38 |
| r146 6/16 | G | PASS | 2 | 18 |
| r146 7/16 | G | PASS | 2 | 21 |
| r146 8/16 | G | PASS | 2 | 25 |
| r146 9/16 | G | PASS | 2 | 38 |
| r146 10/16 | G | PASS | 2 | 49 |
| r146 11/16 | G | FAIL | 0 | 171 |
| r146 12/16 | G | PASS | 2 | 125 |
| r146 13/16 | G | FAIL | 1 | 90 |
| r146 14/16 | G | PASS | 2 | 50 |
| r146 15/16 | G | PASS | 2 | 46 |
| r146 16/16 | G | PASS | 2 | 64 |
| r147 a | G | PASS | 6 | 13 |
| r147 b | G | PASS | 12 | 20 |
| r147 c | G | PASS | 6 | 8 |
| r148 | G | PASS | 16 | 21 |
| r150 1/5 | G | PASS | 25 | 22 |
| r150 2/5 | G | PASS | 25 | 23 |
| r150 3/5 | G | PASS | 25 | 23 |
| r150 4/5 | G | PASS | 25 | 21 |
| r150 5/5 | G | PASS | 22 | 22 |
| r151 en 1/3 | G | PASS | 26 | 59 |
| r151 en 2/3 | G | PASS | 26 | 59 |
| r151 en 3/3 | G | PASS | 26 | 59 |
| r151 hi 1/3 | G | PASS | 26 | 60 |
| r151 hi 2/3 | G | PASS | 26 | 59 |
| r151 hi 3/3 | G | PASS | 26 | 59 |
| run | F | FAIL | 265 | 60 |
