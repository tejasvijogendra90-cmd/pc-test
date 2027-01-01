# Papers and printers

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

**No real printer was used. Every size was measured on the page only.**

What a browser can and cannot do:
- It is told the size of the page. Some printers need that size in their own settings first, above all rolls and own sizes.
- The app cannot choose the printer, its darkness or its paper tray, and does not know whether it is on.
- "Margins: None" has to be chosen in the print window once.

**Words on the copies:** tax invoice: original for recipient, duplicate for transporter, triplicate for supplier. Challan: original for consignee, duplicate for transporter, triplicate for consigner. Other papers: plain words.

## M: SMART PAPER & PRINTER MANAGEMENT

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| M.1 | A3: उपलब्ध | COMPLETE | paper settings | r135 b2 |
| M.2 | A4: उपलब्ध | COMPLETE | paper settings | r135 b2 |
| M.3 | A5: उपलब्ध | COMPLETE | paper settings | r135 b2 |
| M.4 | A6: उपलब्ध | COMPLETE | paper settings | r135 b2 |
| M.5 | Letter: उपलब्ध | COMPLETE | paper settings | r135 b2 |
| M.6 | Legal: उपलब्ध | COMPLETE | paper settings | r135 b2 |
| M.7 | 58 mm: Thermal | COMPLETE | paper settings | r135 b3 |
| M.8 | 80 mm: Thermal | COMPLETE | paper settings | r135 b3, r138 a5 |
| M.9 | 4 Inch: उपलब्ध | COMPLETE | paper settings | r135 b3 |
| M.10 | Dot Matrix: अनुकूल प्रारूप (the layout is there; no dot matrix printer was tried) | PARTIAL | paper settings | r135 b2 |
| M.11 | Custom Size: मिलीमीटर में | COMPLETE | paper settings | r141 t10 |
| M.12 | Portrait | COMPLETE | paper settings | r135 b4 |
| M.13 | Landscape | COMPLETE | paper settings | r135 b4 |
| M.14 | Custom Margin | COMPLETE | paper settings | r141 t10 |
| M.15 | Header Height | COMPLETE | paper settings | r141 t10 |
| M.16 | Footer Height | COMPLETE | paper settings | r141 t10 |
| M.17 | Print Density के समर्थित विकल्प। (ink saving and black and white are in the design; the darkness of the printer itself is set in the printer, a browser cannot do it) | PARTIAL | paper settings | r141 t10 |
| M.18 | Font Scaling | COMPLETE | paper settings | r141 t10 |
| M.19 | Auto Fit | COMPLETE | paper settings | r135 c8 |
| M.20 | Continuous Paper | COMPLETE | paper settings | r135 b3 |
| M.21 | एक A4 पर दो बिल। | COMPLETE | paper settings | r135 b5, r138 a4 |
| M.22 | एक A4 पर चार बिल। | COMPLETE | paper settings | r135 b5 |
| M.23 | आधा A4 बिल। | COMPLETE | paper settings | r135 b2 |
| M.24 | खाली जगह कम करना। | COMPLETE | paper settings | r143 v2 |
| M.25 | Print Copies। | COMPLETE | paper settings | r138 a3 |
| M.26 | Original Copy। | COMPLETE | paper settings | r141 t19, r138 a3 |
| M.27 | Duplicate Copy। | COMPLETE | paper settings | r141 t19 |
| M.28 | Transport Copy। | COMPLETE | paper settings | r141 t19, r138 a3 |
| M.29 | Office Copy। | COMPLETE | paper settings | r141 t19, r138 a3 |

## O: PRINT और PDF के अलग डिजाइन

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| O.1 | दुकान पर काला-सफेद प्रिंट। | COMPLETE | Which one where | r141 t13 |
| O.2 | ग्राहक के लिए रंगीन PDF। | COMPLETE | Which one where | r141 t13 |
| O.3 | कार्यालय के लिए विस्तृत कॉपी। | COMPLETE | Which one where | r141 t13 |
| O.4 | ट्रांसपोर्ट के लिए अलग कॉपी। | COMPLETE | Which one where | r141 t13 |
| O.5 | थर्मल प्रिंटर के लिए छोटा बिल। | COMPLETE | Which one where | r141 t13 |

## REAL: What needs real equipment

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| REAL.1 | Printing on a real A4 printer (no printer was used) | NOT TESTED | - | - |
| REAL.2 | Printing on real 58 mm, 80 mm and 4 inch printers (no printer was used) | NOT TESTED | - | - |
| REAL.3 | Printing on a real dot matrix printer (no printer was used) | NOT TESTED | - | - |
| REAL.4 | Labels on a real label sheet (no printer was used) | NOT TESTED | - | - |
| REAL.5 | Design with real computers in one shop network (all computers were programs on one computer) | NOT TESTED | - | - |
