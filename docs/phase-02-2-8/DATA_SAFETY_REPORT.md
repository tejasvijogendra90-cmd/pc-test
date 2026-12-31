# Safety of backups and books

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

**The fault.** In app 1.1.10, which is live, two books could be joined if the clock was put back and an older backup was then brought in. It was repeated in a separate test (`REPRO=1 APP_ROOT=<app 1.1.10> node lekha-tests/r120.js`), so the test is known to see the fault.

**The correction.** Every company, and every book of it, carries a random identity that stays for ever. A window whose book has another identity than the stored one never writes into it; its unsaved change is kept apart. A backup carries identity, year, counts and a seal. Before a restore the person sees whose book it is; a safe copy of the present book is made first.

**Until this version is live** customers of 1.1.10 should look at the date of the computer before bringing a backup back.

## A: Backups and books

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| A01 | The old fault repeated in a separate test (seen in app 1.1.10) | COMPLETE | index.html | r120 with REPRO=1 |
| A02 | The correction of the earlier phase tested independently | COMPLETE | index.html | r120 A1 to A4, r92 81 |
| A03 | Each company has a lasting identity of its own | COMPLETE | index.html | r120 A6 |
| A04 | Each book and financial year has an identity | COMPLETE | index.html | r120 A13 |
| A05 | Identity does not rest on date and time only | COMPLETE | index.html | r120 A1 A3 |
| A06 | Books of different companies are kept from being joined | COMPLETE | index.html | r120 A7 A8 A18 |
| A07 | Company, year and dates are shown and confirmed before a restore | COMPLETE | index.html | r120 A7 A20 |
| A08 | A safe copy is made before a restore | COMPLETE | index.html | r120 A8 A10 |
| A09 | A restore that fails leaves the old book | COMPLETE | index.html | r120 A14 A19 |
| A10 | A cut or damaged backup is refused | COMPLETE | index.html | r120 A11 A19 |
| A11 | Two restores at one time are stopped | COMPLETE | index.html | r120 A12 |
| A12 | Older backups can still be used | COMPLETE | index.html | r120 A6 A11, r90 |
| A13 | Case: clock put back | COMPLETE | index.html | r120 A1 |
| A14 | Case: clock put forward | COMPLETE | index.html | r120 A3 |
| A15 | Case: two companies with the same name | COMPLETE | index.html | r120 A6 |
| A16 | Case: two backups of the same day | COMPLETE | index.html | r120 A9 |
| A17 | Case: backup of an earlier financial year | COMPLETE | index.html | r120 A13 A18 |
| A18 | Case: app closed in the middle of a restore | COMPLETE | index.html | r120 A14 A15 |
| A19 | Case: power cut in the middle (browser ended by force) | COMPLETE | index.html | r120 A16 A17 |
| A20 | Case: restore with several users | COMPLETE | data-service/store.js | r99, r101 |
| A21 | Case: backup of another company | COMPLETE | index.html | r120 A7 A8 A20 |
| A22 | Case: the same backup again and again | COMPLETE | index.html | r120 A10 |

## The checks

**r120 a: PASS, 5 checks**

- PASS A1 clock a month back, an older book put in place, another window with an unsaved change: nothing is joined
- PASS A2 the change that was not saved is kept apart and the person is told
- PASS A3 clock five years ahead: the same
- PASS A4 after the clock is right again both windows work on in the same book
- PASS A5 two windows of the same book: both changes are there

**r120 b: PASS, 11 checks**

- PASS A6 two companies with the same name are two companies; an older backup without an identity is known as such
- PASS A7 a backup of another company: shown, asked by itself, and with No nothing changes
- PASS A8 with Yes: the whole other book, and the earlier one is kept safe
- PASS A9 two backups of the same day: each brings exactly itself
- PASS A10 one backup restored four times: never doubled, and the first book can still be brought back
- PASS A11 a changed file, a file with a bill missing and a half file are refused; an older file without a seal may still be used
- PASS A12 a second restore while one is running is refused, the first is whole
- PASS A13 a closed year is another book of the same company; the backup from before the close brings the whole earlier book
- PASS A18 a closed year of another company is never added to this one
- PASS A19 a cut or damaged locked file is refused and the shop is as it was
- PASS A20 the whole shop of another company: its name and identity are shown, No changes nothing, Yes brings all with its closed year

**r120 c: PASS, 4 checks**

- PASS A14 the app shut before the new book is written: one whole book, never half; the safe copy is there
- PASS A15 the app shut after the quick store, before the second one: one whole book, never half; the safe copy is there
- PASS A16 a power cut in the middle: one whole book
- PASS A17 a power cut right after the restore was done: the restored book is there, not the earlier one
