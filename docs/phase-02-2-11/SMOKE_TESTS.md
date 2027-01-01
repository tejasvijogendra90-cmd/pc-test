# Smoke tests

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

The short set for every later phase. About ten minutes on the computer of this phase. Set `BROWSER` to the full path of a browser program first; every test uses an empty profile, invented data and no internet.

```text
node lekha-tests/all.js r51 r70 r74 r75 r77 r134 r136 r145 r147 r150
```

| File | What it proves |
|---|---|
| r51 | the screens open and the keys reach them |
| r70 | the golden company: every figure against an own ledger |
| r74 | backup, restore, old books, closing in the middle |
| r75 | negative stock and returns |
| r77 | the same book in the older app and back |
| r134 r136 | designs and the protection of old bills |
| r145 | nothing is called saved that is not stored |
| r147 | words in the PDF, nothing hidden leaks |
| r150 | ten invented shops from opening to restore |
