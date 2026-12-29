# Phase 02.1: GST nature

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

A nature says what an entry has to do with GST. It offers accounts and shows both sides before saving. **It does not decide the law and posts no tax by itself.** Name, use and first date can be changed; an entry keeps the nature it was saved with. Functions: `gnGet` 14345, `gnFor` 14348, `gnEd` 14351, `gnSave` 14352.

| Nature | Where | What the app does |
|---|---|---|
| Not applicable | everywhere | nothing |
| Registered expense | payment, journal | bill with GST; asks when the same bill is already saved |
| Tax paid expense | payment, journal | tax is inside the amount |
| Reverse charge expense | payment, journal | the buyer pays; amount and rate are typed |
| Exempt, composition, non-GST expense | payment, journal | no credit |
| GST payment to government | payment, journal | GST paid account, never an expense |
| Payment against reverse charge invoice | payment, journal | only the money of the bill |
| Consolidated reverse charge payable | journal | credit account Dr, payable account Cr; a reference is asked, the same one is refused |
| GST tax adjustment, payment adjustment | journal | between tax accounts, with a reference |
| Input credit reversal, reclaim | journal | expense Dr / credit Cr, and back |
| Purchase or sales related adjustment | journal | party account; GST does not change |
| Credit note issued, debit note issued | notes | customer owes less / more |
| Credit note received, debit note received, debit note to supplier | notes | we owe less / more / less |

## Text of the law that was read (29 December 2026, official site taxinformation.cbic.gov.in)
| Rule | Section |
|---|---|
| Export, import, and supplies to or by SEZ are inter-State even inside one State | IGST Act 7(2), 7(4), 7(5), 8 |
| Reverse charge on notified supplies, and for notified persons buying from unregistered suppliers | CGST Act 9(3), 9(4) |
| Credit note by the supplier when value or tax was too high, goods came back or were deficient; to be declared by 30 November after the year or the annual return; debit note when too low | CGST Act 34 |
| Order of using credit; central and State credit do not pay each other | CGST Act 49(5) |

**Not decided by the app:** which goods and services are notified for reverse charge, and rates. The person types them. The lists of notifications were not read.
