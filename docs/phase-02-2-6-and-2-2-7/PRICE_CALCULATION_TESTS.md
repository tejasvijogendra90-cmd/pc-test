# Prices worked out

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

Worked out by the program of the service; the same figures are checked in r110.

| Case | Ordinary | Accountant | CA |
|---|---|---|---|
| No offer | ₹11,000 | ₹8,250 | ₹6,600 |
| Festival 20% | ₹8,800 | ₹8,250 | ₹6,600 |
| Festival 30% | ₹7,700 | ₹7,700 | ₹6,600 |
| Festival 50% | ₹5,500 | ₹5,500 | ₹5,500 |

| Check | Result |
|---|---|
| 20,000 prices at 5, 12, 18 and 28% | parts add up to a paisa |
| Order, payment and receipt | same amount |
| Fixed discount bigger than the price | ₹1, never zero |
| Largest discount and least price | both kept |

All results: FULL_TEST_REPORT, run r110.
