# All tests of phases 2.2.1 to 2.2.5

A product by REJOTEJ SOFTWARE. Version 1.1.11, not live, not merged.

Written by `tools/test-report.js` from `lekha-tests/results/commercial`; nothing here is typed by hand. `node tools/test-report.js --check` compares the numbers again.

- App build tested (SHA-256 of index.html): `04754745f7caee93acf09013442614798399813d1a283595f21b5860196d9e97`
- Commit of the tests: `9734d04`, `1e4f708`
- Started 2026-12-30T13:15:27.307Z, Node v26.13.0, Google Chrome, version 159.0.8154.113
- All people, shops, payments and papers in the tests are invented. Tests with several "computers" are simulated on one computer.

**Runs 171: PASS 171, FAIL 0, KNOWN FAIL 0, NOT TESTED 0. Checks passed 4015. Older runs 155: PASS 155. New different checks 338.**

| Group | Runs | PASS | FAIL | KNOWN FAIL | NOT TESTED | Checks passed |
|---|---|---|---|---|---|---|
| A: keyboard (phase 01) | 48 | 48 | 0 | 0 | 0 | 859 |
| B: 123 values beside app 1.1.10 | 1 | 1 | 0 | 0 | 0 | 2 |
| C: accounting (phase 02) | 16 | 16 | 0 | 0 | 0 | 202 |
| D: golden company, and going back | 2 | 2 | 0 | 0 | 0 | 22 |
| E: phases 02.1, 02.2 and 2.2.1 to 2.2.5 | 61 | 61 | 0 | 0 | 0 | 674 |
| F: files older than these | 43 | 43 | 0 | 0 | 0 | 2256 |

## Run again

The first result is kept and shown. Same app build.

| Run | In the whole run | Again, alone |
|---|---|---|
| r56 b | PASS 11 | PASS 11 |
| r56 a | PASS 11 | PASS 11 |
| r88 a | PASS 9 | PASS 9 |
| r88 b | PASS 4 | PASS 4 |
| r92 1/3 | PASS 6 | PASS 6 |
| r92 2/3 | PASS 5 | PASS 5 |
| r92 3/3 | PASS 5 | PASS 5 |
| r2 | PASS 96 | PASS 96 |
| r24 | FAIL 0, 1 failed | PASS 11 |
| r23 | PASS 44 | PASS 44 |

## Not tested, and said so

| What | Why | Status |
|---|---|---|
| Two real computers in a real shop network | not available here | NOT TESTED |
| Printing on real paper, colour and black | no printer used; PDF pages were looked at | NOT TESTED |
| The payment gateway's own test mode | needs the owner's test key | NOT TESTED |
| Real payment | forbidden in this phase | NOT TESTED |
| Sending real email | the code is put into a test box | NOT TESTED |

## The new checks one by one

