# Plans and payments

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**16 runs, 15 passed, 495 checks.**

| Plan | Price | Days |
|---|---|---|
| Education DEMO | ₹0 | no limit |
| Trial | ₹1 | 15 |
| Monthly | ₹449 | 31 |
| Yearly | ₹3,999 | 372 |
| Multi user | ₹11,000 | 372 |
| Accountant | ₹8,250 | 372 |
| CA | ₹6,600 | 372 |

Prices and days were not changed. Dates over February, a leap year, the turn of the year and midnight in Indian time: r110, r121. Payment test access and a real mail service: prepared, **BLOCKED** until the owner gives access.

## The checks

**r110: PASS, 70 checks**

- PASS p1 the owner's final prices, all from the server: ₹1, ₹449, ₹3,999, ₹11,000
- PASS p2 verified accountant: ₹11,000 less 25% = ₹8,250, saves ₹2,750
- PASS p3 verified CA: ₹11,000 less 40% = ₹6,600, saves ₹4,400
- PASS p4 an ordinary customer is not offered the professional prices and cannot order them
- PASS p5 an application that is only sent gives no reduced price
- PASS p6 an accountant is not given the CA price, and a CA not the accountant's
- PASS p7 the approval is looked at again when the order is made: taken back a moment before, the price is gone
- PASS p8 a price sent by the browser is not looked at
- PASS p9 per month and per computer are worked out from the price: ₹916.67 and ₹733.33; ₹687.50 and ₹550; ₹550 and ₹440
- PASS p10 the owner changes the base price to ₹12,000: the two professional prices follow by themselves; then back
- PASS p11 the percentage is set in one place; a price for the professional plan cannot be typed
- PASS p12 a percentage above 90 or below 0 is refused
- PASS p13 a price that changes after the order is made does not change the order
- PASS g100 GST 18% inside ₹1: taxable, GST, two equal halves, and the sum is the price to the paisa
- PASS g44900 GST 18% inside ₹449: taxable, GST, two equal halves, and the sum is the price to the paisa
- PASS g399900 GST 18% inside ₹3999: taxable, GST, two equal halves, and the sum is the price to the paisa
- PASS g1100000 GST 18% inside ₹11000: taxable, GST, two equal halves, and the sum is the price to the paisa
- PASS g825000 GST 18% inside ₹8250: taxable, GST, two equal halves, and the sum is the price to the paisa
- PASS g660000 GST 18% inside ₹6600: taxable, GST, two equal halves, and the sum is the price to the paisa
- PASS g7 20,000 prices at 5, 12, 18 and 28%: the parts always add up, the halves are equal and the tax is right to a paisa
- PASS g8 nothing is added at the end: order, payment and receipt have the same amount, and the tax parts add up to it
- PASS g9 the rate is in one place: at 12% the split changes for new orders, an old receipt keeps its own
- PASS g10 without the seller's own GSTIN no paper is called a GST bill; with it, it is
- PASS g11 a real payment service without a GSTIN: the receipt shows no tax parts at all
- PASS g12 the buyer's state decides central + state tax or one integrated tax
- PASS f20 festival 20%: customer ₹8800, accountant ₹8250, CA ₹6600; one best discount, never added up
- PASS f30 festival 30%: customer ₹7700, accountant ₹7700, CA ₹6600; one best discount, never added up
- PASS f45 festival 45%: customer ₹6050, accountant ₹6050, CA ₹6050; one best discount, never added up
- PASS f4 the owner's lowest price of ₹6,600 holds a 45% offer there
- PASS f5 the tax is worked out again on the reduced price
- PASS f6 the trial never gets an offer, and none can be made for it
- PASS f7 a fixed amount bigger than the price leaves ₹1, never zero or less
- PASS f8 largest discount ₹500 and lowest final price ₹10,800 are both kept
- PASS f9 the smallest purchase: an offer from ₹5,000 is not for the ₹3,999 plan
- PASS f10 the names of what was applied, the old price, the saving and the end come with the price
- PASS f11 two offers at a time: only the better one counts
- PASS f12 priority mode, when the owner sets it: the offer with the higher priority goes first even if smaller
- PASS f13 joining a professional discount with an offer needs the owner's switch and the offer's own mark; then 25% and 10% one after the other
- PASS t1 a planned offer starts and ends by itself on the server's clock and the old price is back
- PASS t2 a time sent by the customer's computer changes nothing
- PASS t3 an offer that ends while the payment page is open: the order keeps its price for its 30 minutes
- PASS t4 after the 30 minutes the page takes no money and a new order has the new price
- PASS t5 paused, the price goes back; resumed, it returns; stopped, it cannot be started or changed again
- PASS w1 only for new customers
- PASS w2 only for old customers (loyalty)
- PASS w3 only for renewals: not for a first purchase
- PASS w4 trial to paid: only who has taken the trial and nothing else yet
- PASS w5 special customer: only the named customer number
- PASS w6 several licences: the offer is for adding 15 more computers, not for more time
- PASS w7 a kind of customer: accountants who are verified
- PASS c1 a coupon is not used until it is typed; small letters and dashes do not matter
- PASS c2 a wrong coupon stops the order and says why
- PASS c3 a coupon worse than the price already given is not spent, and that is said
- PASS c4 ten customers at the same moment for the last places: exactly three get the coupon
- PASS c5 used up: the next customer is told so
- PASS c6 one use for each customer; two presses are one order and one use
- PASS c7 a held place that is not paid is free again after 30 minutes, or at once when the order is cancelled
- PASS c8 paid after the order was over and the last place was gone: no days for the wrong price, the money is kept to be given back
- PASS c9 over, not started and switched-off coupons each say their own reason
- PASS c10 the same code cannot be made twice
- PASS o1 an offer that is not published changes no price, and the owner sees beforehand what each kind would pay
- PASS o2 the estimate: 10 uses of an offer that gives ₹2,200 away cost at most ₹22,000
- PASS o3 a copy is a new draft with the same content and its own code
- PASS o4 who made it and every change stay in the record, and the record is whole
- PASS o5 without the right nobody sees or makes offers; a customer's login is worth nothing at the owner's door
- PASS o6 the end before the start, 95% and no name are refused
- PASS o7 a banner has to be a real picture: a page dressed as one is refused
- PASS o8 the banner is shown only to who can use the offer, with the true end and the server's time
- PASS o9 the report: money that came, discount that was given, and trials that became customers
- PASS o10 an offer that is changed or stopped leaves earlier payments as they were

