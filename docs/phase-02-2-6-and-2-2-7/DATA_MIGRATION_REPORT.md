# Older data

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

| What | Expected | Actual | Test |
|---|---|---|---|
| Service file of 2.2.5 opened by the new program | same licences, dates, payments | same | r112 o1 o2 |
| A payment at the earlier professional price | amount and right stay | stay | r112 o3 |
| An open order at the earlier price | closed; new order ₹6,600 for a CA | so | r112 o4 |
| Opened a second time | nothing changes | nothing | r112 o7 |
| Earlier program with the newer file | refuses, no harm | so | r112 o8 |
| Books of phase 02 and of app 1.1.10 | open, same reports, and back again | so | r79, r89, r77 |

- The shop's book itself was not changed in this phase. The help keeps its own small store beside it.
- The change of the service file is one-way: **a copy of the file is needed before the first start**.
- No real customer data was used. Nothing on the live server was touched.
