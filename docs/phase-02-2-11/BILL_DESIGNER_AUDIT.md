# Bill designer

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**19 runs, 19 passed, 218 checks.**

All 60 kinds of business in all 12 styles (720) and all 43 papers are made and looked at by the test: nothing outside the page, nothing over each other, the needed parts there.

## The checks

**r135 a: PASS, 6 checks**

- PASS a1 60 kinds of business, each with a Hindi and an English name, words to find it by and a design
- PASS a2 a ready design for every business: made, drawn, and it passes the app's own check of needed information
- PASS a3 main businesses have 3 to 5 designs of their own, every other at least one; all twelve styles exist
- PASS a4 the search understands Hindi, English and everyday spelling
- PASS a5 when it is not sure it says so, and nonsense finds nothing
- PASS no error in the browser console

**r134 b: PASS, 8 checks**

- PASS b1 summary of the day: 15 sizes
- PASS b2 the one search box with results: 15 sizes
- PASS b3 reminders: 15 sizes
- PASS b4 numbers of faults: 15 sizes
- PASS b5 verification centre: 15 sizes
- PASS b6 one complaint: 15 sizes
- PASS b7 ready answers to choose from: 15 sizes
- PASS console no error in the browser console

**r135 c: PASS, 31 checks**

- PASS c1simple 1 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 68 ms
- PASS c1detail 1 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 29 ms
- PASS c1premium 1 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 40 ms
- PASS c5simple 5 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 8 ms
- PASS c5detail 5 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 12 ms
- PASS c5premium 5 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 10 ms
- PASS c50simple 50 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 2, 198 ms
- PASS c50detail 50 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 2, 137 ms
- PASS c50premium 50 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 2, 188 ms
- PASS c100simple 100 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 3, 105 ms
- PASS c100detail 100 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 3, 123 ms
- PASS c100premium 100 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 3, 103 ms
- PASS c500simple 500 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 12, 80 ms
- PASS c1000simple 1000 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 24, 146 ms
- PASS c8 nothing runs out of the page: every box ends above the lower edge
- PASS c9 carried forward and brought forward agree from page to page
- PASS no error in the browser console

**r135 b: PASS, 7 checks**

- PASS b1 every document, with the styles of five businesses, on the papers that fit: none fails
- PASS b2 size of the page in mm for each paper
- PASS b3 a roll is as long as the bill: 58, 80 mm and 4 inch
- PASS b4 landscape turns the page
- PASS b5 2 and 4 bills on one A4; copies for buyer, transporter and office
- PASS b6 every style: no number of the item table or of the totals is cut or broken into two lines
- PASS no error in the browser console

**r134 a: PASS, 11 checks**

- PASS a1-hi Check My Problem with its result: 15 sizes
- PASS a2-hi the complaint form with likely answers: 15 sizes
- PASS a3-hi an open complaint like this one: 15 sizes
- PASS a4-hi cash book with the match of the cash: 15 sizes
- PASS a5-hi automations: ready list, and what works while the app is closed: 15 sizes
- PASS a1-en Check My Problem with its result: 15 sizes
- PASS a2-en the complaint form with likely answers: 15 sizes
- PASS a3-en an open complaint like this one: 15 sizes
- PASS a4-en cash book with the match of the cash: 15 sizes
- PASS a5-en automations: ready list, and what works while the app is closed: 15 sizes
- PASS console no error in the browser console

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

**r136 b: PASS, 15 checks**

- PASS b1 the bill carries design, form and figures of the day
- PASS b2 after a new name, address, bank, logo, signature, terms: the old bill is the same to the letter
- PASS b3 after the design itself is changed, archived and another is the default
- PASS b4 after customer, item name, rate and GST of the item change
- PASS b5 after closing and opening the app (the book is read from the store)
- PASS b6 after a backup is taken and restored
- PASS b7 the same as on the day it was made
- PASS b8 a new bill has the new details and the new design
- PASS b9 the old bill is corrected: its design and the company of that day stay, the quantity is new
- PASS b10 an extra copy with present details can be made, and the original stays
- PASS b11 every form of a design is kept and can be brought back; the bring-back is a new form
- PASS b12 a bill made before this phase keeps the older plain look, also when it is corrected
- PASS b13 the design is deleted for good: the bill made in it still has it
- PASS b14 what bills were made of is never written over: a changed stored form is a new one
- PASS no error in the browser console

**r138 a: PASS, 11 checks**

- PASS a1 bill in A4, window opens with its preview
- PASS a2 printed once, page of 210 x 297 mm, no margin of the browser
- PASS a3 three copies: three pages, each with its own words
- PASS a4 two small bills on one A4 sheet
- PASS a5 thermal: a page of 80 mm, as long as the bill
- PASS a6 printing again is written in the record with name and time
- PASS a7 the other papers from the same bill: packing, gate pass, challan, job card, estimate - no amount on packing and gate pass
- PASS a8 the bill itself is the same as before all this printing
- PASS a9 GST on paper: taxable value, rate, CGST and SGST inside the state, IGST outside, and they add up
- PASS a10 a shop with its own book never sees the word DEMO on a page
- PASS no error in the browser console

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

**r137 b: PASS, 12 checks**

