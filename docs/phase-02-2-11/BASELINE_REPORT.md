# The verified base

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**Runs 309: PASS 309, FAIL 0, KNOWN FAIL 0, NOT TESTED 0. Checks passed 5825.**

| Point | Value |
|---|---|
| Baseline commit | `8a914a6` |
| App (SHA-256 of index.html) | `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42` |
| Format of the book | lx.v 1 (the same as before this phase; seals and the mark of a missing design are added fields that an older app passes over) |
| Format of the data service | user_version as in data-service/store.js, not changed in this phase |
| Format of the plan service | user_version as in commercial-service/store.js, not changed in this phase (one more setting) |
| Tested | 2027-01-02T01:44:37.675Z, Google Chrome, version 159.0.8154.113, Node v26.13.0 |
| Way back | `0b81c53` (phase 2.2.10), then `149a0c3` |
| Outside tests left | KNOWN_LIMITATIONS.md, OWNER_DECISIONS_REQUIRED.md |

A later change of the program makes this page old: the affected tests have to run again and the new commit has to be written down. No tag was made, nothing was merged, nothing went live.

| Area | Result |
|---|---|
| Development Readiness | ready for phase 3 |
| Accounting Accuracy | right in every comparison with figures worked out apart |
| Data Safety | right in every test; no P0 or P1 open |
| UI | right in one browser, 28 sizes; other real screens NOT TESTED |
| Performance | five lakh bills usable; limits named |
| Multiuser | right, but SIMULATED |
| Commercial | right with practice payments; real access BLOCKED |
| Release | **not ready**: signature, real printers, real network, CA, gateway and mail access, review by somebody else |
