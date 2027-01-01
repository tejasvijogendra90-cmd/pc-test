# The designer in the practice mode

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

The DEMO layer is put on each finished page last, apart from the design. Nothing in a design can reach, lighten or cover it, also not a white box over the whole page. It is the same on the screen, in print and in PDF. A paying shop never sees the word DEMO.

**Not promised:** somebody who changes the program in the own browser can still get around it.

## U: DEMO DESIGNER PROTECTION

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| U.1 | DEMO-001 जैसी स्थायी कंपनी पहचान। | COMPLETE | DEMO layer | r138 d1 |
| U.2 | गहरा DEMO वॉटरमार्क। | COMPLETE | DEMO layer | r138 d1 |
| U.3 | वॉटरमार्क हटाना बंद। | COMPLETE | DEMO layer | r138 d1 |
| U.4 | वॉटरमार्क की पारदर्शिता कम करना बंद। | COMPLETE | DEMO layer | r138 d1 |
| U.5 | वॉटरमार्क के ऊपर सफेद बॉक्स रखकर छिपाना बंद। | COMPLETE | DEMO layer | r138 d2 |
| U.6 | वास्तविक भुगतान QR बंद। | COMPLETE | DEMO layer | r127 f3 |
| U.7 | वास्तविक बैंकिंग विवरण का उपयोग बंद। | COMPLETE | DEMO layer | r127 f3 |
| U.8 | वास्तविक हस्ताक्षर और मोहर का व्यावसायिक उपयोग बंद। | COMPLETE | DEMO layer | r127 f3 |
| U.9 | आवश्यक मास्किंग प्रत्येक पेज पर लागू। | COMPLETE | DEMO layer | r138 d1 |
| U.10 | Print Preview में समान प्रतिबंध। | COMPLETE | DEMO layer | r138 d3 |
| U.11 | PDF पर समान प्रतिबंध। | COMPLETE | DEMO layer | r138 d3 |
| U.12 | वास्तविक कंपनी में डेमो डेटा ट्रांसफर बंद। | COMPLETE | DEMO layer | r127 f4 |
| U.13 | डेमो की सहायता से वैध व्यावसायिक दस्तावेज बनाने के सामान्य रास्ते बंद। (the ordinary ways are closed; somebody who changes the program inside the own browser can get around it) | PARTIAL | DEMO layer | r138 d1 d2 d3, r127 f4 |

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

**r138 d: PASS, 5 checks**

- PASS d1 DEMO: the layer stands on every page of every style, also on a roll
- PASS d2 a design that tries to cover it (a white box over the whole page, highest layer) stays under it
- PASS d3 printed and as PDF: the layer is there too
- PASS d4 the designer opens in the DEMO as well
- PASS no error in the browser console
