# How the designer is built

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

| Part | File in the work folder, built into `index.html` | Work |
|---|---|---|
| Businesses and search | lekha19 | 60 kinds, words, own fields |
| Engine | lekha20 | design in millimetres + data of a paper = pages; print; PDF; DEMO layer |
| Papers and ready designs | lekha21 | 43 papers, 12 styles |
| Choosing, keeping, printing | lekha22 | which design, the frozen copy of a bill, print window, vouchers, labels |
| Messages, fields, pictures | lekha23 | conditions, own fields, picture tool |
| The drawing page | lekha24 | moving, keys, history, check before saving |

**A page** has a head, the table that runs on, a part after the table and a foot. Rows are measured and cut only between rows. Screen, print and PDF come from the same page.

**Data** are single records in `lx`: `dz` designs, `dh` earlier versions, `ds` frozen copies (one for many bills), `im` pictures (each once), `ms` messages, `xf` own fields, `bz` businesses, `dc` choices. The data service has the same lists and its own check of rights (schema 5).

**Money** comes only from the app's own sums. A design can show a figure or hide it, never work it out.

**Text is text.** What is typed in a message or design is never run as a program (r136 a11).

## F: ADVANCED BILL DESIGNER

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| F01.1 | Company Details | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.2 | Customer Details | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.3 | Invoice Details | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.4 | Item Table | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.5 | Tax Details | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.6 | Discount Details | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.7 | Payment Details | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.8 | QR Code | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.9 | Logo | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.10 | Signature | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.11 | Stamp | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.12 | Terms & Conditions | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.13 | Custom Text | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.14 | Custom Image | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.15 | Additional Fields | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.16 | Lines | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.17 | Shapes | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.18 | Tables | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.19 | Footer | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.20 | Watermark | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.21 | वास्तविक पेपर का आकार। | COMPLETE | designer | r135 b2 |
| F01.22 | तुरंत बदलने वाला प्रीव्यू। | COMPLETE | designer | r136 a1 |
| F01.23 | Zoom In और Zoom Out। | COMPLETE | designer | r142 u6 |
| F01.24 | Fit to Page। | COMPLETE | designer | r142 u6 |
| F01.25 | Fit to Width। | COMPLETE | designer | r142 u6 |
| F01.26 | Page Margin। | COMPLETE | designer | r141 t10 |
| F01.27 | Grid। | COMPLETE | designer | r142 u5 |
| F01.28 | Ruler। | COMPLETE | designer | r142 u7 |
| F01.29 | Alignment Guides। | COMPLETE | designer | r142 u5 |
| F01.30 | Page Break Preview। | COMPLETE | designer | r142 u8 |
| F01.31 | Multiple Page Preview। | COMPLETE | designer | r142 u8 |
| F01.32 | Position X और Y | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.33 | Width और Height | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.34 | Font Family | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.35 | Font Size | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.36 | Bold | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.37 | Italic | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.38 | Underline | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.39 | Text Colour | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.40 | Background Colour | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.41 | Border Colour | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.42 | Border Width | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.43 | Border Style | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.44 | Text Alignment | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.45 | Padding | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.46 | Line Spacing | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.47 | Rotation | COMPLETE | designer | r136 a1, r141 t6, r142 u9 |
| F01.48 | Visibility | COMPLETE | designer | r141 t7 |
| F01.49 | Lock Position | COMPLETE | designer | r136 a10 |

