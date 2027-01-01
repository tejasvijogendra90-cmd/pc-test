# Phase 2.2.9: every task with its state

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `e33e6f5`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

**212 tasks: COMPLETE 188, PARTIAL 10, FAILED 0, BLOCKED 6, NOT TESTED 5, FUTURE PHASE 3.** COMPLETE means built and checked on this development branch; it does not mean live.

## A: What was left from phase 2.2.8

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| A01 | H19 Time for keeping verification papers: set in the panel, erased by itself after it (the owner has to say how many days) | BLOCKED | commercial-service/pro.js, admin.js | r103, r121 h |
| A02 | I08 Program that lets the app know the computer itself (works and is tested in parts; the finished Setup is not signed and was not run on this computer (see B)) | PARTIAL | computer-key | r125 b1 b2 b4 to b7 |
| A03 | J09 The word DEMO in every name field | COMPLETE | demo.css, index.html | r127 n1 f1 |
| A04 | J31 Practice data after taking the program off (only when it was put on with our own Setup, and only in the browser in which the page opens) | PARTIAL | computer-key/RejobahiSetup.cs, index.html | r125 c5 to c7 |
| A05 | L11 Lowest price of an offer: a page for it (works; the owner has to give the lowest price of each plan) | BLOCKED | commercial-service/admin.js, panel.js | r128 b1 to b6 |
| A06 | B14 GST number, code and rate of the seller (the owner has to give them and have them confirmed; until then only a receipt is made) | BLOCKED | commercial-service/plans.js | r110 g9 |
| A07 | H09 Words of the letter and the UDIN rule confirmed by an expert (a chartered accountant has to confirm them) | BLOCKED | commercial-service/pro.js | r103 |
| A08 | K10 The page about the practice mode on the website (after 1.1.11 is live and with the owner's yes) | FUTURE PHASE | docs/phase-02-2-8/demo-page | r122 |
| A09 | M08 Test mode of a real payment gateway (test access is needed) | BLOCKED | commercial-service/gateway.js | r102, r121 n (practice gateway) |
| A10 | M14 A real mail service (the owner has to choose one; nothing was sent) | BLOCKED | commercial-service/mail.js | r121 m (practice box) |
| A11 | J26 Real paper (no printer was used) | NOT TESTED | index.html | r118 (PDF pages only) |
| A12 | O13 Another computer and another make of browser (only one computer and one make of browser were used) | NOT TESTED | lekha-tests | - |
| A13 | M21 Later help and automation (the ways that need no paid service are built; paid help and remote control stay off) | COMPLETE | commercial-service, lekha18.js part of index.html | r129, r130, r131 |

## B: Computers and licences

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| B01 | Each registered computer has a safe identity of its own | COMPLETE | computer-key/computer-key.js, commercial-service/devices.js | r125 b1 b5 |
| B02 | Another browser of the same computer takes no further place | COMPLETE | commercial-service/devices.js | r125 b4 b6, r121 i5 |
| B03 | Browser profiles joined in a proper way | COMPLETE | commercial-service/devices.js | r125 b6, r123 e3 |
| B04 | The identity stays after an update (it stays after a restart; a real update of the installed program is NOT TESTED) | PARTIAL | computer-key/computer-key.js | r125 b1 |
| B05 | Work goes on without internet by the approved rules | COMPLETE | index.html | r106 f3, r124 c |
| B06 | An old computer is taken off when it is changed | COMPLETE | commercial-service/devices.js | r121 i, r123 e |
| B07 | A broken computer can be taken off by the owner | COMPLETE | commercial-service/devices.js, panel.js | r121 i8, r125 b25 |
| B08 | Registration without permission is held back | COMPLETE | commercial-service/devices.js | r121 i1 to i7, r125 b2 b5 |
| B09 | Date of registration and last work | COMPLETE | commercial-service/devices.js | r125 b23 b26 |
| B10 | A computer can be stopped for a while and started again | COMPLETE | commercial-service/devices.js | r125 b7 |
| B11 | The program as part of one ordinary installation (the finished Setup is blocked by the protection of Windows on this computer because it has no signature; it was not worked around) | NOT TESTED | computer-key/RejobahiSetup.cs, build.cmd | - |
| B12 | No needless private data | COMPLETE | commercial-service/devices.js | r125 b26 |
| B13 | Page: total, active, offline, free places | COMPLETE | index.html, panel.js | r125 b23 c4 |
| B14 | Page: name, employee, last active, registration date | COMPLETE | index.html, panel.js | r125 c4, r123 e |
| B15 | Page: replace, remove, block, unblock | COMPLETE | index.html, panel.js | r125 b7 c4, r123 e |
| B16 | Page: history of approvals | COMPLETE | commercial-service/devices.js | r125 b25 c4 |
| B17 | 1 to 5 licences: 15, 30, 45, 60, 75 computers | COMPLETE | commercial-service/plans.js | r125 b20 b21 |
| B18 | The 16th computer is offered a second licence, the 31st a third | COMPLETE | index.html, commercial-service/service.js | r111, r125 b20 |
| B19 | Two computers ask for the last place at once | COMPLETE | commercial-service/store.js | r125 b22 |
| B20 | Each licence has its own last day | COMPLETE | commercial-service/store.js | r125 b24 |
| B21 | One licence ends, the others go on | COMPLETE | commercial-service/store.js | r125 b24 |
| B22 | The owner of the shop chooses which computers stay | COMPLETE | index.html | r125 b24, r123 e |
| B23 | Taking a computer off erases no business data | COMPLETE | index.html, commercial-service/store.js | r125 b24 |

## C: Several people at the same time

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| C01 | Several people in one company at once | COMPLETE | data-service | r95 106 123, r133 m2 to m45 |
| C02 | Bills by several employees | COMPLETE | data-service | r95 127, r133 |
| C03 | Stock is brought up to date for all | COMPLETE | data-service/store.js | r95 127 133, r99 |
| C04 | Ledger is brought up to date for all | COMPLETE | data-service/store.js | r95 voucher |
| C05 | Payments and receipts | COMPLETE | data-service | r95 voucher, r126 c1 |
| C06 | Several material centres | COMPLETE | data-service/store.js | r99 046 055 060 |
| C07 | Several counters | COMPLETE | data-service | r95, r117 |
| C08 | Own bill series of counters | COMPLETE | data-service, index.html | r95 127, r101 |
| C09 | Rights of each employee | COMPLETE | data-service/rights.js | r126 d1 to d5 |
| C10 | One central record of all work | COMPLETE | data-service/store.js | r126 e1 to e3 |
| C11 | No bill number twice | COMPLETE | data-service/store.js | r95 127, r133 |
| C12 | No payment twice | COMPLETE | data-service/store.js | r126 c1 |
| C13 | Nobody changes the unfinished bill of another | COMPLETE | data-service/store.js | r95 124-125 |
| C14 | Stock is right when several sell at once | COMPLETE | data-service/store.js | r99 066, r95 133 |
| C15 | No entry saved twice | COMPLETE | data-service/store.js | r117, r126 c1 |
| C16 | Data of one computer never written over that of another | COMPLETE | data-service/store.js | r95 124-125, r133 m0 |
| C17 | No half entry when the network breaks | COMPLETE | data-service, index.html | r95 138-140, r126 n3 |
| C18 | No double entry when it comes back | COMPLETE | data-service, index.html | r95 129-131, r126 n4 |
| C19 | Data stays whole when the server stops | COMPLETE | data-service/store.js | r117 cut, r133 w1 |
| C20 | Each entry has its own mark and is saved in one step | COMPLETE | data-service/store.js | r99 064-065, r117 |
| C21 | State of network and master computer is shown | COMPLETE | index.html | r126 n1 n2 |
| C22 | Last time in line, entries that wait, reason of a failure | COMPLETE | index.html | r126 n1 n2 n3 |
| C23 | Safe trying again | COMPLETE | index.html | r126 n4 n5 |
| C24 | Two change the same entry: the later one is told | COMPLETE | data-service, index.html | r95 124-125, r101 conflict |
| C25 | Going off and coming back tested | COMPLETE | lekha-tests | r95 138-140, r126 n2 to n5 |
| C26 | A clear warning where work without the server is not safe | COMPLETE | index.html | r126 n2 n3 |

## D: Employees and rights

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| D01 | The eleven roles of the brief | COMPLETE | data-service/rights.js | r126 d1 n7 |
| D02 | Own role | COMPLETE | data-service/rights.js, index.html | r95 141-143 |
| D03 | Make, change and delete a bill | COMPLETE | data-service/rights.js | r126 d1 |
| D04 | Entries with an old date | COMPLETE | data-service/rights.js | r126 d5 |
| D05 | Discount with a limit for each person | COMPLETE | data-service/rights.js | r126 d3 d4 |
| D06 | See purchase rate and profit | COMPLETE | data-service/rights.js | r126 d1, r95 145 |
| D07 | Change stock | COMPLETE | data-service/rights.js | r126 d1 |
| D08 | Reports, taking data out, backup | COMPLETE | data-service/rights.js | r126 d2 |
| D09 | Bringing a backup back: special permission | COMPLETE | data-service/store.js | r126 d2, r101 077-079 |
| D10 | Closing a company: special permission (the company is closed and kept; nothing is erased for ever) | COMPLETE | data-service/store.js | r126 d6 |
| D11 | Rights hold on the server too, not only on the buttons | COMPLETE | data-service/rights.js | r95 146, r126 d1 d2, r131 p2 |

## E: Who did what

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| E01 | Employee, computer, date and time | COMPLETE | data-service/store.js | r126 e2 |
| E02 | What it was before and after | COMPLETE | data-service/store.js | r126 e2, r95 177-180 |
| E03 | Who made, changed, cancelled a bill | COMPLETE | data-service/store.js | r126 e1 |
| E04 | Who changed stock, who gave a discount | COMPLETE | data-service/store.js | r126 e1 |
| E05 | Who made and brought back a backup | COMPLETE | data-service/store.js | r126 e1 d2 |
| E06 | Who changed rights | COMPLETE | data-service/store.js | r126 e1 |
| E07 | Report by date, employee, computer, voucher and kind of work | COMPLETE | index.html | r126 e1 e2 n6 |
| E08 | An employee cannot wipe the own history | COMPLETE | data-service/store.js | r126 e3 |
| E09 | No password or code in the record | COMPLETE | data-service/store.js | r126 e4 |
| E10 | A shop on one computer alone has the same protection (the record is kept, but whoever can open the browser's own tools on that computer could change it; only the server for several computers keeps it apart) | PARTIAL | index.html | r37, run |

## F: The practice mode

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| F01 | DEMO in the names of the sixteen kinds in the brief | COMPLETE | index.html | r127 n1 f1 |
| F02 | Amounts, quantities and dates are not touched | COMPLETE | index.html | r127 f2 |
| F03 | Real company name, logo, payment QR, bank, signature and stamp | COMPLETE | index.html | r127 f3, r122 |
| F04 | Backup, taking data out, bringing data in | COMPLETE | index.html | r127 f4 |
| F05 | Messages to others, government site | COMPLETE | index.html | r127 f4 |
| F06 | Practice data into a paid company | COMPLETE | index.html | r127 f5 |
| F07 | The three marks on each print, a large dark watermark, each page | COMPLETE | index.html | r118, r122 |
| F08 | Private details masked, other details lighter | COMPLETE | index.html | r118, r122 |
| F09 | The same in preview, PDF and black and white | COMPLETE | index.html | r118, r122 |
| F10 | Business use of the practice mode made fully impossible (the ordinary ways are closed; a person who changes the program in the own browser can still get around it) | PARTIAL | index.html | r127 |
| F11 | Erasing practice data while taking the program off (tested in parts with a stand-in for the finished Setup) | PARTIAL | computer-key/RejobahiSetup.cs | r125 c5 to c7 |
| F12 | Only the practice data is erased; real data stays | COMPLETE | index.html | r125 c6 c7 |
| F13 | "Reset Demo Data" is easy to find | COMPLETE | index.html | r105, r122 |
| F14 | No false promise, no Setup of its own for the practice mode | COMPLETE | index.html | r125 c6 |
| F15 | Eleven exercises for students | COMPLETE | index.html | r127 f6 to f12 |
| F16 | Exercises are invented and work without internet | COMPLETE | index.html | r127 f6 f11 |

## G: Prices and renewal

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| G01 | Prices and days of the seven plans as approved | COMPLETE | commercial-service/plans.js | r121 g7, r110 |
| G02 | GST inside the price | COMPLETE | commercial-service/price.js | r110 g7 g8 |
| G03 | Renewal in the last three days, next plan from the next day | COMPLETE | commercial-service/store.js | r121 e, r123 |
| G04 | No trial after a plan was bought | COMPLETE | commercial-service/store.js | r121 g |
| G05 | Professional prices are not shown to others | COMPLETE | commercial-service/service.js | r121 h1 h4 |
| G06 | No word about the practice mode for a paying customer | COMPLETE | index.html | r122, r123 |
| G07 | Time for which a price holds: the owner sets it | COMPLETE | commercial-service/admin.js, panel.js | r128 a1 |
| G08 | Time left on the payment page, and how long an order holds | COMPLETE | index.html | r128 a2 u1 u2 |
| G09 | A new price has to be confirmed after that time | COMPLETE | index.html, commercial-service/service.js | r128 a4 u3 u4 |
| G10 | Never more money without the customer knowing | COMPLETE | index.html, commercial-service/service.js | r128 a3 u3 u4 |
| G11 | Worked out again after a payment that failed | COMPLETE | commercial-service/service.js | r128 a5 a6 u5 |
| G12 | Order ended at the gateway itself after its time (our own payment page refuses it; ending it at the gateway needs its test access) | PARTIAL | commercial-service/gateway.js | r128 a4 |
| G13 | Lowest price of each plan can be set | COMPLETE | commercial-service/admin.js | r128 b2 to b5 |
| G14 | No lowest price or offer put in without the owner | COMPLETE | commercial-service/plans.js | r128 b1 |

## H: Help centre

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| H01 | Find my trouble, learn, questions | COMPLETE | index.html, commercial-service | r129 h1 h7, r113 |
| H02 | Check it myself | COMPLETE | index.html | r129 i0 to i11 |
| H03 | Make a complaint, my complaints, state | COMPLETE | index.html | r130 s1 to s7, r113 |
| H04 | Add a picture | COMPLETE | index.html | r113, r115 |
| H05 | Help by video (the page and its place are ready; new videos for customers were not made in this phase) | PARTIAL | index.html | r129 h7 |
| H06 | Help by email, news of updates | COMPLETE | index.html | r129 h7 |
| H07 | Simple Hindi and English | COMPLETE | index.html | r129 h3 i11, r134 |
| H08 | Search in one's own words, also Hindi in English letters | COMPLETE | index.html | r129 h5 |
| H09 | Search needs no outside service | COMPLETE | index.html | r129 h5 (no internet) |
| H10 | At least 250 answers without repeats | COMPLETE | index.html | r129 h1 h2 |
| H11 | All twenty subjects | COMPLETE | index.html | r129 h4 |
| H12 | Cause, steps and the way to a complaint in each | COMPLETE | index.html | r129 h3 |
| H13 | Nothing is said that the app cannot do | COMPLETE | help sources | r129 h6, read through by hand |

## I: Check My Problem

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| I01 | One button | COMPLETE | index.html | r129 h7 i1 |
| I02 | All thirteen checks of the brief | COMPLETE | index.html | r129 i1 to i9 |
| I03 | Whether a printer is switched on (a browser does not tell this to an app; the app says so and offers a test page) | PARTIAL | index.html | r129 i1 |
| I04 | Green, yellow, red in simple words | COMPLETE | index.html | r129 i3 i5 i6 i8 |
| I05 | Short steps where safe | COMPLETE | index.html | r129 i3 |
| I06 | Nothing in the books is changed | COMPLETE | index.html | r129 i4 |

## J: Complaints

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| J01 | Number such as RB-2027-000001 | COMPLETE | commercial-service/support.js | r130 j1 |
| J02 | The eight states | COMPLETE | commercial-service/support.js | r130 j3 s7 |
| J03 | Five priorities, suggested by the program, changed by the owner | COMPLETE | commercial-service/support.js | r130 j4 |
| J04 | Customer number, plan, version, subject, code, words, picture, date, history | COMPLETE | commercial-service/support.js, panel.js | r130 j5 j2 |
| J05 | No books or private data without permission | COMPLETE | index.html, commercial-service/support.js | r129 i10, r113 s1 s3 |

## K: Automatic help

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| K01 | First answer by itself, in the words of the brief | COMPLETE | commercial-service/support.js | r130 k1 |
| K02 | Likely solutions while writing | COMPLETE | index.html | r130 s1 |
| K03 | "Solved" or "still there" | COMPLETE | index.html | r130 s2 s3 |
| K04 | What was typed goes on into the complaint | COMPLETE | index.html | r130 s2, r129 i10 |
| K05 | The same complaint again is seen; more can be added to it | COMPLETE | commercial-service/support.js, index.html | r130 k2 s4 s5 |
| K06 | Different troubles are not joined | COMPLETE | commercial-service/support.js | r130 k3 s6 |
| K07 | The seven reminders (the need of a backup is told in the customer's own app; the owner's service does not know it) | COMPLETE | commercial-service/desk.js, index.html | r130 m1 m2 m4, r131 a |
| K08 | Nothing is really sent | COMPLETE | commercial-service/desk.js | r130 m3 |
| K09 | At least 50 ready answers | COMPLETE | commercial-service/ready.js | r130 k4 (56) |
| K10 | An answer is changed before sending | COMPLETE | commercial-service/panel.js | r130 d5 |

## L: The owner's panel

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| L01 | Closed to customers | COMPLETE | commercial-service/admin.js | r130 l7, r104 |
| L02 | All figures of the first page | COMPLETE | commercial-service/desk.js | r130 l1 l2 d1 |
| L03 | Space on the server | COMPLETE | commercial-service/desk.js | r130 d1 |
| L04 | People who only try the practice mode without internet are not guessed | COMPLETE | commercial-service/desk.js | r130 l1 |
| L05 | One search by seven kinds of number and name | COMPLETE | commercial-service/desk.js | r130 l5 d2 |
| L06 | Everything about a customer in one place | COMPLETE | commercial-service/panel.js | r130 l5, r104 |
| L07 | Verification centre with its eight parts | COMPLETE | commercial-service/panel.js, pro.js | r130 d6, r103 |
| L08 | Papers only for those with the right | COMPLETE | commercial-service/pro.js | r103 b4 to b10 |
| L09 | Summary of the day | COMPLETE | commercial-service/desk.js | r130 l3 |
| L10 | No email is sent outside | COMPLETE | commercial-service/desk.js | r130 m3 |

## M: Training of the owner

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| M01 | Twenty subjects in easy Hindi, six parts each (the brief calls it private and this repository can be read by everybody, so only the list of subjects stands here) | COMPLETE | on the owner's computer; list in OWNER_TRAINING_MANUAL_HI.md | the document |
| M02 | Scripts for the videos: words, order, clicks, warning, exercise, title, chapters | COMPLETE | on the owner's computer; list in OWNER_VIDEO_SCRIPTS_HI.md | the document |
| M03 | Sample screen recording (subject 7, with captions, without a voice) | COMPLETE | on the owner's computer, not in this repository | one recording of 52 seconds of the real panel with invented people |
| M04 | Finished videos of all twenty subjects (only the scripts and one sample exist; a script is not a video) | FUTURE PHASE | - | - |

## N: Automations of the shop

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| N01 | Low stock, payments, due dates, expiry, backup, summary of the day | COMPLETE | index.html | r96, r131 a |
| N02 | Unfinished bills | COMPLETE | index.html | r96, r131 a |
| N03 | Unusual entry (needs at least ten entries in 90 days to know what is usual) | COMPLETE | index.html | r131 a |
| N04 | The same bill twice | COMPLETE | index.html | r131 a |
| N05 | Stock below zero | COMPLETE | index.html | r96 |
| N06 | Difference in the cash box | COMPLETE | index.html | r131 a p1 p2 |
| N07 | Waiting for the owner's approval | COMPLETE | index.html, data-service | r131 p3 |
| N08 | Switch on and off, time and how often | COMPLETE | index.html | r96 |
| N09 | The same notice does not come again and again | COMPLETE | index.html | r96, r131 a |
| N10 | No entry changed, nothing paid, no message sent | COMPLETE | index.html | r96, r131 a |
| N11 | No paid service needed | COMPLETE | index.html | r96 |
| N12 | History of the automations | COMPLETE | index.html | r96, r99 068 |
| N13 | What works while the app is closed is said | COMPLETE | index.html | r131 a, r134 a5 |
| N14 | Work while the app is closed on a single computer (a page in a browser does not run when it is closed; this needs a program that is always on) | FUTURE PHASE | index.html | - |

## O: Codes of faults

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| O01 | The ten codes of the brief, and eleven more | COMPLETE | index.html, commercial-service/codes.json | r129 o1 o2 |
| O02 | Simple Hindi beside the code | COMPLETE | index.html | r129 o1 o3 o4 |
| O03 | The owner looks a code up: trouble, cause, solution | COMPLETE | commercial-service/panel.js | r130 o1 o2 d4 |

## P: Safety of the data, tested again

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| P01 | Different companies | COMPLETE | index.html | r120 A7 A8 A18 |
| P02 | Companies with the same name | COMPLETE | index.html | r120 A6 |
| P03 | Different financial years | COMPLETE | index.html, data-service | r120 A13, r101 083-086 |
| P04 | An older backup | COMPLETE | index.html | r120 A1 A6 |
| P05 | A half backup | COMPLETE | index.html | r120 A11 A19 |
| P06 | The backup of another company | COMPLETE | index.html | r120 A7 A20 |
| P07 | Power cut (Simulated: the program is killed) | COMPLETE | index.html, data-service | r120 A16 A17, r133 w1 |
| P08 | App closed during a restore | COMPLETE | index.html | r120 A14 A15 |
| P09 | Network broken | COMPLETE | data-service | r95 138-140, r126 n2 to n5 |
| P10 | Date of the computer changed | COMPLETE | index.html, data-service | r120 A1 A3, r133 t1, r129 i7 |
| P11 | Several people at once (Simulated) | COMPLETE | data-service | r133 m1 to m45 |
| P12 | Very little space on the disk | COMPLETE | index.html, data-service | r62, r74, r133 f1 f2, r129 i8 |
| P13 | Data during an update | COMPLETE | index.html | r79, r89 |
| P14 | Coming from an older version | COMPLETE | index.html, data-service, commercial-service | r89, r97, r130 u1 |
| P15 | Backups are checked and there is a way back | COMPLETE | index.html | r120 A8 A10 A11 |
| P16 | No real data was erased, overwritten or restored | COMPLETE | - | all tests use invented books in empty profiles |

## Q: Server and costs

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| Q01 | Measured: account, payment, complaint, first page of the panel | COMPLETE | lekha-tests/cap.js | SERVER_CAPACITY_REPORT.md |
| Q02 | Estimate for 100, 500, 1,000, 5,000 and 10,000 customers | COMPLETE | docs/phase-02-2-9/SERVER_CAPACITY_REPORT.md | the document |
| Q03 | What costs nothing more, what may cost | COMPLETE | docs/phase-02-2-9/ESTIMATED_RUNNING_COST.md | the document |
| Q04 | When the server has to grow | COMPLETE | docs/phase-02-2-9/SERVER_CAPACITY_REPORT.md | the document |
| Q05 | Safe cleaning and limits for attachments (limits work and papers are erased after a set time; pictures of old complaints are not erased by themselves yet, the owner has to decide) | PARTIAL | commercial-service/support.js, pro.js | r113, r115, r103 |
| Q06 | Books of customers are not stored on this server by these parts | COMPLETE | commercial-service | r129 i10, r113 s1 |
| Q07 | Load on the real server (measured on this computer only; nothing was put on the internet) | NOT TESTED | - | - |

## R: Tests

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| R01 | The 194 older groups again | COMPLETE | lekha-tests | REGRESSION_TEST_REPORT.md |
| R02 | New automatic tests | COMPLETE | lekha-tests/r125.js to r134.js | REGRESSION_TEST_REPORT.md |
| R03 | 1, 2, 5, 10, 15, 16, 30, 31, 45 computers (Simulated) | COMPLETE | lekha-tests/r133.js | r133 m1 to m45 |
| R04 | 1,000 to 5,00,000 bills | COMPLETE | lekha-tests/vol.js | PERFORMANCE_TEST_REPORT.md |
| R05 | Five sizes with three scalings | COMPLETE | lekha-tests/r134.js, r124.js, r119.js | r134, r124, r119 |
| R06 | Older parts by name: F1, calculator, arrows, slide, sales to help | COMPLETE | lekha-tests | REGRESSION_TEST_REPORT.md |
| R07 | No older test taken out or made weaker | COMPLETE | lekha-tests | REGRESSION_TEST_REPORT.md |
| R08 | Real second computer (all computers were simulated on one) | NOT TESTED | - | - |

## S: Papers and handover

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| S01 | 26 documents | COMPLETE | docs/phase-02-2-9 | this folder |
| S02 | Pushed to the branch, draft pull request | COMPLETE | git | FINAL_REVIEW_HANDOVER.md |
| S03 | Version 1.1.11 kept; no merge, nothing live, phone app untouched | COMPLETE | release.json | git |
