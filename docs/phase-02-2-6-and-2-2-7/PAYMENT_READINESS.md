# Payment: what is ready

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

| Part | Status |
|---|---|
| Practice gateway: signature, double, late, lost and false messages | COMPLETE |
| Part for the real gateway, kept apart and locked | built, NOT TESTED with the provider |
| The provider's own test mode | BLOCKED: test access was not given for this work |
| Real payment, automatic charge | not made, forbidden in this phase |
| Mail with codes | practice box COMPLETE; real service NOT TESTED |
| Codes by phone message | place kept and closed; nothing says that one was sent |

## Before real money
1. The order with the real gateway is made over the internet and has to be waited for; that step must be added and tested in its test mode.
2. Its message address, secret and a daily comparison.
3. A CA's word on GST (see GST_INCLUSIVE_PRICING).
4. The owner's yes.
