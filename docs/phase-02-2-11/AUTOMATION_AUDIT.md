# Automations

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**16 runs, 16 passed, 196 checks.**

They run while the app is open. What fell due while it was shut is done at the next start (r96). In shared work the server computer does it (r101 c).

## The checks

**r96 1/4: PASS, 10 checks**

- PASS 201 stock at or below its minimum
- PASS 205 a supplier is to be paid
- PASS 210 EMI near its date
- PASS 218-227 a supplier bill entered twice
- PASS 224 the important work of today in one notice, on the first screen too
- PASS 185 an own rule on stock tells when the line is crossed, not at every sale
- PASS 195 no rule starts itself or another without end
- PASS 200 the main switch stops everything; switched on again it goes on
- PASS 71 the close of a year keeps the rules, their history, what ran and the notices
- PASS no error in the browser console

**r96 2/4: PASS, 9 checks**

- PASS 202 stock about to run out
- PASS 207-208 purchase suggestion and what sells again and again
- PASS 211 regular costs
- PASS 219 wrong or missing GST details
- PASS 225 a rate far from the last one
- PASS 186-187 every day, every week, every month
- PASS 196 the preview shows and saves nothing
- PASS 228-230 notices: the bell, read and unread, search, old ones stay
- PASS no error in the browser console

**r96 3/4: PASS, 9 checks**

- PASS 203 before the expiry: each step told once
- PASS 209 the rent: a proposal, never in the accounts by itself
- PASS 212-216 the reports of the day
- PASS 220-222 backup: reminder, a real copy, and a clear word when it fails
- PASS 226 doubtful bills read from PDF
- PASS 190-193 the app was closed: the last missed check runs once, a report for each missed day; nothing runs twice
- PASS 197-189 a rule that writes a voucher waits for the owner when staff makes it; staff without the right sees no screen
- PASS 181-191 the screens: list, switch on, last and next run, own rule by the form
- PASS no error in the browser console

**r99 a: PASS, 23 checks**

- PASS 046 main store: 10 sold and 2 given without charge take 12 out; the full return brings 12 back
- PASS 046 the same in another godown, and the main store does not move
- PASS 047 a part return with 1 of the 2 given without charge
- PASS 048 the return is changed and then deleted: the stock follows each time
- PASS 047 more than what is left of the bill cannot come back, goods without charge counted
- PASS 045 two counters return the same bill at the same moment: one is saved
- PASS 063 an entry whose stock does not agree with its lines is refused by the service itself
- PASS 052 a sale of more than is left
- PASS 053 a purchase return of more than is left
- PASS 054 a stock adjustment below zero, and one that fits
- PASS 055 a move of more than the godown has, though the shop has enough in all
- PASS 056 making goods: what is used up has to be there
- PASS 057 a purchase whose goods are sold already cannot be deleted
- PASS 058 its quantity cannot go below what is sold; a smaller cut is allowed
- PASS 059 a return cannot be deleted when the returned goods were sold again
- PASS 060 the godown of a bill is changed: the new one is looked at, the old one gets its goods back
- PASS 060 the godown of a purchase is changed: the old godown must still have what it sold
- PASS 061 a bill of two items is changed: every item it touched before and after is looked at
- PASS 064-065 a refused entry leaves nothing behind: no bill, no money entry, no ledger entry, no stock change
- PASS 062 the owner allows selling below zero: saved; switched back on: refused, but an entry that makes it better is taken
- PASS 049-050 stock report = every godown added up, for every item, worked out two ways
- PASS 066 the last piece, asked for by 10 counters at once, with 1 given without charge each
- PASS 051 a service item has no stock and is never stopped

**r99 b: PASS, 13 checks**

