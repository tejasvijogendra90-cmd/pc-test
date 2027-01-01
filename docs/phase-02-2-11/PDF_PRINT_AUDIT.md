# PDF and printing

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**10 runs, 10 passed, 113 checks.**

## PDF
A page is still drawn as a picture, so paper, screen and PDF are the same. Over it lie the same words without ink, with a font of our own that has no shapes. Two separate readers find Hindi, English and ₹ in it. Turned words (watermark) are left out.

| Paper | Words found in the PDF |
|---|---|
| A3 | yes, r147 b |
| A4 | yes, r147 b |
| A5 | yes, r147 b |
| A6 | yes, r147 b |
| Letter | yes, r147 b |
| Legal | yes, r147 b |
| Dot matrix | yes, r147 b |
| 80 mm | yes, r147 b |
| 58 mm | yes, r147 b |

- 1,000 goods on one bill: every one found; the file is about 8 MB, made in about 3 seconds.
- 4 inch, own size, product and price labels: r135, r142.

## On the screen
Print preview: r138 a. Same pages as the PDF.

## On real paper
**NOT TESTED.** No printer was used: 58 mm, 80 mm, 4 inch, dot matrix and label sheets.

## The checks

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

**r147 a: PASS, 6 checks**

- PASS a1 designed bill: customer, goods in Hindi, number, total and the rupee sign can be found by each reader
- PASS    166 KB
- PASS a2 each of the 122 words stands in the file where it is seen on the page
- PASS a3 report: Hindi names and amounts can be found
- PASS a4 the file holds no date of making, no path and no name of this computer
- PASS no error in the browser console

**r147 c: PASS, 6 checks**

- PASS c-bill DEMO bill: none of 7 hidden names, numbers and addresses is in the words or the bytes of the file
- PASS c-bill-d DEMO bill: the word DEMO can be found
- PASS c-report DEMO report: none of 7 hidden names, numbers and addresses is in the words or the bytes of the file
- PASS c-report-d DEMO report: the word DEMO can be found
- PASS c-n there were hidden things to look for
- PASS no error in the browser console

**r147 b: PASS, 12 checks**

- PASS b-a3 words in a PDF on a3
- PASS b-a4 words in a PDF on a4
- PASS b-a5 words in a PDF on a5
- PASS b-a6 words in a PDF on a6
- PASS b-letter words in a PDF on letter
- PASS b-legal words in a PDF on legal
- PASS b-dot words in a PDF on dot
- PASS b-th80 words in a PDF on th80
- PASS b-th58 words in a PDF on th58
- PASS b1000 1,000 items on 24 pages: each item can be found
- PASS    7945 KB, 2819 ms
- PASS no error in the browser console
