# What changed

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

## In the app
- DEMO: a sample shop without an account; own store; always named DEMO; a mark on every printed page.
- Plan page, trial, receipts, notices before the end, reading only after the end, application for verification, joined computers. The new pages show only with a server that knows the new plans; with the present live server the earlier page stays.
- One rule for stock with goods given along; no entry takes stock below zero when the shop chose so.
- Automations cut off in the middle are taken up again, at most three times, and nothing is made twice.
- Shared work: backup, restore, closing the year.
- Whole names in the login box. Both guides and the notice of what is new.

## New services (not live)
- `commercial-service/`: plans, orders, licences, verification, the owner's panel.
- `data-service/net.js`: the locked door for the shop's network.

## Tools
- `tools/test-report.js`: both test reports from the result files.

## Commits
- 4c6b698 Data service: one stock rule with goods given without charge, stock looked at for every voucher, states of automation runs, shared backup, restore and year close
- ad21e34 App: no entry takes stock below zero when the shop chose so, automations that were cut off are taken up again, shared backup, restore and year close on the screen, whole names in the login box
- 3216f94 Commercial service: plans, practice payments, licences, professional verification, owner panel backend, tests
- 1b0b176 DEMO mode with its own store and mark on every page, customer screens for plans, trial and verification, tests, progress note (phase not finished)
- 9b6ca0c The first page offers the demo too
- 97a165f Owner's panel: its screens, search, filter, pages, papers, reasons for each step, and tests in the browser
- d236725 Shop network: locked connection with the shop's own certificate, pairing of each computer, tests with 2, 5 and 10 computers and in the browser
- a197be0 Tests: a port in use by another app folder is told at once, r95 d takes a port of its own, new tests in the whole run
- b2b1353 Both guides and the notice of what is new: DEMO, 15-day trial, plans, verification; demo test waits for the real shop's save
- 9734d04 Report maker: both test reports come from the result files only
- 1e4f708 Whole run: each test has ports of its own (r23 also uses the next one)
