# Practice mode (DEMO)

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**13 runs, 12 passed, 193 checks.**

- The practice data now goes by itself when the program is taken off with our own Setup; only that data, and only while our uninstaller is waiting. Limits: INSTALLER_READINESS.md.
- What is hidden on the page is also not in the words, the bytes or the details of the PDF.
- Names carry DEMO-001, DEMO-002 and so on; no real company name can be given.
- Backup, import, payment QR and bank details are off. Real data cannot be reached from it.
- The screens of a paying customer do not name it.
- Somebody who changes the program in the own browser can get around it: a hindrance, not a lock.

## The checks

**r127: PASS, 14 checks**

- PASS n1 every sample customer, supplier, item and store carries DEMO in its name
- PASS f1 group, sub-group, salesman, employee, cost centre, bank, item group, user, transporter, driver note: all carry the word
- PASS f2 amounts, dates and the books are not touched by it
- PASS f3 real name, logo, QR, bank, signature typed into the book are gone at the next save
- PASS f4 backup, restore, export, import, sending, the government site, other pages: all refused
- PASS f5 the practice books cannot reach the real ones: other names in the store, no way back into a paid company
- PASS f6 the exercises: eleven, and what is done in the books is ticked by itself
- PASS f7 stock: a wrong count is said, the right one is ticked
- PASS f8 ledger
- PASS f9 GST: 9 % of the amount in the question
- PASS f10 trial balance and balance sheet: the totals of the reports
- PASS f11 every "open this page" opens a page, in Hindi and English, without a fault
- PASS f12 a new practice company, a receipt and a payment finish the last ones
- PASS console no error in the browser console

**r122: PASS, 22 checks**

- PASS n1 every sample customer, supplier, item and store carries DEMO in its name
- PASS n2 a real name typed for a customer, supplier, item, bank or account is given the word; taking it out does not help
- PASS n3 the word is not given twice, and Cash stays Cash
- PASS n4 the box in the window shows it as soon as it is left
- PASS n5 dates, amounts, quantities and rates stay plain numbers, and the books agree
- PASS n6 a receipt, a payment, a journal, a contra, both notes and a store transfer are practised; notes carry the word
- PASS p-a4 a bill for a real person on a4: the three lines on every page, the identity is ****, no picture
- PASS p-a5 a bill for a real person on a5: the three lines on every page, the identity is ****, no picture
- PASS p-thermal a bill for a real person on thermal: the three lines on every page, the identity is ****, no picture
- PASS p-th58 a bill for a real person on th58: the three lines on every page, the identity is ****, no picture
- PASS p-dot a bill for a real person on dot: the three lines on every page, the identity is ****, no picture
- PASS p-land sideways paper carries the same marks
- PASS p-scr reports and ledgers printed from the screen hide the same identity
- PASS p-prev the preview on the screen shows the same marks and hides the same identity
- PASS p-draw a PDF drawn by the app hides a name that is written into it
- PASS p-pay no payment QR and no usable bank details can be made
- PASS c1 three practice companies: DEMO-002, DEMO-003 …, each with its own books
- PASS c2 the company window offers the list, a new one and the reset, but no box for a name, logo or bank
- PASS c3 no needed update interrupts practice
- PASS o1 without internet practice goes on: a sale is saved
- PASS r1 a new person sees the button; after a paid plan nothing of the practice mode is on the plan page, in the news or in the help
- PASS console no error in the browser console

**r147 c: PASS, 6 checks**

- PASS c-bill DEMO bill: none of 7 hidden names, numbers and addresses is in the words or the bytes of the file
- PASS c-bill-d DEMO bill: the word DEMO can be found
- PASS c-report DEMO report: none of 7 hidden names, numbers and addresses is in the words or the bytes of the file
- PASS c-report-d DEMO report: the word DEMO can be found
- PASS c-n there were hidden things to look for
- PASS no error in the browser console
