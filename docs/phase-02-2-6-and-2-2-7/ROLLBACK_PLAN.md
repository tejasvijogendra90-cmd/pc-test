# Going back

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

- Nothing is live, so customers need nothing.
- Code: the state before this phase is `1f19dc6` on `feature/pc-commercial-readiness-phase-02-2-1`; `main` is untouched.
- Test service: stop it, put back the copy of the data file made before the first start of the new program, start the earlier program. The earlier program refuses the newer file and does not harm it.
- App: the earlier app opens the same book. It does not know the help centre; favourites and drafts of the help are simply not shown there.
- Offers: "stop" ends an offer at once; no code has to be changed.
- Never delete the newer data file before the earlier one was looked at.
