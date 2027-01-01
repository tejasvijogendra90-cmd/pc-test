# Ten shops from the first day to the brought-back backup

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**5 runs, 5 passed, 122 checks.** Invented shops. Each: business and design, opening stock, purchase on credit and in cash, sale in cash and on credit, part payment, both returns, print, PDF, day book, GST report, backup, damage on purpose, bringing back, opening again. The expected figures are worked out in the test in paise and thousandths.

Not there yet for some trades, and said in the app: amount from weight and making charge (jewellery), market fee (grain), size and colour grid (clothes), search by salt (medicine).

## The checks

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
