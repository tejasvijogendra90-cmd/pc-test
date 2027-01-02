# Stock

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `8a914a6`. App tested (SHA-256): `28c5c3ded916c225347ea00ec80126b362adaf4caff76db3b4fc6d7dbb92fc42`.
- Tested 2027-01-02, browser version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**22 runs, 22 passed, 349 checks.**

The example of the brief: 100 + 50 − 30 + 5 − 10 = **115** (r149). Quantities of five kinds of goods were followed through random work, each by itself, with free goods, and the place of the goods (r144). Ten shops with decimals in kilogram, gram, metre and quintal (r150).

| Point | Proof |
|---|---|
| Opening and closing stock, value by each method | r70 r75 r80 |
| Stores, moving between them, stock journal | r80 r100 |
| Batch, expiry, serial number | r92 r150 |
| Making goods, taking apart, counting | r60 r72 |
| Free goods, below zero, lowest level | r75 r100 r96 |
| Labels and bar codes | r142 |
| A service never has stock | r150 (a fault found and put right) |

## The checks

**r75: PASS, 17 checks**

- PASS R01 sale quantity -5 typed by mistake
- PASS R02 purchase quantity -5 typed by mistake
- PASS R03 real sale return on a bill of its own
- PASS R04 real purchase return on a bill of its own
- PASS R05 sale and return in one bill
- PASS R06 everything of a bill comes back
- PASS R07 a part of a bill comes back
- PASS R08 more comes back than was sold
- PASS R09 the same goods returned once more
- PASS R10 return without the first bill
- PASS R11 returns with GST, sale and purchase
- PASS R12 returns with a discount
- PASS R13 stock after returns
- PASS R14 dues after returns
- PASS R15 profit after returns
- PASS R16 an old bill with a quantity below zero
- PASS no error in the browser console

**r80 1/3: PASS, 4 checks**

- PASS 16 the main store is always there
- PASS 19 purchase into a godown, changed and deleted
- PASS 21b orders, challan, production, more or less stock and transfer
- PASS no error in the browser console

**r80 2/3: PASS, 4 checks**

- PASS 17 more godowns, their own IDs, and the one already chosen
- PASS 20 goods returned by a customer
- PASS 21c the place of each user, and its stock beside the bill
- PASS no error in the browser console

**r80 3/3: PASS, 3 checks**

- PASS 18 sale from a godown, changed and deleted
- PASS 21 goods returned to a supplier
- PASS no error in the browser console

**r92 1/3: PASS, 6 checks**

- PASS 80 two batches in two stores over the change of the year (the example of the brief)
- PASS 62 a sale of the new year is already in the book when the old year is closed
- PASS 68 FIFO: the opening stock keeps its layers and the next cost is right
- PASS 76 a transfer to the same store is refused, a batch transfer takes expiry along
- PASS 79 one walk over the book and the earlier way give the same batches
- PASS no error in the browser console

**r92 2/3: PASS, 6 checks**

- PASS 63 part of a batch sold, moved and given back before the close
- PASS 69 serial numbers over the change of the year, store by store
- PASS 71 an old sale changed and removed: its batch is put right
- PASS 66 what expires, batch by batch and store by store, after the change of the year too
- PASS 81 an older book put in the place of this one after the clock was put back, with a slow second store
- PASS no error in the browser console

**r92 3/3: PASS, 5 checks**

- PASS 72 the year after that: opening batches are made new, never doubled
- PASS 70 the main store follows the same rule as the others
- PASS 74 the review list before the close: less than nothing in a store and in a batch; nothing is changed
- PASS 65 the day of making is typed beside the batch, kept, and comes back when the purchase is changed
- PASS no error in the browser console

**r149: PASS, 10 checks**

