# Keyboard

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**51 runs, 51 passed, 911 checks.** The guide is made from the app's own table of shortcuts, so it cannot name a key that does not exist.

| Rule | Proof |
|---|---|
| F1 saves the voucher or master in hand | r51, r60 |
| F1 saves the design in the designer | r137, r139 |
| Alt + = opens the calculator; Enter puts the amount in the box and never saves the bill | r54, r58 |
| The bar at the foot is shown and hidden | r51, r68 |
| Arrows keep their usual work while typing | r52, r53 |
| No key makes two entries | r61 a, r62 |

## The checks

**r53: PASS, 33 checks**

- PASS receipt: account box ready
- PASS account chosen, next box
- PASS then the amount
- PASS then the way of payment
- PASS Down does not change a closed list
- PASS note box
- PASS Enter at the end: a new row
- PASS Shift+Enter: the date before it
- PASS Shift+Enter: last box of the row before
- PASS third row is only a blank one
- PASS Enter on the blank row: save button
- PASS T9a two receipts saved once
- PASS payment: amount next
- PASS T9 payment saved with Ctrl+S
- PASS contra: type ready
- PASS Space opens the list
- PASS withdraw chosen
- PASS journal: Dr ready
- PASS then Cr
- PASS then the amount
- PASS T10 contra and journal saved
- PASS missing amount: the cursor goes to it
- PASS Ctrl+Delete clears the only row
- PASS cn: Enter reaches the save button
- PASS cn: party and item chosen by the lists
- PASS cn saved
- PASS dn: Enter reaches the save button
- PASS dn: party and item chosen by the lists
- PASS dn saved
- PASS calculator is open
- PASS T20 the answer goes to the same box
- PASS Esc closes the calculator only
- PASS no error in the browser console

**r52 b: PASS, 24 checks**

- PASS Alt+N: a new bill, party ready
- PASS Hindi party name chosen
- PASS date, then the items
- PASS T6a 20 lines
- PASS line 11
- PASS Down: same column, next line
- PASS T7 middle line corrected and its total worked out again
- PASS moving about changes no figure
- PASS T8a Ctrl+Delete drops line 6
- PASS Insert: the new line
- PASS T8 row added
- PASS a line without quantity is pointed out and the cursor goes there
- PASS a digit put into the middle of a number
- PASS select all, Backspace
- PASS + − × ÷ open nothing
- PASS Enter while a Hindi word is put together does not move on
- PASS the Hindi item is chosen
- PASS a bar code brings its item
- PASS T14 Esc on the unfinished bill asks
- PASS Esc in the question: stays, nothing lost
- PASS at the save button
- PASS T13 held and quick Enter: exactly one bill
- PASS T6 the 20-item sale is in the stored book
- PASS no error in the browser console

**r51: PASS, 51 checks**

- PASS T1a the lamp page is open and its cord is ready
- PASS T1b arrow reaches the staff name
- PASS T1c Space opens the list of names
- PASS T1d Enter goes on to the PIN
- PASS T1e PIN typed on the number pad opens the shop
- PASS T1f arrows move over the dashboard
- PASS the selection has a clear border
- PASS Alt+Q goes to the menu, on the open screen
- PASS Home / End in the menu
- PASS End: last
- PASS up to Reports
- PASS Right opens the group and stands on its first option
- PASS Right inside the group
- PASS Down inside the group
- PASS Esc closes the group only
- PASS Enter opens it too
- PASS Enter opens the chosen report
- PASS the first bill is chosen
- PASS Down
- PASS End
- PASS Home
- PASS Page Down
- PASS Page Up
- PASS the preview follows the chosen bill
- PASS Right goes to the preview buttons
- PASS Left comes back to the same bill
- PASS T16a letters on a list search it: English
- PASS Down goes from the search to the list
- PASS T16b Hindi name
- PASS Enter in the search box: first bill
- PASS Enter opens the bill
- PASS Esc: list closed first, bill still open
- PASS Esc again: back on the same bill of the register
- PASS the bill was not changed and is not open any more
- PASS Esc once more: home
- PASS Esc at home stays
- PASS F9 opens the bill finder with its box ready
- PASS Esc closes it, the bill is chosen again
- PASS Duplicate window open
- PASS T15 keys do not reach the list behind the window
- PASS Tab stays inside the window
- PASS Esc closes the window
- PASS Ctrl+/ opens the keyboard help
- PASS a key already in use is refused and named
- PASS Ctrl+C cannot be taken
- PASS Alt+K taken for the calculator
- PASS the new key works
- PASS the old key is free
- PASS kept after opening again
- PASS defaults are back
- PASS no error in the browser console

**r52 a: PASS, 25 checks**

