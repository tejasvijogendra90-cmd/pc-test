# Cost and what is needed

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

**Added cost now: ₹0 at once and ₹0 a month.** Nothing was bought or installed. No outside package: Node 22 or newer (open licence) with its built-in SQLite (public domain).

## Will the present 20 GB server do? (estimate, not measured)
| What | Assumed | Space |
|---|---|---|
| Accounts, orders, records | 10,000 customers, 50 KB each | about 0.5 GB |
| Papers for verification | 1,000 applications, 2 files of 1.5 MB | about 3 GB |
| Safety space for copies | twice the above | about 7 GB |
| Together | | about 10 GB |

So 20 GB should be enough at the start, as long as the online backups of customers, which use the same disk, stay small. They are the part that grows; the owner should look at the used space each month.

## May be needed later (each only with the owner's yes)
| Service | Why | Price |
|---|---|---|
| Mail service for codes | many codes a day | depends on the provider |
| More disk | online backups grow | the hosting's price list |
| A second place for the server's backup | if the server is lost | small |
| Code signing for a Windows installer | fewer warnings | yearly |
| Phone message codes | proof of the mobile number | per message; the owner decided against it |

The gateway's fee is in PAYMENT_INTEGRATION.