## G: DRAG AND DROP DESIGNER

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| G.1 | Drag & Drop | COMPLETE | designer | r136 a1 |
| G.2 | Resize | COMPLETE | designer | r136 a5 |
| G.3 | Move | COMPLETE | designer | r136 a1 a4 |
| G.4 | Copy | COMPLETE | designer | r136 a6 |
| G.5 | Paste | COMPLETE | designer | r136 a6 |
| G.6 | Duplicate | COMPLETE | designer | r136 a6 |
| G.7 | Delete | COMPLETE | designer | r136 a7 |
| G.8 | Multiple Selection | COMPLETE | designer | r136 a8 |
| G.9 | Group | COMPLETE | designer | r136 a9, r142 u4 |
| G.10 | Ungroup | COMPLETE | designer | r142 u4 |
| G.11 | Lock | COMPLETE | designer | r136 a10, r142 u4 |
| G.12 | Unlock | COMPLETE | designer | r142 u4 |
| G.13 | Bring to Front | COMPLETE | designer | r142 u3 |
| G.14 | Send to Back | COMPLETE | designer | r142 u3 |
| G.15 | Align Left | COMPLETE | designer | r142 u1 |
| G.16 | Align Right | COMPLETE | designer | r142 u1 |
| G.17 | Align Centre | COMPLETE | designer | r142 u1 |
| G.18 | Align Top | COMPLETE | designer | r142 u1 |
| G.19 | Align Bottom | COMPLETE | designer | r142 u1 |
| G.20 | Equal Spacing | COMPLETE | designer | r142 u2 |
| G.21 | Snap to Grid | COMPLETE | designer | r142 u5 |
| G.22 | Undo | COMPLETE | designer | r136 a2 |
| G.23 | Redo | COMPLETE | designer | r136 a3 |
| G.24 | Arrow Keys — हल्का बदलाव। | COMPLETE | designer | r136 a4 |
| G.25 | Shift + Arrow — बड़ा बदलाव। | COMPLETE | designer | r136 a4 |
| G.26 | Ctrl + Z — Undo। | COMPLETE | designer | r136 a2 |
| G.27 | Ctrl + Y — Redo। | COMPLETE | designer | r136 a3 |
| G.28 | Ctrl + C — Copy। | COMPLETE | designer | r136 a6 |
| G.29 | Ctrl + V — Paste। | COMPLETE | designer | r136 a6 |
| G.30 | Ctrl + D — Duplicate। | COMPLETE | designer | r136 a6 |
| G.31 | Delete — चयनित एलिमेंट हटाना। | COMPLETE | designer | r136 a7 |
| G.32 | Esc — चयन हटाना या पिछली स्थिति। | COMPLETE | designer | r136 a8 |
| G.33 | Ctrl + S — डिजाइन सेव। | COMPLETE | designer | r142 u10 |
| G.34 | F1 — डिजाइनर के अंदर वर्तमान डिजाइन सेव। | COMPLETE | designer | r136 a14 |

