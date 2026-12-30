# Payment

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

**No real gateway is joined. No money moved. The payment system of the new plans is not live.**

## Read in the gateway's own documentation (30 December 2026)
- The least amount of an order in rupees is 100 paise, so **₹1 is allowed**. One page words it as "greater than 100", its error text as "equal to or greater than 100". The real test with ₹1 at going live settles it.
- The usual fee is 2 % of the amount and 18 % GST on that fee, for UPI too. New merchants may have an offer. The owner's own agreement counts.
- The fee is taken only for successful payments, and usually it is not given back with a refund.

| Price | Fee 2 % | GST on the fee | Reaches the owner about |
|---|---|---|---|
| ₹1 | ₹0.02 | ₹0.00 | ₹0.98 |
| ₹449 | ₹8.98 | ₹1.62 | ₹438.40 |
| ₹3,999 | ₹79.98 | ₹14.40 | ₹3904.62 |
| ₹7,500 | ₹150.00 | ₹27.00 | ₹7323.00 |
| ₹11,000 | ₹220.00 | ₹39.60 | ₹10740.40 |

The gateway may round small amounts. Income tax and the owner's own GST are not in this table.

## If ₹1 were refused
The trial shows "blocked" and the price stays ₹1. It is never changed by the program.

## To go live later (needs the owner's yes)
1. A gateway file with the same calls as `gateway.js`, keys only in the server's settings.
2. The gateway's own test mode with the owner's test key.
3. One real ₹1 by the owner, then a refund.
