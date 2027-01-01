# Speed and room

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

One computer with 8 GB of memory, own browser, empty profile. Another computer gives other figures.

| | This phase | Phase 2.2.9 |
|---|---|---|
| 1,000 bills: saving a bill | 39 ms | 43 ms |
| 50,000 bills: saving a bill | 177 ms | 175 ms |
| 50,000 bills: the next empty bill | 51 ms | 52 ms |
| 50,000 bills: list of bills | 128 ms | 135 ms |
| 50,000 bills: trial balance | 692 ms | 717 ms |
| 50,000 bills: restore | 2.6 s | 2.3 s |
| 50,000 bills: memory | 95 MB | 94 MB |

**With and without a design, 1,00,000 bills:** saving 29 to 93 ms without, 33 to 106 ms with a design; opening a designed bill 62 ms. These saves were timed without the screen around them, so they are not to be compared with the table above.

**Room:** about 36 letters for each bill, 3 to 5 KB for each version of a design and under 1 KB for each state of the company details. A logo is kept once. 50,000 bills take about 2 MB more.

**Not measured in this phase:** opening and reports with a lakh of bills, and anything with five lakh bills.

## W: PERFORMANCE & STORAGE

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| W.1 | सभी डिजाइन एक साथ मेमोरी में लोड नहीं करने हैं। | COMPLETE | engine | PERFORMANCE_REPORT.md |
| W.2 | जरूरत के अनुसार डिजाइन लोड हों। | COMPLETE | engine | PERFORMANCE_REPORT.md |
| W.3 | Template Preview के लिए हल्के थंबनेल। | COMPLETE | engine | PERFORMANCE_REPORT.md |
| W.4 | एक ही लोगो का अनावश्यक बार-बार संग्रह नहीं। | COMPLETE | engine | r141 t11 |
| W.5 | एक ही फॉन्ट या संसाधन की अनावश्यक प्रतियाँ नहीं। | COMPLETE | engine | PERFORMANCE_REPORT.md |
| W.6 | डिजाइन सेव करने और बिल सेव करने की प्रक्रिया अलग और सुरक्षित हो। | COMPLETE | engine | r136 a18 |
| W.7 | इंटरनेट के बिना आवश्यक फॉन्ट उपलब्ध हों। | COMPLETE | engine | the letters of the computer are used; nothing is fetched |
| W.8 | हिंदी अक्षरों और ₹ चिह्न का सही प्रिंट हो। | COMPLETE | engine | r141 t9 |
| W.9 | पुराने संस्करण के साथ डेटा अनुकूलता जाँचो। | COMPLETE | engine | r139 s13, r136 b12 |
| W.10 | 1 लाख बिल। (saving, and opening a designed bill, were measured; starting the app and the reports were not measured again at this size) | PARTIAL | engine | PERFORMANCE_REPORT.md |
| W.11 | 5 लाख बिल। (not measured in this phase; the older matter with five lakh bills goes to phase 2.2.11) | NOT TESTED | engine | PERFORMANCE_REPORT.md |
| W.12 | बड़ी आइटम सूची। | COMPLETE | engine | r135 c1000simple |
| W.13 | बड़ी PDF। | COMPLETE | engine | r138 b500 |
| W.14 | कई पेज वाले बिल। | COMPLETE | engine | r135 c1000simple |
| W.15 | एक साथ कई उपयोगकर्ता। | COMPLETE | engine | r139 s3 |
