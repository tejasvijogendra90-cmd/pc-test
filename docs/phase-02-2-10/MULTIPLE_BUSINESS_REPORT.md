# Several businesses in one company

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

- Each business has its own design and its own item groups.
- The app looks at the items of a bill. All of one business: its design. Mixed: the design of the main business with the columns of both.
- The choice of the person for the same mix is remembered.
- A business can be added or removed later; old bills do not change.

## D: MULTIPLE BUSINESS SUPPORT

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| D.1 | मोबाइल बिक्री। | COMPLETE | My businesses | r137 a4 a8 |
| D.2 | मोबाइल एक्सेसरीज। | COMPLETE | My businesses | r137 a4 a8 |
| D.3 | मोबाइल रिपेयरिंग। | COMPLETE | My businesses | r137 a4 a8 |
| D.4 | इलेक्ट्रॉनिक्स। | COMPLETE | My businesses | r137 a4 a8 |
| D.5 | प्रत्येक व्यवसाय का अलग बिल डिजाइन। | COMPLETE | My businesses | r137 a4 a8 |
| D.6 | बिल बनाते समय डिजाइन चयन। | COMPLETE | My businesses | r138 a1 |
| D.7 | निर्धारित डिफॉल्ट डिजाइन। | COMPLETE | My businesses | r137 a4 a8 |
| D.8 | आइटम समूह के अनुसार डिजाइन का सुझाव। | COMPLETE | My businesses | r137 a4 a8 |
| D.9 | एक बिल में अलग-अलग व्यवसाय के आइटम होने पर संयुक्त डिजाइन। | COMPLETE | My businesses | r137 a8 |
| D.10 | ग्राहक की पसंद याद रखना। | COMPLETE | My businesses | r137 a8 |
| D.11 | बाद में व्यवसाय जोड़ना और हटाना। | COMPLETE | My businesses | r141 t15 |

## The checks

**r137 a: PASS, 10 checks**

- PASS a1 typing in everyday spelling shows the right business on top
- PASS a2 looking only: nothing is saved while the preview changes
- PASS a3 the seven buttons of the brief are there
- PASS a4 two businesses, each with its design; the first is the default
- PASS a5 accounts, GST, items, customers: not one letter changed
- PASS a6 the rest is only suggested, with ticks
- PASS a7 after a yes the fields are there, the books still unchanged
- PASS a8 item groups given to a business: its bill takes its own design by itself, a mixed one gets the columns of both
- PASS a9 a new company is made with its business and design; the first one is there as it was
- PASS no error in the browser console
