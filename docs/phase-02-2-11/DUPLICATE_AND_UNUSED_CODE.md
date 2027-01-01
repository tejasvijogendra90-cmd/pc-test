# Repeated and unused code

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

## Taken out
Each was looked for in the app, its pages, its tests and its services before; the build stops if the text is not found exactly once.

| Function or value | Characters |
|---|---|
| toggleMenu | 77 |
| customerFields | 635 |
| pdfHash | 138 |
| bookConfirmIds | 370 |
| editItem | 161 |
| purchLineTot | 111 |
| editPaymentOld | 303 |
| bankKey | 37 |
| phoneChanged | 141 |
| PAPERS | 55 |
| pvMode | 17 |
| lvSplit | 94 |
| hcCode | 65 |

## Left, and why
- `subHas`, `mdSet`, `HC_BRAIN`: named in tests, places for later phases.
- `NEWS_GX`, `gxAge`: belong to the government portal work, which the owner has put aside and which is hidden.
- `renderLoan`, `renderFasset`, `renderAccr`: reached by name from the list of screens.
- `pvNo0`: the number before another part changes it; kept for that order.
- 280 catches without words: they stand where the browser may refuse something that is not needed (a sound, a hint, a second copy).
