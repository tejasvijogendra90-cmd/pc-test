# Companies and financial years

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**12 runs, 12 passed, 234 checks.**

- New company, other company, two of the same name, each with its own books: r16 Z3, r120 A6, r136.
- Closing a year: opening balances, stock, dues of old bills and number series are compared with the year before; if anything differs, the year is not closed: r12, r63 c, r92.
- Reports of an old year: r92, r12.
- Nothing of one company reaches another: r120 A7 A18.

## The checks

**r63 b: PASS, 27 checks**

- PASS T42 the backup window opens by keys
- PASS T42 type, files, password twice, then the Make button - all by Enter
- PASS too short a password: a warning, no backup
- PASS two different passwords: a warning, no backup
- PASS Cancel in the window for the place: no word of success
- PASS T42 the disk fills up half way: said plainly, never called made
- PASS T42 a backup that did not go in whole is not called made
- PASS T42 made at the chosen place, read back, and called made
- PASS T42 made in the app's own space
- PASS the Download button is reached by keys
- PASS T42 a real file is on the disk
- PASS the shop is changed after the backup
- PASS T43 Enter on the file button opens the window for the file, once
- PASS T43 the space bar too
- PASS no file chosen: nothing happens
- PASS T43 a file that is not a backup: refused in words, the shop is untouched
- PASS T43 a file that is empty: refused in words, the shop is untouched
- PASS T43 what is in the file is shown before anything happens
- PASS T43 a wrong password: refused, the shop is untouched
- PASS T43 a backup that is cut short: stopped, the shop is untouched
- PASS T43 a backup that is damaged inside: stopped, the shop is untouched
- PASS T43 after opening again the shop is still the present one
- PASS T43 now and in-the-backup numbers are shown side by side
- PASS T43 brought back by keys: every count and sum is that of the backup
- PASS T43 and it stays after opening again
- PASS T43 a safe copy of the shop from before the restore is kept, whole
- PASS b: no error in the page

**r63 c: PASS, 23 checks**

- PASS T44 the year window opens from the search box
- PASS T44 the running year is shown
- PASS T44 the date for closing is reached
- PASS it is the last day of the year before
- PASS T44 closing and opening balances are matched and shown before anything
- PASS T44 a last question comes, and "No" closes nothing
- PASS T44 it breaks half way: told, and every entry is back
- PASS T44 and after opening again too
- PASS T44 the year is closed by keys, and said so
- PASS T44 balances go on unchanged in the new year
- PASS T44 this year's bill stays, last year's six went to the year file
- PASS T44 after opening again it is the same
- PASS T44 the same year is not closed twice
- PASS T44 the old year is reached by keys
- PASS T44 and opens, with its six bills, only to look
- PASS T44 nothing can be saved in the old year
- PASS T44 the way back to the running year is reached by keys
- PASS T44 the running year is back
- PASS F12 then Y: new bill numbers
- PASS its boxes are reached by Enter
- PASS "No" changes no number
- PASS "Yes" starts the numbers again
- PASS c: no error in the page

**r63 a: PASS, 25 checks**

- PASS T41 the staff screen opens from the search box
- PASS T41 the name box is reached
- PASS Enter goes to the PIN
- PASS too short a PIN: a warning, nothing is made
- PASS the name is still there after the warning
- PASS the owner's login is made
- PASS T41 staff without rights: name, PIN, ticks and Save by keys
- PASS T41 staff with two rights by the space bar
- PASS the same name again is not made twice
- PASS a wrong PIN for staff is refused with a warning
- PASS leaving half way makes nobody
- PASS when nothing can be stored a new staff login is not called added
- PASS and it is not left half made
- PASS a wrong PIN opens nothing, and keys do nothing behind the login page
- PASS the login page keeps every shortcut away
- PASS T41 the saved staff login works after opening again
- PASS T49 staff without rights: no shortcut opens a closed screen
- PASS T49 staff without rights: no backup or year window
- PASS T49 staff without rights can still make a bill, a purchase and a receipt
- PASS T49 nor does the search box
- PASS T49 without the right nothing is deleted
- PASS T49 Sita is in
- PASS T49 with the right to reports and set-up those open
- PASS T49 for the owner everything opens
- PASS a: no error in the page

