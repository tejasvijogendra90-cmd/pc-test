# Phase 02: known limits and open points

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `942f073`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

No failing accounting test is open.

| # | Point | State |
|---|---|---|
| 1 | "Last price" as a way of valuing stock | kept, because users may have chosen it; it is not one of the usual methods |
| 2 | Freight on a purchase | stays a direct expense, it is not spread over the goods |
| 3 | Loss of the running year | shown on the asset side until the year is closed |
| 4 | Foreign bills open at the end of the year | not revalued |
| 5 | Accounts check | about 2 seconds with 4,000 bills |
| 6 | Post-dated and monthly entries | posted when the app is open, not by a server |
| 7 | Legal rates and GST on bad debts | set by the user; an accountant should confirm |
| 8 | Going back to the app of phase 01 with new books | the way by the kept copy was tested, opening them directly was not |
| 9 | Windows 10, paper printer, real scanner, file windows, online login | NOT TESTED here |

An independent review and the owner's own trial come before any decision to merge.
