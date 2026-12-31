# Prices, days and the page My Plan & Subscription

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `db57970`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

| Plan | To pay, GST inside | Days |
|---|---|---|
| Education demo | ₹0 | no limit |
| Trial, once | ₹1 | 15 |
| Single user, monthly | ₹449 | 31 |
| Single user, yearly | ₹3,999 | 372 |
| Several users, yearly | ₹11,000 | 372 |
| Verified accountant (25% less) | ₹8,250 | 372 |
| Verified CA (40% less) | ₹6,600 | 372 |

The day a plan starts is its first day; the last day runs to midnight in India. While the seller's GSTIN is empty the service gives a receipt and no GST bill.

## B: Prices

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| B01 | Demo ₹0, no limit | COMPLETE | commercial-service/plans.js | r121 g7, r105 |
| B02 | Trial ₹1, 15 days | COMPLETE | commercial-service/plans.js | r121 g7, r102 t3 |
| B03 | Single user monthly ₹449, 31 days | COMPLETE | commercial-service/plans.js | r121 g7 d1 |
| B04 | Single user yearly ₹3,999, 372 days | COMPLETE | commercial-service/plans.js | r121 g7 d1 |
| B05 | Several users yearly ₹11,000, 372 days | COMPLETE | commercial-service/plans.js | r121 g7 d1 |
| B06 | Verified accountant ₹8,250, 372 days | COMPLETE | commercial-service/plans.js, price.js | r110 p2, r121 g7 |
| B07 | Verified CA ₹6,600, 372 days | COMPLETE | commercial-service/plans.js, price.js | r110 p3, r121 g7 |
| B08 | GST is inside every price; nothing is added on top | COMPLETE | commercial-service/price.js | r110 g7 g8 |
| B09 | 25% and 40% worked out from the business price | COMPLETE | commercial-service/price.js | r110 p2 p3 p10 |
| B10 | Price and discount are changed only in the owner's panel, and written down | COMPLETE | commercial-service/admin.js, panel.js | r121 n4, r110 p11 p12 |
| B11 | A price sent by the customer's computer is not looked at | COMPLETE | commercial-service/service.js | r110 p8, r102 p3 |
| B12 | The server decides the final amount | COMPLETE | commercial-service/service.js | r110 p7 p8 g8 |
| B13 | Amounts are whole paise | COMPLETE | commercial-service/price.js | r110 g7 |
| B14 | GST rate, GSTIN and tax code as confirmed by the owner (the owner has to give the GSTIN and code and have the rate confirmed; 18% is only a value for trying) | BLOCKED | commercial-service/plans.js | r110 g9 |
| B15 | No wrong GST bill while the tax setting is unfinished | COMPLETE | commercial-service/service.js | r121 n3, r110 g10 |

## C: Length of a plan

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| C01 | Every monthly plan is 31 calendar days | COMPLETE | commercial-service/plans.js | r121 d1 |
| C02 | 31 days also in February, a month of 30 days and a leap year | COMPLETE | commercial-service/plans.js | r121 d1 d2, r102 d1 |
| C03 | Every yearly plan is 372 days: single, several users, accountant, CA | COMPLETE | commercial-service/plans.js | r121 d1 g7 |
| C04 | Days are the days of India | COMPLETE | commercial-service/plans.js | r121 d1, r123 g2 |
| C05 | The time of the server decides | COMPLETE | commercial-service/service.js | r121 g6 |
| C06 | A changed clock gives no extra day | COMPLETE | index.html, commercial-service/service.js | r121 g6, r106 f3 |
| C07 | Time that is already bought is never shortened | COMPLETE | commercial-service/store.js | r121 e8, r102 o1 |
| C08 | First and last day are shown before buying | COMPLETE | index.html | r121 d4, r123 b1 |
| C09 | The first day counts and the last day works to its end | COMPLETE | commercial-service/plans.js, index.html | r121 d3, r123 b3 g2 |

