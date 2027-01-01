# Tests in a real browser

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

Runs 81: PASS 81, FAIL 0, NOT TESTED 0. Checks passed 1174.

- Browser: Google Chrome, version 159.0.8154.113. One computer, one make of browser. Others were NOT TESTED.
- All runs use own empty profiles. No personal profile was touched.
- Sizes 1024×768, 1280×720, 1366×768, 1600×900 and 1920×1080, each at 100, 125 and 150 %.

![Small screen, 150 %](screens/o-p2210-ed-1024-150.png)

## V: आधुनिक डिजाइन और उपयोग में सरलता

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| V.1 | आसान हिंदी और अंग्रेजी। | COMPLETE | screens | r140 a1 a2 a3 |
| V.2 | छोटे और स्पष्ट बटन। | COMPLETE | screens | r140 a1 a2 a3 |
| V.3 | प्रत्येक कठिन विकल्प पर सहायता। | COMPLETE | screens | r114 c1 |
| V.4 | लाइव उदाहरण। | COMPLETE | screens | r140 a1 a2 a3 |
| V.5 | अनावश्यक Popup से बचाव। | COMPLETE | screens | r140 a1 a2 a3 |
| V.6 | स्पष्ट Save और Cancel। | COMPLETE | screens | r140 a1 a2 a3 |
| V.7 | बिना सेव किए बाहर निकलने पर चेतावनी। | COMPLETE | screens | r136 a15 |
| V.8 | अधूरे डिजाइन की सुरक्षित Draft व्यवस्था। | COMPLETE | screens | r136 a13 |
| V.9 | डिजाइन को गलती से खराब करने पर वापस लाने का विकल्प। | COMPLETE | screens | r136 a2 b11 |
| V.10 | छोटे मॉनिटर पर भी उपयोग योग्य इंटरफेस। | COMPLETE | screens | r140 a1 a2 a3 |
| V.11 | फालतू खाली जगह और अनावश्यक स्क्रॉल से बचाव। | COMPLETE | screens | r140 a1 a2 a3 |
| V.12 | डिजाइन चुनना। | COMPLETE | screens | r137 a4 |
| V.13 | लोगो लगाना। | COMPLETE | screens | r137 b11 |
| V.14 | कंपनी का नाम बड़ा करना। | COMPLETE | screens | r141 t6 |
| V.15 | मोबाइल नंबर की जगह बदलना। | COMPLETE | screens | r136 a1 |
| V.16 | संदेश लिखना। | COMPLETE | screens | r137 b4 |
| V.17 | अनावश्यक वैकल्पिक कॉलम हटाना। | COMPLETE | screens | r141 t3 |
| V.18 | पेपर साइज बदलना। | COMPLETE | screens | r141 t10 |
| V.19 | प्रिंट निकालना। | COMPLETE | screens | r138 a2 |