## H: COMPLETE FIELD CUSTOMIZATION

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| H01.1 | Company Name | COMPLETE | words that fill themselves | r141 t5 |
| H01.2 | Trade Name | COMPLETE | words that fill themselves | r141 t5 |
| H01.3 | Owner Name | COMPLETE | words that fill themselves | r141 t5 |
| H01.4 | Logo | COMPLETE | words that fill themselves | r141 t5 |
| H01.5 | Address | COMPLETE | words that fill themselves | r141 t5 |
| H01.6 | City | COMPLETE | words that fill themselves | r141 t5 |
| H01.7 | State | COMPLETE | words that fill themselves | r141 t5 |
| H01.8 | PIN Code | COMPLETE | words that fill themselves | r141 t5 |
| H01.9 | Mobile Number | COMPLETE | words that fill themselves | r141 t5 |
| H01.10 | Alternate Number | COMPLETE | words that fill themselves | r141 t5 |
| H01.11 | Email | COMPLETE | words that fill themselves | r141 t5 |
| H01.12 | Website | COMPLETE | words that fill themselves | r141 t5 |
| H01.13 | GSTIN | COMPLETE | words that fill themselves | r141 t5 |
| H01.14 | PAN, जहाँ आवश्यक हो। | COMPLETE | words that fill themselves | r141 t5 |
| H01.15 | Licence Details | COMPLETE | words that fill themselves | r141 t5 |
| H01.16 | Custom Registration Details | COMPLETE | words that fill themselves | r141 t5 |
| H02.1 | Customer Name | COMPLETE | words that fill themselves | r141 t5 |
| H02.2 | Billing Address | COMPLETE | words that fill themselves | r141 t5 |
| H02.3 | Shipping Address | COMPLETE | words that fill themselves | r141 t5 |
| H02.4 | Mobile | COMPLETE | words that fill themselves | r141 t5 |
| H02.5 | GSTIN | COMPLETE | words that fill themselves | r141 t5 |
| H02.6 | State | COMPLETE | words that fill themselves | r141 t5 |
| H02.7 | Place of Supply | COMPLETE | words that fill themselves | r141 t5 |
| H02.8 | Customer Code | COMPLETE | words that fill themselves | r141 t5 |
| H02.9 | Outstanding Balance | COMPLETE | words that fill themselves | r141 t5 |
| H02.10 | Credit Days | COMPLETE | words that fill themselves | r141 t5 |
| H03.1 | Invoice Number | COMPLETE | words that fill themselves | r141 t5 |
| H03.2 | Invoice Date | COMPLETE | words that fill themselves | r141 t5 |
| H03.3 | Invoice Time | COMPLETE | words that fill themselves | r141 t5 |
| H03.4 | Voucher Series | COMPLETE | words that fill themselves | r141 t5 |
| H03.5 | Payment Mode | COMPLETE | words that fill themselves | r141 t5 |
| H03.6 | Due Date | COMPLETE | words that fill themselves | r141 t5 |
| H03.7 | Order Number | COMPLETE | words that fill themselves | r141 t5 |
| H03.8 | Reference Number | COMPLETE | words that fill themselves | r141 t5 |
| H03.9 | Transport Details | COMPLETE | words that fill themselves | r141 t5 |
| H03.10 | Vehicle Number | COMPLETE | words that fill themselves | r141 t5 |
| H03.11 | Salesman | COMPLETE | words that fill themselves | r141 t5 |
| H03.12 | Counter Number | COMPLETE | words that fill themselves | r141 t5 |
| H03.13 | Prepared By | COMPLETE | words that fill themselves | r141 t5 |
| H04.1 | Serial Number | COMPLETE | item table | r141 t3, r135 b6 |
| H04.2 | Item Name | COMPLETE | item table | r141 t3, r135 b6 |
| H04.3 | Item Code | COMPLETE | item table | r141 t3, r135 b6 |
| H04.4 | Barcode | COMPLETE | item table | r141 t3, r135 b6 |
| H04.5 | HSN/SAC | COMPLETE | item table | r141 t3, r135 b6 |
| H04.6 | Description | COMPLETE | item table | r141 t3, r135 b6 |
| H04.7 | Batch Number | COMPLETE | item table | r141 t3, r135 b6 |
| H04.8 | Expiry Date | COMPLETE | item table | r141 t3, r135 b6 |
| H04.9 | Quantity | COMPLETE | item table | r141 t3, r135 b6 |
| H04.10 | Free Quantity | COMPLETE | item table | r141 t3, r135 b6 |
| H04.11 | Unit | COMPLETE | item table | r141 t3, r135 b6 |
| H04.12 | MRP | COMPLETE | item table | r141 t3, r135 b6 |
| H04.13 | Rate | COMPLETE | item table | r141 t3, r135 b6 |
| H04.14 | Discount | COMPLETE | item table | r141 t3, r135 b6 |
| H04.15 | Taxable Value | COMPLETE | item table | r141 t3, r135 b6 |
| H04.16 | GST Percentage | COMPLETE | item table | r141 t3, r135 b6 |
| H04.17 | CGST | COMPLETE | item table | r141 t3, r135 b6 |
| H04.18 | SGST | COMPLETE | item table | r141 t3, r135 b6 |
| H04.19 | IGST | COMPLETE | item table | r141 t3, r135 b6 |
| H04.20 | Cess | COMPLETE | item table | r141 t3, r135 b6 |
| H04.21 | Amount | COMPLETE | item table | r141 t3, r135 b6 |
| H04.22 | Net Amount | COMPLETE | item table | r141 t3, r135 b6 |
| H05.1 | Subtotal | COMPLETE | totals | r141 t5, r135 b6 |
| H05.2 | Item Discount | COMPLETE | totals | r141 t5, r135 b6 |
| H05.3 | Bill Discount | COMPLETE | totals | r141 t5, r135 b6 |
| H05.4 | Freight | COMPLETE | totals | r141 t5, r135 b6 |
| H05.5 | Additional Charges | COMPLETE | totals | r141 t5, r135 b6 |
| H05.6 | Deductions | COMPLETE | totals | r141 t5 (after-tax charges / deductions in the totals) |
| H05.7 | Tax Summary | COMPLETE | totals | r141 t5, r135 b6 |
| H05.8 | Round Off | COMPLETE | totals | r141 t5, r135 b6 |
| H05.9 | Grand Total | COMPLETE | totals | r141 t5, r135 b6 |
| H05.10 | Received Amount | COMPLETE | totals | r141 t5, r135 b6 |
| H05.11 | Balance Amount | COMPLETE | totals | r141 t5, r135 b6 |
| H05.12 | Amount in Words | COMPLETE | totals | r141 t5, r135 b6 |
| H05.13 | Total Saving | COMPLETE | totals | r141 t5, r135 b6 |

