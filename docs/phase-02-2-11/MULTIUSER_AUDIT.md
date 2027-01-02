# Several computers

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**22 runs, 22 passed, 257 checks.** **All of it SIMULATED**: separate browser programs and services on one computer. A real shop network with two computers: NOT TESTED.

Five licences of 15 computers each (15, 30, 45, 60, 75), the last place, stopping and switching on: r125 b10 to b22. Two people on one bill, numbers, stock, the network cut off: r95, r108, r109.

## The checks

**r94: PASS, 40 checks**

- PASS 113-120 company, person, device, voucher, item, year: each its own lasting id; revision, who and when
- PASS 123/2 2 sessions save bills at the same time, all with the same number typed
- PASS 123/5 5 sessions save bills at the same time, all with the same number typed
- PASS 123/10 10 sessions save bills at the same time, all with the same number typed
- PASS 127 the number that was changed is told, and the money entry of the bill follows it
- PASS 133 the last piece at two counters: one sale, one clear refusal
- PASS 134 two godowns at the same time; the goods of one are not sold from the other
- PASS 124-125 the same bill opened by two people: the second save is refused, the first stays
- PASS 125b different fields of one customer by two people: both stay; the same field: refused
- PASS 126-132 the save button pressed five times: one bill, the same answer each time
- PASS 126b the same request id with another content, or by another person, is refused
- PASS 129-130 a fault in the middle of a save: nothing of it is written, no number is used up
- PASS 131 the line breaks after the save, before the answer: the same request again gives one bill
- PASS 131b the service stops and starts again: every saved bill is there, the session goes on
- PASS 135-136 another company: its data is neither seen nor touched
- PASS 137 a person for one year only; a closed year for nobody
- PASS 141 thirteen ready roles
- PASS 145 a cashier never receives the purchase rate or the profit, not even in the network answer
- PASS 145b the cost of a cashier bill is filled in by the service
- PASS 144-147 requests sent past the screen are refused by the service
- PASS 142-143 an own role, and one right more or less for one person
- PASS 148-150 a role changed or an account switched off counts at the next request; the history stays
- PASS 151 the last owner cannot be switched off or lowered; an administrator cannot touch an owner
- PASS 152-154 passwords are kept only as a salted hash, the session key only as a hash
- PASS 154-155 wrong passwords are slowed down; logout and time end a session
- PASS 156-160 counter, own settings, own godown, own number series, own work of the day
- PASS 161-168 the trail tells who, when, from where, before, after and why
- PASS 169-171 too much discount or amount waits for the owner; approved once, or refused with a reason
- PASS 171b an entry that could not be saved anyway is refused at once and never waits for the owner
- PASS 172 an old date needs the right for it
- PASS 174 the trail cannot be changed or deleted, and tampering from outside is noticed
- PASS 175 search by person, voucher, list and time
- PASS 176 no password, PIN or key in the trail
- PASS 179 what one save changed stands together: bill and stock
- PASS 128 an account voucher and its entries keep one shared number
- PASS 112 only this computer and its own pages are answered; the inner files are not given out
- PASS 145c changes reach the others by themselves
- PASS 189-193 automations: one window only gets the same run; the right to change them; a notice with money is not sent to a cashier; everyone marks as read only for themself
- PASS backup a copy of the whole store reads back whole
- PASS end after everything: stock = opening less every bill, numbers unique, the trail whole

**r95 a: PASS, 9 checks**

- PASS 106 the first book comes from one computer and opens the same on the other
- PASS 123 a bill of counter 1 appears at counter 2 by itself
- PASS 127 both save a bill at the same moment: two numbers, one shared stock
- PASS 133 the last piece at both counters: one bill, one message, and the refused bill stays on the screen
- PASS 124-125 the same bill open at both counters: warned while open, the later save refused, the earlier one stays
- PASS 145 the window of a cashier: no purchase rate, no profit, no reports; a sale works
- PASS 146 a cashier who gets past the screen is still refused, and the window goes back
- PASS end the books of all windows agree with the service
- PASS console no error in the browser console

**r95 c: PASS, 5 checks**

- PASS 141-143 the owner adds a person and an own role on the screen
- PASS 177-180 the trail on the screen: search, before and after, what else changed, the day of the owner
- PASS 148 switched off while working: the window locks at once, the next person sees only their own
- PASS 155 logging out empties the window
- PASS console no error in the browser console

**r95 b: PASS, 7 checks**

- PASS 129-131 the answer is lost on the way: the entry waits, is saved once by itself, and nothing is typed twice
- PASS 138-140 the service is off: a clear sign, a clear message, no half entry; it comes back by itself
- PASS 168 deleting asks for the reason; without it nothing is deleted
- PASS purchase a purchase made, changed and seen at the other counter; the person needs no right to delete for it
- PASS voucher a payment and a voucher of many lines reach the other counter; the trial balance stays level
- PASS 169 a discount above the limit goes to the owner from the screen, and is saved after the yes
- PASS console no error in the browser console

**r95 d: PASS, 4 checks**