- PASS customers screen by the menu
- PASS customer window
- PASS Enter goes through the boxes to the save button
- PASS T2a the customer is on the bill
- PASS empty item + Enter: the save button
- PASS T2 new customer saved with the first bill
- PASS party, date, then the first item
- PASS Alt+I: new item window
- PASS to its save button
- PASS T4 new item saved and put on the bill
- PASS T14b leaving the unfinished sale asks first
- PASS Enter keeps it and goes on
- PASS new supplier typed in the bill
- PASS supplier bill number next
- PASS T5a 20 lines in the bill
- PASS the new line is in sight
- PASS Up goes 12 lines back in the same column
- PASS Right reaches the quantity
- PASS inside a number Left moves the cursor, not the box
- PASS Enter: next box
- PASS Shift+Enter: back
- PASS T5 purchase of 20 items saved
- PASS T3 new supplier saved
- PASS stock went up by the bill
- PASS no error in the browser console

**r54 b: PASS, 12 checks**

- PASS register of 1200 bills is open
- PASS T12 End: the very last of 1200
- PASS Home
- PASS 20 pages down
- PASS held Down: 151 lines, none skipped
- PASS the preview shows the chosen bill
- PASS T27 back from the bill: same line far down the list
- PASS one Down in a list of 1200 takes under 16 ms
- PASS ledger: Page Down moves and stays in sight
- PASS day book End
- PASS GST report opens quickly
- PASS no error in the browser console

**r54 a: PASS, 54 checks**

- PASS trial balance: first line chosen
- PASS on Mohan Kirana
- PASS Enter: the ledger opens
- PASS Enter: the voucher opens over it
- PASS Esc: the same ledger entry
- PASS T11 Esc: the same trial balance line
- PASS ledger balance equals the report
- PASS sales: the entries add up to the report
- PASS sales: an entry is chosen
- PASS entry: the bill opens
- PASS Esc: same entry of the list
- PASS sales: Esc back on its line
- PASS purchases: the entries add up to the report
- PASS purchases: an entry is chosen
- PASS purchases: Esc back on its line
- PASS GST: the entries add up to the report
- PASS GST: an entry is chosen
- PASS GST: Esc back on its line
- PASS cash expenses: the entries add up to the report
- PASS cash expenses: an entry is chosen
- PASS cash expenses: Esc back on its line
- PASS bs: a line is chosen and in sight
- PASS bs: Enter opens the detail
- PASS bs: Esc back on the same line, same place
- PASS pl: a line is chosen and in sight
- PASS pl: Enter opens the detail
- PASS pl: Esc back on the same line, same place
- PASS stocksum: a line is chosen and in sight
- PASS stocksum: Enter opens the detail
- PASS stocksum: Esc back on the same line, same place
- PASS outs: a line is chosen and in sight
- PASS outs: Enter opens the detail
- PASS outs: Esc back on the same line, same place
- PASS ledger: a line is chosen and in sight
- PASS ledger: Enter opens the detail
- PASS ledger: Esc back on the same line, same place
- PASS aled: a line is chosen and in sight
- PASS aled: Enter opens the detail
- PASS aled: Esc back on the same line, same place
- PASS gstr: a line is chosen and in sight
- PASS gstr: Enter opens the detail
- PASS gstr: Esc back on the same line, same place
- PASS daybook: a line is chosen and in sight
- PASS daybook: Enter opens the detail
- PASS daybook: Esc back on the same line, same place
- PASS bank: a line is chosen and in sight
- PASS bank: Enter opens the detail
- PASS bank: Esc back on the same line, same place
- PASS list: a line is chosen and in sight
- PASS list: Enter opens the detail
- PASS list: Esc back on the same line, same place
- PASS T16 dates of the report stay
- PASS looking at reports changed no book entry
- PASS no error in the browser console

**r55: PASS, 30 checks**

- PASS PDF window from the menu, first box ready
- PASS kind of bill chosen with the keys
- PASS arrows reach the choose-a-file button
- PASS Enter opens the file window
- PASS the bill is read
- PASS a bill with item lines
- PASS arrows reach See / change
- PASS Esc in the review asks before closing
- PASS the editor is open
- PASS T18 supplier, quantity, rate and tax corrected with the keys
- PASS saved once
- PASS bank statement chosen
- PASS statement read
- PASS arrows reach the statement lines
- PASS Space unticks a line
- PASS Space ticks it again
- PASS Right goes into the line
- PASS T21 statement saved once
- PASS reconciliation page
- PASS T19 Space ticks the entry and stays on it
- PASS Right goes on to the bank date
- PASS Left back to the line
- PASS next entry too
- PASS print preview open, its buttons ready
- PASS Ctrl+P prints the bill once
- PASS T21 Esc: back on the same entry
- PASS Ctrl+P on a report: its PDF
- PASS arrows inside a question
- PASS T17 Esc answers no
- PASS no error in the browser console

**r56 b: PASS, 11 checks**

- PASS staff is in
- PASS Alt+L: no accounts for this person
- PASS F8 opens nothing that is not allowed
- PASS F11 opens nothing that is not allowed
- PASS F12 B: no backup page
- PASS a report does not open
- PASS the report list by the keys holds nothing that is not allowed
- PASS a voucher opens only to look at
- PASS T28 a bill made and stored without internet
- PASS moving about without internet
- PASS no error in the browser console