- PASS 1 opening 100, purchase 50, sale 30, returned 5, given back 10: the stock after each step
- PASS 2 value of the 115 at the purchase rate, and on each day before
- PASS 3 the same in the store and in the stock report
- PASS r1 random work {"sale":14,"move":5,"buy":16,"more":6,"less":4}: each item, store, batch and day (32 figures)
- PASS r1b stores together are the stock; trial balance and balance sheet agree
- PASS r2 random work {"more":6,"buy":17,"sale":14,"move":5,"less":3}: each item, store, batch and day (32 figures)
- PASS r2b stores together are the stock; trial balance and balance sheet agree
- PASS r3 random work {"sale":12,"buy":16,"less":3,"move":8,"more":6}: each item, store, batch and day (31 figures)
- PASS r3b stores together are the stock; trial balance and balance sheet agree
- PASS no error in the browser console

**r150 1/5: PASS, 25 checks**

- PASS किराना: 1 business chosen, its bill design is in place
- PASS किराना: 2 purchase on credit saved
- PASS किराना: 3 purchase in cash saved
- PASS किराना: 4 sale in cash saved
- PASS किराना: 5 sale on credit: the total of the bill
- PASS किराना: 6 sale return saved
- PASS किराना: 7 purchase return saved
- PASS किराना: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS किराना: 9 day book of the whole time: money in less money out is the change of cash
- PASS किराना: 10 the printed bill has both goods, the customer, number and total
- PASS किराना: 11 the PDF of it can be searched for the goods and the total
- PASS किराना: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS हार्डवेयर: 1 business chosen, its bill design is in place
- PASS हार्डवेयर: 2 purchase on credit saved
- PASS हार्डवेयर: 3 purchase in cash saved
- PASS हार्डवेयर: 4 sale in cash saved
- PASS हार्डवेयर: 5 sale on credit: the total of the bill
- PASS हार्डवेयर: 6 sale return saved
- PASS हार्डवेयर: 7 purchase return saved
- PASS हार्डवेयर: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS हार्डवेयर: 9 day book of the whole time: money in less money out is the change of cash
- PASS हार्डवेयर: 10 the printed bill has both goods, the customer, number and total
- PASS हार्डवेयर: 11 the PDF of it can be searched for the goods and the total
- PASS हार्डवेयर: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS no error in the browser console

**r150 2/5: PASS, 25 checks**

- PASS मेडिकल: 1 business chosen, its bill design is in place
- PASS मेडिकल: 2 purchase on credit saved
- PASS मेडिकल: 3 purchase in cash saved
- PASS मेडिकल: 4 sale in cash saved
- PASS मेडिकल: 5 sale on credit: the total of the bill
- PASS मेडिकल: 6 sale return saved
- PASS मेडिकल: 7 purchase return saved
- PASS मेडिकल: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS मेडिकल: 9 day book of the whole time: money in less money out is the change of cash
- PASS मेडिकल: 10 the printed bill has both goods, the customer, number and total
- PASS मेडिकल: 11 the PDF of it can be searched for the goods and the total
- PASS मेडिकल: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS खाद-बीज: 1 business chosen, its bill design is in place
- PASS खाद-बीज: 2 purchase on credit saved
- PASS खाद-बीज: 3 purchase in cash saved
- PASS खाद-बीज: 4 sale in cash saved
- PASS खाद-बीज: 5 sale on credit: the total of the bill
- PASS खाद-बीज: 6 sale return saved
- PASS खाद-बीज: 7 purchase return saved
- PASS खाद-बीज: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS खाद-बीज: 9 day book of the whole time: money in less money out is the change of cash
- PASS खाद-बीज: 10 the printed bill has both goods, the customer, number and total
- PASS खाद-बीज: 11 the PDF of it can be searched for the goods and the total
- PASS खाद-बीज: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS no error in the browser console

**r150 3/5: PASS, 25 checks**

