# Every control of the screens

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**1075 controls** of 57 screens, with the windows that open from them (two steps deep). The list stands in `UI_CONTROL_INVENTORY.csv`.

| Result | Controls |
|---|---|
| pressed, works | 570 |
| filled with values | 449 |
| switched off | 11 |
| not reached by the test | 41 |
| WRONG | 1 |
| file box | 3 |

## By screen

| Screen | Controls | On the screen | In its windows |
|---|---|---|---|
| #frame | 69 | 24 | 45 |
| acc | 35 | 18 | 17 |
| accr | 15 | 2 | 13 |
| aled | 26 | 5 | 21 |
| ana | 1 | 1 | 0 |
| apr | 5 | 5 | 0 |
| audit | 2 | 2 | 0 |
| barcode | 6 | 6 | 0 |
| bom | 6 | 4 | 2 |
| bs | 9 | 7 | 2 |
| btsn | 2 | 2 | 0 |
| cash | 12 | 12 | 0 |
| ccb | 6 | 6 | 0 |
| cflow | 1 | 1 | 0 |
| chq | 9 | 9 | 0 |
| cn | 34 | 14 | 20 |
| contra | 7 | 7 | 0 |
| cust | 70 | 5 | 65 |
| dash | 5 | 5 | 0 |
| data | 32 | 11 | 21 |
| daybook | 25 | 6 | 19 |
| dn | 34 | 14 | 20 |
| doubt | 11 | 3 | 8 |
| fx | 17 | 6 | 11 |
| gd | 5 | 5 | 0 |
| gstr | 57 | 7 | 50 |
| hc | 33 | 7 | 26 |
| help | 30 | 17 | 13 |
| home | 36 | 16 | 20 |
| items | 53 | 24 | 29 |
| jv | 6 | 6 | 0 |
| ledger | 23 | 9 | 14 |
| list | 53 | 14 | 39 |
| loan | 22 | 2 | 20 |
| new | 53 | 15 | 38 |
| notif | 3 | 3 | 0 |
| outs | 24 | 5 | 19 |
| pay | 8 | 8 | 0 |
| pl | 6 | 3 | 3 |
| pos | 17 | 5 | 12 |
| rcpt | 34 | 8 | 26 |
| recon | 4 | 2 | 2 |
| recur | 5 | 3 | 2 |
| reord | 4 | 4 | 0 |
| sadj | 8 | 8 | 0 |
| sal | 4 | 4 | 0 |
| setl | 2 | 2 | 0 |
| share | 19 | 9 | 10 |
| smrep | 10 | 8 | 2 |
| stocksum | 9 | 6 | 3 |
| tb | 4 | 2 | 2 |
| tds | 17 | 14 | 3 |
| trf | 1 | 1 | 0 |
| users | 3 | 3 | 0 |
| vch | 29 | 3 | 26 |
| videos | 1 | 1 | 0 |
| vset | 53 | 5 | 48 |

## Not reached by this test
They were counted, not proved here; the older tests of their screens (r29 to r40, r51 to r65) press many of them.

| Screen | Control |
|---|---|
| list | pcD1 |
| list | pcD2 |
| pos | Close |
| pos | प्रिंट / PDF |
| pos | संदेश भेजें |
| pos | शेयर करें |
| pos | ℹ️ जानकारी |
| pos | बदलें |
| pos | नकल बनाएँ |
| pos | 🖨️ PDF, कॉपियाँ और दूसरे डिज़ाइन |
| pos | 📎 फ़ाइल / फ़ोटो जोड़ें |
| dn | 0 |
| home | ← वापस |
| home | Close |
| home | नमूना ट्रेडर्स |
| home | मालिक का नाम |
| home | 9800000000 |
| home | मेन बाज़ार |
| home | जयपुर |
| home | GSTIN (हो तो) |
| home | 🖼️ लोगो लगाएँ |
| home | लिखें: किराना, dawai, mobile, सोना… |
| home | काम की प्रकृति—खुदराथोकनिर्माणसेवावितरणख़रीद-बिक्रीमिला-जुला |
| home | hi |
| home | a4 |
| home | pro |
| home | ✅ यही डिज़ाइन लगाएँ |
| home | 🖼️ दूसरा चुनें |
| home | ✏️ इसे बदलें |
| home | ⛶ पूरी स्क्रीन |
| home | 🖨️ जाँच के लिए छापें |
| home | सादे बिल के साथ आगे |
| aled | sys:bank |
| aled |  |
| aled |  |
| tds |  |
| items | 12/31/2099 |
| items | GST % |
| items | gram |
| items | 1,23,12,099 |
| cn | 0 |