**r56 a: PASS, 11 checks**

- PASS bill opened with the mouse: no key frame is shown
- PASS T22 started with the mouse, finished with the keys
- PASS mouse goes to a box, the frame of the keys goes away
- PASS keys carry on from the clicked box
- PASS T23 started with the keys, finished with the mouse
- PASS T24 50 quick bills: 50 saved, 50 numbers, right quantity in each
- PASS all 50 are in the stored book
- PASS T26 screens and windows opened 100 times: no new listener is left
- PASS the page does not grow
- PASS one press, one action
- PASS no error in the browser console

**r57 0: PASS, 68 checks**

- PASS new: starts on a control in sight
- PASS new: every control is reached by the arrows, always in sight
- PASS new: Esc goes one step back
- PASS pay: starts on a control in sight
- PASS pay: every control is reached by the arrows, always in sight
- PASS pay: Esc goes one step back
- PASS jv: starts on a control in sight
- PASS jv: every control is reached by the arrows, always in sight
- PASS jv: Esc goes one step back
- PASS qt: starts on a control in sight
- PASS qt: every control is reached by the arrows, always in sight
- PASS qt: Esc goes one step back
- PASS items: starts on a control in sight
- PASS items: every control is reached by the arrows, always in sight
- PASS items: Esc goes one step back
- PASS list: starts on a control in sight
- PASS list: every control is reached by the arrows, always in sight
- PASS list: Esc goes one step back
- PASS ledger: starts on a control in sight
- PASS ledger: every control is reached by the arrows, always in sight
- PASS ledger: Esc goes one step back
- PASS tb: starts on a control in sight
- PASS tb: every control is reached by the arrows, always in sight
- PASS tb: Esc goes one step back
- PASS share: starts on a control in sight
- PASS share: every control is reached by the arrows, always in sight
- PASS share: Esc goes one step back
- PASS aled: starts on a control in sight
- PASS aled: every control is reached by the arrows, always in sight
- PASS aled: Esc goes one step back
- PASS gstr: starts on a control in sight
- PASS gstr: every control is reached by the arrows, always in sight
- PASS gstr: Esc goes one step back
- PASS notif: starts on a control in sight
- PASS notif: every control is reached by the arrows, always in sight
- PASS notif: Esc goes one step back
- PASS users: starts on a control in sight
- PASS users: every control is reached by the arrows, always in sight
- PASS users: Esc goes one step back
- PASS smrep: starts on a control in sight
- PASS smrep: every control is reached by the arrows, always in sight
- PASS smrep: Esc goes one step back
- PASS tds: starts on a control in sight
- PASS tds: every control is reached by the arrows, always in sight
- PASS tds: Esc goes one step back
- PASS barcode: starts on a control in sight
- PASS barcode: every control is reached by the arrows, always in sight
- PASS barcode: Esc goes one step back
- PASS pcount: starts on a control in sight
- PASS pcount: every control is reached by the arrows, always in sight
- PASS pcount: Esc goes one step back
- PASS reord: starts on a control in sight
- PASS reord: every control is reached by the arrows, always in sight
- PASS reord: Esc goes one step back
- PASS setl: starts on a control in sight
- PASS setl: every control is reached by the arrows, always in sight
- PASS setl: Esc goes one step back
- PASS accr: starts on a control in sight
- PASS accr: every control is reached by the arrows, always in sight
- PASS accr: Esc goes one step back

**r57 1: PASS, 68 checks**