## X: TESTING REQUIREMENTS

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| X01.1 | सभी 60 व्यवसाय श्रेणियाँ। | COMPLETE | tests | r135 a1 |
| X01.2 | हिंदी खोज। | COMPLETE | tests | r141 t1 |
| X01.3 | रोमन हिंदी खोज। | COMPLETE | tests | r141 t1 |
| X01.4 | सामान्य गलत स्पेलिंग। | COMPLETE | tests | r135 a4 |
| X01.5 | एक से अधिक व्यवसाय। | COMPLETE | tests | r137 a4 |
| X01.6 | श्रेणी बदलना। | COMPLETE | tests | r141 t15 |
| X01.7 | पुरानी कंपनी की श्रेणी बदलना। | COMPLETE | tests | r141 t15 |
| X01.8 | बिना श्रेणी सामान्य कंपनी बनाना। | COMPLETE | tests | r59 T23 |
| X02.1 | Drag & Drop। | COMPLETE | tests | r136 a1 |
| X02.2 | Resize। | COMPLETE | tests | r136 a5 |
| X02.3 | Save। | COMPLETE | tests | r136 a14 |
| X02.4 | Reload। | COMPLETE | tests | r136 b5 |
| X02.5 | Undo और Redo। | COMPLETE | tests | r136 a2 a3 |
| X02.6 | Copy और Paste। | COMPLETE | tests | r136 a6 |
| X02.7 | Duplicate। | COMPLETE | tests | r136 a6 |
| X02.8 | Reset। | COMPLETE | tests | r136 a16 |
| X02.9 | Restore Previous Version। | COMPLETE | tests | r136 b11 |
| X02.10 | Logo। | COMPLETE | tests | r136 b2 |
| X02.11 | Watermark। | COMPLETE | tests | r141 t11 |
| X02.12 | Custom Fields। | COMPLETE | tests | r137 b5 |
| X02.13 | Custom Messages। | COMPLETE | tests | r137 b1 |
| X02.14 | Dynamic Fields। | COMPLETE | tests | r137 b4 |
| X02.15 | अलग PDF डिजाइन। | COMPLETE | tests | r141 t13 |
| X02.16 | अलग Print डिजाइन। | COMPLETE | tests | r141 t13 |
| X03.1 | A4 | COMPLETE | tests | r135 b2 |
| X03.2 | A5 | COMPLETE | tests | r135 b2 |
| X03.3 | A6 | COMPLETE | tests | r135 b2 |
| X03.4 | 58 mm | COMPLETE | tests | r135 b3 |
| X03.5 | 80 mm | COMPLETE | tests | r135 b3 |
| X03.6 | Custom Size | COMPLETE | tests | r141 t10 |
| X03.7 | Portrait | COMPLETE | tests | r135 b4 |
| X03.8 | Landscape | COMPLETE | tests | r135 b4 |
| X03.9 | Colour | COMPLETE | tests | r135 b1 |
| X03.10 | Black & White | COMPLETE | tests | r141 t10 |
| X03.11 | एक पेज | COMPLETE | tests | r135 c1simple |
| X03.12 | कई पेज | COMPLETE | tests | r135 c50simple |
| X03.13 | लंबे ग्राहक नाम | COMPLETE | tests | r141 t8 |
| X03.14 | लंबे आइटम नाम | COMPLETE | tests | r141 t8 |
| X03.15 | हिंदी नाम | COMPLETE | tests | r141 t8 t9 |
| X03.16 | अंग्रेजी नाम | COMPLETE | tests | r141 t8 |
| X03.17 | बड़ी राशि | COMPLETE | tests | r141 t8 |
| X03.18 | दशमलव मात्रा | COMPLETE | tests | r141 t8 |
| X03.19 | टैक्स वाले बिल | COMPLETE | tests | r138 a9 |
| X03.20 | बिना टैक्स वाले पात्र दस्तावेज | COMPLETE | tests | r141 t9 |
| X04.1 | 1024 × 768 | COMPLETE | tests | r140 a1 a2 a3 |
| X04.2 | 1280 × 720 | COMPLETE | tests | r140 a1 a2 a3 |
| X04.3 | 1366 × 768 | COMPLETE | tests | r140 a1 a2 a3 |
| X04.4 | 1600 × 900 | COMPLETE | tests | r140 a1 a2 a3 |
| X04.5 | 1920 × 1080 | COMPLETE | tests | r140 a1 a2 a3 |
| X04.6 | 100% | COMPLETE | tests | r140 a1 a2 a3 |
| X04.7 | 125% | COMPLETE | tests | r140 a1 a2 a3 |
| X04.8 | 150% | COMPLETE | tests | r140 a1 a2 a3 |
| X05.1 | Company Creation | COMPLETE | tests | r59 T23, r137 a9 |
| X05.2 | Sales | COMPLETE | tests | REGRESSION_TEST_REPORT.md |
| X05.3 | Purchase | COMPLETE | tests | REGRESSION_TEST_REPORT.md |
| X05.4 | Sales Return | COMPLETE | tests | REGRESSION_TEST_REPORT.md |
| X05.5 | Purchase Return | COMPLETE | tests | REGRESSION_TEST_REPORT.md |
| X05.6 | GST Calculation | COMPLETE | tests | r138 a9 |
| X05.7 | Stock | COMPLETE | tests | REGRESSION_TEST_REPORT.md |
| X05.8 | Ledger | COMPLETE | tests | REGRESSION_TEST_REPORT.md |
| X05.9 | F1 Save | COMPLETE | tests | r136 a18 |
| X05.10 | Keyboard Navigation | COMPLETE | tests | r59, r88 |
| X05.11 | Calculator | COMPLETE | tests | r136 a18 |
| X05.12 | Backup & Restore | COMPLETE | tests | r136 b6 |
| X05.13 | Demo Protection | COMPLETE | tests | r138 d1, r127 |
| X05.14 | Multiuser Permissions | COMPLETE | tests | r139, r126 |
| X05.15 | Existing Print System | COMPLETE | tests | r138 a2 a8 |

## The checks

**r140 a: PASS, 4 checks**

- PASS a1 ready designs: 15 sizes
- PASS a2 my designs: 15 sizes
- PASS a3 which design where: 15 sizes
- PASS no error in the browser console

**r140 b: PASS, 6 checks**

- PASS b1 my businesses: 15 sizes
- PASS b2 messages: 15 sizes
- PASS b3 own fields: 15 sizes
- PASS b4 a new message: 15 sizes
- PASS b5 a new field: 15 sizes
- PASS no error in the browser console

**r140 c: PASS, 4 checks**

- PASS c1 the business and its bill: 15 sizes
- PASS c2 print and PDF: 15 sizes
- PASS c3 the designer: 15 sizes
- PASS no error in the browser console
