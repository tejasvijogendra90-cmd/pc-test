# Safety of the data

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

## P: Safety of the data, tested again

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| P01 | Different companies | COMPLETE | index.html | r120 A7 A8 A18 |
| P02 | Companies with the same name | COMPLETE | index.html | r120 A6 |
| P03 | Different financial years | COMPLETE | index.html, data-service | r120 A13, r101 083-086 |
| P04 | An older backup | COMPLETE | index.html | r120 A1 A6 |
| P05 | A half backup | COMPLETE | index.html | r120 A11 A19 |
| P06 | The backup of another company | COMPLETE | index.html | r120 A7 A20 |
| P07 | Power cut (Simulated: the program is killed) | COMPLETE | index.html, data-service | r120 A16 A17, r133 w1 |
| P08 | App closed during a restore | COMPLETE | index.html | r120 A14 A15 |
| P09 | Network broken | COMPLETE | data-service | r95 138-140, r126 n2 to n5 |
| P10 | Date of the computer changed | COMPLETE | index.html, data-service | r120 A1 A3, r133 t1, r129 i7 |
| P11 | Several people at once (Simulated) | COMPLETE | data-service | r133 m1 to m45 |
| P12 | Very little space on the disk | COMPLETE | index.html, data-service | r62, r74, r133 f1 f2, r129 i8 |
| P13 | Data during an update | COMPLETE | index.html | r79, r89 |
| P14 | Coming from an older version | COMPLETE | index.html, data-service, commercial-service | r89, r97, r130 u1 |
| P15 | Backups are checked and there is a way back | COMPLETE | index.html | r120 A8 A10 A11 |
| P16 | No real data was erased, overwritten or restored | COMPLETE | - | all tests use invented books in empty profiles |

**Until this version is live** customers of app 1.1.10 should look at the date of the computer before bringing a backup back: the fault of joined books (phase 2.2.8) is put right only here.

## The checks

**r133: PASS, 14 checks**

- PASS m1 1 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m2 2 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m5 5 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m10 10 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m15 15 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m16 16 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m30 30 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m31 31 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m45 45 computers save 3 bills each at the same moment (Simulated): every bill once, every number different, the shared stock exact
- PASS m0 the same total after all of it, and the trail of changes is whole
- PASS f1 the disk is full: the bill is refused as a whole with a clear answer; nothing is half written; what was there is still read
- PASS f2 there is space again: work goes on and the file is sound
- PASS t1 the clock of the server is put back a day and forward a month: bills keep their own dates and order of saving, nothing is lost
- PASS w1 the power goes off while bills are being saved (the service is killed), five times: every bill that was answered is there, none is half, the stock agrees with the bills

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

**r89 app of phase 02: PASS, 12 checks**

- PASS books made by the earlier app
- PASS no error in the browser console
- PASS 55 books of the earlier app: every figure
- PASS 55b the three papers word for word
- PASS 55c nothing is guessed for old entries; opened twice, the same
- PASS 55d new default godown, sale type and charge: old entries, figures and papers do not move
- PASS entries with the new fields made
- PASS no error in the browser console
- PASS the earlier app opens the books and saves; no entry is lost
- PASS no error in the browser console
- PASS 55e back in this app: types, charges, references and codes are there again, the entry of the earlier app too
- PASS no error in the browser console

**r89 app 1.1.10: PASS, 12 checks**

- PASS books made by the earlier app
- PASS no error in the browser console
- PASS 55 books of the earlier app: every figure
- PASS 55b the three papers word for word
- PASS 55c nothing is guessed for old entries; opened twice, the same
- PASS 55d new default godown, sale type and charge: old entries, figures and papers do not move
- PASS entries with the new fields made
- PASS no error in the browser console
- PASS the earlier app opens the books and saves; no entry is lost
- PASS no error in the browser console
- PASS 55e back in this app: types, charges, references and codes are there again, the entry of the earlier app too
- PASS no error in the browser console
