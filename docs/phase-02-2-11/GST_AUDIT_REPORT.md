# GST

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**43 runs, 43 passed, 667 checks.**

**The GST report** of a whole year and of two parts was compared, bill by bill and rate by rate, with an own sum: bills to registered buyers, small sales by state and rate, goods codes with quantity, returns, input tax, tax to pay (r144 g1 g2 g3).

| Point | Proof | State |
|---|---|---|
| GST number with its last sign, 300 right and 300 wrong ones | r152 1 2 | COMPLETE |
| CGST and SGST inside the state, IGST outside | r144, r138 a9 | COMPLETE |
| Rate with tax inside and outside | r83 | COMPLETE |
| Registered and not registered buyer, place of supply | r144, r83 | COMPLETE |
| Reverse charge, input credit and its claims | r84, r93 | COMPLETE |
| Nature of GST in notes, payments and journals | r81, r86, r90 | COMPLETE |
| Nil, exempt, non-GST, bill of supply | r152 5, r143 u13, r81 | COMPLETE |
| Cess | the app has no field for it | PARTIAL: not there |
| Composition | bill of supply; purchases and costs from such dealers | PARTIAL: no return of its own |
| E-invoice: number and signed QR | the layout is ready | FUTURE PHASE |
| Sending to the government portal | not in this phase, nothing was sent | FUTURE PHASE |
| Rules in force | the written rules were read in phase 2.2.10 | **EXPERT REVIEW REQUIRED** |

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
