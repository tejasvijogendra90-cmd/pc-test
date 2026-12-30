# Plans and prices

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

Prices as the owner set them on 30 December 2026. Read from `commercial-service/plans.js`.

| Lasting id | Plan | Price | Time | Who can buy | People | Companies | Computers |
|---|---|---|---|---|---|---|---|
| P01_DEMO | Demo | ₹0 | no end | nothing to buy | 1 | 1 (DEMO) | - |
| P02_TRIAL | 15-day trial | ₹1 | 15 days, once | everybody | 3 | 1 | open |
| P03_SINGLE_MONTH | Single user, monthly | ₹449 | 1 month | everybody | 1 | open | 1 |
| P04_SINGLE_YEAR | Single user, yearly | ₹3,999 | 1 year | everybody | 1 | open | 1 |
| P05_BUSINESS_YEAR | Business, several users, yearly | ₹11,000 | 1 year | everybody | open | open | open |
| P06_ACCOUNTANT_YEAR | Verified accountant, several users, yearly | ₹7,500 | 1 year | only after approval | open | open | open |
| P07_CA_YEAR | Verified CA, several users, yearly | ₹7,500 | 1 year | only after approval | open | open | open |

"open" = the owner has not decided. The program then refuses nothing and does not make up a number.

- Nothing is charged by itself. There is no automatic debit.
- GST: undecided. Until the owner decides, the announced price is charged and nothing is added.
- A new price can start on a later day. What is already paid is not touched.
- Early renewal: the new time starts when the old one ends.
- Smaller to bigger plan: the value of the unused days is added as days. Bigger to smaller: the smaller one starts afterwards.
