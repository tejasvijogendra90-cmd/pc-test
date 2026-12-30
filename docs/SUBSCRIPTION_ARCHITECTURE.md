# How plans and licences are built

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

| Part | Work | Holds | Never holds |
|---|---|---|---|
| App | shows plans, asks, checks the sealed licence | the books, on the customer's computer | price rules, private keys |
| `commercial-service/` customers' door | account, order, licence, verification | name, contact, plan, payment reference, locked papers | accounting books |
| `commercial-service/` owner's door | panel | the same data, by role | accounting books |
| `data-service/` | shared work inside the shop | the shared book | plans, payments |

The two services share no file, no login and no port.

## The way of a payment
1. The app sends only the plan's id. The service looks up the price and, for a reduced price, the approval.
2. An order is made. Pressing again gives the same order.
3. The gateway's signed message is checked: signature, order, amount. Only then the plan starts, in one step with the receipt.
4. The same message again changes nothing. Money paid twice is kept on a list to be given back.
5. If the message is lost, the app's question or the regular check finds the payment.

## Files
`plans.js` plans and open settings · `store.js` accounts, orders, licences · `pro.js` verification · `letter.js` letter · `admin.js` panel rules · `panel.html`, `panel.js` panel · `gateway.js` practice gateway · `seal.js` keys and locking · `service.js` both doors.

Both doors listen on this computer only (127.0.0.1).