- PASS purch: starts on a control in sight
- PASS purch: every control is reached by the arrows, always in sight
- PASS purch: Esc goes one step back
- PASS chq: starts on a control in sight
- PASS chq: every control is reached by the arrows, always in sight
- PASS chq: Esc goes one step back
- PASS cn: starts on a control in sight
- PASS cn: every control is reached by the arrows, always in sight
- PASS cn: Esc goes one step back
- PASS sadj: starts on a control in sight
- PASS sadj: every control is reached by the arrows, always in sight
- PASS sadj: Esc goes one step back
- PASS acc: starts on a control in sight
- PASS acc: every control is reached by the arrows, always in sight
- PASS acc: Esc goes one step back
- PASS cash: starts on a control in sight
- PASS cash: every control is reached by the arrows, always in sight
- PASS cash: Esc goes one step back
- PASS outs: starts on a control in sight
- PASS outs: every control is reached by the arrows, always in sight
- PASS outs: Esc goes one step back
- PASS pl: starts on a control in sight
- PASS pl: every control is reached by the arrows, always in sight
- PASS pl: Esc goes one step back
- PASS settings: starts on a control in sight
- PASS settings: every control is reached by the arrows, always in sight
- PASS settings: Esc goes one step back
- PASS cflow: starts on a control in sight
- PASS cflow: every control is reached by the arrows, always in sight
- PASS cflow: Esc goes one step back
- PASS pos: starts on a control in sight
- PASS pos: every control is reached by the arrows, always in sight
- PASS pos: Esc goes one step back
- PASS hc: starts on a control in sight
- PASS hc: every control is reached by the arrows, always in sight
- PASS hc: Esc goes one step back
- PASS gd: starts on a control in sight
- PASS gd: every control is reached by the arrows, always in sight
- PASS gd: Esc goes one step back
- PASS intr: starts on a control in sight
- PASS intr: every control is reached by the arrows, always in sight
- PASS intr: Esc goes one step back
- PASS sal: starts on a control in sight
- PASS sal: every control is reached by the arrows, always in sight
- PASS sal: Esc goes one step back
- PASS bom: starts on a control in sight
- PASS bom: every control is reached by the arrows, always in sight
- PASS bom: Esc goes one step back
- PASS apr: starts on a control in sight
- PASS apr: every control is reached by the arrows, always in sight
- PASS apr: Esc goes one step back
- PASS fx: starts on a control in sight
- PASS fx: every control is reached by the arrows, always in sight
- PASS fx: Esc goes one step back
- PASS loan: starts on a control in sight
- PASS loan: every control is reached by the arrows, always in sight
- PASS loan: Esc goes one step back
- PASS doubt: starts on a control in sight
- PASS doubt: every control is reached by the arrows, always in sight
- PASS doubt: Esc goes one step back

**r57 2: PASS, 65 checks**

- PASS rcpt: starts on a control in sight
- PASS rcpt: every control is reached by the arrows, always in sight
- PASS rcpt: Esc goes one step back
- PASS contra: starts on a control in sight
- PASS contra: every control is reached by the arrows, always in sight
- PASS contra: Esc goes one step back
- PASS dn: starts on a control in sight
- PASS dn: every control is reached by the arrows, always in sight
- PASS dn: Esc goes one step back
- PASS cust: starts on a control in sight
- PASS cust: every control is reached by the arrows, always in sight
- PASS cust: Esc goes one step back
- PASS daybook: starts on a control in sight
- PASS daybook: every control is reached by the arrows, always in sight
- PASS daybook: Esc goes one step back
- PASS bank: starts on a control in sight
- PASS bank: every control is reached by the arrows, always in sight
- PASS bank: Esc goes one step back
- PASS stocksum: starts on a control in sight
- PASS stocksum: every control is reached by the arrows, always in sight
- PASS stocksum: Esc goes one step back
- PASS bs: starts on a control in sight
- PASS bs: every control is reached by the arrows, always in sight
- PASS bs: Esc goes one step back
- PASS home: starts on a control in sight
- PASS home: every control is reached by the arrows, always in sight
- PASS home: Esc goes one step back
- PASS ana: starts on a control in sight
- PASS ana: every control is reached by the arrows, always in sight
- PASS ana: Esc goes one step back
- PASS auto: starts on a control in sight
- PASS auto: every control is reached by the arrows, always in sight
- PASS auto: Esc goes one step back
- PASS audit: starts on a control in sight
- PASS audit: every control is reached by the arrows, always in sight
- PASS audit: Esc goes one step back
- PASS trf: starts on a control in sight
- PASS trf: every control is reached by the arrows, always in sight
- PASS trf: Esc goes one step back
- PASS recur: starts on a control in sight
- PASS recur: every control is reached by the arrows, always in sight
- PASS recur: Esc goes one step back
- PASS dash: starts on a control in sight
- PASS dash: every control is reached by the arrows, always in sight
- PASS dash: Esc goes one step back
- PASS ccb: starts on a control in sight
- PASS ccb: every control is reached by the arrows, always in sight
- PASS ccb: Esc goes one step back
- PASS btsn: starts on a control in sight
- PASS btsn: every control is reached by the arrows, always in sight
- PASS btsn: Esc goes one step back
- PASS vch: starts on a control in sight
- PASS vch: every control is reached by the arrows, always in sight
- PASS vch: Esc goes one step back
- PASS fasset: starts on a control in sight
- PASS fasset: every control is reached by the arrows, always in sight
- PASS fasset: Esc goes one step back
- PASS recon: starts on a control in sight
- PASS recon: every control is reached by the arrows, always in sight
- PASS recon: Esc goes one step back

**r60 trf: PASS, 2 checks**

- PASS stock transfer: filled and saved by the keys
- PASS no error in the browser console

**r58: PASS, 29 checks**

