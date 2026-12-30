# Phase 02.2: accounting rules

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

1. **Credit not allowed:** the person decides in the ITC check. Then Dr expense, asset or cost of goods, Cr the credit account, once for each bill. A later change posts only the difference; goods sent back take their part along; deleting the bill takes the posting away.
2. **GST inside the rate:** taxable = rate x 100 / (100 + GST %). 118 with 18% is 100 + 18. The bill shows both, and its total is the amount in the ledger.
3. **Change of the year:** stock, batch, expiry, rate and serial numbers open in the same godown; the total quantity and value are compared before closing.
4. **Returns** go to the batch of their own bill.
5. **Automations** never change an account; a draft counts only after a person makes it regular.
6. **Shared work:** a bill, its stock, money entry and postings are one transaction.

## To be confirmed by an accountant
- Which purchases of this shop fall under reverse charge. A change with effect from 1 November 2026 was read only in reports, not in the full official text. **The app keeps no list and never chooses reverse charge itself.** Read: the page of the GST Council (gstcouncil.gov.in/node/4434) and reports about the notification 08/2026.
- Whether a certain credit is allowed, and if it belongs to an expense, an asset or the goods.
- The day for returning credit on unpaid bills.