**r121 a: PASS, 23 checks**

- PASS d1 every day of 2027 and 2028 as first day: 31 and 372 days, the end is always a midnight of India
- PASS d2 bought on 1 February at 11:30 at night: first day 1 February, last day 3 March, ends at midnight
- PASS d3 on the last evening it still works, one minute after midnight not
- PASS d4 the dates are said before anything is paid
- PASS e1 last day 25 October: on the 21st closed, on the 22nd, 23rd and 24th open, the last day still open
- PASS e2 paid on the 22nd: the receipt is there at once, the new time starts on the 26th, today's plan keeps its last day
- PASS e3 a second renewal is refused, by any plan and by any way: "Renewal Scheduled"
- PASS e4 on the 26th the next plan runs by itself
- PASS e5 two windows pay for the same renewal: one new period, the second money is kept to be given back
- PASS e6 a renewal that the bank refuses changes nothing, and it can be tried again
- PASS e7 paid after the end: starts with the payment, a full 31 days, the same licence number
- PASS e8 a time of an earlier version that ends in the middle of a day is not shortened: the next one counts from the next midnight
- PASS f1 monthly to yearly at the next renewal: closed before, open in the last days, 372 days after today's plan
- PASS f2 monthly to yearly at once: the unused days are worth money and become days; worked out by hand and said before paying
- PASS f3 at once only upwards: not to the same, a smaller or a cheaper plan
- PASS f4 several users to one: the customer is told first how many computers there are to choose from
- PASS g1 a paid plan without the trial: the trial is gone for ever and is not offered; the app is told to say so
- PASS g2 a payment that fails does not end the right to the trial
- PASS g3 installed again, another browser, another computer: the account has had its trial
- PASS g4 the same confirmed email in a second account gives no second trial
- PASS g5 different people at one computer: nobody is refused, from the third on a person looks at it
- PASS g6 a date sent by the computer gives no extra day
- PASS g7 every plan has exactly the owner's price and days

