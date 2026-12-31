# Payment and email

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `db57970`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

Everything here ran with a practice gateway and a practice mail box. **A real gateway, its test mode and a real mail service are BLOCKED**: the owner has to give access. No email was sent to anybody and no money moved.

## M: Payment, email, support

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| M01 | Payment succeeds, fails, waits | COMPLETE | commercial-service/service.js | r102 m1 m2 (practice) |
| M02 | Paid twice | COMPLETE | commercial-service/service.js | r102 m7 (practice) |
| M03 | Trying again | COMPLETE | commercial-service/service.js | r102 m1, r121 e6 (practice) |
| M04 | State of a refund | COMPLETE | commercial-service/admin.js | r112 m1 to m5 (practice) |
| M05 | Messages of the gateway are checked, a second one does nothing | COMPLETE | commercial-service/service.js | r102 m3 m4 (practice) |
| M06 | Comparison with the gateway | COMPLETE | commercial-service/service.js | r102 m5 m6, r112 p4 p5 (practice) |
| M07 | One payment, one licence | COMPLETE | commercial-service/store.js | r102 m3, r111 s2 (practice) |
| M08 | The same with the test mode of a real gateway (test access of the gateway is needed for this new service) | BLOCKED | commercial-service/gateway | none |
| M09 | Mail: payment and invoice | COMPLETE | commercial-service/mail.js | r121 m1 m2 |
| M10 | Mail: renewal | COMPLETE | commercial-service/mail.js | r121 m1 |
| M11 | Mail: reminder before the end | COMPLETE | commercial-service/mail.js | r121 m6 |
| M12 | Mail: complaint and state of verification | COMPLETE | commercial-service/mail.js | r121 m7 |
| M13 | Mail that failed is tried again | COMPLETE | commercial-service/mail.js | r121 m3 m4 |
| M14 | Mail through a real mail service (the owner has to choose the service and give access; no mail was sent to anybody) | BLOCKED | commercial-service/messages.js | none |
| M15 | Complaint, number, state, screenshot | COMPLETE | commercial-service/support.js, index.html | r113 n1 f1 t6, r115 a5 a8 b1 |
| M16 | Answers by themselves, then a request | COMPLETE | index.html | r114 u1 to u10 |
| M17 | Priority for the owner | COMPLETE | commercial-service/support.js | r113 p1 to p7 |
| M18 | Repeated problems and ready answers | COMPLETE | commercial-service/support.js | r113 g1 to g5 r1 |
| M19 | Close and open again | COMPLETE | commercial-service/support.js | r113 t4 t5, r115 b3 b4 |
| M20 | Made so that one owner can look after many customers | COMPLETE | commercial-service/panel.js | r113 d1 to d8, r116 |
| M21 | A paid assistant or remote control (not switched on, as ordered) | FUTURE PHASE | none | none |

## The checks of mail and payment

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
