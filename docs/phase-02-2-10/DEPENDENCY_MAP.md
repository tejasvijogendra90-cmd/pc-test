# What depends on what

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

No outside package, service, letter type or picture was added.

| Part | Needs | Is used by |
|---|---|---|
| Businesses | - | company wizard, ready designs, own fields |
| Engine | sums of the app, company details, items, barcode and QR of the app | every paper, print, PDF, preview |
| Ready designs | businesses, engine | library, wizard |
| Keeping and printing | engine, rights | sales, purchase, notes, vouchers, orders, reports, labels |
| Messages, fields | engine | sales, purchase, orders |
| Drawing page | all of these, keys of the app | - |
| Data service | schema 5, rights | several users |

**Older parts touched:** sales and purchase form (own fields), saving of a bill (kept design), print and PDF of bills, notes, vouchers, orders, reports, barcode screen, outstanding list, company window, rights, menu, help, news.
