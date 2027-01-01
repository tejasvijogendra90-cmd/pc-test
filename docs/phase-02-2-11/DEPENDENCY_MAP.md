# What hangs on what

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

Changing the part on the left can change every part on the right. Test files in brackets are the least that must run again.

```text
Sales (r70-r73 r82 r83 r144 r150)
  Stock: quantity, store, batch, serial number
  Customer ledger and dues
  GST: rate, place of supply, kind of sale
  Cash / bank (a paid bill, a part payment)
  Number series of bills
  Record of the design (dzStamp) and copy of the company (dzCoMark)
  Print, PDF, preview
  Day book, register, trial balance, profit, balance sheet, GST report
  Record of work, notices, automations
Purchase (r70-r73 r84 r144 r150)
  Stock and its value, batch, expiry
  Supplier ledger, input tax and claims, charges of a bill
Returns, credit and debit notes (r75 r81 r90 r100 r144)
  The bill they belong to, stock, tax, dues, refund
Receipts and payments (r71 r86 r144)
  Dues of each bill, advances, cash, bank, match with the bank statement
Journal, contra, loans, assets, salary (r71 r72 r76)
  Ledgers, trial balance, profit, balance sheet
Items and stores (r80 r92 r75)
  Rates, units, stock value, labels, reorder, automations
Financial year (r63 r92 r12 r120)
  Opening balances, stock, dues of old bills, number series, reports of old years
Saving: save, flushSave, storedBook, writeBook, lekha25 (r145 r74 r120 r62 r68)
  EVERYTHING. Also: several windows, backup, restore, shared work, messages
Index of big books: lekha26 (r144 q, r77, vol.js)
  Trial balance, profit, balance sheet, dues, stock value, search
Bill designer: lekha19-24 (r134-r143 r136)
  Print, PDF, labels, old bills, rights, practice mode cover
PDF: pdfFromPages, pdPageWords (r147 r138 r118)
  Bills, reports, labels, practice mode cover
Practice mode (r105 r106 r118 r122 r127 r138 d r147 c)
  Every print, PDF, backup, import, name of a company
Rights and people (r94 r95 r101 r126)
  Every save of shared work, designer, export, printing again
Plans and payments: commercial-service (r102-r116 r121 r128)
  Login, limits, dates, panel of the owner, letters
Help centre (r113 r114 r116 r117 r129 r141)
  Names of screens and buttons: a renamed button makes an answer wrong
```
