# Phase 02.2: tests

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

| Group | Runs | PASS | FAIL | KNOWN FAIL | NOT TESTED | Checks passed |
|---|---|---|---|---|---|---|
| A: keyboard tests of phase 01 | 48 | 48 | 0 | 0 | 0 | 859 |
| B: 123 values beside app 1.1.10 | 1 | 1 | 0 | 0 | 0 | 2 |
| C: 100 accounting tests of phase 02 | 16 | 16 | 0 | 0 | 0 | 202 |
| D: golden company, and going back | 2 | 2 | 0 | 0 | 0 | 22 |
| E: phases 02.1 and 02.2 | 45 | 45 | 0 | 0 | 0 | 326 |
| F: files older than these | 43 | 43 | 0 | 0 | 0 | 2240 |
| **All** | 155 | 155 | 0 | 0 | 0 | 3651 |

- Browser: Google Chrome, version 159.0.8154.113; empty profile for each test. Node v26.13.0. Started 2026-12-30T01:32:17.214Z. Fingerprint of `index.html`: `a0d48b6cc6ef718a43a7548955f322aadb8e44e5db97c9d3c1afbcb03468229c`.
- After the whole run only the first-time setup of `data-service/`, its test r97 and the waiting time in r24 changed. `index.html` stayed the same, so only these and the shared-work tests were run again on `18506d3`: r94 PASS, r95 a PASS, r95 c PASS, r95 b PASS, r97 PASS, r95 d PASS, r24 PASS.
- **166 new tests of this phase** (each counted once; more than one check inside most), 0 failed.
- One failure on the way: in the run after the last change r95 d failed once, because the helper that opens app 1.1.10 was ended. This was at the moment my own time limit of 115 seconds for the whole command ran out, which is the likely cause (not proved). Afterwards it passed 3 times of 3 without that limit, and it had passed in the whole run.
- Second browser: NOT TESTED, by the owner's rule of this phase. It passed in phase 02.1 on the code of that time.

## Kinds of sessions
| Kind | Result |
|---|---|
| Simulated clients over HTTP on one computer: 2, 5 and 10 at once, 4 bills each, all with the same number typed | PASS (r94) |
| Separate browser programs with separate profiles on one computer: 2 to 3 | PASS (r95) |
| Really separate computers on a network | **NOT TESTED** |