**r121 c: PASS, 11 checks**

- PASS m1 a payment writes a confirmation and a receipt, a renewal also its date; each once, also when the message comes twice
- PASS m2 sent once each, in Hindi and English, with the company's name and without any password or code
- PASS m3 the mail service is down: the payment stands, the mail waits and is tried again later, then arrives once
- PASS m4 after the last try it is given up, shown to the owner, and the owner can send it again
- PASS m5 an address that is not confirmed gets nothing
- PASS m6 reminders 7, 3, 1 and 0 days before the last day, each once; none when the next plan is booked
- PASS m7 a complaint, its answer, an application and a refund are written too
- PASS n1 the internet goes off while paying: asked again, the licence comes once
- PASS n2 the same payment used for another order gives nothing
- PASS n3 an unfinished tax setting: a receipt, never a GST bill
- PASS n4 prices, discounts and days are set only by the owner and written down

**r121 b: PASS, 19 checks**

- PASS h1 an ordinary customer: no answer of the server holds a professional price or percentage
- PASS h2 an ordinary paying customer has no application: the server sends him to the support
- PASS h3 after a talk the owner opens it for this one customer, with a reason
- PASS h4 sent but not approved: still no price; approved: only the own price, never the other one
- PASS i1 a copied login without the key of the browser opens nothing: neither the licence nor anything else
- PASS i2 a copied number of a computer with another key is refused, also with the right password
- PASS i3 a proof is good for five minutes only
- PASS i4 a new computer waits for a yes: it may look, takes no place and cannot let itself or others in
- PASS i5 another browser of the same computer, joined with the code: no further place
- PASS i6 the code: on a computer that looks different, wrong, used twice and too late it does not work
- PASS i7 five wrong codes: the right one no longer works either
- PASS i8 three browsers for one computer, not a fourth
- PASS i9 one user: the second browser of the same computer does not throw the first one out; another computer does
- PASS i10 the only joined computer is lost: the recovery code of the account lets the new one in, a wrong one does not
- PASS i11 fifteen in, the last place wanted by two at the same moment: one gets it
- PASS i12 the list says name, short number, first and last day, on or off, who works there
- PASS i13 removed and back again: it has to ask again; blocked: not even that
- PASS i14 with the program "computer-key" the browsers of one computer are one by themselves, without a code
- PASS i15 it answers only the app's pages, and its key copied to another computer is a new computer

**r128 a: PASS, 12 checks**

- PASS a1 the time is the owner's: 5 minutes to 24 hours, nothing else
- PASS a2 the order says until when it holds: 12 minutes
- PASS a3 the price goes up while the payment is open: this order keeps its price for its time, a new one has the new price
- PASS a4 after its time the payment page takes no money for the old order; a new press makes a new order
- PASS a5 a payment that failed: worked out again. The same price, the same order, not two
- PASS a6 failed, and the price changed meanwhile: the new order has the new price, the old one is not used
- PASS b1 none is set to begin with: no real value was put in by us
- PASS b2 a lowest price above the present price is refused
- PASS b3 with a lowest price set: a lower list price, a lower special price and a lower percentage are refused
- PASS b4 an offer of 90% stops at the lowest price
- PASS b5 at the lowest price itself everything is allowed; then taken out again
- PASS b6 every change is in the record with the name of the person

**r128 b: PASS, 7 checks**

- PASS u1 before anything is pressed the page says for how long the price holds
- PASS u2 after the press the time runs down on the screen
- PASS u3 the price went up and the time ends: old and new price stand there, nothing is opened or paid by itself
- PASS u4 only the person's own press goes on, now with the new amount
- PASS u5 the bank refuses, the price is lower again: said, worked out again, and the button has the present price
- PASS u6 no internet at the press: a clear word, no money, the button works again
- PASS console no error in the browser console
