# Renewal

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

If the last day is the 25th: closed on the 21st, open on the 22nd, 23rd and 24th; paid on the 22nd, the new plan starts on the 26th.

The brief names the 22nd to the 24th. On the last day itself (25th) renewing is allowed too, so that nobody is stopped; the owner may change this (OWNER_DECISIONS_REQUIRED).

## E: Renewal

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| E01 | Opens only three days before the last day (21 closed; 22, 23, 24 open) | COMPLETE | commercial-service/renew.js | r121 e1, r123 c1 c2 |
| E02 | Paid on the 22nd, starts on the 26th | COMPLETE | commercial-service/renew.js | r121 e2 |
| E03 | Paying early takes no day away | COMPLETE | commercial-service/renew.js | r121 e2 |
| E04 | Receipt at once | COMPLETE | commercial-service/service.js | r121 e2 |
| E05 | The date of the next plan is shown | COMPLETE | index.html | r123 c4 |
| E06 | No second payment for the same renewal | COMPLETE | commercial-service/renew.js | r121 e3 e5 |
| E07 | "Renewal Scheduled" is shown | COMPLETE | index.html | r123 c4, r121 e3 |
| E08 | Paid after the end: starts with the payment | COMPLETE | commercial-service/renew.js | r121 e7 |
| E09 | A failed payment changes nothing | COMPLETE | commercial-service/service.js | r121 e6, r123 c3 |
| E10 | The rule of three days holds on the server too | COMPLETE | commercial-service/renew.js | r121 e1 |
| E11 | After the end nothing is deleted | COMPLETE | index.html | r106 d1, r123 g1 |
| E12 | Old data can be seen | COMPLETE | index.html | r106 d2, r123 g1 |
| E13 | Backup and export stay open | COMPLETE | index.html | r106 d2 |
| E14 | New business entries stop | COMPLETE | index.html | r106 d1, r123 g1 |
| E15 | After renewing all is open again | COMPLETE | index.html | r106 e1, r124 n3 |

## The checks

**r121 b: PASS, 19 checks**

- PASS h1 an ordinary customer: no answer of the server holds a professional price or percentage
- PASS h2 an ordinary paying customer has no application: the server sends him to the support
- PASS h3 after a talk the owner opens it for this one customer, with a reason
- PASS h4 sent but not approved: still no price; approved: only the own price, never the other one
- PASS i1 a copied login without the key of the browser opens nothing: neither the licence nor anything else
- PASS i2 a copied number of a computer with another key is refused, also with the right password
- PASS i3 a proof is good for five minutes only
- PASS i4 a new computer waits for a yes: it may look, takes no place and cannot let itself or others in
- PASS i5 another browser of the same computer, joined with the code: no further place
- PASS i6 the code: on a computer that looks different, wrong, used twice and too late it does not work
- PASS i7 five wrong codes: the right one no longer works either
- PASS i8 three browsers for one computer, not a fourth
- PASS i9 one user: the second browser of the same computer does not throw the first one out; another computer does
- PASS i10 the only joined computer is lost: the recovery code of the account lets the new one in, a wrong one does not
- PASS i11 fifteen in, the last place wanted by two at the same moment: one gets it
- PASS i12 the list says name, short number, first and last day, on or off, who works there
- PASS i13 removed and back again: it has to ask again; blocked: not even that
- PASS i14 with the program "computer-key" the browsers of one computer are one by themselves, without a code
- PASS i15 it answers only the app's pages, and its key copied to another computer is a new computer