| Run | Check | Result |
|---|---|---|
| r99 a | 046 main store: 10 sold and 2 given without charge take 12 out; the full return brings 12 back | PASS |
| r99 a | 046 the same in another godown, and the main store does not move | PASS |
| r99 a | 047 a part return with 1 of the 2 given without charge | PASS |
| r99 a | 048 the return is changed and then deleted: the stock follows each time | PASS |
| r99 a | 047 more than what is left of the bill cannot come back, goods without charge counted | PASS |
| r99 a | 045 two counters return the same bill at the same moment: one is saved | PASS |
| r99 a | 063 an entry whose stock does not agree with its lines is refused by the service itself | PASS |
| r99 a | 052 a sale of more than is left | PASS |
| r99 a | 053 a purchase return of more than is left | PASS |
| r99 a | 054 a stock adjustment below zero, and one that fits | PASS |
| r99 a | 055 a move of more than the godown has, though the shop has enough in all | PASS |
| r99 a | 056 making goods: what is used up has to be there | PASS |
| r99 a | 057 a purchase whose goods are sold already cannot be deleted | PASS |
| r99 a | 058 its quantity cannot go below what is sold; a smaller cut is allowed | PASS |
| r99 a | 059 a return cannot be deleted when the returned goods were sold again | PASS |
| r99 a | 060 the godown of a bill is changed: the new one is looked at, the old one gets its goods back | PASS |
| r99 a | 060 the godown of a purchase is changed: the old godown must still have what it sold | PASS |
| r99 a | 061 a bill of two items is changed: every item it touched before and after is looked at | PASS |
| r99 a | 064-065 a refused entry leaves nothing behind: no bill, no money entry, no ledger entry, no stock change | PASS |
| r99 a | 062 the owner allows selling below zero: saved; switched back on: refused, but an entry that makes it better is taken | PASS |
| r99 a | 049-050 stock report = every godown added up, for every item, worked out two ways | PASS |
| r99 a | 066 the last piece, asked for by 10 counters at once, with 1 given without charge each | PASS |
| r99 a | 051 a service item has no stock and is never stopped | PASS |
| r99 b | 068, 074 a run has its own id and goes PENDING, RUNNING, SUCCESS; what it wrote is saved in the same step | PASS |
| r99 b | 072 a run that is done is never given out again, not even much later | PASS |
| r99 b | 069 a computer goes off after taking a run: nobody else gets it during the lease | PASS |
| r99 b | 070 after the lease another computer finds it in the open list with what it was about, and takes it | PASS |
| r99 b | 073 the first computer wakes up and wants to save its result: refused with everything it wrote | PASS |
| r99 b | 073 the answer is lost and the same request comes again: written once | PASS |
| r99 b | 071 stopped in the middle again and again: three tries, then FAILED with the reason | PASS |
| r99 b | 071 the person presses "try again" on a failed run: it runs once more | PASS |
| r99 b | 068 RETRY waits for its time, then runs; its fault is kept | PASS |
| r99 b | 068, 075 a rule is switched off: what is open is CANCELLED with the reason and never runs | PASS |
| r99 b | 074 ten windows ask at once: one gets it | PASS |
| r99 b | 069 the service itself is stopped and started while a run is open: it is still known | PASS |
| r99 b | 067 a result without a run, or a made-up one, is refused | PASS |
| r99 c | 076 a backup is made beside the data file, checked, and listed only with this company | PASS |
| r99 c | 077 only the owner may bring a backup back | PASS |
| r99 c | 078 everybody who is working is told, and has time to save first | PASS |
| r99 c | 079 after that time no new entry is taken, and it says who is doing what | PASS |
| r99 c | 080, 082 the book is the backup again record by record; today's book was kept first; stock and trail are whole | PASS |
| r99 c | 079 work goes on after it; the number of a bill that went away is not given to a new one | PASS |
| r99 c | 078 the other windows hear of what changed through the usual way | PASS |
| r99 c | 081 a damaged backup: refused, the present book as it was, and work goes on | PASS |
| r99 c | 081 a file that is no data file at all, and a name from outside the folder | PASS |
| r99 c | 082 the book brought back does not match in the last check: all of it is taken back | PASS |
| r99 c | 076 the daily copy: once a day, only after a change, the last 14 are kept | PASS |
| r99 c | 077 a hold that was forgotten ends by itself | PASS |
| r100 a | 046, 050 bill of 10 and 2 without charge from a godown, full return into it: 12 out, 12 in; stock report the same | PASS |
| r100 a | 052 a sale above the stock of its godown, though the shop has enough: not kept, the bill stays on the screen | PASS |
| r100 a | 054 stock adjustment | PASS |
| r100 a | 055 a move from a godown that has less | PASS |
| r100 a | 056 making goods with too little of a part | PASS |
| r100 a | 057-058 a purchase whose goods are sold: neither deleted nor made smaller than what is sold; a small cut is fine | PASS |
| r100 a | 059 a return whose goods were sold again cannot be deleted | PASS |
| r100 a | 060 the godown of a bill is changed to one that has nothing | PASS |
| r100 a | 062 the switch is off (as shops have it today): the entry is saved with a warning only | PASS |
| r100 a | 062 already below zero, switch on: an entry that makes it better is saved | PASS |
| r100 a | 064-065 a refused entry leaves the whole book as it was | PASS |
| r100 b | 069-070 the app was shut in the middle of a run: the next start finds it, says so and runs it once | PASS |
| r100 b | 071 cut off three times: it stops trying and tells | PASS |
| r100 b | 072-073 it had finished before the app was shut: nothing is made a second time | PASS |
| r100 b | 070 the proposal was written but its run was not: tried again, and no second proposal | PASS |
| r100 b | 069 what waited in line when the app was shut is still in line at the next start | PASS |
| r100 b | 075 switched off: what was open is cancelled with who and why, the card says why it does not run | PASS |
| r100 b | 075 the main switch is off: every card says so | PASS |
| r100 b | 068 a fault: tried again later, its reason kept, the third time it fails | PASS |
| r100 b | 068 the record of runs shows every state in words | PASS |
| r101 b | 083-084 one year is closed for everybody from the screen: batches, dates, serials and godowns go over; figures stay | PASS |
| r101 b | 083 the other window has the new year too, and the same figures | PASS |
| r101 b | 085 the closed year is opened to look: its bill is there, nothing can be saved, changes of others do not go into it | PASS |
| r101 b | 085 a bill of the old year is found by its number; a person without that year does not get it | PASS |
| r101 b | 086 the same year is not closed twice: opening balances cannot double | PASS |
| r101 b | 086 an entry dated in the closed year is refused | PASS |
| r101 c | 069-073 a computer goes off in the middle of a run: the other one takes it over after a while, once | PASS |
| r101 c | 073 this computer was away too long and another did the run: what it made is dropped quietly, the bill of the person stays | PASS |
| r101 c | 075 the rule is switched off at one computer: cancelled at the service, never run by the other | PASS |
| r101 c | 068 the automation "backup" in shared work: the server computer makes it | PASS |
| r101 a | 090 the login box: every box has its whole name above it, nothing is cut, in Hindi and English, wide and narrow | PASS |
| r101 a | 076 the owner makes a backup on the screen; a cashier does not see that card | PASS |
| r101 a | 077-079 restore: the others see who and how many seconds, an entry in that time is saved, one after it is refused and stays on the screen | PASS |
| r101 a | 080, 082 after it: the older book on every window, figures level, the copy of today is in the list, the notice is gone | PASS |
| r101 a | 079 work goes on: the bill typed before is saved now | PASS |
| r103 | a1 choosing "chartered accountant" alone gives no special price | PASS |
| r103 | a2 an application goes from draft to sent, with its own number | PASS |
| r103 | a3 a CA needs no letter of another CA | PASS |
| r103 | a4 while it waits: no special price, the business plan stays open, and the state is shown | PASS |
| r103 | a5 what is sent cannot be changed while it is being checked | PASS |
| r103 | a6 approval without the needed checks is refused: a membership number alone proves nothing | PASS |
| r103 | a7 approved: the CA sees ₹7,500 and pays exactly that | PASS |
| r103 | a8 an approved CA does not get the accountant's plan | PASS |
| r103 | b1 an accountant cannot send without the CA's signed letter | PASS |
| r103 | b2 missing details are named | PASS |
| r103 | b3 a membership number that has not six digits is refused | PASS |
| r103 | b4 only real PDF, JPG and PNG are taken: a program, a page and a renamed file are refused by what is inside | PASS |
| r103 | b5 a file over the size limit is refused | PASS |
| r103 | b6 the name of a file cannot lead out of the folder | PASS |
| r103 | b7 the paper lies locked on the disk, not readable without the key | PASS |
| r103 | b8 the personal details are locked in the data file too | PASS |
| r103 | b9 the paper has no public address: without a login, as another customer and at the panel without the right it is not given | PASS |
| r103 | b10 the person with the right sees it, and the seeing is written down | PASS |
| r103 | c1 the letter in Hindi has all parts of the exact text, the logo, the number and a QR | PASS |
| r103 | c2 the letter in English likewise, with the note that a CA has to confirm the format and the UDIN rules | PASS |
| r103 | c3 what the QR opens shows the number and the state, and no name, mobile or email | PASS |
| r103 | c4 a name with code in it is only text in the letter | PASS |
| r103 | d1 the accountant sends; the admin asks for more with a reason; the applicant sees it, corrects and sends again | PASS |
| r103 | d2 approved accountant: ₹7,500, and the plan is for several users with its own rights | PASS |
| r103 | d3 rejected needs a reason; the applicant sees it and gets no reduced price | PASS |
| r103 | d4 the rejected person may appeal; the admin can then approve, and it is all in the history | PASS |
| r103 | d5 an old application is not used again for another person: the customer cannot send a state or an id | PASS |
| r103 | e1 the same paper under two people is shown to the admin, not refused | PASS |
| r103 | e2 the same person applying from two accounts is shown to the admin | PASS |
| r103 | e3 two people with one CA membership number are shown to the admin | PASS |
| r103 | e4 one CA may confirm many accountants; only above the set number the admin is told, nobody is refused | PASS |
| r103 | f3 withdrawing an approval stops the next reduced price, but not the time already paid | PASS |
| r103 | f4 the price is checked again when ordering, not only when shown | PASS |
| r103 | g1 papers are deleted only when the owner has set a time, and then really | PASS |
| r103 | f1 after a year the approval is over: no reduced price until checked again, and the paid time is not shortened | PASS |
| r103 | f2 a new check for the next year starts a new application | PASS |
| r102 | p1 a general customer is offered the trial, single monthly and yearly and the business plan at the right prices; nothing for professionals | PASS |
| r102 | p2 the professional prices are refused to a customer who only says he is one | PASS |
| r102 | p3 a price sent by the browser is ignored | PASS |
| r102 | p4 demo and unknown plans cannot be ordered | PASS |
| r102 | t1 an unpaid trial order gives no licence | PASS |
| r102 | t2 pressing again gives the same order, not a second one | PASS |
| r102 | t3 a paid ₹1 starts exactly 15 days, by the server's clock, with a sealed licence | PASS |
| r102 | t4 the trial carries the configured limits: one company, three people | PASS |
| r102 | t5 the trial is not given twice to an account | PASS |
| r102 | t6 a second company is refused in the trial, the first can be renamed | PASS |
| r102 | t7 three people work at once, a fourth is refused, and gets the place of one who leaves | PASS |
| r102 | t8 reinstalling (a new device number, a new login) starts no new trial and keeps the same end | PASS |
| r102 | t9 one minute before the end it is on, one minute after it is over; the notices are set for 7, 3, 1 and the last day | PASS |
| r102 | t10 a licence after the end is sealed as ended | PASS |
| r102 | t11 without a confirmed email no trial, with a clear reason | PASS |
| r102 | t12 two people on one shared computer both get their trial; the third is only shown to the owner | PASS |
| r102 | u1 from the trial to a paid plan: the days left are kept and the paid year follows | PASS |
| r102 | u2 a monthly plan renewed early loses no day: the new month starts when the old one ends | PASS |
| r102 | u3 from single yearly to business at once, and the unused value comes along as days | PASS |
| r102 | u4 from business to single: the business plan runs out first | PASS |
| r102 | m1 a failed payment gives nothing and can be tried again on the same order | PASS |
| r102 | m2 a pending payment gives nothing until the bank confirms, then the licence comes | PASS |
| r102 | m3 the same message of the gateway three times makes one subscription | PASS |
| r102 | m4 a message with a wrong or no signature is refused and changes nothing | PASS |
| r102 | m5 money taken but the message lost: asking again brings the licence | PASS |
| r102 | m6 the regular check finds such a payment even when the customer never comes back | PASS |
| r102 | m7 paid twice for one order: one licence, the second amount is kept to be given back | PASS |
| r102 | m8 an amount that is not the price makes no licence | PASS |
| r102 | m9 the gateway not reached: said clearly, no order left behind | PASS |
| r102 | m10 if a gateway takes no ₹1 the trial is blocked and the price stays ₹1 | PASS |
| r102 | m11 the receipt has a number, the reference of the payment, the plan, the amount and both dates | PASS |
| r102 | m12 a receipt or an order of another person is not shown | PASS |
| r102 | m13 an unpaid order can be cancelled, a paid one not | PASS |
| r102 | m14 no automatic debit exists: an ended plan makes no new order by itself | PASS |
| r102 | l1 a replaced computer: login on the new one works, the old one is let go, the books' licence is for the new one only | PASS |
| r102 | l2 the business plan keeps several computers | PASS |
| r102 | l3 the customer lets a computer go himself, but not the one in use | PASS |
| r102 | l4 offline the licence is good for 7 days, and never beyond the paid time | PASS |
| r102 | l5 a licence changed by hand does not hold | PASS |
| r102 | l6 the licence number and the customer number are unique and stay the same | PASS |
| r102 | l7 before the next plan begins the licence already covers it when it gives no less | PASS |
| r102 | o1 accounts of the earlier system come over with the promised day unchanged, and twice brings nothing twice | PASS |
| r102 | o2 an earlier customer who buys gets the new time after the promised one | PASS |
| r102 | s1 five wrong passwords lock the account for 15 minutes | PASS |
| r102 | s2 the master key makes a new password, works once and closes the old logins | PASS |
| r102 | s3 no login, no answer; a page of another site is refused | PASS |
| r102 | s4 the owner's panel does not answer at the customers' door | PASS |
| r102 | s5 after the service is stopped and started everything is as it was | PASS |
| r102 | s6 the data folder may not lie in the source folder | PASS |
| r102 | d1 months and leap years: 31 Jan + 1 month is at least 30 days, 29 Feb + 1 year at least 365 | PASS |
| r104 | a1 the login keeps its token out of reach of the page | PASS |
| r104 | a2 the right password without the right code is refused, and so is a code used before | PASS |
| r104 | a3 five wrong tries lock the panel login for 15 minutes | PASS |
| r104 | a4 after 20 minutes without work the login ends | PASS |
| r104 | a5 a weak password for an admin is refused | PASS |
| r104 | a6 a request from another page or without the panel's own mark is refused | PASS |
| r104 | b1 a customer's login opens nothing of the panel | PASS |
| r104 | b2 each role can do only its own work | PASS |
| r104 | b3 the figures: registered, active, trial, single, business, from trial to paid (who has paid counts with the paid plan) | PASS |
| r104 | b4 after the trial the one who did not buy is counted as ended, the buyer as single | PASS |
| r104 | b5 search, filter and pages | PASS |
| r104 | b6 pages do not repeat or lose anyone | PASS |
| r104 | b7 support does not see the payments of a customer | PASS |
| r104 | b8 nothing of the accounting books is on this service | PASS |
| r104 | c1 suspending needs a reason; the customer then sees it and is stopped | PASS |
| r104 | c2 a suspension undone gives the lost days back | PASS |
| r104 | d1 a refund needs a reason and cannot be more than was paid | PASS |
| r104 | d2 a part refund keeps the plan, the rest ends it, and a third one is refused | PASS |
| r104 | d3 the collection report: received, given back, and by plan | PASS |
| r104 | d4 yearly and monthly collection agree, and the trial report too | PASS |
| r104 | d5 an amount paid twice is listed and can be given back once | PASS |
| r104 | d6 failed and pending payments have their own lists | PASS |
| r104 | e1 a price for a later day: today unchanged, from that day the new one | PASS |
| r104 | e2 a new price leaves what was already paid as it is | PASS |
| r104 | e3 a discount is for one customer, one plan and one use | PASS |
| r104 | e4 a discount above the price, on the trial, or without an end is refused | PASS |
| r104 | e5 the owner sets the limits; wrong values are refused | PASS |
| r104 | e6 what the owner has not decided stays open and is not filled in by the program | PASS |
| r104 | f1 an admin cannot change the own right, and one switched off is out at once | PASS |
| r104 | f2 a removed computer is logged out, with the reason kept | PASS |
| r104 | g1 every delicate decision is in the audit with the person's name | PASS |
| r104 | g2 the audit cannot be changed or deleted, and its chain holds | PASS |
| r104 | g3 the panel page is given only at its own door | PASS |
| r106 | a1 the first page offers the demo beside a new account | PASS |
| r106 | a2 the sign-up asks who the person is and for the email | PASS |
| r106 | a3 the account is made and kept with the kind of customer | PASS |
| r106 | a4 before the plan the page shows: trial ₹1 (after confirming the email), ₹449, ₹3,999, ₹11,000, and no ₹7,500 to press | PASS |
| r106 | a5 without a plan no bill can be saved | PASS |
| r106 | b1 the email is confirmed by a code and the trial can be pressed | PASS |
| r106 | b2 ₹1 paid: the trial is on and says 15 days | PASS |
| r106 | b3 in the trial real bills are made under the own name, and nothing says DEMO | PASS |
| r106 | b4 backup is open in the trial | PASS |
| r106 | b5 a second company in the trial is only for viewing, with the reason | PASS |
| r106 | c1 reminders: none at 8 days, then at 7, 3 and 1 day | PASS |
| r106 | c2 on the last day the reminder says so clearly and in red | PASS |
| r106 | d1 after the end: no new bill, no change and no removal; every old bill is there | PASS |
| r106 | d2 old reports, print, backup and data files stay open after the end | PASS |
| r106 | d3 the bar says that the data is safe and offers a plan and the demo | PASS |
| r106 | e1 from the ended trial to a paid plan: the same data goes on | PASS |
| r106 | e2 my account shows the licence number, the payments with receipts and this computer | PASS |
| r106 | e3 the receipt prints with its number, the amount and the reference | PASS |
| r106 | f1 without internet the paid app works on, and bills are saved | PASS |
| r106 | f2 after 7 days without internet new bills wait for a check, the old data is open; the check opens it again | PASS |
| r106 | f3 a computer whose date is put back does not get longer time | PASS |
| r106 | g1 a suspended licence shows the reason and stops new bills only | PASS |
| r106 | h1 the accountant fills in the form, prints the letter in both languages and uploads the signed paper | PASS |
| r106 | h2 a wrong file is refused on the screen with the reason | PASS |
| r106 | h3 sent: the state is shown, no ₹7,500 yet; approved: ₹7,500 can be pressed | PASS |
| r106 | i1 a failed payment is said on the screen and nothing changes | PASS |
| r106 | i2 a pending payment is shown when the page is opened again, with a warning not to pay twice | PASS |
| r106 | i3 with the plan for several users the shared parts are open | PASS |
| r106 | j1 both languages: no Hindi letters on the English plan page | PASS |
| r106 | j2 with the present server, which does not know the new plans, the earlier page stays | PASS |
| r105 | a1 the demo opens with the name DEMO and with sample goods, sales and purchases | PASS |
| r105 | a2 the sample books agree: trial balance and balance sheet to zero | PASS |
| r105 | a3 the company window cannot give a name; the name set by hand goes back to DEMO at the next save | PASS |
| r105 | a4 logo, signature, GSTIN, bank account and payment QR of a real shop do not stay | PASS |
| r105 | a5 a book read in from anywhere is called DEMO too | PASS |
| r105 | a6 a second company cannot be made | PASS |
| r105 | b1 a sale, a purchase and both returns work, and the books still agree | PASS |
| r105 | b2 all parts of the app are open in the demo, as in the real app | PASS |
| r105 | b3 every report opens without an error | PASS |
| r105 | c1 backup, restore and the backup folder are off, with a message | PASS |
| r105 | c2 the automatic backup writes nothing and the online backup calls nobody | PASS |
| r105 | c3 sheet, CSV and data files cannot be saved: each try is answered with a message | PASS |
| r105 | c4 no file was really saved by any of these: the download folder of the browser is empty | PASS |
| r105 | c5 no message, mail, payment or other site is opened; other servers cannot be called | PASS |
| r105 | c6 copying data out by a button and sharing are off | PASS |
| r105 | d1 the demo keeps its work after closing and opening | PASS |
| r105 | d2 everything stored by the demo carries its own name; the real shop's store is untouched to the letter | PASS |
| r105 | d3 the databases of the demo have their own names too | PASS |
| r105 | d4 the demo cannot see the real shop | PASS |
| r105 | w-a4 one-page and many-page bill on a4: big DEMO, DEMO on top and the note at the foot of every page, without background printing | PASS |
| r105 | w-a5 one-page and many-page bill on a5: big DEMO, DEMO on top and the note at the foot of every page, without background printing | PASS |
| r105 | w-letter one-page and many-page bill on letter: big DEMO, DEMO on top and the note at the foot of every page, without background printing | PASS |
| r105 | w-dot one-page and many-page bill on dot: big DEMO, DEMO on top and the note at the foot of every page, without background printing | PASS |
| r105 | w-thermal 80 mm roll: DEMO again and again along the paper, with the note | PASS |
| r105 | w-th58 58 mm roll: DEMO again and again along the paper, with the note | PASS |
| r105 | w-reports ledger, stock, trial balance, day book, GST and quotation screens print with the mark too (the browser's own print) | PASS |
| r105 | w-direct printing past the app's own function still carries the mark | PASS |
| r105 | w-pdf a PDF made by the app itself: the mark is drawn into every page, and this PDF may be saved | PASS |
| r105 | w-off no setting takes the mark away: all print settings off, it still stands | PASS |
| r105 | w-real the real app prints no DEMO | PASS |
| r105 | r1 an empty start: no entries, still DEMO, and the real shop untouched | PASS |
| r105 | r2 the erase button leaves nothing of the old demo entries and does not touch the real shop | PASS |
| r105 | r3 the real shop opens again exactly as it was | PASS |
| r107 | a1 without a login only the login box is shown | PASS |
| r107 | a2 a wrong password is refused with a plain message | PASS |
| r107 | a3 the right name, password and code open the panel with every page | PASS |
| r107 | a4 an empty service says so instead of an empty page | PASS |
| r107 | b1 the first page counts right: all, active, trial on, trial to plan, single, business, applications, failed, pending | PASS |
| r107 | b2 a practice service is marked as such | PASS |
| r107 | b3 a card opens the list behind it | PASS |
| r107 | c1 the list is shown page by page: 25, then 7 | PASS |
| r107 | c2 the search finds one person, and a name with code in it is shown as text only | PASS |
| r107 | c3 a search without a result says so | PASS |
| r107 | d1 one customer: plans with first and last day, computer, payments with receipt, and no accounting data | PASS |
| r107 | d2 the receipt opens with number and amount | PASS |
| r107 | d3 a licence cannot be stopped without a reason; with one it stops and the customer sees the reason | PASS |
| r107 | d4 a wrong stop is taken back and the lost days are returned | PASS |
| r107 | d5 a computer is taken off with a reason | PASS |
| r107 | d6 a special reduced price holds for that customer only | PASS |
| r107 | e1 the list of applications with their warnings | PASS |
| r107 | e2 the paper is shown inside the panel and the look is written down | PASS |
| r107 | e3 approving without the checks is refused on the screen; with them it goes through, and who checked is kept | PASS |
| r107 | e4 the record of the check is shown: member number, UDIN and the last day | PASS |
| r107 | e5 more papers can be asked for, and another is refused with a reason that the applicant reads | PASS |
| r107 | e6 a note stays inside the panel | PASS |
| r107 | f1 payments: failed and pending can be picked out | PASS |
| r107 | f2 more than was paid cannot be returned; the right amount is returned once | PASS |
| r107 | f3 the check with the payment service is told on the screen | PASS |
| r107 | g1 the report by month, year and plan agrees with the payments | PASS |
| r107 | h1 a new price from a later day: today the old one holds, after that day the new one | PASS |
| r107 | h2 the limits are set on the screen and kept | PASS |
| r107 | h3 the other settings: a wrong value is refused, a right one is kept | PASS |
| r107 | i1 every step is in the record, and the check of the record says it is whole | PASS |
| r107 | i2 a record changed by hand is found out | PASS |
| r107 | j1 a new admin is made on the screen; the key for the phone is shown once | PASS |
| r107 | j2 a person who only checks applications sees no money pages, and the service refuses them too | PASS |
| r107 | k1 after 20 minutes without use the panel asks for the login again | PASS |
| r107 | k2 when the service is off the screen says so and offers another try | PASS |
| r107 | l1 on a narrow screen nothing is wider than the window | PASS |
| r108 | a1 an address of the internet, or all addresses at once, is refused | PASS |
| r108 | a2 the connection is locked with TLS 1.2 or newer and the shop's own certificate is proved | PASS |
| r108 | a3 without the shop's certificate a computer does not trust the connection | PASS |
| r108 | a4 the shop's certificate cannot vouch for an address of the internet | PASS |
| r108 | a5 an open (not locked) connection gets nothing at the network door | PASS |
| r108 | a6 the door of this computer stays closed to the network address | PASS |
| r108 | b1 a computer that is not joined sees the joining page only: no app file, no login, no book | PASS |
| r108 | b2 only the owner makes a code or sees the list | PASS |
| r108 | b3 five wrong codes use up the right one | PASS |
| r108 | b4 a code is dead after ten minutes | PASS |
| r108 | b5 the right code joins the computer, once; the key is kept where pages cannot read it | PASS |
| r108 | b6 too many wrong tries are slowed down | PASS |
| r108 | b7 the joined computer still needs a person's login | PASS |
| r108 | b8 a stolen login is of no use on a computer that is not joined | PASS |
| r108 | b9 another host name or another page as the sender is refused | PASS |
| r108 | c2 2 joined computers save 4 bills each at the same moment, all with the same number typed: every bill once, numbers unique, stock exact | PASS |
| r108 | c5 5 joined computers save 4 bills each at the same moment, all with the same number typed: every bill once, numbers unique, stock exact | PASS |
| r108 | c10 10 joined computers save 4 bills each at the same moment, all with the same number typed: every bill once, numbers unique, stock exact | PASS |
| r108 | d1 the answer is lost on the way: sent again, the bill is there once | PASS |
| r108 | d2 the server is off: the entry is told as not reached; after it is on again the same computers go on without a new code, and the entry is saved once | PASS |
| r108 | e1 two computers change the same bill: the first is kept, the second is told | PASS |
| r108 | e2 an accountant from the network has no more rights than at the server | PASS |
| r108 | f1 a computer that is taken off is locked out at once, also in a request that was waiting | PASS |
| r108 | f2 joining and taking off are in the record with the name, never with the code | PASS |
| r108 | g1 when the address of the server changes, the shop keeps its certificate and only the server's own is new | PASS |
| r108 | g2 the server's certificate is made new before it ends | PASS |
| r108 | g3 the key of the shop is never given out at either door | PASS |
| r108 | end after everything: stock = opening less every bill, numbers unique, the trail whole | PASS |
| r109 | a1 the owner sees the address, the fingerprint and makes a code on the page of people | PASS |
| r109 | a2 the new computer shows only the joining page; a wrong code is told, the right one opens the login | PASS |
| r109 | a3 the page is a safe one for the browser, so the licence can be proved there too | PASS |
| r109 | b1 a bill at the joined counter comes to the server's window by itself | PASS |
| r109 | b2 both counters save at the same moment: two bills with two numbers, stock exact | PASS |
| r109 | b3 the counter's name stands in the record of the bill | PASS |
| r109 | c1 the server goes off: the counter says so clearly, and the bill is not lost | PASS |
| r109 | c2 the server is on again: the waiting bill is saved once, by itself, without a new code | PASS |
| r109 | d1 the computer is taken off: its window goes back to the joining page and shows no book | PASS |