- PASS item screen: Enter reaches Save
- PASS T4 item made on the item screen
- PASS godown made
- PASS stock transfer: Enter reaches the button
- PASS counter sale: scan box ready
- PASS bar code twice and a name
- PASS unfinished counter sale asks
- PASS kept, and home
- PASS quotation: every box by Enter
- PASS company window by Enter
- PASS a settings group opens and its first box is reached
- PASS backup window: focus goes in, Tab moves, Esc closes
- PASS restore window: focus goes in, Tab moves, Esc closes
- PASS financial year window: focus goes in, Tab moves, Esc closes
- PASS sheet import window: focus goes in, Tab moves, Esc closes
- PASS company window: focus goes in, Tab moves, Esc closes
- PASS groups window: focus goes in, Tab moves, Esc closes
- PASS reminders window: focus goes in, Tab moves, Esc closes
- PASS PDF errors window: did not open here
- PASS the backup question does not open over a half filled form
- PASS T14 leaving a half filled item form asks
- PASS kept as it was
- PASS "clear it" empties the form
- PASS and opens when nothing is unfinished
- PASS Esc closes it
- PASS new staff: Enter reaches Save
- PASS T1 first page of a new computer: the arrows go over its buttons
- PASS a shortcut opens nothing behind it
- PASS no error in the browser console

**r59: PASS, 20 checks**

- PASS sheet button reached by the keys
- PASS its window opens
- PASS choose-a-file reached
- PASS the save button of the sheet is reached
- PASS two customers came from the sheet
- PASS sales order: after the line the next item
- PASS sales order: kind and item chosen
- PASS sales order saved
- PASS challan: after the line the next item
- PASS challan: kind and item chosen
- PASS challan saved
- PASS purchase order: after the line the next item
- PASS purchase order: kind and item chosen
- PASS purchase order saved
- PASS company details saved by the keys
- PASS new company: its button is next
- PASS the page of the kind of business opens with the keyboard on it
- PASS its first button is reached with the keys in one round
- PASS T23 the new company is open and empty
- PASS no error in the browser console

**r60 sadj: PASS, 2 checks**

- PASS stock adjustment: filled and saved by the keys
- PASS no error in the browser console

**r60 pcount: PASS, 2 checks**

- PASS physical stock: filled and saved by the keys
- PASS no error in the browser console

**r60 bom: PASS, 3 checks**

- PASS material list for production: filled and saved by the keys
- PASS production: filled and saved by the keys
- PASS no error in the browser console

**r60 sal: PASS, 3 checks**

- PASS staff member: filled and saved by the keys
- PASS salary paid: filled and saved by the keys
- PASS no error in the browser console

**r60 chq: PASS, 2 checks**

- PASS cheque: filled and saved by the keys
- PASS no error in the browser console

**r57 3: PASS, 21 checks**

- PASS 1280x720 at 80%: the selection is never hidden
- PASS 1280x720 at 100%: the selection is never hidden
- PASS 1280x720 at 125%: the selection is never hidden
- PASS 1280x720 at 150%: the selection is never hidden
- PASS 1366x768 at 80%: the selection is never hidden
- PASS 1366x768 at 100%: the selection is never hidden
- PASS 1366x768 at 125%: the selection is never hidden
- PASS 1366x768 at 150%: the selection is never hidden
- PASS 1600x900 at 80%: the selection is never hidden
- PASS 1600x900 at 100%: the selection is never hidden
- PASS 1600x900 at 125%: the selection is never hidden
- PASS 1600x900 at 150%: the selection is never hidden
- PASS 1920x1080 at 80%: the selection is never hidden
- PASS 1920x1080 at 100%: the selection is never hidden
- PASS 1920x1080 at 125%: the selection is never hidden
- PASS 1920x1080 at 150%: the selection is never hidden
- PASS 2560x1440 at 80%: the selection is never hidden
- PASS 2560x1440 at 100%: the selection is never hidden
- PASS 2560x1440 at 125%: the selection is never hidden
- PASS 2560x1440 at 150%: the selection is never hidden
- PASS no error in the browser console

**r60 tds: PASS, 2 checks**

- PASS TDS: filled and saved by the keys
- PASS no error in the browser console

**r60 ccb: PASS, 2 checks**

- PASS cost centre and budget: filled and saved by the keys
- PASS no error in the browser console

**r60 acc: PASS, 4 checks**

- PASS ledger account: filled and saved by the keys
- PASS group made while on the account page: filled and saved by the keys
- PASS the new ledger account is in the book
- PASS no error in the browser console

**r60 fx: PASS, 2 checks**

- PASS other currency: filled and saved by the keys
- PASS no error in the browser console

**r60 cash: PASS, 2 checks**

- PASS cash book entry: filled and saved by the keys
- PASS no error in the browser console

**r60 pos: PASS, 2 checks**

- PASS counter sale: filled and saved by the keys
- PASS no error in the browser console

**r60 recur: PASS, 2 checks**

- PASS monthly bill: filled and saved by the keys
- PASS no error in the browser console

**r61 a: PASS, 6 checks**

- PASS Alt+P opens the customer window over the bill
- PASS T31 T32 T33 no key does anything behind the customer window, and nothing typed is lost
- PASS T31 Insert: no new line, the box stays
- PASS T32 Alt+I and Alt+P: still the same customer window
- PASS T33 Ctrl+Delete: the bill keeps its lines
- PASS no error in the browser console

**r61 b: PASS, 12 checks**

