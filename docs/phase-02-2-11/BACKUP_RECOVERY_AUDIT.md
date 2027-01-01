# Backup and bringing back

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**30 runs, 30 passed, 530 checks.**

| Situation of the brief | Proof |
|---|---|
| 1 half a backup | r120 A11 A19 |
| 2 damaged backup | r120 A11 A19, r74 |
| 3 backup of another company | r120 A7 A18 A20 |
| 4 very old backup | r74, r4 8a, r120 A6 |
| 5 clock put back | r120 A1 A3 A4 |
| 6 disk full | r145 e f |
| 7 app shut in the middle of bringing back | r120 A14 A15 A16 |
| 8 network cut in the middle | r101 b |
| 9 brought back twice | r120 A10 A12 |
| 10 two companies of one name | r120 A6 |
| 11 other financial year | r120 A13, r4 8n |
| 12 several people working | r101 b |

After each: bills, goods, customers, suppliers, stock, ledgers, trial balance, payments, dues, design and company are compared (r150 12 for ten shops).

## The checks

**r74 1/4: PASS, 7 checks**

- PASS 89 the disk is full while saving a voucher and an instalment: told, nothing half written; later it saves once
- PASS 89b the stored book after opening again
- PASS 90 broken records inside the new lists: cleaned, no crash, the figures stay; a book of a newer version is left as it is
- PASS 92 100 purchase bills
- PASS 96 one voucher and one bill changed again and again
- PASS 100 a whole year of a shop
- PASS no error in the browser console

**r74 3/4: PASS, 5 checks**

- PASS 86 books of the version before: figures, counts and an old negative line unchanged; the old copy kept; run twice, the same
- PASS 86b going back to the copy kept before the change
- PASS 94 100 payments
- PASS 98 reports opened 20 times
- PASS no error in the browser console

**r74 2/4: PASS, 6 checks**

- PASS 84 backup file made and locked (no readable names inside)
- PASS 85 two wrong changes, then the backup is brought back: every figure as before
- PASS 85b the same after closing and opening
- PASS 93 100 receipts
- PASS 97 one bill paid in many parts
- PASS no error in the browser console

**r74 4/4: PASS, 6 checks**

- PASS 87 the app closed and opened again: the figures, and every field of the new lists
- PASS 88 saved with no internet, there after opening again
- PASS 91 100 sale bills
- PASS 95 1000 mixed entries
- PASS 99 every report agrees
- PASS no error in the browser console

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

**r145 e: PASS, 4 checks**

- PASS e0 the book of today is stored
- PASS e1 restore with a full disk: never called done, the person is told
- PASS e2 after opening the app again: the whole book of today, nothing mixed
- PASS no error in the browser console

**r145 f: PASS, 5 checks**

- PASS f1w the disk is full while the backup file is written: the reason in the language of the person
- PASS f1 the disk is full while the backup file is written: called failed, not kept as a backup, can be tried again
- PASS f2w the drive is pulled out while it is written: the reason in the language of the person
- PASS f2 the drive is pulled out while it is written: called failed, not kept as a backup, can be tried again
- PASS no error in the browser console
