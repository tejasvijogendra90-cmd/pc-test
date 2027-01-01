# Ready for the whole review (2.2.11)

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

Phase 2.2.11 was **not** started.

## 1. Parts of phases 1 and 2
Keyboard and screens (1); accounting, vouchers, stores, notes, input credit (2, 2.1); several computers and automations (2.2); plans, trial, verification (2.2.1 to 2.2.5); prices, help, complaints (2.2.6, 2.2.7); practice mode, renewal (2.2.8); computer identity, rights, support (2.2.9); businesses, designer, print (2.2.10). Each has its papers in `docs`.

## 2. Files changed in this phase
- data-service/rights.js |  27 ++++---
- data-service/store.js  |  17 ++++-
- guide-pc-en.pdf        | Bin 3863364 -> 3885157 bytes
- guide-pc-hi.pdf        | Bin 4063315 -> 4086063 bytes
- index.html             | 702 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++------
- lekha-tests/all.js     |   2 +-
- lekha-tests/dz.js      |  13 ++++
- lekha-tests/r124.js    |   2 +-
- lekha-tests/r135.js    |  20 +++++
- lekha-tests/r136.js    |  31 ++++++++
- lekha-tests/r137.js    |  25 ++++++
- lekha-tests/r138.js    |  28 +++++++
- lekha-tests/r139.js    |  19 +++++
- lekha-tests/r140.js    |   8 ++
- lekha-tests/r141.js    |  25 ++++++
- lekha-tests/r142.js    |  17 +++++
- lekha-tests/r143.js    |   8 ++
- lekha-tests/r59.js     |   2 +-
- release.json           |  20 +++--
- 19 files changed, 920 insertions(+), 46 deletions(-)

## 3. and 4. Modules
See DEPENDENCY_MAP.

## 5. Tests needed
All of `lekha-tests` (`node lekha-tests/all.js`), not only the 81 runs of this phase.

## 6. Unfinished here
See PENDING_ISSUES.

## 7. Real equipment
A4, 58 mm, 80 mm, 4 inch and dot matrix printers; label sheets; a second real computer; another make of browser; a real shop network.

## 8. and 9. Still open from before
- Finished Setup of the computer program: no signature, not run here.
- Practice mode cannot be closed against somebody who changes the program.
- Order at the payment gateway is not ended by the gateway itself; test access is needed.
- No real mail service. GST details of the seller, lowest prices and keeping times are the owner's to give.
- Pictures of old complaints are not erased by themselves.
- Load on the real server not tested.
- App 1.1.10, which is live, keeps the old fault of joined books until this version goes live.

## 10. Five lakh bills
Slow in earlier phases; not measured again here. To be measured with `node lekha-tests/vol.js 500000`.

## 11. Signature and installer
Left until everything is final, as the owner decided on 01-01-2027.