- PASS Ctrl+S and F1 behind a window: no bill saved
- PASS a changed shortcut obeys the window too
- PASS Tab and Shift+Tab stay inside the window
- PASS T35 after Esc the same box of the bill is ready
- PASS new item window open
- PASS T35 after the item window too
- PASS keys in the calculator leave the bill alone
- PASS Esc closes only the calculator, same box
- PASS list open
- PASS an open list comes first: no shortcut goes past it
- PASS Esc closes only the list
- PASS no error in the browser console

**r61 c: PASS, 15 checks**

- PASS save, print and line keys in a window that has nothing to save leave the half bill behind it alone
- PASS T34 list, window, question: one Esc closes one
- PASS the question starts on the safe answer
- PASS Esc in the question: the window and its words stay
- PASS closed without saving: back on the same box, the bill unchanged
- PASS T34 three windows: each Esc shows the one before
- PASS a held Esc closes one window only
- PASS F12 then a letter: the window stays
- PASS the bar at the foot does not drop a half filled window
- PASS Close on a half filled window asks first
- PASS Back of the browser on a half filled window asks first
- PASS a red button works on letting go, once
- PASS the same for a button that asks a question of the browser
- PASS from a bill that is only shown, F2 goes to a new bill
- PASS no error in the browser console

**r62 b: PASS, 17 checks**

- PASS T39 65 keys of the browser, Windows and typing: none is accepted
- PASS T39 each says why and names free keys
- PASS T39 the shortcut in use did not change
- PASS T39 an old saved choice of such a key is not used
- PASS the keys offered as free are accepted
- PASS no default uses a key that closes, opens or reloads a browser page
- PASS two shortcuts never share a key
- PASS Help shows the second key of F11 and Alt+D
- PASS Alt+B does what F11 does
- PASS Hindi layout: Alt + the N key opens a new bill
- PASS Hindi layout: Alt + the 1 key opens the sale
- PASS Alt + number pad (typing a sign by its number) opens nothing
- PASS AltGr with a letter is typing, not Ctrl+Alt
- PASS Hindi words are typed whole into the item box
- PASS while a word is being put together no shortcut works
- PASS copy, paste, undo and the like stay with the box
- PASS no error in the browser console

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

**r64 a: PASS, 10 checks**

- PASS a the app keeps itself on the computer
- PASS a T45 without internet, after shutting the whole browser: the app opens with its accounts
- PASS a T45 without internet: a sale, a purchase, a receipt and a payment by keys
- PASS a without internet: h opens its screen
- PASS a without internet: r opens its screen
- PASS a without internet: the reports open
- PASS a T45 shut and opened again, still without internet: every entry is there
- PASS a T45 the internet is back: nothing is doubled, nothing lost
- PASS a and it still keeps itself on the computer
- PASS a no error in the page

**r62 a: PASS, 40 checks**

