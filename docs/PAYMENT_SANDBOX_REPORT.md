# Payment tests

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

Made with a **practice gateway of our own**: it signs its messages, can answer late, twice, falsely or not at all. The real gateway's test mode was NOT TESTED.

| Check | Result |
|---|---|
| p1 a general customer is offered the trial, single monthly and yearly and the business plan at the right prices; nothing for professionals | PASS |
| p2 the professional prices are refused to a customer who only says he is one | PASS |
| p3 a price sent by the browser is ignored | PASS |
| p4 demo and unknown plans cannot be ordered | PASS |
| t1 an unpaid trial order gives no licence | PASS |
| t2 pressing again gives the same order, not a second one | PASS |
| t3 a paid ₹1 starts exactly 15 days, by the server's clock, with a sealed licence | PASS |
| u1 from the trial to a paid plan: the days left are kept and the paid year follows | PASS |
| m1 a failed payment gives nothing and can be tried again on the same order | PASS |
| m2 a pending payment gives nothing until the bank confirms, then the licence comes | PASS |
| m3 the same message of the gateway three times makes one subscription | PASS |
| m4 a message with a wrong or no signature is refused and changes nothing | PASS |
| m5 money taken but the message lost: asking again brings the licence | PASS |
| m6 the regular check finds such a payment even when the customer never comes back | PASS |
| m7 paid twice for one order: one licence, the second amount is kept to be given back | PASS |
| m8 an amount that is not the price makes no licence | PASS |
| m9 the gateway not reached: said clearly, no order left behind | PASS |
| m10 if a gateway takes no ₹1 the trial is blocked and the price stays ₹1 | PASS |
| m11 the receipt has a number, the reference of the payment, the plan, the amount and both dates | PASS |
| m12 a receipt or an order of another person is not shown | PASS |
| m13 an unpaid order can be cancelled, a paid one not | PASS |
| m14 no automatic debit exists: an ended plan makes no new order by itself | PASS |
| l4 offline the licence is good for 7 days, and never beyond the paid time | PASS |
