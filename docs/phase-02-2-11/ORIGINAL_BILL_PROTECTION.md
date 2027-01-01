# Old bills keep their form

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**9 runs, 9 passed, 79 checks.**

## 13.1 Errors put in on purpose

| Situation | Before | Now |
|---|---|---|
| The record of the design cannot be made | the bill was saved, nobody was told | told at once; made up later only while design and company are unchanged; the open bill says it |
| The disk is full | "saved" was said, the form was empty | "not saved", with the reason; books and form as before |
| The program stops after the stock and before the bill | stock lower, no bill | nothing half done |
| The program stops after the bill and before the payment | bill without its payment | nothing half done |
| The disk is full for a while | one warning, further bills taken | a red line stays, new bills are refused, it is written by itself when there is room |

On the code before: r145 a 4 of 8, b 2 of 10, c 4 of 6, d 4 of 7.

## 13.2 Bills older than this protection
The app does not guess. Such a bill is shown in the plain form, and a note on the screen (never on paper) says that the company's details of that day were not kept, with the day of the oldest copy.

## The checks

**r136 a: PASS, 19 checks**

- PASS a1 dragging moves it
- PASS a2 Ctrl+Z puts it back
- PASS a3 Ctrl+Y does it again
- PASS a4 arrow moves half a millimetre, with Shift five
- PASS a5 the corner changes the size
- PASS a6 copy, paste and duplicate
- PASS a7 Delete removes what is chosen
- PASS a8 Ctrl+A chooses all, Esc lets go
- PASS a9 grouped
- PASS a10 a locked part does not move
- PASS a11 typed code stays plain text; an unknown word is told
- PASS a12 needed information taken away: told at once, and saving stops
- PASS a13 the unfinished design is kept as a draft by itself
- PASS a14 F1 saves the design, stays on the page and makes it the default when there was none
- PASS a15 leaving with unsaved work asks
- PASS a16 throw away: gone, the saved one is as it was
- PASS a17 locked design: no saving over it, no deleting
- PASS a18 keys of the shop still work outside: F1 on a bill saves the bill, and the calculator opens
- PASS no error in the browser console

**r136 b: PASS, 15 checks**

- PASS b1 the bill carries design, form and figures of the day
- PASS b2 after a new name, address, bank, logo, signature, terms: the old bill is the same to the letter
- PASS b3 after the design itself is changed, archived and another is the default
- PASS b4 after customer, item name, rate and GST of the item change
- PASS b5 after closing and opening the app (the book is read from the store)
- PASS b6 after a backup is taken and restored
- PASS b7 the same as on the day it was made
- PASS b8 a new bill has the new details and the new design
- PASS b9 the old bill is corrected: its design and the company of that day stay, the quantity is new
- PASS b10 an extra copy with present details can be made, and the original stays
- PASS b11 every form of a design is kept and can be brought back; the bring-back is a new form
- PASS b12 a bill made before this phase keeps the older plain look, also when it is corrected
- PASS b13 the design is deleted for good: the bill made in it still has it
- PASS b14 what bills were made of is never written over: a changed stored form is a new one
- PASS no error in the browser console

**r145 a: PASS, 8 checks**

- PASS a1 new bill: the bill itself is saved with the right total
- PASS a2 the person is told that the record of the design is missing
- PASS a3 a corrected bill keeps the design it was issued in
- PASS a4 the record is made later by itself when nothing was changed in between
- PASS a5 after a change of the design no false record is made, and the open bill says so
- PASS a6 a copy of the company details that failed is tried again at the next save
- PASS a7 after opening the app again
- PASS no error in the browser console

**r145 c: PASS, 6 checks**

- PASS c1 stopped after the stock was taken and before the bill was written: nothing half done
- PASS c1b saved afterwards: one bill, one payment, stock once
- PASS c2 stopped after the bill and before the payment: nothing half done
- PASS c2b saved afterwards: one bill, one payment, stock once
- PASS c3 Save pressed three times at once: one bill
- PASS no error in the browser console

**r145 d: PASS, 7 checks**

- PASS d1 a red line stays on the screen while nothing can be written
- PASS d2 a new bill is refused meanwhile, its form stays
- PASS d3 with room again it is written by itself and the line goes
- PASS d4 then the bill is saved
- PASS d5 only the small store is full: saved in the large one, told once as saved
- PASS d6 after opening again
- PASS no error in the browser console

**r145 b: PASS, 10 checks**

- PASS b1 sale while the disk is full: not called saved, told, the books and the form as before
- PASS b1b with room again the same form is saved once
- PASS b2 purchase while the disk is full: not called saved, told, the books and the form as before
- PASS b2b with room again the same form is saved once
- PASS b3 receipt while the disk is full: not called saved, told, the books and the form as before
- PASS b3b with room again the same form is saved once
- PASS b4 counter sale while the disk is full: not called saved, told, the books and the form as before
- PASS b4b with room again the same form is saved once
- PASS b5 after opening the app again the stored book is whole
- PASS no error in the browser console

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

**r145 g: PASS, 5 checks**

- PASS g1 the form is free at once, "saved" comes only when it is stored
- PASS g2 the disk is full: never called saved, warned, the red line stays, the bill is still in the app
- PASS g3 with room again it is written by itself
- PASS g4 after opening again
- PASS no error in the browser console
