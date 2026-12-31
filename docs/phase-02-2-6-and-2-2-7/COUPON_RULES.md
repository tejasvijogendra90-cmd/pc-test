# Coupons

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

- A coupon is an offer with a code. It counts only when typed; small letters and dashes do not matter.
- A wrong, paused, not started, used-up or finished coupon says its own reason and stops the order.
- Worse than the price already given: it is **not** spent, and that is said.
- The place is held for 30 minutes. Not paid or cancelled: the place is free again.
- Ten customers at once for three places: exactly three get it. One use for each customer when so set.
- Paid after the time was over and the last place gone: no wrong licence is given; the money is marked to be sent back by a person.
