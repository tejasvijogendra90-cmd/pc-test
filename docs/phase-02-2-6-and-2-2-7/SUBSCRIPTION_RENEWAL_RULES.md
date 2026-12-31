# Changing and renewing a plan

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

| From | To | What happens |
|---|---|---|
| Trial | Single user | the trial runs to its end, then the plan starts by itself |
| Trial | Several users | starts now; the value of the trial days left is added as days |
| Single | Several users | starts now; the value of the rest is added as days, shown before paying |
| Several | Single | the bigger plan runs to its end, the smaller one follows |
| Same plan, early | | the new time is added after the old end |
| One licence of several | | only that one gets longer |

- Shown apart: plan of today, plan that follows, whole cover.
- States of a payment: waiting, failed, paid, paid but licence to be made, over, given back.
- The same payment message ten times gives one licence.
- No automatic charge. The ₹1 trial is once only and is not given back.
- A refund is a wish of the customer; only a person with the money right can send it.
- After the end: old books, reports, print and backup stay open; new entries wait.
