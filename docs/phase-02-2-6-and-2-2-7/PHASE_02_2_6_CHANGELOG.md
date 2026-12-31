# What changed in 2.2.6 and 2.2.7

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

## Service (not live)
- Prices with GST inside; the two professional prices are worked out by percent. Earlier open orders at the old price are closed, paid ones stay.
- 15 computers for each licence, several licences beside each other, renewal of one licence.
- Trial, plan of today, plan that follows. "Paid but licence to be made" is a state of its own.
- Offers and coupons. Complaints, articles, groups, ready answers, hours.

## App
- Plan page with the full working before paying; my computers and licences; refund wish.
- Help centre (Alt + S), complaints, ideas. Both guides and the notice of what is new.
- The new plan and complaint pages work only with a service that knows them. With the present live service the earlier plan page stays, and a complaint opens as a ready email.

## Owner's panel
- Two new pages: offers, and help. Settings for GST, percent, least prices, hours. An answer is shown before it is sent.

## Put right on the way
- "Useful" and "solved" of the help were not counted by the service, because they had no number of their own.
- Cleaning a text twice left half a mark behind.
- The guide printed wrong lines in the boxes of automations and notices.
- Amounts with paise in the panel always show two digits.
- **Two books could be joined:** when the clock of the computer was put back and an older backup was brought in after that, an earlier save that reached the second store late looked like the work of another window; a bill and stock came out wrong. The time of a save never goes back now (r92, number 81: failed before, passes now). App 1.1.10 has the same old line.
- On a very slow computer the notice of what is new could open before the whole app was read (r115, f1). Only in 1.1.11, which nobody has.
- Tests: the browser of a test leaves nothing in the temp folder; five tests waited a fixed time or did not end by themselves.