- PASS b1 message from a date to a date: on the bills of those days only
- PASS b2 the message is taken away or changed: the bills already made keep it
- PASS b3 conditions: cash, credit, amount, customer, customer group, item, item group, purchase, switched off
- PASS b4 made by hand on the page; the word in it fills itself
- PASS b5 seven kinds of field stand on the bill
- PASS b6 a needed field left empty: the bill is not saved and the field is told
- PASS b7 filled: kept with the bill, totals the same as without fields
- PASS b8 a field switched off: gone from new bills, still on the old one
- PASS b9 the report of fields finds it
- PASS b10 on a purchase too: saved with the bill and its line, and there again when it is opened
- PASS b11 picture tool: a large picture becomes a small one; other files are refused
- PASS no error in the browser console

**r139: PASS, 13 checks**

- PASS s1 who may make a design
- PASS s2 change: manager yes, cashier no; favourite: cashier too
- PASS s3 two people change one design: the second is told, nothing is written over
- PASS s4 locked: no change until it is unlocked
- PASS s5 delete and put away need their own right
- PASS s6 the default design: manager yes, cashier no
- PASS s7 the copy an issued bill stands on: every one who bills may add it, nobody may change or remove it, the owner neither
- PASS s8 the company copy: only by those who may change the company, and not with a false date
- PASS s9 older forms of a design are not changed
- PASS s10 bank, payment QR, logo, signature each need their right; terms: manager yes
- PASS s11 printing again is a right of its own and is written down
- PASS s12 all thirteen rights and "print again" are known and can be given
- PASS s13 a data file of phase 2.2.9 opens: ready roles get the new rights, an own role with "settings" keeps all it could do, one without print gets nothing

**r138 b: PASS, 15 checks**

- PASS b-a4 PDF page in the real size: a4
- PASS b-a5 PDF page in the real size: a5
- PASS b-a6 PDF page in the real size: a6
- PASS b-half PDF page in the real size: half
- PASS b-letter PDF page in the real size: letter
- PASS b-dot PDF page in the real size: dot
- PASS b-th80 PDF of a roll: 80 mm wide, as long as the bill
- PASS b50 50 items: two pages in the PDF
- PASS    479 KB, 211 ms
- PASS b500 500 items: every page in the PDF
- PASS    3964 KB, 1313 ms
- PASS b-note credit and debit note show the number and day of the original bill
- PASS b-num receipt, payment, credit and debit note, journal: the number and the day stand on it in every style
- PASS b-line the picture in the PDF is not empty: dark points stand on the page
- PASS no error in the browser console

**r138 d: PASS, 5 checks**

- PASS d1 DEMO: the layer stands on every page of every style, also on a roll
- PASS d2 a design that tries to cover it (a white box over the whole page, highest layer) stays under it
- PASS d3 printed and as PDF: the layer is there too
- PASS d4 the designer opens in the DEMO as well
- PASS no error in the browser console

**r141: PASS, 21 checks**

- PASS t1 the thirteen search words of the brief
- PASS t2 the special fields of the nine businesses are there, on the line or on the bill
- PASS t3 columns batch, making day, expiry, MRP, size, barcode, free quantity, serial, saving can be put on the bill
- PASS t4 forty documents of the brief
- PASS t5 the words that fill themselves
- PASS t6 font, size, bold, italic, underline, colours, border, padding, line space, turning, see-through: each reaches the page
- PASS t7 hidden part: not on the page; first page, last page, every page
- PASS t8 very long customer and item names, in both languages: nothing out of the paper, nothing lost
- PASS t9 a paper without tax: no tax table and no CGST line on it; the rupee sign and Hindi are there
- PASS t10 own size in mm, margins, head and foot height, black and white, larger letters
- PASS t11 watermark and head picture go on the page; a picture is stored once however many bills have it
- PASS t12 the menu of a design: duplicate, lock, favourite, put away, bring back, delete; in use is never put away or deleted
- PASS t13 separate designs for print, PDF, office, transport and thermal
- PASS t14 message only for print or only for PDF
- PASS t15 the business is changed later: new design, books the same, old bill the same; a company without a business works too
- PASS t16 own thing: design from an empty page is drawn and saved
- PASS t17 the year is closed: designs, versions kept with bills, businesses, messages, own fields and choices go along into the new book
- PASS t18 own fields typed in a quotation come along when it becomes a bill
- PASS t20 the same from an order to a bill, from an order to a challan and from a purchase order to a purchase
- PASS t19 the words on the copies: tax invoice, challan, other papers
- PASS no error in the browser console

**r140 a: PASS, 4 checks**

- PASS a1 ready designs: 15 sizes
- PASS a2 my designs: 15 sizes
- PASS a3 which design where: 15 sizes
- PASS no error in the browser console

**r140 c: PASS, 4 checks**

- PASS c1 the business and its bill: 15 sizes
- PASS c2 print and PDF: 15 sizes
- PASS c3 the designer: 15 sizes
- PASS no error in the browser console

**r140 b: PASS, 6 checks**

- PASS b1 my businesses: 15 sizes
- PASS b2 messages: 15 sizes
- PASS b3 own fields: 15 sizes
- PASS b4 a new message: 15 sizes
- PASS b5 a new field: 15 sizes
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

**r143: PASS, 6 checks**

- PASS v1 ready designs by business, by paper, by a word
- PASS v2 the button that removes empty space lowers the height of the head
- PASS v3 own field: most letters, value put in by itself, list, and one that only the owner may fill
- PASS v4 field for print only or PDF only
- PASS v5 picture tool: cut, size, see-through paper, black view
- PASS no error in the browser console
