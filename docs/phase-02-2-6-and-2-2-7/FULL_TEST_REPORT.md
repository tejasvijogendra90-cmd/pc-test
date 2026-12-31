# All tests of phases 2.2.6 and 2.2.7

A product by REJOTEJ SOFTWARE. Version 1.1.11, not live, not merged.

Written by `tools/test-report.js` from `lekha-tests/results/phase-02-2-6`; nothing here is typed by hand. `node tools/test-report.js --check` compares the numbers again.

- App build tested (SHA-256 of index.html): `ff60251f7bcf66d8fbdf358bca3569d477ba164025ffba4d8c95cd98e91725f8`
- Commit of the tests: `f08d1b8`, `2af1ca8`
- Started 2026-12-31T01:44:46.440Z, Node v26.13.0, Google Chrome, version 159.0.8154.113
- All people, shops, payments and papers in the tests are invented. Tests with several "computers" are simulated on one computer.

**Runs 183: PASS 183, FAIL 0, KNOWN FAIL 0, NOT TESTED 0. Checks passed 4408. Older runs 171: PASS 171. New different checks 356.**

| Group | Runs | PASS | FAIL | KNOWN FAIL | NOT TESTED | Checks passed |
|---|---|---|---|---|---|---|
| A: keyboard (phase 01) | 48 | 48 | 0 | 0 | 0 | 862 |
| B: 123 values beside app 1.1.10 | 1 | 1 | 0 | 0 | 0 | 2 |
| C: accounting (phase 02) | 16 | 16 | 0 | 0 | 0 | 202 |
| D: golden company, and going back | 2 | 2 | 0 | 0 | 0 | 22 |
| E: phases 02.1, 02.2 and 2.2.1 to 2.2.7 | 73 | 73 | 0 | 0 | 0 | 1048 |
| F: files older than these | 43 | 43 | 0 | 0 | 0 | 2272 |

## Run again

The first result is kept and shown. Same app build.

