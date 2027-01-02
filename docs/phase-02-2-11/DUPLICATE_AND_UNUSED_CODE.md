# Repeated and unused code

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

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
- `NEWS_GX`, `gxAge`: belong to work that is put aside and not shown.
- `renderLoan`, `renderFasset`, `renderAccr`: reached by name from the list of screens.
- `pvNo0`: the number before another part changes it; kept for that order.
- 280 catches without words: they stand where the browser may refuse something that is not needed (a sound, a hint, a second copy).
