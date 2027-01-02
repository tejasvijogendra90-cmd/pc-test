# Rights of people and the record of work

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**10 runs, 10 passed, 169 checks.**

Rights are looked at again by the service at every work; hiding a button is only help for the eye.

| | One computer | Service for several |
|---|---|---|
| Where the record stands | in the same browser | on the server computer |
| Change, taking out, putting in between, cutting the end | seen (r148) | seen (r126 e3) |
| An expert on that computer | can forge it | cannot from a counter |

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

**r126 a: PASS, 11 checks**

- PASS d1 nine roles: make a bill, change it, delete it, purchase, receipt, stock, settings, see the purchase rate
- PASS d2 export, backup, bringing back, people and the record: only who may
- PASS d3 the most discount of one person: 5 % passes, 6 % waits for the owner; another person with the rule of the shop (10 %) passes 6 %
- PASS d4 the limit is seen with the person and may be taken away again; a wrong number is not taken
- PASS d5 an old date: allowed, refused by days, allowed for who has the right
- PASS e1 found by kind of work: made, changed, cancelled, stock, discount, people
- PASS e2 found by computer, person, voucher and day; the line says who, where, when, before and after
- PASS e3 nobody can change or wipe the record: not through the service, not in the file itself
- PASS e4 no password in the record, also when one is changed
- PASS c1 one receipt, its button pressed ten times and the answer lost twice: written once
- PASS d6 a company is closed only by the owner, with its name and the password; a checked backup first; nothing is erased; the server computer opens it again

**r126 b: PASS, 7 checks**

- PASS n1 connected: the card says so, with the last time and nothing waiting
- PASS n2 the server goes away: the strip and the card say it plainly, with the reason and the button
- PASS n3 a bill typed now is kept as one waiting entry, and a second one is not taken
- PASS n4 the network is back and "try now" pressed: that one bill is saved once, the strip goes
- PASS n5 the page is closed while an entry waits and opened again: it is still there and is saved once
- PASS n6 the record on the screen by kind of work and by computer
- PASS n7 a new person with the role "Billing Operator" and 5 % as the most discount, on the screen

**r148: PASS, 18 checks**

- PASS a0 the sums of the seal are the known ones
- PASS a1 after work and a save everything fits
- PASS a2 also after opening the app again, and the page says so
- PASS b1 an entry changed
- PASS b2 a name changed
- PASS b3 the time changed
- PASS b4 the details changed
- PASS b5 one taken out of the middle
- PASS b6 one put in between
- PASS b7 two changed places
- PASS b9 the very first one changed
- PASS b10 the very first one taken out
- PASS b8 the last one cut off
- PASS c1 more entries than the book holds: the older ones move to the side store and still fit
- PASS c2 a backup brought back is not taken for tampering
- PASS c2b a much older backup: the work goes on from there, nothing is called tampered; a change in the side store is still seen
- PASS c3 a book of the version before, without seals: nothing is called tampered
- PASS no error in the browser console
