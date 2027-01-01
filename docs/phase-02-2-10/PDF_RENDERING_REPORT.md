# PDF and many pages

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

| Items | Pages (simple) |
|---|---|
| 1 | 1 |
| 5 | 1 |
| 50 | 2 |
| 100 | 3 |
| 500 | 12 |
| 1,000 | 24 |

**To know:** the PDF of the app is made of pictures of the pages, so Hindi and ₹ look the same everywhere, but the text in it cannot be marked or searched. For a PDF with text use "Save as PDF" in the print window of the browser.

## N: AUTOMATIC PAGE MANAGEMENT

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| N.1 | एक आइटम। | COMPLETE | page engine | r135 c1simple |
| N.2 | पाँच आइटम। | COMPLETE | page engine | r135 c5simple |
| N.3 | पचास आइटम। | COMPLETE | page engine | r135 c50simple |
| N.4 | सौ आइटम। | COMPLETE | page engine | r135 c100simple |
| N.5 | पाँच सौ आइटम। | COMPLETE | page engine | r135 c500simple |
| N.6 | एक हजार आइटम। | COMPLETE | page engine | r135 c1000simple |
| N.7 | आइटम की लाइन अनावश्यक रूप से दो पेजों में न कटे। | COMPLETE | page engine | r135 c8 |
| N.8 | अगले पेज पर आवश्यक शीर्षक दोबारा दिखाई दें। | COMPLETE | page engine | r135 c8 |
| N.9 | पेज नंबर सही हो। | COMPLETE | page engine | r135 c50simple |
| N.10 | कुल पेज संख्या सही हो। | COMPLETE | page engine | r135 c50simple |
| N.11 | टैक्स सारांश सही स्थान पर हो। | COMPLETE | page engine | r135 c8 |
| N.12 | अंतिम राशि दो बार न जुड़े। | COMPLETE | page engine | r135 c50simple |
| N.13 | पिछली राशि आगे लाने की व्यवस्था हो, जहाँ ग्राहक चुने। | COMPLETE | page engine | r135 c9 |
| N.14 | हस्ताक्षर और नियम अंतिम पेज पर उचित जगह आएँ। | COMPLETE | page engine | r135 c8 |
| N.15 | लंबे आइटम नाम और पते बॉक्स से बाहर न जाएँ। | COMPLETE | page engine | r141 t8 |
| N.16 | खाली पेज प्रिंट न हो। | COMPLETE | page engine | r135 c8 |
| N.17 | फूटर और आइटम टेबल एक-दूसरे के ऊपर न आएँ। | COMPLETE | page engine | r135 c8 |

## The checks

**r135 c: PASS, 31 checks**

- PASS c1simple 1 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 159 ms
- PASS c1detail 1 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 65 ms
- PASS c1premium 1 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 72 ms
- PASS c5simple 5 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 17 ms
- PASS c5detail 5 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 21 ms
- PASS c5premium 5 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 1, 17 ms
- PASS c50simple 50 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 2, 338 ms
- PASS c50detail 50 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 2, 181 ms
- PASS c50premium 50 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 2, 197 ms
- PASS c100simple 100 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 3, 156 ms
- PASS c100detail 100 items, detail: each printed once, the total on the last page only, pages numbered
- PASS    pages 3, 148 ms
- PASS c100premium 100 items, premium: each printed once, the total on the last page only, pages numbered
- PASS    pages 3, 180 ms
- PASS c500simple 500 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 12, 158 ms
- PASS c1000simple 1000 items, simple: each printed once, the total on the last page only, pages numbered
- PASS    pages 24, 335 ms
- PASS c8 nothing runs out of the page: every box ends above the lower edge
- PASS c9 carried forward and brought forward agree from page to page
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
- PASS    445 KB, 424 ms
- PASS b500 500 items: every page in the PDF
- PASS    3717 KB, 1561 ms
- PASS b-note credit and debit note show the number and day of the original bill
- PASS b-num receipt, payment, credit and debit note, journal: the number and the day stand on it in every style
- PASS b-line the picture in the PDF is not empty: dark points stand on the page
- PASS no error in the browser console