## D: My Plan & Subscription

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| D01 | Section in Settings | COMPLETE | index.html | r123 b2, r124 s7 |
| D02 | Current plan | COMPLETE | index.html | r123 b2 |
| D03 | Plan status | COMPLETE | index.html | r123 b2 |
| D04 | Activation date | COMPLETE | index.html | r123 b2 |
| D05 | Expiry date | COMPLETE | index.html | r123 b3 |
| D06 | Remaining days | COMPLETE | index.html | r123 b2 |
| D07 | Registered computers | COMPLETE | index.html | r123 b2 e1 |
| D08 | Free places | COMPLETE | index.html | r123 b2 |
| D09 | Purchase history | COMPLETE | index.html | r123 c5 |
| D10 | Payment history | COMPLETE | index.html | r123 c5 |
| D11 | Invoice to open and keep | COMPLETE | index.html | r123 c5, r106 e3 |
| D12 | Renewal status | COMPLETE | index.html | r123 c1 c4 |
| D13 | Change plan | COMPLETE | index.html | r123 c2 d1 |
| D14 | Next plan | COMPLETE | index.html | r123 c4 |
| D15 | Support | COMPLETE | index.html | r123 b2, r115 |
| D16 | Badge "✓ Active Plan" | COMPLETE | index.html | r123 b2 |
| D17 | Only plans that this customer may buy are shown | COMPLETE | index.html, commercial-service/service.js | r121 h1, r123 a1 |

## F: Change of plan

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| F01 | Monthly to yearly | COMPLETE | commercial-service/renew.js | r121 f1 |
| F02 | Single to several users | COMPLETE | commercial-service/renew.js | r121 f2, r123 d1 d2 |
| F03 | Several users to single | COMPLETE | commercial-service/renew.js | r121 f4, r112 a5 |
| F04 | Professional plan after verification | COMPLETE | commercial-service/renew.js | r121 h4 |
| F05 | A normal change holds from the next renewal | COMPLETE | commercial-service/renew.js | r121 f1 |
| F06 | A separate choice for a bigger plan at once | COMPLETE | index.html | r123 d1 |
| F07 | The rest of the old plan is worth money | COMPLETE | commercial-service/renew.js | r121 f2 |
| F08 | The full working is shown before paying | COMPLETE | index.html | r123 d1, r121 f2 |
| F09 | A smaller plan starts after the present one | COMPLETE | commercial-service/renew.js | r112 a5 |
| F10 | Old data stays | COMPLETE | index.html | r123 d2 |
| F11 | The customer chooses which computers go on | COMPLETE | index.html, commercial-service/devices.js | r121 f4, r112 a6 |
| F12 | Data is never deleted by itself | COMPLETE | index.html | r123 d2 g1 |

## L: Offers

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| L01 | Festival offer (| no real festival offer is on) | COMPLETE | commercial-service/offers.js | r110 t1, r116 |
| L02 | Offer for new customers | COMPLETE | commercial-service/offers.js | r110 w1 |
| L03 | Offer for renewals | COMPLETE | commercial-service/offers.js | r110 w3 |
| L04 | Offer for a limited time | COMPLETE | commercial-service/offers.js | r110 t1 to t5 |
| L05 | Coupon code | COMPLETE | commercial-service/offers.js | r110 c1 to c10 |
| L06 | Percentage and fixed amount | COMPLETE | commercial-service/offers.js | r110 f7 f8 |
| L07 | Start and end | COMPLETE | commercial-service/offers.js | r110 t1 o6 |
| L08 | Largest number of uses | COMPLETE | commercial-service/offers.js | r110 c4 c5 |
| L09 | Uses for each customer | COMPLETE | commercial-service/offers.js | r110 c6 |
| L10 | Plans that may have it | COMPLETE | commercial-service/offers.js | r110 f6 f9 |
| L11 | Lowest selling price (works; the owner has to give the lowest price of each plan) | PARTIAL | commercial-service/offers.js | r110 f8 |
| L12 | On, off, and history | COMPLETE | commercial-service/offers.js | r110 t5 o4 |
| L13 | The best single offer; no adding up by itself | COMPLETE | commercial-service/offers.js | r110 f11 |
| L14 | Professional price with an offer only by the owner's permission | COMPLETE | commercial-service/offers.js | r110 f13 |
| L15 | No payment at a wrong price after the end | COMPLETE | commercial-service/offers.js | r110 t3 t4 c8 |
| L16 | Real old price, saving and final price are shown | COMPLETE | index.html | r110 f10 p5 |
| L17 | No false discount or countdown | COMPLETE | commercial-service/offers.js | r110 o8 |
| L18 | No real offer switched on without the owner | COMPLETE | none | list of offers is empty |