## The new tests
| File | Test | Result | Measured |
|---|---|---|---|
| r91 1/2 | date 31-02-2026 is refused by typing, book check, PDF and sheet file | PASS | ["","","",""] |
| r91 1/2 | date 31-04-2026 is refused by typing, book check, PDF and sheet file | PASS | ["","","",""] |
| r91 1/2 | date 29-02-2026 is refused by typing, book check, PDF and sheet file | PASS | ["","","",""] |
| r91 1/2 | date 29-02-2028 is taken by typing, book check, PDF and sheet file | PASS | ["2028-02-29","2028-02-29","2028-02-29","2028-02-29"] |
| r91 1/2 | date 00-12-2026 is refused by typing, book check, PDF and sheet file | PASS | ["","","",""] |
| r91 1/2 | date 15-13-2026 is refused by typing, book check, PDF and sheet file | PASS | ["","","",""] |
| r91 1/2 | date 29-12-2026 is taken by typing, book check, PDF and sheet file | PASS | ["2026-12-29","2026-12-29","2026-12-29","2026-12-29"] |
| r91 1/2 | year 1900 and 2100 have no 29 February, 2000 has | PASS |  |
| r91 1/2 | new: typed 31/02/2026 is not turned into another day, and it is said | PASS | ["2026-12-30","यह तारीख़ कैलेंडर में नहीं है: 31/02/2026। दिन, महीना और साल देखकर फिर लिखें।","31022026"] |
| r91 1/2 | new: Enter and F1 stay at the wrong date | PASS | [true,"31022026"] |
| r91 1/2 | new: day comes first: 05/01/2027 is 5 January | PASS |  |
| r91 1/2 | purch: typed 31/02/2026 is not turned into another day, and it is said | PASS | ["2026-12-30","यह तारीख़ कैलेंडर में नहीं है: 31/02/2026। दिन, महीना और साल देखकर फिर लिखें।","31022026"] |
| r91 1/2 | purch: Enter and F1 stay at the wrong date | PASS | [true,"31022026"] |
| r91 1/2 | purch: day comes first: 05/01/2027 is 5 January | PASS |  |
| r91 1/2 | rcpt: typed 31/02/2026 is not turned into another day, and it is said | PASS | ["2026-12-30","यह तारीख़ कैलेंडर में नहीं है: 31/02/2026। दिन, महीना और साल देखकर फिर लिखें।","31022026"] |
| r91 1/2 | rcpt: Enter and F1 stay at the wrong date | PASS | [true,"31022026"] |
| r91 1/2 | rcpt: day comes first: 05/01/2027 is 5 January | PASS |  |
| r91 1/2 | jv: typed 31/02/2026 is not turned into another day, and it is said | PASS | ["2026-12-30","यह तारीख़ कैलेंडर में नहीं है: 31/02/2026। दिन, महीना और साल देखकर फिर लिखें।","31022026"] |
| r91 1/2 | jv: Enter and F1 stay at the wrong date | PASS | [true,"31022026"] |
| r91 1/2 | jv: day comes first: 05/01/2027 is 5 January | PASS |  |
| r91 1/2 | daybook: typed 31/02/2026 is not turned into another day, and it is said | PASS | ["2026-12-30","यह तारीख़ कैलेंडर में नहीं है: 31/02/2026। दिन, महीना और साल देखकर फिर लिखें।","31022026"] |
| r91 1/2 | daybook: day comes first: 05/01/2027 is 5 January | PASS |  |
| r91 1/2 | 15 08 and Enter: this year of the box | PASS | 2026-08-15 |
| r91 1/2 | 5/9/26 is 5 September 2026 | PASS | 2026-09-05 |
| r91 1/2 | Escape gives the old date back | PASS |  |
| r91 1/2 | an old impossible date stays in the book and is listed for review | PASS | {"n":2,"cd":"2026-02-31","R":["1 2026-02-31","K1 "]} |
| r91 1/2 | the message is in Hindi and in English | PASS | ["यह तारीख़ कैलेंडर में नहीं है: 31/02/2026। दिन, महीना और साल देखकर फिर लिखें।","There is no such date: 31/02/2026. Check the day, month and year and |
| r92 1/3 | 80 two batches in two stores over the change of the year (the example of the brief) | PASS | {"bad":0,"a":"Back Store A101 2027-03-31 2026-01-10 100 50 / Shop Floor B102 2027-12-31 2026-03-15 110 100","b":"Back Store A101 2027-03-31 2026-01-10 |
| r92 1/3 | 62 a sale of the new year is already in the book when the old year is closed | PASS | {"bad":0,"now":"Back Store A101 2027-03-31 2026-01-10 100 46","open":50,"stock":146,"tb":0,"bs":0,"check":0} |
| r92 1/3 | 68 FIFO: the opening stock keeps its layers and the next cost is right | PASS | {"bad":0,"sv":1700,"layers":"5@100 10@120","cost":107.5,"left":840,"tb":0,"bs":0,"check":0} |
| r92 1/3 | 76 a transfer to the same store is refused, a batch transfer takes expiry along | PASS | {"same":0,"a":"30/20","exp":"2027-03-31","tb":0,"bs":0,"check":0} |
| r92 1/3 | 79 one walk over the book and the earlier way give the same batches | PASS | {"n":true,"same":true,"tb":0,"bs":0,"check":0} |
| r91 2/2 | new: 8 items typed without a pause, every box right | PASS | ["Almond 2 50","Biscuit 3 51","Cashew 4 52","Daliya 5 53","Elaichi 6 54","Fennel 7 55","Ghee 8 56","Haldi 9 57"] |
| r91 2/2 | new: a line above is removed while in the quantity of Elaichi: 77 goes to Elaichi | PASS | ["Almond 2","Biscuit 3","Daliya 5","Elaichi 77","Fennel 7","Ghee 8","Haldi 9"] |
| r91 2/2 | new: removed with the mouse: the place is on the next line | PASS | {"tag":"INPUT","id":"","d":{"r":"1","rk":"L4","f":"item"},"v":"Daliya","t":"","cls":"","seen":true,"tab":"new"} |
| r91 2/2 | new: order changed behind the screen: the number stays with its item; a removed line takes nothing | PASS | {"a":"Almond","n92":0,"left":5,"n":5} |
| r91 2/2 | new: filter typed, corrected and chosen: straight to its own quantity | PASS | [{"r":"5","rk":"L9","f":"q"},["Haldi 9","Fennel 7","Elaichi 77","Daliya 5","Almond 91","Ghee 1"]] |
| r91 2/2 | purch: 8 items typed without a pause, every box right | PASS | ["Almond 2 50 B0","Biscuit 3 51 B1","Cashew 4 52 B2","Daliya 5 53 B3","Elaichi 6 54 B4","Fennel 7 55 B5","Ghee 8 56 B6","Haldi 9 57 B7"] |
| r91 2/2 | purch: a line above is removed while in the quantity of Elaichi: 77 goes to Elaichi | PASS | ["Almond 2","Biscuit 3","Daliya 5","Elaichi 77","Fennel 7","Ghee 8","Haldi 9"] |
| r91 2/2 | purch: removed with the mouse: the place is on the next line | PASS | {"tag":"INPUT","id":"","d":{"r":"1","rk":"L13","f":"item"},"v":"Daliya","t":"","cls":"","seen":true,"tab":"purch"} |
| r91 2/2 | purch: order changed behind the screen: the number stays with its item; a removed line takes nothing | PASS | {"a":"Almond","n92":0,"left":5,"n":5} |
| r91 2/2 | purch: filter typed, corrected and chosen: straight to its own quantity | PASS | [{"r":"5","rk":"L18","f":"q"},["Haldi 9","Fennel 7","Elaichi 77","Daliya 5","Almond 91","Ghee 1"]] |
| r91 2/2 | receipts: a row above is removed: the place stays with its own row | PASS | [["c:C2 200","c:C1 5"," 0"],{"si":"1","rk":"L22","sf":"amt"}] |
| r92 2/3 | 63 part of a batch sold, moved and given back before the close | PASS | {"bad":0,"a":"Back Store A101 2027-03-31 2026-01-10 100 32 / Shop Floor A101 2027-03-31 2026-01-10 100 8 / Shop Floor B102 2027-12-31 2026-03-15 110 7 |
| r92 2/3 | 69 serial numbers over the change of the year, store by store | PASS | {"bad":0,"g1":"S1","g2":"S3","s2":"none","ok":true,"sold":"S3","all":2,"tb":0,"bs":0,"check":0} |
| r92 2/3 | 71 an old sale changed and removed: its batch is put right | PASS | {"a":40,"b":"50/94","c":"50/100","tb":0,"bs":0,"check":0} |
| r92 2/3 | 66 what expires, batch by batch and store by store, after the change of the year too | PASS | {"a":"Back Store A101 38/Shop Floor B102 100","b":"Back Store A101 38/Shop Floor B102 100","bad":0,"tb":0,"bs":0,"check":0} |
| r92 3/3 | 72 the year after that: opening batches are made new, never doubled | PASS | {"bad":"0/0","b":"Back Store A101 2027-03-31 2026-01-10 100 45 / Shop Floor B102 2027-12-31 2026-03-15 110 100","stock":145,"ob":2,"again":1,"tb":0,"b |
| r92 3/3 | 70 the main store follows the same rule as the others | PASS | {"bad":0,"m":"Main M1 2027-08-31  90 40","r":"Main    40 20","q":40,"tb":0,"bs":0,"check":0} |
| r92 3/3 | 74 the review list before the close: less than nothing in a store and in a batch; nothing is changed | PASS | {"k":"batch -10/store -10","html":true,"same":true,"tb":0,"bs":0,"check":0} |
| r92 3/3 | 65 the day of making is typed beside the batch, kept, and comes back when the purchase is changed | PASS | {"a":"2026-02-01","b":"2026-02-01","c":"2026-02-01","tb":0,"bs":0,"check":0} |
| r93 1/3 | 84 GST that cannot be claimed goes to an expense, once | PASS | {"need":900,"a":"","exp":900,"itv":-900,"twice":true,"exp2":900,"n":1,"net":-900,"tb":0,"bs":0,"check":0} |
| r93 1/3 | 88 goods sent back take their part of the posting along | PASS | {"p1":900,"need":540,"p2":540,"tb":0,"bs":0,"check":0} |
| r93 1/3 | 89 over the change of the year: what was posted is remembered | PASS | {"bad":0,"p":900,"again":true,"back":-450,"tb":0,"bs":0,"check":0} |
| r93 1/3 | 91 reverse charge is only ever chosen by the person | PASS | {"help":true,"none":true,"tb":0,"bs":0,"check":0} |
| r93 2/3 | 85 moved to the cost of an asset, or to the cost of goods | PASS | {"e1":900,"e2":0,"as":900,"as3":0,"cg":900,"sum":900,"tb":0,"bs":0,"check":0} |
| r93 2/3 | 86 nothing by itself: no check, no confirmation, a date before the bill | PASS | {"none":"no button","date":true,"zero":0,"js":0,"tb":0,"bs":0,"check":0} |
| r93 2/3 | 81 the bill says what its rate means; its total is the total of the ledger | PASS | {"h":"Rate (with GST)/Rate (before GST)","r":"118.00/100.00","tot":true,"due":236,"slim":"Rate (with GST)","slimR":true,"plain":false,"tb":0,"bs":0,"c |
| r94 | 113-120 company, person, device, voucher, item, year: each its own lasting id; revision, who and when | PASS | {"co":true,"us":true,"dev":"device-pc-owner","uid":true,"uniq":true,"fy":"2026-27","rev":1,"by":true,"at":true} |
| r94 | 123/2 2 sessions save bills at the same time, all with the same number typed | PASS | {"ok":8,"nums":8,"stock":-8,"same":true} |
| r94 | 123/5 5 sessions save bills at the same time, all with the same number typed | PASS | {"ok":20,"nums":20,"stock":-20,"same":true} |
| r94 | 123/10 10 sessions save bills at the same time, all with the same number typed | PASS | {"ok":40,"nums":40,"stock":-40,"same":true} |
| r94 | 127 the number that was changed is told, and the money entry of the bill follows it | PASS | {"to":"N-2","pay":"N-2","note":"Bill N-2"} |
| r94 | 133 the last piece at two counters: one sale, one clear refusal | PASS | {"ok":1,"no":"STOCK","stock":0,"bills":1} |
| r94 | 134 two godowns at the same time; the goods of one are not sold from the other | PASS | {"a":"ok","b":"ok","c":"STOCK","back":1,"main":1} |
| r94 | 124-125 the same bill opened by two people: the second save is refused, the first stays | PASS | {"a":"ok","b":"CLASH","by":"asha","total":150,"rev":2} |
| r94 | 125b different fields of one customer by two people: both stay; the same field: refused | PASS | {"a":"ok","b":"ok","c":"CLASH","ph":"900","ci":"Town"} |
| r94 | 126-132 the save button pressed five times: one bill, the same answer each time | PASS | {"ok":5,"bills":1,"stock":-3,"again":4} |
| r94 | 126b the same request id with another content, or by another person, is refused | PASS | {"a":"TXUSED","b":"TXUSED"} |
| r94 | 129-130 a fault in the middle of a save: nothing of it is written, no number is used up | PASS | {"s":500,"code":"SERVICE","recs":true,"stock":true,"num":true,"audit":true,"chain":true} |
| r94 | 131 the line breaks after the save, before the answer: the same request again gives one bill | PASS | {"cut":true,"st":"done","again":true,"bills":1,"stock":-2} |
| r94 | 131b the service stops and starts again: every saved bill is there, the session goes on | PASS | {"same":true,"open":true,"ok":"ok"} |
| r94 | 135-136 another company: its data is neither seen nor touched | PASS | {"n":0,"a":"NOCO","x":"CLASH","mine":true} |
| r94 | 137 a person for one year only; a closed year for nobody | PASS | {"own":"ok","old":"YEAR","closed":"YEAR"} |
| r94 | 141 eleven ready roles | PASS | "owner admin accountant manager cashier sales purchase stock entry auditor reader" |
| r94 | 145 a cashier never receives the purchase rate or the profit, not even in the network answer | PASS | {"buy":false,"r":false,"cost":false,"led":0,"own":true} |
| r94 | 145b the cost of a cashier bill is filled in by the service | PASS | {"cost":70,"seen":false} |
| r94 | 144-147 requests sent past the screen are refused by the service | PASS | {"edit":"RIGHT","del":"RIGHT","disc":"RIGHT","rate":"RIGHT","pur":"RIGHT","adj":"RIGHT","set":"RIGHT","ppl":"RIGHT","aud":"RIGHT","exp":"RIGHT","pol": |
| r94 | 142-143 an own role, and one right more or less for one person | PASS | {"role":true,"ok":"ok","no":"RIGHT","plus":"ok","minus":"RIGHT"} |
| r94 | 148-150 a role changed or an account switched off counts at the next request; the history stays | PASS | {"b":"ok","a":"RIGHT","off":"OFF","kept":1,"name":"omi"} |
| r94 | 151 the last owner cannot be switched off or lowered; an administrator cannot touch an owner | PASS | {"off":"OWNER","low":"OWNER","adm":"RIGHT","up":"RIGHT","two":"ok"} |
| r94 | 152-154 passwords are kept only as a salted hash, the session key only as a hash | PASS | {"plain":false,"tok":false,"salts":true,"short":"BAD"} |
| r94 | 154-155 wrong passwords are slowed down; logout and time end a session | PASS | {"w":"LOGIN","slow":"SLOW","out":"LOGIN","idle":"LOGIN"} |
| r94 | 156-160 counter, own settings, own godown, own number series, own work of the day | PASS | {"c":"counter-9","pref":"big","gd":"G1","ser":"Z-","mine":1,"others":false} |
| r94 | 161-168 the trail tells who, when, from where, before, after and why | PASS | {"who":"asha","dev":"asha","b":100,"a":150,"del":"wrong bill","no":"WHY"} |
| r94 | 169-171 too much discount or amount waits for the owner; approved once, or refused with a reason | PASS | {"d":"wait","a":"wait","none":0,"seen":2,"yes":"ok","twice":"DONE","by":"tara","no":"WHY","st":"no","bills":1} |
| r94 | 171b an entry that could not be saved anyway is refused at once and never waits for the owner | PASS | {"c":"STOCK","wait":0,"num":false,"chain":true} |
| r94 | 172 an old date needs the right for it | PASS | {"t":"wait","a":"ok"} |
| r94 | 174 the trail cannot be changed or deleted, and tampering from outside is noticed | PASS | {"u":true,"d":true,"ok":true,"bad":false} |
| r94 | 175 search by person, voucher, list and time | PASS | {"u":true,"v":"E1","c":true,"t":0} |
| r94 | 176 no password, PIN or key in the trail | PASS | {"found":false,"mask":true} |
| r94 | 179 what one save changed stands together: bill and stock | PASS | {"cols":"invoices,items","st":true} |
| r94 | 128 an account voucher and its entries keep one shared number | PASS | {"a":"JV-1","b":"JV-2","jb":"JV-2,JV-2"} |
| r94 | 112 only this computer and its own pages are answered; the inner files are not given out | PASS | {"host":403,"og":403,"ds":404,"up":404} |
| r94 | 145c changes reach the others by themselves | PASS | {"n":1,"fast":true,"hid":true} |
| r94 | 189-193 automations: one window only gets the same run; the right to change them; a notice with money is not sent to a cashier; everyone marks as read only for themself | PASS | {"one":1,"man":"ok","csh":"RIGHT","cl":"RIGHT","own":"ok","seen":0,"all":1,"rd":2,"wipe":2,"both":"ok,ok"} |
| r94 | backup a copy of the whole store reads back whole | PASS | {"ok":true,"n":true} |
| r94 | end after everything: stock = opening less every bill, numbers unique, the trail whole | PASS | {"stock":true,"nos":true,"chain":true} |
| r93 3/3 | 90 a bill with allowed, partly allowed and not allowed items | PASS | {"need":1400,"p1":1400,"left":-450,"p2":950,"tb":0,"bs":0,"check":0} |
| r93 3/3 | 87 the bill deleted: its posting goes with it | PASS | {"p":900,"e":0,"v":0,"sup":0,"tb":0,"bs":0,"check":0} |
| r93 3/3 | 97 the purchase paper shows the number of the supplier, never the inner one; the inner one stays in the books | PASS | {"bill":true,"inner":false,"kept":true,"tb":0,"bs":0,"check":0} |
| r95 a | 106 the first book comes from one computer and opens the same on the other | PASS | {"items":2,"cash":1000,"stock":50,"bal":0,"chip":true} |
| r95 a | 123 a bill of counter 1 appears at counter 2 by itself | PASS | {"n":1,"st":47,"cust":450,"base":true} |
| r95 a | 127 both save a bill at the same moment: two numbers, one shared stock | PASS | {"n":3,"uniq":3,"st":[44,44],"srv":44,"diff":[0,0]} |
| r95 a | 133 the last piece at both counters: one bill, one message, and the refused bill stays on the screen | PASS | {"bills":1,"one":true,"told":true,"line":1} |
| r95 a | 124-125 the same bill open at both counters: warned while open, the later save refused, the earlier one stays | PASS | {"warn":true,"told":true,"q":5,"both":[5,5]} |
| r95 a | 145 the window of a cashier: no purchase rate, no profit, no reports; a sale works | PASS | {"buy":0,"rep":false,"set":false,"adm":false,"sold":true,"cost":100} |
| r95 a | 146 a cashier who gets past the screen is still refused, and the window goes back | PASS | {"told":true,"name":"Test goods","srv":"Test goods"} |
| r95 a | end the books of all windows agree with the service | PASS | {"same":true,"tb":0,"chain":true} |
| r95 c | 141-143 the owner adds a person and an own role on the screen | PASS | {"p":true,"r":true,"login":true,"ser":""} |
| r95 c | 177-180 the trail on the screen: search, before and after, what else changed, the day of the owner | PASS | {"rows":true,"chain":true,"cmp":true,"also":true,"day":true} |
| r95 c | 148 switched off while working: the window locks at once, the next person sees only their own | PASS | {"lock":true,"cu":"","none":0,"back":true} |
| r95 c | 155 logging out empties the window | PASS | {"form":true,"inv":0,"items":0} |
| r95 b | 129-131 the answer is lost on the way: the entry waits, is saved once by itself, and nothing is typed twice | PASS | {"told":true,"wait":true,"block":true,"bills":1,"st":48,"here":1} |
| r95 b | 138-140 the service is off: a clear sign, a clear message, no half entry; it comes back by itself | PASS | {"off":true,"told":true,"n0":1,"chip":true,"back":2,"srv":2} |
| r95 b | 168 deleting asks for the reason; without it nothing is deleted | PASS | {"no":true,"kept":2,"gone":1,"why":"typed twice","st":true} |
| r95 b | purchase a purchase made, changed and seen at the other counter; the person needs no right to delete for it | PASS | {"rows":1,"q":12,"st":true,"bill":"B-77","sup":1200,"diff":0} |
| r95 b | voucher a payment and a voucher of many lines reach the other counter; the trial balance stays level | PASS | {"ok":true,"tb":0,"tb2":0,"same":true} |
| r95 b | 169 a discount above the limit goes to the owner from the screen, and is saved after the yes | PASS | {"told":true,"n":0,"yes":true} |
| r96 2/4 | 202 stock about to run out | PASS | {"r":["ok",1],"t":true,"tb":0,"bs":0,"check":0} |
| r96 2/4 | 207-208 purchase suggestion and what sells again and again | PASS | {"s":true,"f":["ok",1],"ft":true,"f7":0,"tb":0,"bs":0,"check":0} |
| r96 2/4 | 211 regular costs | PASS | {"n":2,"d":"2026-12-05","tb":0,"bs":0,"check":0} |
| r96 2/4 | 219 wrong or missing GST details | PASS | {"n":1,"t":true,"tb":0,"bs":0,"check":0} |
| r96 2/4 | 225 a rate far from the last one | PASS | {"n":1,"t":true,"tb":0,"bs":0,"check":0} |
| r96 2/4 | 186-187 every day, every week, every month | PASS | {"d":3,"w":["2026-12-07","2026-12-14"],"m":["2026-11-30","2026-12-31","2027-01-31","2027-02-28"],"next":"2027-03-31","tb":0,"bs":0,"check":0} |
| r96 2/4 | 196 the preview shows and saves nothing | PASS | {"same":true,"a":true,"b":true,"c":true,"tb":0,"bs":0,"check":0} |
| r96 2/4 | 228-230 notices: the bell, read and unread, search, old ones stay | PASS | {"bell":"🔔 3","after":"🔔 2","un":2,"all":3,"find":1,"go":"items","kept":3,"tb":0,"bs":0,"check":0} |
| r96 1/4 | 201 stock at or below its minimum | PASS | {"a":["ok",1],"b":["same",1],"c":["none",0],"d":["ok",1],"tb":0,"bs":0,"check":0} |
| r96 1/4 | 205 a supplier is to be paid | PASS | {"n":["ok",1],"t":true,"z":0,"tb":0,"bs":0,"check":0} |
| r96 1/4 | 210 EMI near its date | PASS | {"a":["ok",1],"t":true,"b":"same","tb":0,"bs":0,"check":0} |
| r96 1/4 | 218-227 a supplier bill entered twice | PASS | {"n":2,"a":true,"b":true,"clean":0,"tb":0,"bs":0,"check":0} |
| r96 1/4 | 224 the important work of today in one notice, on the first screen too | PASS | {"a":true,"b":true,"c":true,"home":true,"task":true,"tb":0,"bs":0,"check":0} |
| r96 1/4 | 185 an own rule on stock tells when the line is crossed, not at every sale | PASS | {"n":[0,1,1,1,2],"tb":0,"bs":0,"check":0} |
| r96 1/4 | 195 no rule starts itself or another without end | PASS | {"ev":0,"ps":"loop","on":false,"n":60,"tb":0,"bs":0,"check":0} |
| r96 1/4 | 200 the main switch stops everything; switched on again it goes on | PASS | {"off":0,"saved":true,"on":1,"tb":0,"bs":0,"check":0} |
| r96 1/4 | 71 the close of a year keeps the rules, their history, what ran and the notices | PASS | {"bad":0,"au":1,"h":true,"ar":1,"nt":1,"on":true,"runs":"ok","tb":0,"bs":0,"check":0} |
| r96 3/4 | 203 before the expiry: each step told once | PASS | {"a":["ok",1],"b":["same",1],"c":["ok",1],"d":["same",1],"e":true,"own":0,"tb":0,"bs":0,"check":0} |
| r96 3/4 | 209 the rent: a proposal, never in the accounts by itself | PASS | {"st":"ok","v":["opt","wait",8000,"2026-12-01"],"cash0":0,"after":8000,"again":null,"n":1,"bank":192000,"tb":0,"bs":0,"check":0} |
| r96 3/4 | 212-216 the reports of the day | PASS | {"s":true,"pd":true,"p":true,"e":true,"c":true,"pr":true,"real":550,"tb":0,"bs":0,"check":0} |
| r96 3/4 | 220-222 backup: reminder, a real copy, and a clear word when it fails | PASS | {"rem":1,"none":0,"ok":"ok","file":true,"retry":"retry","times":3,"fail":"fail","wy":true,"told":true,"tb":0,"bs":0,"check":0} |
| r96 3/4 | 226 doubtful bills read from PDF | PASS | {"n":1,"tb":0,"bs":0,"check":0} |
| r96 3/4 | 190-193 the app was closed: the last missed check runs once, a report for each missed day; nothing runs twice | PASS | {"low":1,"late":true,"rep":["2026-12-06","2026-12-07","2026-12-08","2026-12-09"],"again":0,"dup":false,"tb":0,"bs":0,"check":0} |
| r96 3/4 | 197-189 a rule that writes a voucher waits for the owner when staff makes it; staff without the right sees no screen | PASS | {"ok":false,"ran":0,"after":1,"tab":false,"notice":true,"hid":false,"tb":0,"bs":0,"check":0} |
| r96 3/4 | 181-191 the screens: list, switch on, last and next run, own rule by the form | PASS | {"off":true,"on":7,"last":true,"next":true,"own":true,"empty":true,"xss":true,"tb":0,"bs":0,"check":0} |
| r97 | 262-264 an older store is brought up step by step; the records and their total stay | PASS | {"was":[1,500,1],"now":[1,500,2],"claim":0} |
| r97 | 263 before the step a checked copy in the old form is put beside the file; a new or up-to-date store makes none | PASS | {"n":1,"old":[1,500,1],"more":1,"fresh":0} |
| r97 | 265 opened again: no step runs twice | PASS | [1,500,2] |
| r97 | 266 a step that fails leaves the store as it was | PASS | {"err":true,"now":[1,500,1],"tab":0} |
| r97 | 268 a store of a newer version is left alone, with a clear word | PASS | {"msg":true,"v":99} |
| r97 | 106 setup the first shop and owner by hand: made once, the password is neither shown nor kept; two different passwords or a second time change nothing | PASS | {"a":[1,0],"b":[0,1],"c":[1,1],"shown":false,"plain":false,"login":true} |
| r97 | 269 going back: the copy made before opens as it was | PASS | [1,500,1] |
| r96 4/4 | 204-206 a customer is to pay; overdue; the part already paid is taken off | PASS | {"soon":["ok",1],"left":true,"od0":0,"od":["ok",1],"same":"same","week":"ok","days":true,"tb":0,"bs":0,"check":0} |
| r96 4/4 | 209b three months closed: three rent proposals, each on its own date; a cancelled one does not come back | PASS | {"d":["2026-10-01","2026-11-01","2026-12-01"],"nos":3,"after":3,"rent":0,"tb":0,"bs":0,"check":0} |
| r96 4/4 | 217 stock below zero | PASS | {"r":["ok",1],"lv":"bad","tb":0,"bs":0,"check":0} |
| r96 4/4 | 223 unfinished at the end of the day | PASS | {"n":2,"tb":0,"bs":0,"check":0} |
| r96 4/4 | 183-184 an own rule: when a bill is saved, if above 5000 and to Mohan, then a notice | PASS | {"n":2,"t":true,"none":true,"other":0,"tb":0,"bs":0,"check":0} |
| r96 4/4 | 192-194 a fault: tried again after 5 and 15 minutes, then a clear notice; "try again" works after the cause is gone | PASS | {"a":["retry",1],"early":1,"b":["retry",2],"c":["fail",3],"told":1,"wy":true,"fixed":"ok","one":1,"tb":0,"bs":0,"check":0} |
| r96 4/4 | 198-199 each has its own identity; every change stays in its history; a deleted one keeps it | PASS | {"ids":2,"ver":2,"h":4,"was":true,"del":true,"runs":1,"tb":0,"bs":0,"check":0} |
| r96 4/4 | single nothing is on until the person switches it on, and without the right nothing can be changed | PASS | {"au":0,"t":true,"no":0,"tb":0,"bs":0,"check":0} |
| r98 | 232 today nothing is hidden and there is no switch for it | PASS | {"off":0,"sale":"true true","pur":"true true true","menu":true,"sw":0,"tb":0,"bs":0,"check":0} |
| r98 | 231-239 each group is hidden and shown by itself | PASS | {"vch":"gd","gd":"tt","itc":"gd,tt","menu":5,"back":true,"left":true,"tb":0,"bs":0,"check":0} |
| r98 | 233-235 one engine, one book: hidden or not, the record and every figure stay | PASS | {"same":true,"bill":"1180/G1","fig":true,"now":"1180/G1","n":2,"tb":0,"bs":0,"check":0} |
| r98 | 236 hiding is not a right: what a person may do is decided elsewhere | PASS | {"opens":true,"wrong":0,"tb":0,"bs":0,"check":0} |
| r95 d | 193 two windows open: an automation runs once, its notice reaches both | PASS | {"runs":1,"nt":1,"both":1,"bell":true} |
| r95 d | 267 the app of phase 02 a book really made by the app of phase 02 goes into the service and comes back the same | PASS | {"fig":true,"rows":true,"same":"","tb":0} |
| r95 d | 267 app 1.1.10 a book really made by app 1.1.10 goes into the service and comes back the same | PASS | {"fig":true,"rows":true,"same":"","tb":0} |
