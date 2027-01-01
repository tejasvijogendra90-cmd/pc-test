# Parts that may be built on

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

Stable means: proved on this very version, and its format and rules are not meant to change.

| Part | Where | Stable | Note |
|---|---|---|---|
| Accounting engine | lekha to lekha4 in index.html | yes | change only with the whole set |
| Saving and stores | flushSave, writeBook, lekha25 | yes | touches everything |
| Quick index of big books | lekha26 | yes | `IX_OFF=1` gives the plain way for comparing |
| Record of work | lekha27 | yes | one added field `h` |
| Keyboard engine | engine | yes | new screens need nothing special |
| Bill designer | lekha19 to lekha24 | yes | formats `lx.dz`, `lx.ds`, `inv.z` must stay |
| PDF writer | pdfFromPages, pdPageWords | yes | - |
| Shared work | data-service, lekha7 | yes, SIMULATED | needs a real network before use |
| Plans and panel | commercial-service | yes, with practice payments | needs real access before use |
| Program for Windows | computer-key | no | not run as a finished Setup |
| Government portal work | hidden | no | put aside by the owner |