- PASS 193 two windows open: an automation runs once, its notice reaches both
- PASS 267 the app of phase 02 a book really made by the app of phase 02 goes into the service and comes back the same
- PASS 267 app 1.1.10 a book really made by app 1.1.10 goes into the service and comes back the same
- PASS console no error in the browser console

**r108: PASS, 28 checks**

- PASS a1 an address of the internet, or all addresses at once, is refused
- PASS a2 the connection is locked with TLS 1.2 or newer and the shop's own certificate is proved
- PASS a3 without the shop's certificate a computer does not trust the connection
- PASS a4 the shop's certificate cannot vouch for an address of the internet
- PASS a5 an open (not locked) connection gets nothing at the network door
- PASS a6 the door of this computer stays closed to the network address
- PASS b1 a computer that is not joined sees the joining page only: no app file, no login, no book
- PASS b2 only the owner makes a code or sees the list
- PASS b3 five wrong codes use up the right one
- PASS b4 a code is dead after ten minutes
- PASS b5 the right code joins the computer, once; the key is kept where pages cannot read it
- PASS b6 too many wrong tries are slowed down
- PASS b7 the joined computer still needs a person's login
- PASS b8 a stolen login is of no use on a computer that is not joined
- PASS b9 another host name or another page as the sender is refused
- PASS c2 2 joined computers save 4 bills each at the same moment, all with the same number typed: every bill once, numbers unique, stock exact
- PASS c5 5 joined computers save 4 bills each at the same moment, all with the same number typed: every bill once, numbers unique, stock exact
- PASS c10 10 joined computers save 4 bills each at the same moment, all with the same number typed: every bill once, numbers unique, stock exact
- PASS d1 the answer is lost on the way: sent again, the bill is there once
- PASS d2 the server is off: the entry is told as not reached; after it is on again the same computers go on without a new code, and the entry is saved once
- PASS e1 two computers change the same bill: the first is kept, the second is told
- PASS e2 an accountant from the network has no more rights than at the server
- PASS f1 a computer that is taken off is locked out at once, also in a request that was waiting
- PASS f2 joining and taking off are in the record with the name, never with the code
- PASS g1 when the address of the server changes, the shop keeps its certificate and only the server's own is new
- PASS g2 the server's certificate is made new before it ends
- PASS g3 the key of the shop is never given out at either door
- PASS end after everything: stock = opening less every bill, numbers unique, the trail whole

**r109: PASS, 10 checks**

- PASS a1 the owner sees the address, the fingerprint and makes a code on the page of people
- PASS a2 the new computer shows only the joining page; a wrong code is told, the right one opens the login
- PASS a3 the page is a safe one for the browser, so the licence can be proved there too
- PASS b1 a bill at the joined counter comes to the server's window by itself
- PASS b2 both counters save at the same moment: two bills with two numbers, stock exact
- PASS b3 the counter's name stands in the record of the bill
- PASS c1 the server goes off: the counter says so clearly, and the bill is not lost
- PASS c2 the server is on again: the waiting bill is saved once, by itself, without a new code
- PASS d1 the computer is taken off: its window goes back to the joining page and shows no book
- PASS console no error in the browser console

**r125 b: PASS, 10 checks**

- PASS c1 without the program no page asks this computer anything, also not at a login
- PASS c2 an account is made and the plan for several people bought
- PASS c3 opened from the shortcut of the program: the app knows the computer by itself and says so
- PASS c4 the page shows the numbers and the history
- PASS c5 practice data is there in two places of the browser beside the real data
- PASS c6 the page of the uninstaller asks first; "keep" erases nothing
- PASS c6b a link with "auto" from anywhere else, with no uninstaller waiting: it asks, nothing is erased
- PASS c7 taken off with "erase": the uninstaller waits, the page erases only the practice data and tells it
- PASS c7b the real books beside it are the same, store by store
- PASS console no error in the browser console

**r125 a: PASS, 15 checks**

- PASS b1 the Windows program answers the app's page, and its key stays the same after a restart
- PASS b2 other pages, pages without a name and other words get nothing
- PASS b3 the key cannot be taken out of Windows
- PASS b4 a browser that is logged in already is known as this computer as soon as the program is there; the second one is the same computer without a code
- PASS b5 a proof made for one browser is of no use to another, nor a false one
- PASS b6 two browsers joined with a code before stay together when the program comes
- PASS b7 a blocked computer stays blocked, also for a new browser on it
- PASS b8 putting it on and taking it off again (test folder): the file comes and goes, and without the erasing page it says honestly that nothing was erased
- PASS b20 one licence 15, two 30, three 45, four 60, five 75 computers
- PASS b21 75 computers come in, the 76th does not (Simulated)
- PASS b22 two computers ask for the last place at the same moment: only one gets it (20 times)
- PASS b23 the counts of the page: all, working, open now, closed now, free, blocked
- PASS b24 every licence keeps its own dates; when fewer remain the owner chooses, and no data is taken away
- PASS b25 the history shows what was done with the computers, newest first, and nothing of another account
- PASS b26 nothing needless is kept about a computer
