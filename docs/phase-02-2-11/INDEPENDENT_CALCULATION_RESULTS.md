# Figures worked out apart from the app

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

`lekha-tests/r144.js` knows only the rules. It works in whole paise with exact numbers, makes a random shop (sales, purchases, returns, money, journals, edits, deletes, earlier dates) and compares all figures after every twenty entries, for a part of the time, and after opening again. The same number gives the same work again.

| Run | Entries of each kind | Figures compared | Result |
|---|---|---|---|
| r144 1 | {"pay":8,"sale":35,"edit":13,"get":17,"del":3,"cn":7,"buy":9,"dn":6,"jv":7,"ct":5} | 683 | PASS |
| r144 2 | {"buy":18,"jv":6,"dn":6,"get":21,"sale":30,"edit":10,"del":2,"ct":9,"cn":6,"pay":4} | 737 | PASS |
| r144 3 | {"sale":43,"cn":11,"get":10,"pay":9,"jv":6,"buy":19,"edit":6,"dn":8,"del":2,"ct":3} | 743 | PASS |
| r144 4 | {"pay":8,"ct":6,"sale":23,"get":13,"edit":13,"buy":22,"dn":14,"cn":8,"jv":7,"del":2} | 695 | PASS |
| r144 5 | {"sale":27,"ct":6,"edit":25,"cn":11,"buy":14,"pay":6,"jv":8,"get":8,"dn":6,"del":5} | 671 | PASS |
| r144 6 | {"sale":28,"buy":19,"get":16,"pay":11,"jv":7,"cn":9,"ct":7,"edit":11,"del":3,"dn":2} | 827 | PASS |
| r144 7 | {"sale":26,"get":16,"buy":17,"dn":9,"ct":8,"del":3,"jv":7,"edit":14,"pay":7,"cn":8} | 701 | PASS |
| r144 8 | {"jv":8,"sale":31,"cn":9,"edit":15,"del":8,"ct":8,"buy":9,"get":11,"dn":9,"pay":5} | 659 | PASS |

## The checks

**r144 1: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console

**r144 2: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console

**r144 3: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console

**r144 4: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console

**r144 5: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console

**r144 6: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console

**r144 7: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console

**r144 8: PASS, 20 checks**

- PASS 0 all figures after 0 entries
- PASS s20 all figures after 20 entries
- PASS q20 quick way and plain way of every report
- PASS s40 all figures after 40 entries
- PASS q40 quick way and plain way of every report
- PASS s60 all figures after 60 entries
- PASS q60 quick way and plain way of every report
- PASS s80 all figures after 80 entries
- PASS q80 quick way and plain way of every report
- PASS s100 all figures after 100 entries
- PASS q100 quick way and plain way of every report
- PASS s120 all figures after 120 entries
- PASS q120 quick way and plain way of every report
- PASS may figures up to 2026-05-31
- PASS sep figures up to 2026-09-30
- PASS again all figures after 120 entries
- PASS g1 GST report 2026-04-01 to 2027-03-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g2 GST report 2026-06-01 to 2026-06-30: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS g3 GST report 2026-08-01 to 2026-10-31: bills by rate, small sales by state, goods codes, returns, input tax, payable
- PASS no error in the browser console
