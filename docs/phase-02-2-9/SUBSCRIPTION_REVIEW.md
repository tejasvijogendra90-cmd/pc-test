# Prices, renewal and offers

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

| Plan | To pay, GST inside | Days |
|---|---|---|
| Education demo | ₹0 | no limit |
| Trial, once | ₹1 | 15 |
| Single user, monthly | ₹449 | 31 |
| Single user, yearly | ₹3,999 | 372 |
| Several users, yearly | ₹11,000 | 372 |
| Verified accountant | ₹8,250 | 372 |
| Verified CA | ₹6,600 | 372 |

The time for which a price holds is set by the owner; it begins at 30 minutes. No lowest price and no offer was put in.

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

## The checks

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
