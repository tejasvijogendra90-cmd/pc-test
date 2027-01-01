# Which tests after which change

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

| Changed part | Must run again |
|---|---|
| save, flushSave, storedBook, writeBook | everything: `all.js` without arguments |
| totals, GST sums | r70 to r77, r81 to r86, r90, r93, r144, r150 |
| trialBalance, profitLoss, balanceSheet, lekha26 | r70 to r74, r77, r144, r150, vol.js |
| stock value, batches, stores | r75, r80, r92, r100, r149, r150 |
| purchase, input tax | r71, r73, r84, r93, r144 |
| financial year | r12, r63, r92, r120 |
| backup | r74, r87, r120, r145 e f, r150 |
| designer, print | r134 to r143, r145 a, r147 |
| PDF | r118, r135, r138, r147 |
| keyboard | r51 to r68, r76 |
| a screen or its buttons | r146 and r151 for that screen, r129 (names in the help) |
| rights, shared work | r88, r89, r94, r95, r97, r99, r101, r108, r109, r125, r126 |
| plans, payments | r102 to r107, r110 to r112, r115, r116, r121, r128 |
| practice mode | r105, r106, r118, r122, r127, r138 d, r147 c |
| help, complaints | r113, r114, r116, r117, r129, r141 |
| automations | r96, r99, r100 b, r130 |
