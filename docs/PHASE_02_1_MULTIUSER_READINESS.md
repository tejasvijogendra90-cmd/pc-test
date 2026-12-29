# Phase 02.1: ready for many users later

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

No server, sync or login was changed. This is only what the data already carries.

| Need | Today | Where |
|---|---|---|
| Unique ID of a record | yes, except that a sale bill is known by its number and a purchase by its number in the books | `id`, `no`, `pno` |
| Company ID | yes, by the store of each company; not inside each record | `dbKey` |
| Made by, made at | yes, new in bills and purchases; vouchers, credit checks | `by`, `cts`, `ts`: `viMark` 12035 |
| Changed by, changed at | yes, new in bills and purchases; history in vouchers and credit checks | `mby`, `mts`, `h` |
| Number of the revision | **no**; the time of the last change is there | phase 02.2 |
| Series of a voucher | yes | `ser`: `lxNo` 12019 |
| Godown | yes, fixed ID, main store is `main` | `gd` |
| History | yes | `db.audit` |
| Not twice | yes on one computer: number, supplier bill number, one save at a time | tests 59, 31 |
| Two people change the same thing | two windows of one computer are joined and told; two computers: **no** | phase 02.2 |

**To be decided in phase 02.2:** a fixed ID for sale bills and purchases, a revision number, blocks of numbers for each computer, the company ID in a record that leaves the computer, and what wins when two changes meet. Clocks of computers differ, so the time alone must not decide.