- PASS 068, 074 a run has its own id and goes PENDING, RUNNING, SUCCESS; what it wrote is saved in the same step
- PASS 072 a run that is done is never given out again, not even much later
- PASS 069 a computer goes off after taking a run: nobody else gets it during the lease
- PASS 070 after the lease another computer finds it in the open list with what it was about, and takes it
- PASS 073 the first computer wakes up and wants to save its result: refused with everything it wrote
- PASS 073 the answer is lost and the same request comes again: written once
- PASS 071 stopped in the middle again and again: three tries, then FAILED with the reason
- PASS 071 the person presses "try again" on a failed run: it runs once more
- PASS 068 RETRY waits for its time, then runs; its fault is kept
- PASS 068, 075 a rule is switched off: what is open is CANCELLED with the reason and never runs
- PASS 074 ten windows ask at once: one gets it
- PASS 069 the service itself is stopped and started while a run is open: it is still known
- PASS 067 a result without a run, or a made-up one, is refused

**r99 c: PASS, 12 checks**

- PASS 076 a backup is made beside the data file, checked, and listed only with this company
- PASS 077 only the owner may bring a backup back
- PASS 078 everybody who is working is told, and has time to save first
- PASS 079 after that time no new entry is taken, and it says who is doing what
- PASS 080, 082 the book is the backup again record by record; today's book was kept first; stock and trail are whole
- PASS 079 work goes on after it; the number of a bill that went away is not given to a new one
- PASS 078 the other windows hear of what changed through the usual way
- PASS 081 a damaged backup: refused, the present book as it was, and work goes on
- PASS 081 a file that is no data file at all, and a name from outside the folder
- PASS 082 the book brought back does not match in the last check: all of it is taken back
- PASS 076 the daily copy: once a day, only after a change, the last 14 are kept
- PASS 077 a hold that was forgotten ends by itself

**r96 4/4: PASS, 9 checks**

- PASS 204-206 a customer is to pay; overdue; the part already paid is taken off
- PASS 209b three months closed: three rent proposals, each on its own date; a cancelled one does not come back
- PASS 217 stock below zero
- PASS 223 unfinished at the end of the day
- PASS 183-184 an own rule: when a bill is saved, if above 5000 and to Mohan, then a notice
- PASS 192-194 a fault: tried again after 5 and 15 minutes, then a clear notice; "try again" works after the cause is gone
- PASS 198-199 each has its own identity; every change stays in its history; a deleted one keeps it
- PASS single nothing is on until the person switches it on, and without the right nothing can be changed
- PASS no error in the browser console

**r100 a: PASS, 12 checks**

- PASS 046, 050 bill of 10 and 2 without charge from a godown, full return into it: 12 out, 12 in; stock report the same
- PASS 052 a sale above the stock of its godown, though the shop has enough: not kept, the bill stays on the screen
- PASS 054 stock adjustment
- PASS 055 a move from a godown that has less
- PASS 056 making goods with too little of a part
- PASS 057-058 a purchase whose goods are sold: neither deleted nor made smaller than what is sold; a small cut is fine
- PASS 059 a return whose goods were sold again cannot be deleted
- PASS 060 the godown of a bill is changed to one that has nothing
- PASS 062 the switch is off (as shops have it today): the entry is saved with a warning only
- PASS 062 already below zero, switch on: an entry that makes it better is saved
- PASS 064-065 a refused entry leaves the whole book as it was
- PASS no error in the browser console

**r100 b: PASS, 10 checks**

- PASS 069-070 the app was shut in the middle of a run: the next start finds it, says so and runs it once
- PASS 071 cut off three times: it stops trying and tells
- PASS 072-073 it had finished before the app was shut: nothing is made a second time
- PASS 070 the proposal was written but its run was not: tried again, and no second proposal
- PASS 069 what waited in line when the app was shut is still in line at the next start
- PASS 075 switched off: what was open is cancelled with who and why, the card says why it does not run
- PASS 075 the main switch is off: every card says so
- PASS 068 a fault: tried again later, its reason kept, the third time it fails
- PASS 068 the record of runs shows every state in words
- PASS no error in the browser console
