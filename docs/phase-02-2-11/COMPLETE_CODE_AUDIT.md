# The whole code, read as a tree

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

Read by `tools/code-audit.js`, which looks at the program as a tree and not as text, and then by hand where it found something.

| What | Before | After |
|---|---|---|
| files read | 35 | 35 |
| functions | 12046 | 12165 |
| two functions of one name | 0 | 0 |
| the same name twice in one object | 0 | 0 |
| a value given to itself | 0 | 0 |
| loose compares | 0 | 0 |
| a condition that never changes | 1 | 1 |
| a catch that says nothing | 275 | 280 |
| empty functions | 25 | 25 |
| listeners | 143 | 143 |
| timers that repeat | 23 | 23 |
| functions nothing calls | 27 | 14 |
| values nothing reads | 23 | 25 |

## Looked at by hand
- **Silent catches near saving** (31 places): each is followed by reading the store again, or belongs to a second copy. None hides a failed saving any more; the three that did were put right (AUD-001, 002, 003).
- **Timers:** all that repeat either end by themselves or are one for the whole app. The moving lamp of the login page stops when it is closed.
- **Listeners:** they are set once at the start. Opening the same windows and reports 100 times does not add any (r65 a b).
- **Rules written into the code:** rates of GST, prices and days come from settings or the service. Names of states and their codes are fixed lists.
- **Wrong default or wrong name:** the older receipt form used a date that did not exist (AUD-008).
- **Names not found by the reader** are all things of the browser itself or are set by another part at the start.
- **Same work done twice:** the book was turned into text twice for one saving; now once (AUD-007).
- **Several layers over one function:** 139 functions are wrapped by later parts. This was not rebuilt: the order is fixed by the build and tested; a rebuild would risk more than it gives. Worth doing when phase 3 touches such a part.
