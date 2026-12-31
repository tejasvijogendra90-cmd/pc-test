# What was put right from earlier phases

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `db57970`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

| What was wrong | What was done | Proof |
|---|---|---|
| Two books could be joined when the clock was put back and an older backup came in (seen again in app 1.1.10) | every company and book has a lasting identity; the time decides nothing | r120, r92 81 |
| Two browsers of one computer counted as two computers | joined with a code; no further place | r121 i5, r123 e3 |
| A month could be 30 days, a year 365 | 31 and 372 full days | r121 d1 |
| Renewal could be bought at any time | only in the last three days, and only once | r121 e1 e3 |
| Emails to customers were not there | written with the payment, sent afterwards, tried again | r121 m1 to m7 (practice box) |
| Professional prices stood in the open list | only after approval, also on the server | r121 h1 h4 |
| A login could be copied to another browser | each browser has a key that cannot be taken out | r121 i1 |

Found while looking at the screens of this phase and put right:
- The red bar of the practice mode lay behind the header and could not be seen or pressed (r124 d0).
- "Dashboard" was cut in the menu at the left; the last button of the foot was outside the window (r124 t0).
- The page for a sale was wider than the window at 1024 × 768 and 150% (r124 t4).
- A long password ran under the button "Show" (r124 s2).
- ₹380.5 is now written ₹380.50.

Left from phases 2.2.6 and 2.2.7: see PENDING_ISSUES.
