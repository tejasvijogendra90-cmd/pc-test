# Several people at once: the tests

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `e33e6f5`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

**Simulated.** All "computers" are programs on one computer that write at the same time. Real networks with cables, routers and wireless were not tested: NOT TESTED.

## The checks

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

**r95 b: PASS, 7 checks**

- PASS 129-131 the answer is lost on the way: the entry waits, is saved once by itself, and nothing is typed twice
- PASS 138-140 the service is off: a clear sign, a clear message, no half entry; it comes back by itself
- PASS 168 deleting asks for the reason; without it nothing is deleted
- PASS purchase a purchase made, changed and seen at the other counter; the person needs no right to delete for it
- PASS voucher a payment and a voucher of many lines reach the other counter; the trial balance stays level
- PASS 169 a discount above the limit goes to the owner from the screen, and is saved after the yes
- PASS console no error in the browser console

**r95 c: PASS, 5 checks**

- PASS 141-143 the owner adds a person and an own role on the screen
- PASS 177-180 the trail on the screen: search, before and after, what else changed, the day of the owner
- PASS 148 switched off while working: the window locks at once, the next person sees only their own
- PASS 155 logging out empties the window
- PASS console no error in the browser console

**r95 d: PASS, 4 checks**

- PASS 193 two windows open: an automation runs once, its notice reaches both
- PASS 267 the app of phase 02 a book really made by the app of phase 02 goes into the service and comes back the same
- PASS 267 app 1.1.10 a book really made by app 1.1.10 goes into the service and comes back the same
- PASS console no error in the browser console

**r117: PASS, 7 checks**

- PASS n15 15 counters save 6 bills each at the same time, from three godowns, 1 of 6 pieces without charge: all are there, numbers differ, every godown agrees
- PASS n30 30 counters save 6 bills each at the same time, from three godowns, 1 of 6 pieces without charge: all are there, numbers differ, every godown agrees
- PASS same 30 counters open the same bill and save it at the same moment: one is kept, 29 are told
- PASS press the same save sent by one counter 10 times (nobody knew whether it went): one bill
- PASS free purchase with goods without charge into a godown and its part return: 24 in, 6 out
- PASS cut killed three times in the middle: each bill that was answered is there; those without an answer are sent again with the same mark and stand once; nothing half, stock agrees
- PASS after after the cuts the normal service goes on: a new bill is saved

**r126 b: PASS, 7 checks**

- PASS n1 connected: the card says so, with the last time and nothing waiting
- PASS n2 the server goes away: the strip and the card say it plainly, with the reason and the button
- PASS n3 a bill typed now is kept as one waiting entry, and a second one is not taken
- PASS n4 the network is back and "try now" pressed: that one bill is saved once, the strip goes
- PASS n5 the page is closed while an entry waits and opened again: it is still there and is saved once
- PASS n6 the record on the screen by kind of work and by computer
- PASS n7 a new person with the role "Billing Operator" and 5 % as the most discount, on the screen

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
