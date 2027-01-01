# Rules for later changes

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

1. Before changing anything, find the part in DEPENDENCY_MAP.md and write down which parts hang on it.
2. Change only the files that are needed. What is right already is not built again.
3. New work gets its own tests, and every affected part in the map runs again. The smoke tests run in every phase.
4. Tests of parts that are not affected are not run again, and are never deleted.
5. The whole set must run when one of these changes: saving and storing, sums of money or tax, stock value, the store format, rights, keyboard engine, `normalize`, `flushSave`, `trialBalance`, `totals`.
6. If the effect is not clear, or an older test fails, the whole set runs.
7. An expected figure is never changed only to make a test pass. If the rule itself has changed, the reason is written beside it.
8. Results of an older commit are never shown as fresh results of a new one.
9. A whole check comes after phase 5, after phase 8 and after phase 12.

| Phase | What is checked |
|---|---|
| 2.2.11 | everything of phases 1 and 2 |
| 3, 4, 5 | new and affected parts |
| after 5 | everything of phases 1 to 5 |
| 6, 7, 8 | new and affected parts |
| after 8 | everything of phases 1 to 8 |
| 9, 10, 11 | new and affected parts |
| after 12 | everything, for the last time |
