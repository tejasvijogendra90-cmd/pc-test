# Older faults that were corrected

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

| Tasks | Fault | Cause | Now | Proof |
|---|---|---|---|---|
| 041 to 050 | After a full return, stock in shared work was less than in the app | The service left out goods given along when it counted a return | App and service use one rule. Sale 10 and 2 along, full return 12, stock as before; also in part, after an edit and a cancel, and for each godown | r99, r100 |
| 051 to 066 | Below-zero stock was looked at only for some vouchers | The check was tied to sales | Sales, purchase return, adjustment, transfer, production, purchase deleted or made smaller, return cancelled, godown changed. A refused entry leaves nothing behind | r99, r100, r94 |
| 067 to 075 | A run that was cut off stayed open or was lost | A run had no states and no end of its claim | PENDING, RUNNING, SUCCESS, FAILED, INTERRUPTED, RETRY, CANCELLED | r99 to r101, r96 |
| 076 to 089 | Restore and closing a year were off in shared work | Not built | Built, for the owner only | r99, r101 |
| 090 | The counter name was cut in the login box | Too narrow | Shown whole | r101 |
| 091 | 3650 and 3651 | The whole run counted 3650. Afterwards r97 grew from 6 to 7 checks, only it was run again, and the table mixed both | Written down here | PHASE_02_2_TEST_REPORT |
| 092 | Numbers typed into reports | Two sources | One program writes both reports; `--check` compares | tools/test-report.js |
| 093 | r95 d failed now and then | When the port was in use, the helper used the other program's app without a word. The same error was made again on purpose; that it was the cause on that very day cannot be proved afterwards | Told at once; own port | r95 d |