- PASS a free key is accepted and called changed
- PASS it is really stored, and works
- PASS T36 full: a reason in plain words, no word of success
- PASS T36 full: the earlier shortcut is still stored and still works
- PASS T36 full: the refused key does nothing
- PASS T36 full: "restore defaults" also tells the truth
- PASS T36 denied: a reason in plain words, no word of success
- PASS T36 denied: the earlier shortcut is still stored and still works
- PASS T36 denied: the refused key does nothing
- PASS T36 denied: "restore defaults" also tells the truth
- PASS T36 unknown: a reason in plain words, no word of success
- PASS T36 unknown: the earlier shortcut is still stored and still works
- PASS T36 unknown: the refused key does nothing
- PASS T36 unknown: "restore defaults" also tells the truth
- PASS T36 readonly: a reason in plain words, no word of success
- PASS T36 readonly: the earlier shortcut is still stored and still works
- PASS T36 readonly: the refused key does nothing
- PASS T36 readonly: "restore defaults" also tells the truth
- PASS T36 storage that can not even be read: a reason, and the shortcut in use stays
- PASS T37 the browser's room is really full: not saved, reason given, old one works
- PASS T37 the accounts are untouched
- PASS T38 damaged settings {bad: the app opens, every shortcut has its own key and works
- PASS T38 Keyboard help says it
- PASS T38 damaged settings null: the app opens, every shortcut has its own key and works
- PASS T38 damaged settings []: the app opens, every shortcut has its own key and works
- PASS T38 damaged settings "x": the app opens, every shortcut has its own key and works
- PASS T38 damaged settings 5: the app opens, every shortcut has its own key and works
- PASS T38 damaged settings {"new":5,"home":null,"list":{}}: the app opens, every shortcut has its own key and works
- PASS T38 damaged settings {"nosuch":"Alt+J"}: the app opens, every shortcut has its own key and works
- PASS T38 damaged settings {"new":"Ctrl+W","home":"Enter"}: the app opens, every shortcut has its own key and works
- PASS T38 Keyboard help says it
- PASS T38 damaged settings {"new":"Alt+J","home":"Alt+J"}: the app opens, every shortcut has its own key and works
- PASS T38 damaged settings {"new":"Alt+H"}: the app opens, every shortcut has its own key and works
- PASS T38 damaged settings {"__proto__":{"new":"Alt+J"}}: the app opens, every shortcut has its own key and works
- PASS T38 "restore defaults" clears the damage
- PASS T40 after opening the app again the shortcut is the same and works
- PASS T40 the old key no longer does it
- PASS a key in use is refused, with its use and free keys
- PASS changed in another window of the app: this one follows
- PASS no error in the browser console

**r64 b: PASS, 13 checks**

- PASS b the app keeps itself on the computer
- PASS b the app is really installed (test profile, name "KB Test App")
- PASS b it opens in its own window, without the browser's bars
- PASS b T45 without internet, after shutting the whole browser: the app opens with its accounts
- PASS b T45 without internet: a sale, a purchase, a receipt and a payment by keys
- PASS b without internet: h opens its screen
- PASS b without internet: r opens its screen
- PASS b without internet: the reports open
- PASS b T45 shut and opened again, still without internet: every entry is there
- PASS b T45 the internet is back: nothing is doubled, nothing lost
- PASS b and it still keeps itself on the computer
- PASS b no error in the page
- PASS b the test app is taken off again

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

**r64 c: PASS, 7 checks**

- PASS c the app keeps itself on the computer
- PASS c the older version opens first, with its accounts
- PASS c the new version is offered or put on, never by dropping the accounts
- PASS c the service worker of the new files works with the old store
- PASS c one whole version runs, old or new, not a mixture
- PASS c the accounts are the same after it
- PASS c no error in the page

**r65 a: PASS, 7 checks**

- PASS T46 220 times open and shut by keys (the customer window 100 times): each time open, and back on the same box
- PASS T46 the bill is the same
- PASS T46 no listener is left over
- PASS T46 the page does not grow
- PASS T46 no window is remembered by mistake
- PASS one key still does its work once
- PASS no error in the browser console

**r65 b: PASS, 3 checks**

- PASS T47 140 times into a report line and back by keys (trial balance 100 times): always the same line, nothing left over
- PASS T47 the figures are the same
- PASS no error in the browser console

**r65 d: PASS, 11 checks**

- PASS T50 login by keys
- PASS T50 a sale, a purchase, a receipt and a payment
- PASS T50 dues, cash and stock are right to the rupee
- PASS T50 trial opened from the search
- PASS T50 stock summary opened from the search
- PASS T50 day book opened from the search
- PASS T50 yesterday's and today's bills open from the register
- PASS T50 the backup of the evening is made and read back
- PASS T50 not one click of a mouse
- PASS T50 the next morning: login, and everything is there
- PASS no error in the page

**r65 e: PASS, 14 checks**

- PASS in 18 screens the keys stop only at things that are there, usable and in sight
- PASS decimals by the number pad
- PASS a quantity below zero: the app asks first and saves nothing by itself
- PASS Esc goes back to the bill with what was typed
- PASS select all, copy and paste in a box
- PASS undo in a box
- PASS Home, arrow and Delete edit the text and do not leave the box
- PASS keys without a pause all arrive in the same box
- PASS Enter in the search box with nothing found: nothing is saved or opened
- PASS Esc empties the search and the bill is still there
- PASS F1 six times at once: one bill
- PASS Ctrl+S five times at once: one receipt
- PASS a receipt is never below zero: the box does not take the minus sign, and what it shows is what is saved
- PASS no error in the browser console

**r66: PASS, 12 checks**

- PASS 1280x720: line 12 of the bill, every box of the window and the way back are in sight
- PASS 1366x768: line 12 of the bill, every box of the window and the way back are in sight
- PASS 1920x1080: line 12 of the bill, every box of the window and the way back are in sight
- PASS 1920x1080 at 125%: line 12 of the bill, every box of the window and the way back are in sight
- PASS 1920x1080 at 150%: line 12 of the bill, every box of the window and the way back are in sight
- PASS 1366x768 at 125%: line 12 of the bill, every box of the window and the way back are in sight
- PASS scanner (played by fast keys): the item of the code comes into the line
- PASS counter billing: three scans, two items, right quantity
- PASS a scan while a window is open does not reach the counter behind it
- PASS Ctrl+P in the preview prints once
- PASS the page for the printer can be made (as a PDF)
- PASS no error in the browser console

**r65 c: PASS, 5 checks**

- PASS T48 100 quick bills: exactly 100 in the stored book, 100 numbers
- PASS T48 party, item, quantity, rate and total of every one
- PASS T48 the two customers owe exactly the sum
- PASS T48 stock went down by what was sold
- PASS no error in the browser console

**r67: PASS, 23 checks**

- PASS interest: the rate box is reached
- PASS Enter goes to the days
- PASS Enter goes to Save
- PASS rate and days are stored
- PASS the Charge button of the bill is reached
- PASS interest is in the ledger once, 70 days at 18%
- PASS the customer owes that much more
- PASS the same interest can not be charged again
- PASS approval: the first tick is reached
- PASS approval: Save is reached
- PASS the rule is stored
- PASS a staff bill with 20% discount waits for the owner and is not in the books
- PASS a staff bill without discount is saved at once
- PASS a second one waits too
- PASS staff find no Approve button
- PASS the owner reaches Reject
- PASS rejected by keys: the newest is sent back, no bill made
- PASS the owner reaches Approve
- PASS approved by keys: the bill is in the books, once
- PASS and stored
- PASS the staff reach "change and send again"
- PASS the bill opens again as it was
- PASS no error in the browser console

**r68 a: PASS, 23 checks**

- PASS normal save: stored, in use, called changed
- PASS read 5 fails after a good read back: what is stored and what is in use agree, and the message is true
- PASS read 6 fails after a good read back: what is stored and what is in use agree, and the message is true
- PASS read 7 fails after a good read back: what is stored and what is in use agree, and the message is true
- PASS the read back itself fails: not called changed, the old one is back in both places
- PASS every read fails: a reason, old shortcut in both places
- PASS every read fails: "restore defaults" is not called done
- PASS the write fails: a reason, old shortcut in both places
- PASS the write fails: "restore defaults" is not called done
- PASS the store is full: a reason, old shortcut in both places
- PASS the store is full: "restore defaults" is not called done
- PASS putting in use fails: rolled back in both places and said so
- PASS putting in use does nothing, without an error: noticed, rolled back
- PASS the same for "restore defaults"
- PASS going back fails too: no word of success; what runs and what is stored are both named
- PASS after opening again: the same
- PASS restore defaults: stored and in use
- PASS and after opening again
- PASS two windows: the first follows a change made in the second
- PASS two windows: a key taken in the other window is refused here
- PASS two windows: both changes are kept, neither overwrites the other
- PASS two windows: defaults restored in one are the defaults in both
- PASS no error in the browser console

**r68 b: PASS, 22 checks**

- PASS damaged settings {"save":{"toString":null}}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":{"toString":null,"valueOf":null},"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":{"toString":"x"},"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":[],"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":["Alt+K"],"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":true,"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":false,"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":12,"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":1e999,"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":null,"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":"","new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":{"a":{"b":[{"toString":null}]}},"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":"Ctrl+W","new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":"Alt+J","new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"__proto__":{"save":"Alt+K"},"constructor":{"toString":null: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"toString":null,"hasOwnProperty":5,"new":"Alt+J"}: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings {"save":: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings [{"toString":null}]: the app opens, the damaged one falls back, the sound one stays, keys work
- PASS damaged settings : the app opens, the damaged one falls back, the sound one stays, keys work
- PASS the books are untouched
- PASS no error in the browser console

**r76 a: PASS, 28 checks**

- PASS vouchers: opens with the keys inside, Tab moves on, always in sight
- PASS vouchers: the arrows move
- PASS vouchers: Esc does not lose the keys
- PASS many bills: opens with the keys inside, Tab moves on, always in sight
- PASS many bills: the arrows move
- PASS many bills: Esc does not lose the keys
- PASS loans: opens with the keys inside, Tab moves on, always in sight
- PASS loans: the arrows move
- PASS loans: Esc does not lose the keys
- PASS assets: opens with the keys inside, Tab moves on, always in sight
- PASS assets: the arrows move
- PASS assets: Esc does not lose the keys
- PASS prepaid: opens with the keys inside, Tab moves on, always in sight
- PASS prepaid: the arrows move
- PASS prepaid: Esc does not lose the keys
- PASS bad debt: opens with the keys inside, Tab moves on, always in sight
- PASS bad debt: the arrows move
- PASS bad debt: Esc does not lose the keys
- PASS checking: opens with the keys inside, Tab moves on, always in sight
- PASS checking: the arrows move
- PASS checking: Esc does not lose the keys
- PASS voucher settings: opens with the keys inside, Tab moves on, always in sight
- PASS voucher settings: the arrows move
- PASS voucher settings: Esc does not lose the keys
- PASS currency: opens with the keys inside, Tab moves on, always in sight
- PASS currency: the arrows move
- PASS currency: Esc does not lose the keys
- PASS no error in the browser console

**r76 b: PASS, 12 checks**

- PASS new voucher window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS temporary voucher window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS new loan window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS loan window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS new asset window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS asset window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS prepaid window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS bad debt window: keys stay inside, nothing behind opens, Esc closes and the place comes back
- PASS a loan made with the keys only
- PASS an asset made with the keys only
- PASS a voucher typed and saved with Ctrl+S
- PASS no error in the browser console

**r76 c: PASS, 4 checks**

- PASS hi: every new screen has clean text in its own language and 8 PDF buttons make a file
- PASS en: every new screen has clean text in its own language and 8 PDF buttons make a file
- PASS staff without the approval of the owner change nothing here
- PASS no error in the browser console