| Run | In the whole run | Again, alone |
|---|---|---|
| r95 a | PASS 9 | PASS 9 |
| r95 b | PASS 7 | PASS 7 |
| r95 c | PASS 5 | PASS 5 |
| r95 d | FAIL 3, 1 failed | PASS 4 |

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
| r110 | p1 the owner's final prices, all from the server: ₹1, ₹449, ₹3,999, ₹11,000 | PASS |
| r110 | p2 verified accountant: ₹11,000 less 25% = ₹8,250, saves ₹2,750 | PASS |
| r110 | p3 verified CA: ₹11,000 less 40% = ₹6,600, saves ₹4,400 | PASS |
| r110 | p4 an ordinary customer is not offered the professional prices and cannot order them | PASS |
| r110 | p5 an application that is only sent gives no reduced price | PASS |
| r110 | p6 an accountant is not given the CA price, and a CA not the accountant's | PASS |
| r110 | p7 the approval is looked at again when the order is made: taken back a moment before, the price is gone | PASS |
| r110 | p8 a price sent by the browser is not looked at | PASS |
| r110 | p9 per month and per computer are worked out from the price: ₹916.67 and ₹733.33; ₹687.50 and ₹550; ₹550 and ₹440 | PASS |
| r110 | p10 the owner changes the base price to ₹12,000: the two professional prices follow by themselves; then back | PASS |
| r110 | p11 the percentage is set in one place; a price for the professional plan cannot be typed | PASS |
| r110 | p12 a percentage above 90 or below 0 is refused | PASS |
| r110 | p13 a price that changes after the order is made does not change the order | PASS |
| r110 | g100 GST 18% inside ₹1: taxable, GST, two equal halves, and the sum is the price to the paisa | PASS |
| r110 | g44900 GST 18% inside ₹449: taxable, GST, two equal halves, and the sum is the price to the paisa | PASS |
| r110 | g399900 GST 18% inside ₹3999: taxable, GST, two equal halves, and the sum is the price to the paisa | PASS |
| r110 | g1100000 GST 18% inside ₹11000: taxable, GST, two equal halves, and the sum is the price to the paisa | PASS |
| r110 | g825000 GST 18% inside ₹8250: taxable, GST, two equal halves, and the sum is the price to the paisa | PASS |
| r110 | g660000 GST 18% inside ₹6600: taxable, GST, two equal halves, and the sum is the price to the paisa | PASS |
| r110 | g7 20,000 prices at 5, 12, 18 and 28%: the parts always add up, the halves are equal and the tax is right to a paisa | PASS |
| r110 | g8 nothing is added at the end: order, payment and receipt have the same amount, and the tax parts add up to it | PASS |
| r110 | g9 the rate is in one place: at 12% the split changes for new orders, an old receipt keeps its own | PASS |
| r110 | g10 without the seller's own GSTIN no paper is called a GST bill; with it, it is | PASS |
| r110 | g11 a real payment service without a GSTIN: the receipt shows no tax parts at all | PASS |
| r110 | g12 the buyer's state decides central + state tax or one integrated tax | PASS |
| r110 | f20 festival 20%: customer ₹8800, accountant ₹8250, CA ₹6600; one best discount, never added up | PASS |
| r110 | f30 festival 30%: customer ₹7700, accountant ₹7700, CA ₹6600; one best discount, never added up | PASS |
| r110 | f45 festival 45%: customer ₹6050, accountant ₹6050, CA ₹6050; one best discount, never added up | PASS |
| r110 | f4 the owner's lowest price of ₹6,600 holds a 45% offer there | PASS |
| r110 | f5 the tax is worked out again on the reduced price | PASS |
| r110 | f6 the trial never gets an offer, and none can be made for it | PASS |
| r110 | f7 a fixed amount bigger than the price leaves ₹1, never zero or less | PASS |
| r110 | f8 largest discount ₹500 and lowest final price ₹10,800 are both kept | PASS |
| r110 | f9 the smallest purchase: an offer from ₹5,000 is not for the ₹3,999 plan | PASS |
| r110 | f10 the names of what was applied, the old price, the saving and the end come with the price | PASS |
| r110 | f11 two offers at a time: only the better one counts | PASS |
| r110 | f12 priority mode, when the owner sets it: the offer with the higher priority goes first even if smaller | PASS |
| r110 | f13 joining a professional discount with an offer needs the owner's switch and the offer's own mark; then 25% and 10% one after the other | PASS |
| r110 | t1 a planned offer starts and ends by itself on the server's clock and the old price is back | PASS |
| r110 | t2 a time sent by the customer's computer changes nothing | PASS |
| r110 | t3 an offer that ends while the payment page is open: the order keeps its price for its 30 minutes | PASS |
| r110 | t4 after the 30 minutes the page takes no money and a new order has the new price | PASS |
| r110 | t5 paused, the price goes back; resumed, it returns; stopped, it cannot be started or changed again | PASS |
| r110 | w1 only for new customers | PASS |
| r110 | w2 only for old customers (loyalty) | PASS |
| r110 | w3 only for renewals: not for a first purchase | PASS |
| r110 | w4 trial to paid: only who has taken the trial and nothing else yet | PASS |
| r110 | w5 special customer: only the named customer number | PASS |
| r110 | w6 several licences: the offer is for adding 15 more computers, not for more time | PASS |
| r110 | w7 a kind of customer: accountants who are verified | PASS |
| r110 | c1 a coupon is not used until it is typed; small letters and dashes do not matter | PASS |
| r110 | c2 a wrong coupon stops the order and says why | PASS |
| r110 | c3 a coupon worse than the price already given is not spent, and that is said | PASS |
| r110 | c4 ten customers at the same moment for the last places: exactly three get the coupon | PASS |
| r110 | c5 used up: the next customer is told so | PASS |
| r110 | c6 one use for each customer; two presses are one order and one use | PASS |
| r110 | c7 a held place that is not paid is free again after 30 minutes, or at once when the order is cancelled | PASS |
| r110 | c8 paid after the order was over and the last place was gone: no days for the wrong price, the money is kept to be given back | PASS |
| r110 | c9 over, not started and switched-off coupons each say their own reason | PASS |
| r110 | c10 the same code cannot be made twice | PASS |
| r110 | o1 an offer that is not published changes no price, and the owner sees beforehand what each kind would pay | PASS |
| r110 | o2 the estimate: 10 uses of an offer that gives ₹2,200 away cost at most ₹22,000 | PASS |
| r110 | o3 a copy is a new draft with the same content and its own code | PASS |
| r110 | o4 who made it and every change stay in the record, and the record is whole | PASS |
| r110 | o5 without the right nobody sees or makes offers; a customer's login is worth nothing at the owner's door | PASS |
| r110 | o6 the end before the start, 95% and no name are refused | PASS |
| r110 | o7 a banner has to be a real picture: a page dressed as one is refused | PASS |
| r110 | o8 the banner is shown only to who can use the offer, with the true end and the server's time | PASS |
| r110 | o9 the report: money that came, discount that was given, and trials that became customers | PASS |
| r110 | o10 an offer that is changed or stopped leaves earlier payments as they were | PASS |
| r112 | a1 trial, then a single-user year: 15 days of trial are shown as 15 days, the year stands apart, the whole cover is 380 days | PASS |
| r112 | a2 after the trial the paid plan starts by itself, on the minute | PASS |
| r112 | a3 trial, then several users: starts now, the trial days left are not lost (their value, one day, is added), 15 computers at once | PASS |
| r112 | a4 single to several users: before paying it is said how many days are added for the rest of the old plan, and exactly that comes | PASS |
| r112 | a5 several users to single: the bigger plan runs to its end, the smaller one follows; nothing is cut | PASS |
| r112 | a6 and when the smaller plan begins one computer works; which one, the owner may choose; the others can look | PASS |
| r112 | a7 renewed early: today's plan keeps its end and the next year begins there | PASS |
| r112 | a8 the licence that is seen, the plan of today and the plan that follows all have their dates | PASS |
| r112 | a9 an earlier or later date on the customer's computer changes no licence: only the server's clock counts | PASS |
| r112 | a10 the trial is 15 days, paid once, never again, and nothing is charged afterwards | PASS |
| r112 | p1 waiting for the bank: said as waiting, no licence yet | PASS |
| r112 | p2 refused by the bank: said as failed, and it can be tried again | PASS |
| r112 | p3 paid, but the licence could not be made: the payment is safe, it is shown as its own problem to the customer and the owner | PASS |
| r112 | p4 the comparison with the payment service gives the missing licence, once | PASS |
| r112 | p5 the message was lost: the comparison finds the payment | PASS |
| r112 | p6 a message with a wrong seal gives nothing | PASS |
| r112 | m1 the customer asks for money back: only a wish, no money moves, asked twice is one | PASS |
| r112 | m2 the ₹1 of the trial cannot be asked back; another person's payment neither | PASS |
| r112 | m3 someone without the right cannot send money back | PASS |
| r112 | m4 the owner's own step sends it: the wish is done, the plan ends, the old receipt stays | PASS |
| r112 | m5 a wish that is turned down: the customer reads why | PASS |
| r112 | v1 no mail service joined: the app says so and never calls an address confirmed | PASS |
| r112 | v2 a mobile is confirmed only by a person with the right, never by the app itself | PASS |
| r112 | v3 the place for a later code service for mobiles is there and closed: it says that nothing is joined | PASS |
| r112 | v4 the real payment service is a separate part and is locked: without a key, and with a key, it takes no money | PASS |
| r112 | o1 the earlier file really had ₹7,500 | PASS |
| r112 | o2 opened by the new program: every licence with the same dates, every payment with the same amount and number | PASS |
| r112 | o3 the old ₹7,500 receipt still shows ₹7,500 and its right runs on | PASS |
| r112 | o4 the open old order is closed: no new payment at ₹7,500; a new order costs ₹6,600 | PASS |
| r112 | o5 the old price stays readable in the list of prices | PASS |
| r112 | o6 the record of all steps is whole after the change | PASS |
| r112 | o7 opened a second time nothing changes again | PASS |
| r112 | o8 the earlier program refuses the newer file and does not harm it: going back needs the copy made before | PASS |
| r111 | k1 one licence: 15 computers can work | PASS |
| r111 | k2 the 15th computer is accepted and may make bills | PASS |
| r111 | k3 the 16th can log in and look, but may make no entry: no place | PASS |
| r111 | k4 the first fifteen go on as before | PASS |
| r111 | k5 logging in again, other tabs and other people on the same computer are not new computers | PASS |
| r111 | k6 before paying the customer sees: 15 computers become 30, the running plan keeps its date | PASS |
| r111 | k7 the second licence: 30 computers at once, the 16th works without a new login | PASS |
| r111 | k8 each licence has its own number, payment, start and end | PASS |
| r111 | k9 adding computers did not lengthen the first licence | PASS |
| r111 | k10 two licences: 30 computers | PASS |
| r111 | k11 the 31st waits for a third licence | PASS |
| r111 | k12 the third licence: 45, and the 31st works | PASS |
| r111 | k13 how many licences for how many computers | PASS |
| r111 | k14 all computers of the account belong to the same customer: more licences make no second account and no second book | PASS |
| r111 | r1 more time for one licence: only that licence gets longer, the number of computers stays | PASS |
| r111 | r2 the licence that ends first is the one that is renewed when none is named | PASS |
| r111 | r3 more computers cannot be added to a single-user plan, nor before a plan for several users | PASS |
| r111 | r4 another customer's licence cannot be renewed or touched | PASS |
| r111 | r5 a professional pays the own price for further licences, looked at again each time | PASS |
| r111 | s1 twenty new computers at the same moment on one licence: never more than fifteen | PASS |
| r111 | s2 the same payment message three times gives one licence, not three | PASS |
| r111 | s3 pressing "add 15 computers" twice makes one order | PASS |
| r111 | s4 30 computers of one account asking at the same time all get the right answer | PASS |
| r111 | d1 every computer has its name, its state and when it was last used | PASS |
| r111 | d2 a new computer in the place of an old one: the number stays 15, the old one is out at once | PASS |
| r111 | d3 removed: the place is free at once and its login ends | PASS |
| r111 | d4 stolen: blocked, the right password does not open it either; allowed again by the owner it can come back | PASS |
| r111 | d5 the computer one is sitting at cannot be removed by mistake | PASS |
| r111 | d6 another customer cannot see or remove these computers | PASS |
| r111 | d7 removing a computer changes nothing in payments, licences or companies | PASS |
| r111 | e1 twenty days before the first licence ends the customer is told: 15 computers stay, 5 are too many | PASS |
| r111 | e2 far from the end nothing is shown | PASS |
| r111 | e3 one licence over, one running: 15 places, nobody logged out, nothing deleted, the plan stays active | PASS |
| r111 | e4 the five that came last can only look; the first fifteen work on | PASS |
| r111 | e5 the owner chooses which computers go on: the last one instead of one of the first | PASS |
| r111 | e6 sixteen cannot be chosen for fifteen places | PASS |
| r111 | e7 the ended licence can be renewed by itself: from today, with the same number, and all twenty work again | PASS |
| r111 | e8 all licences over: only looking is open, all computers can still log in and none is thrown out | PASS |
| r111 | p1 the panel shows the computers and licences of a customer, and no accounting | PASS |
| r111 | p2 people, companies and computers are three separate rules; what is not decided stays open | PASS |
| r111 | p3 a changed number of computers holds for new licences; a paid licence keeps its fifteen | PASS |
| r111 | p4 a single-user plan: the second computer takes over from the first, as before | PASS |
| r113 | n1 a complaint gets its own number of the year and starts as OPEN | PASS |
| r113 | n2 the customer is told that it is noted, with the number and no promise of an hour | PASS |
| r113 | n3 the next one has the next number | PASS |
| r113 | n4 the same press sent again (lost answer) is the same complaint | PASS |
| r113 | n5 the same words within a day do not make a second complaint | PASS |
| r113 | n6 five presses at the same moment make one | PASS |
| r113 | n7 numbers of twenty complaints at the same moment are all different and without a gap | PASS |
| r113 | n8 too short or without a title: said clearly | PASS |
| r113 | s1 passwords, codes, card and identity numbers are taken out: 10 ways of writing | PASS |
| r113 | s2 ordinary words, amounts, dates, bill numbers and the word "password" in a question stay | PASS |
| r113 | s3 the server takes them out too, even if the app did not | PASS |
| r113 | s4 the technical report comes only with the person's consent, and without mobile, email or GSTIN | PASS |
| r113 | s5 a whole book cannot be sent as a technical report: it is cut at 20,000 letters | PASS |
| r113 | f1 a picture is added, and read back by its owner exactly | PASS |
| r113 | f2 a short recording (WEBM or MP4) is taken | PASS |
| r113 | f3 a program, a page and an empty file are refused, whatever their name | PASS |
| r113 | f4 a picture over 5 MB is refused | PASS |
| r113 | f5 on the disk the file is locked: the picture cannot be read there | PASS |
| r113 | f6 not more than five files in one complaint | PASS |
| r113 | i1 another customer cannot read, answer, close or add to it, nor open its file | PASS |
| r113 | i2 nor by its number, and nobody without a login | PASS |
| r113 | i3 each sees only the own list | PASS |
| r113 | i4 the owner's door: someone without the right sees no complaint and no file | PASS |
| r113 | i5 private notes never reach the customer | PASS |
| r113 | t1 the owner takes it, answers in the same complaint; the customer reads it there | PASS |
| r113 | t2 waiting for the customer; the customer writes and it goes on | PASS |
| r113 | t3 waiting for the next update | PASS |
| r113 | t4 solved by the owner, the customer agrees and is content: closed with 5 | PASS |
| r113 | t5 closed wrongly: the customer opens it again, the old answers are still there | PASS |
| r113 | t6 the history has every state with its time | PASS |
| r113 | t7 the same message pressed twice stands once | PASS |
| r113 | t8 a solved complaint closes itself after 7 days | PASS |
| r113 | p1 the first priority from kind and words | PASS |
| r113 | p2 money taken and no licence: found from the payments too, not only from the words | PASS |
| r113 | p3 the owner changes the priority only with a reason, and the reason stays | PASS |
| r113 | p4 the serious ones stand on top | PASS |
| r113 | p5 a serious complaint is not closed by the owner alone: the customer is asked, and only the yes closes it | PASS |
| r113 | p6 and it never closes by itself, even after 60 days | PASS |
| r113 | p7 the customer says yes: now it is closed | PASS |
| r113 | g1 four complaints about the same thing are found | PASS |
| r113 | g2 joined under one name | PASS |
| r113 | g3 one answer: first only shown, nothing sent | PASS |
| r113 | g4 then sent to each one apart, in the own language; no name of another customer in it | PASS |
| r113 | g5 the complaints of the group are now solved, and the group is done | PASS |
| r113 | d1 the figures of the page are the figures of the data | PASS |
| r113 | d2 the summary of the morning has the serious ones first and can be copied | PASS |
| r113 | d3 average time to the first answer and to the solution, content of the customers | PASS |
| r113 | d4 the most frequent problem is the joined one with four | PASS |
| r113 | d5 complaints waiting for seven days stand apart | PASS |
| r113 | d6 found by number, name or mobile; filtered by day and priority | PASS |
| r113 | d7 the plan and payment of the customer stand beside the complaint; amounts, books and passwords do not | PASS |
| r113 | d8 a time for a call is set and seen by the customer | PASS |
| r113 | h1 nothing decided: no hours are claimed | PASS |
| r113 | h2 working hours, holiday and absence each have their own honest word | PASS |
| r113 | h3 a wrong time is refused, and so is anybody without the right | PASS |
| r113 | r1 ready answers are there from the start; the owner adds, changes and removes | PASS |
| r113 | r2 an article from a real complaint: a draft without the customer's name, number or mail | PASS |
| r113 | r3 a draft is not seen by customers; published it is, with its version; the earlier text is kept | PASS |
| r113 | r4 an article without the English part cannot be published | PASS |
| r113 | r5 the report for the repair: number, version, module, steps, expected, real, error, seriousness; without a person's data | PASS |
| r113 | r6 how many helped themselves with an article: counted once each | PASS |
| r113 | r7 every step of the owner is in the record, and the record is whole | PASS |
| r113 | r8 after a restart of the service every complaint is there | PASS |
| r115 | a1 the form opens with 14 subjects and the working hours of the company | PASS |
| r115 | a2 nothing is sent without a title or a clear text | PASS |
| r115 | a3 the page is closed and opened again: what was written is still there | PASS |
| r115 | a4 only pictures and short recordings can be added | PASS |
| r115 | a5 sending: a number is shown, the picture goes too, the draft is empty | PASS |
| r115 | a6 the password was taken out before it left this computer | PASS |
| r115 | a7 the technical part has version, screen and counts, and no name of shop or customer | PASS |
| r115 | a8 the picture opens in the app | PASS |
| r115 | b1 the company asks something: the bar shows 1, the list marks it, the words are seen | PASS |
| r115 | b2 the answer of the customer goes, without a one-time code written in it | PASS |
| r115 | b3 "solved" by the company is only asked; the customer says no: open again | PASS |
| r115 | b4 the customer says yes: closed, and gives four stars | PASS |
| r115 | c1 no internet: the complaint is kept here and says so | PASS |
| r115 | c2 the answers of the help centre and the search work without internet | PASS |
| r115 | c3 the internet is back: it goes by itself, once | PASS |
| r115 | c4 the answer of the server is lost after it has noted the complaint: no second one is made | PASS |
| r115 | c5 without the yes to sending by itself: it waits when the internet is back, and goes at "Send now" | PASS |
| r115 | d1 what people say about answers reaches the company as counts | PASS |
| r115 | d2 an answer written by the company is in the app, found by search, and opens without internet | PASS |
| r115 | e1 another customer on this computer sees none of these complaints | PASS |
| r115 | e2 an idea is sent from its own page | PASS |
| r115 | e3 code in a complaint stays text on the screen | PASS |
| r115 | e4 the screens in English have no Hindi of our own | PASS |
| r115 | f1 the notice of what is new waits until the whole app has been read, and then comes | PASS |
| r114 | a1 at least 100 different articles, each with its own number | PASS |
| r114 | a2 every article has in both languages: question, causes, two or more steps, and how to see that it worked | PASS |
| r114 | a3 no two articles have the same steps | PASS |
| r114 | a4 English text has no Hindi letters; Hindi text is really Hindi | PASS |
| r114 | a5 all 24 parts are there; every part with answers has at least 3 of them | PASS |
| r114 | a6 every screen an article opens is in the menu | PASS |
| r114 | a7 every button and box named in an article (in quotation marks) is really in the app | PASS |
| r114 | a8 every way through the menu that an article gives exists under that name | PASS |
| r114 | a9 nothing about passwords of others, recovery routes or the special key; no price is written in an article | PASS |
| r114 | s1 50 questions in Hindi, English and Hindi in English letters, with wrong spellings: the best answer is the first | PASS |
| r114 | s2 the six questions of the brief | PASS |
| r114 | s3 words of the same meaning lead to the same answer: invoice / bill / बिल | PASS |
| r114 | s4 nonsense, empty and code do no harm and find nothing | PASS |
| r114 | s5 every article is found first or second by its own question, in both languages | PASS |
| r114 | s6 one search takes less than 60 thousandths of a second | PASS |
| r114 | u1 the page: 24 parts, the search box, training, ten tasks | PASS |
| r114 | u2 typing shows the best answer first with its mark, and Enter opens it | PASS |
| r114 | u3 the answer shows causes, steps, check, warning, when to write, related answers, edition and date | PASS |
| r114 | u4 the button opens the right screen | PASS |
| r114 | u5 "solved" is kept, "not solved" offers a complaint | PASS |
| r114 | u6 useful or not, favourite, and a report of wrong content are kept | PASS |
| r114 | u7 a password written in a report is taken out before it is kept | PASS |
| r114 | u8 favourites and looked-at answers show on the first page, the last one first | PASS |
| r114 | u9 a lesson of the training is ticked and counted | PASS |
| r114 | u10 nothing found: a way to write to us with the same words | PASS |
| r114 | c1 help for the open screen: every option of the menu has answers of its own subject | PASS |
| r114 | c2 a half-made bill stays as it is while help is read | PASS |
| r114 | k1 Alt + S opens the help of this screen | PASS |
| r114 | k2 Escape closes it and the screen is the same | PASS |
| r114 | k3 F1 is still Save, and no other shortcut lost its key | PASS |
| r114 | k4 the key of help can be changed like the others | PASS |
| r114 | d1 the button of help is on the first page and in the bar of every screen | PASS |
| r114 | v1 an answer for a later version is not shown in this one, an older one stops when its time is over | PASS |
| r114 | v2 an answer of the company with the number of a built-in one takes its place; code in it stays text | PASS |
| r114 | v3 a place is kept for a later assistant; today it answers from the articles and calls nobody | PASS |
| r114 | m1 without an account the complaint goes by email with all of it written, secrets taken out | PASS |
| r114 | m2 what is written is kept if the page is left | PASS |
| r114 | m3 while the title is written, likely answers are offered | PASS |
| r114 | m4 the technical details can be read before sending and hold only counts | PASS |
| r114 | e1 in English no Hindi letter is on the pages of help | PASS |
| r114 | w 1280×720 100% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1280×720 125% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1280×720 150% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1366×768 100% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1366×768 125% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1366×768 150% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1600×900 100% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1600×900 125% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1600×900 150% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1920×1080 100% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1920×1080 125% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r114 | w 1920×1080 150% nothing is wider than the page: first page, answer, form, help over a screen; the buttons can be seen | PASS |
| r117 | n15 15 counters save 6 bills each at the same time, from three godowns, 1 of 6 pieces without charge: all are there, numbers differ, every godown agrees | PASS |
| r117 | n30 30 counters save 6 bills each at the same time, from three godowns, 1 of 6 pieces without charge: all are there, numbers differ, every godown agrees | PASS |
| r117 | same 30 counters open the same bill and save it at the same moment: one is kept, 29 are told | PASS |
| r117 | press the same save sent by one counter 10 times (nobody knew whether it went): one bill | PASS |
| r117 | free purchase with goods without charge into a godown and its part return: 24 in, 6 out | PASS |
| r117 | cut killed three times in the middle: each bill that was answered is there; those without an answer are sent again with the same mark and stand once; nothing half, stock agrees | PASS |
| r117 | after after the cuts the normal service goes on: a new bill is saved | PASS |
| r116 | o1 without an offer the page says so | PASS |
| r116 | o2 a festival offer of 20% is made as a draft; its effect on each plan is shown before anything is public | PASS |
| r116 | o3 published: the customer has the lower price and the banner at once | PASS |
| r116 | o4 a payment with the offer is counted: used 1, money and discount shown | PASS |
| r116 | o5 paused: the old price is back; started again: the offer holds | PASS |
| r116 | o6 a change is kept with its history | PASS |
| r116 | o7 a copy is a new draft; the first one is not touched | PASS |
| r116 | o8 a wrong offer is refused on the screen: end before start, 95% | PASS |
| r116 | o9 the lowest price set by the owner holds against every offer | PASS |
| r116 | o10 stopped for good: gone for customers, the account of it stays | PASS |
| r116 | s1 the morning page: counts, the most serious first, and a summary to copy | PASS |
| r116 | s2 a card opens the list behind it; serious only shows the serious one | PASS |
| r116 | s3 search by the number of the complaint | PASS |
| r116 | s4 one complaint: words, picture, wish for a call, plan and payment beside it, technical part, like ones | PASS |
| r116 | s5 the picture opens inside the panel | PASS |
| r116 | s6 a ready answer is put in, and the answer reaches the customer | PASS |
| r116 | s7 a note inside is never seen by the customer | PASS |
| r116 | s8 the priority needs a reason; the change is written down | PASS |
| r116 | s9 the most serious one cannot be closed from here, the customer is asked | PASS |
| r116 | s10 two of the same fault are joined; one answer is shown first, then goes to both | PASS |
| r116 | s11 the report for the repair has steps and version, but no name, mobile or email | PASS |
| r116 | s12 an article is made from a real complaint without the name of the customer, and reaches the app only when switched on | PASS |
| r116 | s13 working hours and a holiday are set here and told to the customer | PASS |
| r116 | s14 a wish for the money back is seen on the payments page and refused with a reason the customer reads | PASS |
| r116 | s15 a name with code in it is only text | PASS |
| r116 | p1 plans page: three fixed prices with GST, two worked out by percent, the missing GSTIN is said | PASS |
| r116 | p2 someone for help only sees complaints but no offers, prices to change or payments | PASS |
| r116 | w 1280 nothing is wider than the page: offers, morning page, complaint | PASS |
| r116 | w 1366 nothing is wider than the page: offers, morning page, complaint | PASS |
| r116 | w 1920 nothing is wider than the page: offers, morning page, complaint | PASS |
| r116 | w 390 nothing is wider than the page: offers, morning page, complaint | PASS |
| r119 a | help home in all 12 sizes | PASS |
| r119 a | search in all 12 sizes | PASS |
| r119 a | one answer in all 12 sizes | PASS |
| r119 a | complaint form in all 12 sizes | PASS |
| r119 a | idea form in all 12 sizes | PASS |
| r119 a | list of complaints in all 12 sizes | PASS |
| r119 a | one complaint in all 12 sizes | PASS |
| r119 a | help over the sale screen in all 12 sizes | PASS |
| r119 a | plans in all 12 sizes | PASS |
| r119 a | computers and licences in all 12 sizes | PASS |
| r118 | demo A4 every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | demo A4 long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | demo A5 every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | demo A5 long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | demo 80mm every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | demo 80mm long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | demo 58mm every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | demo 58mm long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and the writing is still black | PASS |
| r118 | size the paper asked for is the paper of the page: A4 210 mm, A5 148 mm, rolls 80 and 58 mm wide | PASS |
| r118 | real A4 the real app prints the same bill without DEMO, and the writing is there | PASS |
| r118 | real A5 the real app prints the same bill without DEMO, and the writing is there | PASS |
| r118 | real 80mm the real app prints the same bill without DEMO, and the writing is there | PASS |
| r118 | real 58mm the real app prints the same bill without DEMO, and the writing is there | PASS |
| r118 | reset after the demo is emptied the real shop is as before | PASS |
| r119 b | help home in all 12 sizes | PASS |
| r119 b | search in all 12 sizes | PASS |
| r119 b | one answer in all 12 sizes | PASS |
| r119 b | complaint form in all 12 sizes | PASS |
| r119 b | idea form in all 12 sizes | PASS |
| r119 b | list of complaints in all 12 sizes | PASS |
| r119 b | one complaint in all 12 sizes | PASS |
| r119 b | help over the sale screen in all 12 sizes | PASS |
| r119 b | plans in all 12 sizes | PASS |
| r119 b | computers and licences in all 12 sizes | PASS |
| r119 c | new offer in all 12 sizes | PASS |
| r119 c | one offer in all 12 sizes | PASS |
| r119 c | offers in all 12 sizes | PASS |
| r119 c | morning page in all 12 sizes | PASS |
| r119 c | list of complaints in all 12 sizes | PASS |
| r119 c | articles in all 12 sizes | PASS |
| r119 c | ready answers in all 12 sizes | PASS |
| r119 c | hours and holidays in all 12 sizes | PASS |
| r119 c | one complaint in all 12 sizes | PASS |
| r119 c | summary in all 12 sizes | PASS |
| r119 c | payments in all 12 sizes | PASS |
| r119 c | prices and settings in all 12 sizes | PASS |
