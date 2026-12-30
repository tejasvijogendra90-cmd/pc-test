# Phase 02.2: older data

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

| Case | What happens | Proof |
|---|---|---|
| Book of app 1.1.10 or of phase 02 opened here | read as it is; a copy is kept before the first save | r79 r89 r50 |
| Opened a second time | nothing is added twice | r79 r92 72 |
| Broken off half way | the earlier book stays | r63 r68 r74 r97 266 |
| Book of a newer app | refused, never written | r79 r97 268 |
| Damaged backup | refused; the present books stay | r62 r63 r74 |
| Restore | counts, links and totals are read again and compared; if not the same, the earlier books come back | r63 r87 |
| Storage full | told plainly, not shown as saved | r63 r68 r74 |
| One computer to the service | the whole book goes in; every record and total compared | r95 d 267 |
| Older service file | checked copy, then step by step | r97 |

Compared before and after: customers, suppliers, items, bills, purchases, cash, bank, stock quantity and value, to receive, to pay, trial balance, profit and loss, balance sheet, GST. Difference: 0. (The 3 figures that differ from app 1.1.10 since phase 02 are explained in PHASE_02_ACCOUNTING_RULES.)

## From many computers back to one
There is **no button for it yet**. The data can be put together again from the service, but roles, approvals and the trail of the service have no place in the book of one computer. So keep the backup made before joining. Bills made later would have to be brought over; this is work for a later phase.