**r92 1/3: PASS, 6 checks**

- PASS 80 two batches in two stores over the change of the year (the example of the brief)
- PASS 62 a sale of the new year is already in the book when the old year is closed
- PASS 68 FIFO: the opening stock keeps its layers and the next cost is right
- PASS 76 a transfer to the same store is refused, a batch transfer takes expiry along
- PASS 79 one walk over the book and the earlier way give the same batches
- PASS no error in the browser console

**r92 2/3: PASS, 6 checks**

- PASS 63 part of a batch sold, moved and given back before the close
- PASS 69 serial numbers over the change of the year, store by store
- PASS 71 an old sale changed and removed: its batch is put right
- PASS 66 what expires, batch by batch and store by store, after the change of the year too
- PASS 81 an older book put in the place of this one after the clock was put back, with a slow second store
- PASS no error in the browser console

**r92 3/3: PASS, 5 checks**

- PASS 72 the year after that: opening batches are made new, never doubled
- PASS 70 the main store follows the same rule as the others
- PASS 74 the review list before the close: less than nothing in a store and in a batch; nothing is changed
- PASS 65 the day of making is typed beside the batch, kept, and comes back when the purchase is changed
- PASS no error in the browser console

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

**r120 a: PASS, 5 checks**

- PASS A1 clock a month back, an older book put in place, another window with an unsaved change: nothing is joined
- PASS A2 the change that was not saved is kept apart and the person is told
- PASS A3 clock five years ahead: the same
- PASS A4 after the clock is right again both windows work on in the same book
- PASS A5 two windows of the same book: both changes are there

**r120 c: PASS, 4 checks**

- PASS A14 the app shut before the new book is written: one whole book, never half; the safe copy is there
- PASS A15 the app shut after the quick store, before the second one: one whole book, never half; the safe copy is there
- PASS A16 a power cut in the middle: one whole book
- PASS A17 a power cut right after the restore was done: the restored book is there, not the earlier one

**r12: PASS, 23 checks**

- PASS [hi] message button: https link with 91 + the 10-digit number and the whole bill text
- PASS [hi] customer without a number: the link opens without one, same text style
- PASS [hi] reminder opens with the number and the balance 488575
- PASS [hi] share button gives the bill text to the device; where that is missing the message link opens
- PASS [hi] the buttons say "संदेश भेजें" and "शेयर करें"
- PASS [hi] support email: Help card and Settings line open the address on a press ("✉️ईमेल से मददईमेल लिखें", "ईमेल से मदद")
- PASS [hi] folder backup not possible: "फ़ोल्डर बैकअप समर्थित नहीं है। फ़ाइल डाउनलोड करें।" and the file download works (app-backup-2027-01-02.json)
- PASS [hi] sample bill: taxable 466262.25, CGST 11656.56, SGST 11656.56, round off −0.37, total 489575.00
- PASS [hi] the bill printed to PDF reads the same figures
- PASS [hi] all 11 Help buttons open their own page of the guide
- PASS [hi] the only hidden Help buttons are three for work that is put aside
- PASS [en] message button: https link with 91 + the 10-digit number and the whole bill text
- PASS [en] customer without a number: the link opens without one, same text style
- PASS [en] reminder opens with the number and the balance 488575
- PASS [en] share button gives the bill text to the device; where that is missing the message link opens
- PASS [en] the buttons say "Send message" and "Share"
- PASS [en] support email: Help card and Settings line open the address on a press ("✉️Email supportWrite an email", "Email support")
- PASS [en] folder backup not possible: "Folder backup is not supported. Download the file." and the file download works (app-backup-2027-01-02.json)
- PASS [en] sample bill: taxable 466262.25, CGST 11656.56, SGST 11656.56, round off −0.37, total 489575.00
- PASS [en] the bill printed to PDF reads the same figures
- PASS [en] all 11 Help buttons open their own page of the guide
- PASS [en] the only hidden Help buttons are three for work that is put aside
- PASS no page errors