- PASS मोबाइल: 1 business chosen, its bill design is in place
- PASS मोबाइल: 2 purchase on credit saved
- PASS मोबाइल: 3 purchase in cash saved
- PASS मोबाइल: 4 sale in cash saved
- PASS मोबाइल: 5 sale on credit: the total of the bill
- PASS मोबाइल: 6 sale return saved
- PASS मोबाइल: 7 purchase return saved
- PASS मोबाइल: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS मोबाइल: 9 day book of the whole time: money in less money out is the change of cash
- PASS मोबाइल: 10 the printed bill has both goods, the customer, number and total
- PASS मोबाइल: 11 the PDF of it can be searched for the goods and the total
- PASS मोबाइल: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS धानमंडी: 1 business chosen, its bill design is in place
- PASS धानमंडी: 2 purchase on credit saved
- PASS धानमंडी: 3 purchase in cash saved
- PASS धानमंडी: 4 sale in cash saved
- PASS धानमंडी: 5 sale on credit: the total of the bill
- PASS धानमंडी: 6 sale return saved
- PASS धानमंडी: 7 purchase return saved
- PASS धानमंडी: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS धानमंडी: 9 day book of the whole time: money in less money out is the change of cash
- PASS धानमंडी: 10 the printed bill has both goods, the customer, number and total
- PASS धानमंडी: 11 the PDF of it can be searched for the goods and the total
- PASS धानमंडी: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS no error in the browser console

**r150 4/5: PASS, 25 checks**

- PASS ज्वेलरी: 1 business chosen, its bill design is in place
- PASS ज्वेलरी: 2 purchase on credit saved
- PASS ज्वेलरी: 3 purchase in cash saved
- PASS ज्वेलरी: 4 sale in cash saved
- PASS ज्वेलरी: 5 sale on credit: the total of the bill
- PASS ज्वेलरी: 6 sale return saved
- PASS ज्वेलरी: 7 purchase return saved
- PASS ज्वेलरी: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS ज्वेलरी: 9 day book of the whole time: money in less money out is the change of cash
- PASS ज्वेलरी: 10 the printed bill has both goods, the customer, number and total
- PASS ज्वेलरी: 11 the PDF of it can be searched for the goods and the total
- PASS ज्वेलरी: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS थोक व्यापारी: 1 business chosen, its bill design is in place
- PASS थोक व्यापारी: 2 purchase on credit saved
- PASS थोक व्यापारी: 3 purchase in cash saved
- PASS थोक व्यापारी: 4 sale in cash saved
- PASS थोक व्यापारी: 5 sale on credit: the total of the bill
- PASS थोक व्यापारी: 6 sale return saved
- PASS थोक व्यापारी: 7 purchase return saved
- PASS थोक व्यापारी: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS थोक व्यापारी: 9 day book of the whole time: money in less money out is the change of cash
- PASS थोक व्यापारी: 10 the printed bill has both goods, the customer, number and total
- PASS थोक व्यापारी: 11 the PDF of it can be searched for the goods and the total
- PASS थोक व्यापारी: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS no error in the browser console

**r150 5/5: PASS, 22 checks**

- PASS कपड़ा: 1 business chosen, its bill design is in place
- PASS कपड़ा: 2 purchase on credit saved
- PASS कपड़ा: 3 purchase in cash saved
- PASS कपड़ा: 4 sale in cash saved
- PASS कपड़ा: 5 sale on credit: the total of the bill
- PASS कपड़ा: 6 sale return saved
- PASS कपड़ा: 7 purchase return saved
- PASS कपड़ा: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS कपड़ा: 9 day book of the whole time: money in less money out is the change of cash
- PASS कपड़ा: 10 the printed bill has both goods, the customer, number and total
- PASS कपड़ा: 11 the PDF of it can be searched for the goods and the total
- PASS कपड़ा: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS सर्विस: 1 business chosen, its bill design is in place
- PASS सर्विस: 4 sale in cash saved
- PASS सर्विस: 5 sale on credit: the total of the bill
- PASS सर्विस: 6 sale return saved
- PASS सर्विस: 8 cash, dues, sales, purchase, stock, GST, trial balance, balance sheet, the app's own check
- PASS सर्विस: 9 day book of the whole time: money in less money out is the change of cash
- PASS सर्विस: 10 the printed bill has both goods, the customer, number and total
- PASS सर्विस: 11 the PDF of it can be searched for the goods and the total
- PASS सर्विस: 12 the books were damaged, the backup was brought back, the app opened again: every figure as before
- PASS no error in the browser console