## The checks

**r143: PASS, 6 checks**

- PASS v1 ready designs by business, by paper, by a word
- PASS v2 the button that removes empty space lowers the height of the head
- PASS v3 own field: most letters, value put in by itself, list, and one that only the owner may fill
- PASS v4 field for print only or PDF only
- PASS v5 picture tool: cut, size, see-through paper, black view
- PASS no error in the browser console

**r136 a: PASS, 19 checks**

- PASS a1 dragging moves it
- PASS a2 Ctrl+Z puts it back
- PASS a3 Ctrl+Y does it again
- PASS a4 arrow moves half a millimetre, with Shift five
- PASS a5 the corner changes the size
- PASS a6 copy, paste and duplicate
- PASS a7 Delete removes what is chosen
- PASS a8 Ctrl+A chooses all, Esc lets go
- PASS a9 grouped
- PASS a10 a locked part does not move
- PASS a11 typed code stays plain text; an unknown word is told
- PASS a12 needed information taken away: told at once, and saving stops
- PASS a13 the unfinished design is kept as a draft by itself
- PASS a14 F1 saves the design, stays on the page and makes it the default when there was none
- PASS a15 leaving with unsaved work asks
- PASS a16 throw away: gone, the saved one is as it was
- PASS a17 locked design: no saving over it, no deleting
- PASS a18 keys of the shop still work outside: F1 on a bill saves the bill, and the calculator opens
- PASS no error in the browser console

**r142: PASS, 14 checks**

- PASS u1 left, centre, right, top, middle, bottom: the edges are in one line
- PASS u2 equal space between three parts, across and down
- PASS u3 bring to front, send to back
- PASS u4 group and ungroup; lock and unlock
- PASS u5 a part dragged near another one is pulled to its line; switched off it is not
- PASS u6 zoom in, zoom out, fit to width, fit to page
- PASS u7 ruler is drawn in mm and can be switched off
- PASS u8 the whole preview shows every page of a long sample
- PASS u9 sixteen things can be put on the page by a press
- PASS u10 Ctrl+S saves the design
- PASS u11 product labels and price tags are really made, each in its own size, also without a barcode
- PASS u12 reminder letter of a customer: each unpaid bill and the sum of the ledger
- PASS u13 a design for tax invoices only and one for bills of supply only: each bill takes its own, the rest the common one
- PASS no error in the browser console
