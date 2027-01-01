# Phase 2.2.10: every task with its state

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

**791 tasks: COMPLETE 777, PARTIAL 7, FAILED 0, BLOCKED 0, NOT TESTED 7, FUTURE PHASE 0.** COMPLETE means built and checked on this development branch; it does not mean live. Each line of the owner's brief is one task; five tasks with real equipment were added.

"RULE" are the standing rules, "REAL" is what needs real equipment.

## RULE: Rules

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| RULE.1 | केवल PC सॉफ्टवेयर पर काम करना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.2 | मोबाइल प्रोजेक्ट में कोई बदलाव नहीं करना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.3 | वास्तविक लाइव सॉफ्टवेयर को नहीं छूना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.4 | मुख्य ब्रांच में मर्ज नहीं करना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.5 | कोई लाइव डिप्लॉयमेंट नहीं करना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.6 | किसी प्रतिस्पर्धी कंपनी या सॉफ्टवेयर का नाम कोड, कमेंट, UI, दस्तावेज और टेस्ट डेटा में नहीं लिखना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.7 | हमारा मूल लोगो और ब्रांड पहचान सुरक्षित रखनी है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.8 | पुरानी स्वीकृत सुविधाएँ और कीबोर्ड शॉर्टकट सुरक्षित रखने हैं। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.9 | F1 Save, Calculator और वर्तमान Left/Right Slide व्यवस्था सुरक्षित रखनी है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.10 | NORMAL MODE और PRO MODE का अंतिम विभाजन अभी नहीं करना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.11 | इस चरण की सभी डिजाइन सुविधाएँ प्रत्येक पात्र ग्राहक को बिना अतिरिक्त शुल्क उपलब्ध होनी चाहिए। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.12 | कोई अलग Designer Subscription या Premium Template Charge नहीं बनाना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.13 | कोई अनिवार्य भुगतान वाली बाहरी सेवा नहीं जोड़नी है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.14 | डिजाइनर इंटरनेट के बिना काम करना चाहिए। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.15 | पुराने ग्राहक का वास्तविक डेटा, बिल और डिजाइन सुरक्षित रहने चाहिए। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.16 | वास्तविक भुगतान, ईमेल और बाहरी संदेश नहीं भेजने हैं। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.17 | व्यक्तिगत ब्राउज़र प्रोफाइल, सिस्टम सुरक्षा, पासवर्ड और अन्य निजी जानकारी नहीं बदलनी है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.18 | पिछले चरण की लंबित समस्याओं को सुरक्षित रूप से अगले सम्पूर्ण समीक्षा चरण के लिए दर्ज रखना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |
| RULE.19 | अगले चरण 2.2.11 को अपने आप शुरू नहीं करना है। | COMPLETE | whole branch | git, FINAL_REVIEW_HANDOVER.md |

## A: SMART BUSINESS SETUP

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| A01.1 | Business Category | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.2 | Business Subcategory | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.3 | Primary Business | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.4 | Additional Business | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.5 | Nature of Business | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.6 | Retail | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.7 | Wholesale | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.8 | Manufacturing | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.9 | Service | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.10 | Distribution | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.11 | Trading | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.12 | Mixed Business | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.13 | Preferred Bill Size | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.14 | Preferred Language | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A01.15 | Preferred Print Style | COMPLETE | company wizard | r137 a1 a3 a9, r141 t15 |
| A02.1 | Medical → Medical Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.2 | Dawai → Medical Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.3 | दवाई की दुकान → Medical Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.4 | Kirana → Grocery Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.5 | राशन → Provision Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.6 | Jewellary → Jewellery Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.7 | सोने की दुकान → Jewellery Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.8 | Mobile → Mobile Shop | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.9 | Kapda → Garment Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.10 | कपड़े की दुकान → Garment Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.11 | Khad Beej → Agriculture Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.12 | खाद बीज → Agriculture Store | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.13 | Dhan Mandi → Grain Merchant | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.14 | सामान्य गलत स्पेलिंग पहचानना। | COMPLETE | search of businesses | r135 a4 |
| A02.15 | एक ही व्यवसाय के अलग-अलग नाम। | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.16 | हिंदी और अंग्रेजी पर्यायवाची। | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.17 | लिखते समय तत्काल सुझाव। | COMPLETE | search of businesses | r141 t1, r135 a4 a5 |
| A02.18 | कीबोर्ड से विकल्प चुनना। | COMPLETE | search of businesses | r137 a1 |
| A02.19 | इंटरनेट के बिना खोज। | COMPLETE | search of businesses | r135 a4 (no address is called) |
| A02.20 | अनिश्चित स्थिति में ग्राहक से सही श्रेणी चुनवाना। | COMPLETE | search of businesses | r135 a5 |

## B: BUSINESS CATEGORY LIBRARY

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| B.1 | 1 किराना स्टोर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.2 | 31 फर्नीचर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.3 | 2 प्रोविजन स्टोर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.4 | 32 प्लाईवुड | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.5 | 3 सुपरमार्केट | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.6 | 33 टाइल्स एवं मार्बल | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.7 | 4 मेडिकल स्टोर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.8 | 34 पेंट की दुकान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.9 | 5 दवा थोक विक्रेता | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.10 | 35 सीमेंट एवं सरिया | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.11 | 6 ज्वेलरी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.12 | 36 बिल्डिंग मैटेरियल | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.13 | 7 मोबाइल दुकान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.14 | 37 खाद एवं बीज | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.15 | 8 मोबाइल एक्सेसरीज | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.16 | 38 कृषि उपकरण | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.17 | 9 मोबाइल रिपेयरिंग | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.18 | 39 धानमंडी एवं अनाज | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.19 | 10 इलेक्ट्रॉनिक्स | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.20 | 40 फल एवं सब्जी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.21 | 11 इलेक्ट्रिकल्स | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.22 | 41 डेयरी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.23 | 12 कंप्यूटर दुकान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.24 | 42 मिठाई की दुकान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.25 | 13 कंप्यूटर सर्विस | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.26 | 43 बेकरी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.27 | 14 कपड़ा दुकान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.28 | 44 रेस्टोरेंट | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.29 | 15 रेडीमेड गारमेंट्स | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.30 | 45 होटल | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.31 | 16 साड़ी दुकान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.32 | 46 कैफे | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.33 | 17 फुटवियर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.34 | 47 ट्रांसपोर्ट | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.35 | 18 कॉस्मेटिक्स | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.36 | 48 कुरियर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.37 | 19 गिफ्ट शॉप | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.38 | 49 प्रिंटिंग प्रेस | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.39 | 20 स्टेशनरी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.40 | 50 फोटोग्राफी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.41 | 21 बुक स्टोर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.42 | 51 सैलून | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.43 | 22 खिलौने | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.44 | 52 टेलरिंग | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.45 | 23 हार्डवेयर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.46 | 53 पैकेजिंग | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.47 | 24 ऑटो पार्ट्स | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.48 | 54 मैन्युफैक्चरिंग | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.49 | 25 वाहन सर्विस सेंटर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.50 | 55 सामान्य थोक व्यापार | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.51 | 26 टायर एवं बैटरी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.52 | 56 सामान्य खुदरा व्यापार | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.53 | 27 मशीनरी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.54 | 57 वितरण एजेंसी | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.55 | 28 सेनेटरी स्टोर | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.56 | 58 सर्विस व्यवसाय | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.57 | 29 बर्तन की दुकान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.58 | 59 ऑनलाइन विक्रेता | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.59 | 30 प्लास्टिक सामान | COMPLETE | list of businesses | r135 a1 a2 a3 |
| B.60 | 60 अन्य व्यवसाय | COMPLETE | list of businesses | r135 a1 a2 a3 |

## C: AUTOMATIC BUSINESS CONFIGURATION

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| C01.1 | Batch Number | COMPLETE | own fields, columns | r141 t2 t3 |
| C01.2 | Manufacturing Date | COMPLETE | own fields, columns | r141 t2 t3 |
| C01.3 | Expiry Date | COMPLETE | own fields, columns | r141 t2 t3 |
| C01.4 | MRP | COMPLETE | own fields, columns | r141 t2 t3 |
| C01.5 | Packing | COMPLETE | own fields, columns | r141 t2 t3 |
| C01.6 | Strip एवं Unit | COMPLETE | own fields, columns | r141 t2 t3 |
| C01.7 | Batch-wise Stock | COMPLETE | own fields, columns | the batch stock of the app; suggested by r137 a6 |
| C01.8 | Expiry Alert | COMPLETE | own fields, columns | the expiry notice of the app; suggested by r137 a6 |
| C01.9 | Manufacturer | COMPLETE | own fields, columns | r141 t2 t3 |
| C01.10 | संबंधित वैध लाइसेंस विवरण के लिए निर्धारित स्थान। | COMPLETE | own fields, columns | r141 t5 (Licences) |
| C02.1 | Gross Weight | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.2 | Net Weight | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.3 | Purity | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.4 | Carat | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.5 | Making Charges | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.6 | Stone Weight | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.7 | Stone Charges | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.8 | Wastage | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.9 | Hallmark Details | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.10 | HUID, जहाँ लागू हो। | COMPLETE | own fields, columns | r141 t2 t3 |
| C02.11 | Old Gold Exchange के लिए समर्थित विवरण। | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.1 | IMEI 1 | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.2 | IMEI 2 | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.3 | Serial Number | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.4 | Model | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.5 | Colour | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.6 | Storage | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.7 | Warranty | COMPLETE | own fields, columns | r141 t2 t3 |
| C03.8 | Accessories | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.1 | MRP | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.2 | Quantity | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.3 | Weight | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.4 | Rate | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.5 | Discount | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.6 | Customer Saving | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.7 | Barcode | COMPLETE | own fields, columns | r141 t2 t3 |
| C04.8 | छोटे थर्मल बिल। | COMPLETE | own fields, columns | r135 b3 |
| C05.1 | Size | COMPLETE | own fields, columns | r141 t2 t3 |
| C05.2 | Colour | COMPLETE | own fields, columns | r141 t2 t3 |
| C05.3 | Design Number | COMPLETE | own fields, columns | r141 t2 t3 |
| C05.4 | Article Number | COMPLETE | own fields, columns | r141 t2 t3 |
| C05.5 | Fabric | COMPLETE | own fields, columns | r141 t2 t3 |
| C05.6 | Meter | COMPLETE | own fields, columns | r141 t2 t3 |
| C05.7 | Piece | COMPLETE | own fields, columns | r141 t2 t3 |
| C05.8 | Brand | COMPLETE | own fields, columns | r141 t2 t3 |
| C06.1 | Model | COMPLETE | own fields, columns | r141 t2 |
| C06.2 | Serial Number | COMPLETE | own fields, columns | r141 t2 |
| C06.3 | Warranty | COMPLETE | own fields, columns | r141 t2 |
| C06.4 | Installation Details | COMPLETE | own fields, columns | r141 t2 |
| C06.5 | Service Information | COMPLETE | own fields, columns | r141 t2 |
| C07.1 | बोरी संख्या। | COMPLETE | own fields, columns | r141 t2 |
| C07.2 | कुल वजन। | COMPLETE | own fields, columns | r141 t2 |
| C07.3 | खाली बोरी वजन। | COMPLETE | own fields, columns | r141 t2 |
| C07.4 | शुद्ध वजन। | COMPLETE | own fields, columns | r141 t2 |
| C07.5 | नमी। | COMPLETE | own fields, columns | r141 t2 |
| C07.6 | दर। | COMPLETE | own fields, columns | r141 t2 |
| C07.7 | कटौती। | COMPLETE | own fields, columns | r141 t2 |
| C07.8 | मजदूरी। | COMPLETE | own fields, columns | r141 t2 |
| C07.9 | भाड़ा। | COMPLETE | own fields, columns | r141 t2 |
| C07.10 | अतिरिक्त शुल्क। | COMPLETE | own fields, columns | r141 t2 |
| C08.1 | Vehicle Number | COMPLETE | own fields, columns | r141 t2 |
| C08.2 | Customer Details | COMPLETE | own fields, columns | r141 t2 |
| C08.3 | Job Card | COMPLETE | own fields, columns | r141 t2 |
| C08.4 | Complaint | COMPLETE | own fields, columns | r141 t2 |
| C08.5 | Parts | COMPLETE | own fields, columns | r141 t2 |
| C08.6 | Labour Charges | COMPLETE | own fields, columns | r141 t2 |
| C08.7 | Service Date | COMPLETE | own fields, columns | r141 t2 |
| C08.8 | Next Service Date | COMPLETE | own fields, columns | r141 t2 |
| C09.1 | Table Number | COMPLETE | own fields, columns | r141 t2 |
| C09.2 | Token Number | COMPLETE | own fields, columns | r141 t2 |
| C09.3 | Order Number | COMPLETE | own fields, columns | r141 t2 |
| C09.4 | Item Quantity | COMPLETE | own fields, columns | r141 t2 |
| C09.5 | Additional Charges | COMPLETE | own fields, columns | r141 t2 |
| C09.6 | Kitchen Copy का संबंधित प्रारूप। | COMPLETE | own fields, columns | r141 t4, r135 b1 |
| C10.1 | केवल डिजाइन बदलने से वास्तविक लेखांकन गणना नहीं बदलनी चाहिए। | COMPLETE | automatic setting up | r137 a5 a6 a7 |
| C10.2 | GST दर या टैक्स नियम अपने आप नहीं बदलने हैं। | COMPLETE | automatic setting up | r137 a5 a6 a7 |
| C10.3 | स्टॉक की गणना ग्राहक की स्वीकृति के बिना नहीं बदलनी है। | COMPLETE | automatic setting up | r137 a5 a6 a7 |
| C10.4 | जिस विशेष फील्ड का वास्तविक रिकॉर्ड उपलब्ध नहीं है, उसके लिए गलत या काल्पनिक जानकारी नहीं दिखानी है। | COMPLETE | automatic setting up | r137 a5 a6 a7 |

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

## E: COMPANY CREATION LIVE PREVIEW

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| E.1 | कंपनी का नाम। | COMPLETE | company wizard | r137 a2 a3 |
| E.2 | मालिक का नाम। | COMPLETE | company wizard | r137 a2 a3 |
| E.3 | मोबाइल नंबर। | COMPLETE | company wizard | r137 a2 a3 |
| E.4 | पता। | COMPLETE | company wizard | r137 a2 a3 |
| E.5 | GSTIN। | COMPLETE | company wizard | r137 a2 a3 |
| E.6 | लोगो। | COMPLETE | company wizard | r137 a2 a3 |
| E.7 | व्यवसाय श्रेणी। | COMPLETE | company wizard | r137 a2 a3 |
| E.8 | भाषा। | COMPLETE | company wizard | r137 a2 a3 |
| E.9 | पेपर साइज। | COMPLETE | company wizard | r137 a2 a3 |
| E.10 | Use This Design | COMPLETE | company wizard | r137 a2 a3 |
| E.11 | Choose Another Design | COMPLETE | company wizard | r137 a2 a3 |
| E.12 | Customize Design | COMPLETE | company wizard | r137 a2 a3 |
| E.13 | Preview Full Screen | COMPLETE | company wizard | r137 a2 a3 |
| E.14 | Test Print | COMPLETE | company wizard | r137 a2 a3 |
| E.15 | Continue with Default | COMPLETE | company wizard | r137 a2 a3 |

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

## I: सभी दस्तावेजों के स्वतंत्र डिजाइन

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| I.1 | Sales Invoice | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.2 | Purchase Voucher | COMPLETE | ready designs | r137 b10 |
| I.3 | Sales Return | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.4 | Purchase Return | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.5 | Tax Invoice | COMPLETE | ready designs | r142 u13 |
| I.6 | Bill of Supply | COMPLETE | ready designs | r142 u13 |
| I.7 | E-Invoice Print (the design is there and can be drawn; no real IRN or signed QR exists in this phase, so it cannot be issued) | PARTIAL | ready designs | r141 t4, r135 b1 |
| I.8 | Quotation | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.9 | Proforma Invoice | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.10 | Delivery Challan | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.11 | Sales Order | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.12 | Purchase Order | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.13 | Receipt Voucher | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.14 | Payment Voucher | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.15 | Journal Voucher | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.16 | Contra Voucher | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.17 | Debit Note | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.18 | Credit Note | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.19 | Stock Transfer | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.20 | Stock Journal | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.21 | Physical Stock | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.22 | Production Voucher | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.23 | Party Ledger | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.24 | Outstanding Statement | COMPLETE | ready designs | r135 b1 |
| I.25 | Account Statement | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.26 | Cash Book | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.27 | Bank Book | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.28 | Stock Report | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.29 | Trial Balance | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.30 | Profit & Loss | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.31 | Balance Sheet | COMPLETE | ready designs | r141 t4, r135 b1 |
| I.32 | Barcode Label | COMPLETE | ready designs | r135 b1 |
| I.33 | Product Label | COMPLETE | ready designs | r142 u11 |
| I.34 | Price Tag | COMPLETE | ready designs | r142 u11 |
| I.35 | Job Card | COMPLETE | ready designs | r138 a7 |
| I.36 | Estimate | COMPLETE | ready designs | r138 a7 |
| I.37 | Packing Slip | COMPLETE | ready designs | r138 a7 |
| I.38 | Gate Pass | COMPLETE | ready designs | r138 a7 |
| I.39 | Payment Reminder | COMPLETE | ready designs | r142 u12 |
| I.40 | Customer Statement | COMPLETE | ready designs | r141 t4, r135 b1 |

## J: READY-MADE TEMPLATE LIBRARY

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| J.1 | Simple | COMPLETE | Ready designs | r135 a3 |
| J.2 | Professional | COMPLETE | Ready designs | r135 a3 |
| J.3 | Modern | COMPLETE | Ready designs | r135 a3 |
| J.4 | Classic | COMPLETE | Ready designs | r135 a3 |
| J.5 | Compact | COMPLETE | Ready designs | r135 a3 |
| J.6 | Detailed | COMPLETE | Ready designs | r135 a3 |
| J.7 | Colour | COMPLETE | Ready designs | r135 a3 |
| J.8 | Black & White | COMPLETE | Ready designs | r135 a3 |
| J.9 | Ink Saving | COMPLETE | Ready designs | r135 a3 |
| J.10 | Thermal | COMPLETE | Ready designs | r135 a3 |
| J.11 | Premium Looking | COMPLETE | Ready designs | r135 a3 |
| J.12 | Minimal | COMPLETE | Ready designs | r135 a3 |
| J.13 | Search Template | COMPLETE | Ready designs | r137 a1, r140 a1 |
| J.14 | Filter by Business | COMPLETE | Ready designs | r143 v1 |
| J.15 | Filter by Paper Size | COMPLETE | Ready designs | r143 v1 |
| J.16 | Preview | COMPLETE | Ready designs | r135 b1 |
| J.17 | Apply | COMPLETE | Ready designs | r137 a4 |
| J.18 | Customize | COMPLETE | Ready designs | r136 a1 |
| J.19 | Add to Favourite | COMPLETE | Ready designs | r141 t12 |
| J.20 | Duplicate | COMPLETE | Ready designs | r141 t12 |
| J.21 | Save as My Design | COMPLETE | Ready designs | r136 a14 |
| J.22 | Restore Default | COMPLETE | Ready designs | r136 b11 |

## K: CUSTOM NOTICE एवं AUTO PRINT MESSAGE

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| K01.1 | सभी बिल। | COMPLETE | Messages | r137 b3 |
| K01.2 | केवल बिक्री बिल। | COMPLETE | Messages | r137 b3 |
| K01.3 | केवल खरीद वाउचर। | COMPLETE | Messages | r137 b3 |
| K01.4 | केवल नकद बिल। | COMPLETE | Messages | r137 b3 |
| K01.5 | केवल उधार बिल। | COMPLETE | Messages | r137 b3 |
| K01.6 | किसी विशेष ग्राहक के लिए। | COMPLETE | Messages | r137 b3 |
| K01.7 | किसी विशेष ग्राहक समूह के लिए। | COMPLETE | Messages | r137 b3 |
| K01.8 | किसी विशेष आइटम के लिए। | COMPLETE | Messages | r137 b3 |
| K01.9 | किसी विशेष आइटम समूह के लिए। | COMPLETE | Messages | r137 b3 |
| K01.10 | निर्धारित राशि से अधिक बिल पर। | COMPLETE | Messages | r137 b3 |
| K01.11 | निर्धारित तारीख से तारीख तक। | COMPLETE | Messages | r137 b1 |
| K01.12 | केवल पहले पेज पर। | COMPLETE | Messages | r141 t7 (same page rule) |
| K01.13 | केवल आखिरी पेज पर। | COMPLETE | Messages | r141 t7 (same page rule) |
| K01.14 | सभी पेज पर। | COMPLETE | Messages | r141 t7 (same page rule) |
| K01.15 | केवल PDF में। | COMPLETE | Messages | r141 t14 |
| K01.16 | केवल प्रिंट में। | COMPLETE | Messages | r141 t14 |
| K02.1 | प्रारम्भ तारीख। | COMPLETE | Messages | r137 b1 b2 |
| K02.2 | समाप्ति तारीख। | COMPLETE | Messages | r137 b1 b2 |
| K02.3 | संदेश। | COMPLETE | Messages | r137 b1 b2 |
| K02.4 | रंग और फॉन्ट। | COMPLETE | Messages | r137 b1 b2 |
| K02.5 | संदेश का स्थान। | COMPLETE | Messages | r137 b1 b2 |
| K02.6 | वैकल्पिक चित्र। | COMPLETE | Messages | r137 b11 |

## L: SMART DYNAMIC FIELDS

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| L.1 | {CompanyName} | COMPLETE | words that fill themselves | r141 t5 |
| L.2 | {CustomerName} | COMPLETE | words that fill themselves | r141 t5 |
| L.3 | {InvoiceNumber} | COMPLETE | words that fill themselves | r141 t5 |
| L.4 | {InvoiceDate} | COMPLETE | words that fill themselves | r141 t5 |
| L.5 | {BillAmount} | COMPLETE | words that fill themselves | r141 t5 |
| L.6 | {PreviousBalance} | COMPLETE | words that fill themselves | r141 t5 |
| L.7 | {ReceivedAmount} | COMPLETE | words that fill themselves | r141 t5 |
| L.8 | {OutstandingBalance} | COMPLETE | words that fill themselves | r141 t5 |
| L.9 | {DueDate} | COMPLETE | words that fill themselves | r141 t5 |
| L.10 | {TotalSaving} | COMPLETE | words that fill themselves | r141 t5 |
| L.11 | {SalesmanName} | COMPLETE | words that fill themselves | r141 t5 |
| L.12 | {WarrantyDate} | COMPLETE | words that fill themselves | r141 t5 |
| L.13 | {NextServiceDate} | COMPLETE | words that fill themselves | r141 t5 |
| L.14 | {PaymentMode} | COMPLETE | words that fill themselves | r141 t5 |
| L.15 | {CompanyMobile} | COMPLETE | words that fill themselves | r141 t5 |
| L.16 | {CompanyName} | COMPLETE | words that fill themselves | r141 t5 |
| L.17 | खाली जानकारी के लिए निर्धारित वैकल्पिक व्यवहार हो। | COMPLETE | words that fill themselves | r137 b4 |
| L.18 | गलत राशि न दिखाई जाए। | COMPLETE | words that fill themselves | r138 a9 |
| L.19 | ग्राहक को अनधिकृत जानकारी न दिखाई जाए। | COMPLETE | words that fill themselves | r139 s12 |
| L.20 | बिक्री के बाद का और बिक्री से पहले का बैलेंस अलग-अलग परिभाषित हो। | COMPLETE | words that fill themselves | r141 t5 |
| L.21 | पुराने बिल का दोबारा प्रिंट करते समय मूल जानकारी सुरक्षित रहे। | COMPLETE | words that fill themselves | r136 b2 b4 |
| L.22 | कस्टम संदेश में किसी प्रकार का executable code चलने की अनुमति नहीं हो। | COMPLETE | words that fill themselves | r136 a11 |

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

## O: PRINT और PDF के अलग डिजाइन

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| O.1 | दुकान पर काला-सफेद प्रिंट। | COMPLETE | Which one where | r141 t13 |
| O.2 | ग्राहक के लिए रंगीन PDF। | COMPLETE | Which one where | r141 t13 |
| O.3 | कार्यालय के लिए विस्तृत कॉपी। | COMPLETE | Which one where | r141 t13 |
| O.4 | ट्रांसपोर्ट के लिए अलग कॉपी। | COMPLETE | Which one where | r141 t13 |
| O.5 | थर्मल प्रिंटर के लिए छोटा बिल। | COMPLETE | Which one where | r141 t13 |

## P: DESIGN HISTORY & ORIGINAL BILL PROTECTION

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| P.1 | Template Version Number | COMPLETE | My designs | r136 b11 |
| P.2 | Created Date | COMPLETE | My designs | r136 b11 |
| P.3 | Modified Date | COMPLETE | My designs | r136 b11 |
| P.4 | Created By | COMPLETE | My designs | r136 b11 |
| P.5 | Modified By | COMPLETE | My designs | r136 b11 |
| P.6 | Previous Versions | COMPLETE | My designs | r136 b11 |
| P.7 | Restore Previous Version | COMPLETE | My designs | r136 b11 |
| P.8 | Duplicate Design | COMPLETE | My designs | r141 t12 |
| P.9 | Save As | COMPLETE | My designs | r136 a14 |
| P.10 | Lock Design | COMPLETE | My designs | r136 a17, r141 t12 |
| P.11 | Archive Design | COMPLETE | My designs | r141 t12 |
| P.12 | मूल डिजाइन में प्रिंट। | COMPLETE | My designs | r136 b2 |
| P.13 | वर्तमान डिजाइन में अतिरिक्त प्रति, जहाँ अनुमति हो। | COMPLETE | My designs | r136 b10 |

## Q: CUSTOM FIELD CREATOR

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| Q.1 | वाहन नंबर। | COMPLETE | Own fields | r141 t18 |
| Q.2 | मरीज संदर्भ संख्या। | COMPLETE | Own fields | r137 b5 b6 |
| Q.3 | मशीन नंबर। | COMPLETE | Own fields | r137 b5 b6 |
| Q.4 | कर्मचारी नंबर। | COMPLETE | Own fields | r137 b5 b6 |
| Q.5 | ऑर्डर नंबर। | COMPLETE | Own fields | r137 b5 b6 |
| Q.6 | ग्राहक की विशेष पहचान। | COMPLETE | Own fields | r137 b5 b6 |
| Q.7 | मीटर रीडिंग। | COMPLETE | Own fields | r137 b5 b6 |
| Q.8 | पैकिंग विवरण। | COMPLETE | Own fields | r137 b5 b6 |
| Q.9 | डिलीवरी तारीख। | COMPLETE | Own fields | r137 b5 b6 |
| Q.10 | Text | COMPLETE | Own fields | r137 b5 b6 |
| Q.11 | Number | COMPLETE | Own fields | r137 b5 b6 |
| Q.12 | Date | COMPLETE | Own fields | r137 b5 b6 |
| Q.13 | Dropdown | COMPLETE | Own fields | r143 v3 |
| Q.14 | Yes/No | COMPLETE | Own fields | r137 b5 b6 |
| Q.15 | Checkbox | COMPLETE | Own fields | r137 b5 b6 |
| Q.16 | Multiple Line Text | COMPLETE | Own fields | r137 b5 b6 |
| Q.17 | Field Name | COMPLETE | Own fields | r137 b5 b6 |
| Q.18 | Hindi Label | COMPLETE | Own fields | r137 b5 b6 |
| Q.19 | English Label | COMPLETE | Own fields | r137 b5 b6 |
| Q.20 | Required / Optional | COMPLETE | Own fields | r137 b6 |
| Q.21 | Default Value | COMPLETE | Own fields | r143 v3 |
| Q.22 | Maximum Length | COMPLETE | Own fields | r143 v3 |
| Q.23 | Show on Entry | COMPLETE | Own fields | r137 b7 |
| Q.24 | Show on Print | COMPLETE | Own fields | r143 v4 |
| Q.25 | Show on PDF | COMPLETE | Own fields | r143 v4 |
| Q.26 | Show on Report | COMPLETE | Own fields | r137 b9 |
| Q.27 | Applicable Voucher | COMPLETE | Own fields | r137 b10 |
| Q.28 | Position | COMPLETE | Own fields | r137 b5 b6 |
| Q.29 | User Permission | COMPLETE | Own fields | r143 v3 |

## R: COMPANY LOGO, STAMP एवं SIGNATURE

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| R.1 | Company Logo | COMPLETE | picture tool | r137 b11 |
| R.2 | Authorised Signature Image | COMPLETE | picture tool | r137 b11 |
| R.3 | Company Stamp | COMPLETE | picture tool | r137 b11 |
| R.4 | Background Watermark | COMPLETE | picture tool | r141 t11 |
| R.5 | Header Image | COMPLETE | picture tool | r141 t11 |
| R.6 | Footer Image | COMPLETE | picture tool | r137 b11 |
| R.7 | Custom Business Image | COMPLETE | picture tool | r137 b11 |
| R.8 | Crop | COMPLETE | picture tool | r143 v5 |
| R.9 | Resize | COMPLETE | picture tool | r143 v5 |
| R.10 | Maintain Aspect Ratio | COMPLETE | picture tool | r137 b11 |
| R.11 | Opacity | COMPLETE | picture tool | r141 t6 |
| R.12 | Position | COMPLETE | picture tool | r136 a1 |
| R.13 | Remove | COMPLETE | picture tool | r136 a7 |
| R.14 | Preview | COMPLETE | picture tool | r143 v5 |
| R.15 | Black & White Preview | COMPLETE | picture tool | r141 t10 |

## S: GST एवं DOCUMENT VALIDATION

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| S.1 | GST Invoice। | COMPLETE | check of needed information | r138 a9 |
| S.2 | Bill of Supply। | COMPLETE | check of needed information | r136 a12 |
| S.3 | Debit Note। | COMPLETE | check of needed information | r135 b1 |
| S.4 | Credit Note। | COMPLETE | check of needed information | r135 b1 |
| S.5 | Delivery Challan। | COMPLETE | check of needed information | r138 a7, r141 t19 |
| S.6 | E-Invoice Print। (no real e-invoice exists in this phase) | PARTIAL | check of needed information | r135 b1 |
| S.7 | अन्य संबंधित दस्तावेज। | COMPLETE | check of needed information | r136 a12 |
| S.8 | नवीनतम लागू आधिकारिक आवश्यकताओं का सत्यापन करो। (read from the public rules page on 01-01-2027; an expert has to confirm it: OWNER / EXPERT REVIEW REQUIRED) | PARTIAL | check of needed information | GST_DOCUMENT_VALIDATION.md |
| S.9 | आवश्यक जानकारी हटाने पर संबंधित चेतावनी दिखाओ। | COMPLETE | check of needed information | r136 a12 |
| S.10 | वास्तविक IRN या हस्ताक्षरित QR Code में कोई बदलाव नहीं होना चाहिए। (the designer has no way to write an IRN or a signed QR, but none was there to try) | NOT TESTED | check of needed information | GST_DOCUMENT_VALIDATION.md |
| S.11 | गलत टैक्स नंबर अपने आप उत्पन्न नहीं करना है। | COMPLETE | check of needed information | r136 a12 (missing is told, nothing is made up) |
| S.12 | वास्तविक टैक्स की गणना मूल इंजन से आए। | COMPLETE | check of needed information | r138 a9 a8 |
| S.13 | खरीद में मूल सप्लायर दस्तावेज सुरक्षित रहे। | COMPLETE | check of needed information | r137 b10 |
| S.14 | विनियमित व्यवसायों की विशेष आवश्यकताओं को सत्यापन के बिना पूर्ण प्रमाणित घोषित नहीं करना है। | COMPLETE | check of needed information | GST_DOCUMENT_VALIDATION.md (nothing is called certified) |

## T: MULTIUSER DESIGN PERMISSIONS

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| T.1 | View Design | COMPLETE | rights, data service | r139 s1 s12 |
| T.2 | Create Design | COMPLETE | rights, data service | r139 s1 |
| T.3 | Edit Design | COMPLETE | rights, data service | r139 s2 |
| T.4 | Delete Design | COMPLETE | rights, data service | r139 s5 |
| T.5 | Change Default Design | COMPLETE | rights, data service | r139 s6 |
| T.6 | Change Company Logo | COMPLETE | rights, data service | r139 s10 |
| T.7 | Change Bank Details | COMPLETE | rights, data service | r139 s10 |
| T.8 | Change Payment QR | COMPLETE | rights, data service | r139 s10 |
| T.9 | Change Signature | COMPLETE | rights, data service | r139 s10 |
| T.10 | Change Terms & Conditions | COMPLETE | rights, data service | r139 s10 |
| T.11 | Print | COMPLETE | rights, data service | r139 s12 |
| T.12 | Reprint | COMPLETE | rights, data service | r139 s11 |
| T.13 | Export PDF | COMPLETE | rights, data service | r139 s12 |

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

## Y: भविष्य के सम्पूर्ण परीक्षण की तैयारी

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| Y.1 | चरण 1 और 2 की सभी सुविधाओं की सूची। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.2 | इस चरण में बदली गई फाइलें। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.3 | नए मॉड्यूल की निर्भरता। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.4 | प्रभावित पुराने मॉड्यूल। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.5 | आवश्यक Regression Tests। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.6 | अधूरे कार्य। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.7 | वास्तविक उपकरण परीक्षण की आवश्यकताएँ। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.8 | पहले से दर्ज गंभीर समस्याएँ। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.9 | चरण 2.2.9 की बाकी कमियाँ। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.10 | पाँच लाख बिल पर प्रदर्शन संबंधी पुरानी समस्या। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |
| Y.11 | डिजिटल हस्ताक्षर और इंस्टॉलर संबंधी लंबित काम। | COMPLETE | papers | PHASE_02_2_11_PREPARATION.md |

## Z: FINAL DOCUMENTATION & HANDOVER

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| Z.1 | PHASE_02_2_10_MASTER_CHECKLIST.md | COMPLETE | papers | this folder |
| Z.2 | BUSINESS_CATEGORY_LIBRARY.md | COMPLETE | papers | this folder |
| Z.3 | BUSINESS_CONFIGURATION_REPORT.md | COMPLETE | papers | this folder |
| Z.4 | MULTIPLE_BUSINESS_REPORT.md | COMPLETE | papers | this folder |
| Z.5 | COMPANY_LIVE_PREVIEW_REPORT.md | COMPLETE | papers | this folder |
| Z.6 | BILL_DESIGNER_ARCHITECTURE.md | COMPLETE | papers | this folder |
| Z.7 | BILL_DESIGNER_USER_GUIDE_HI.md | COMPLETE | papers | this folder |
| Z.8 | TEMPLATE_LIBRARY_REPORT.md | COMPLETE | papers | this folder |
| Z.9 | TEMPLATE_PREVIEW_GALLERY.md | COMPLETE | papers | this folder |
| Z.10 | SUPPORTED_DOCUMENTS.md | COMPLETE | papers | this folder |
| Z.11 | CUSTOM_FIELDS_REPORT.md | COMPLETE | papers | this folder |
| Z.12 | DYNAMIC_MESSAGE_REPORT.md | COMPLETE | papers | this folder |
| Z.13 | PAPER_AND_PRINTER_REPORT.md | COMPLETE | papers | this folder |
| Z.14 | PDF_RENDERING_REPORT.md | COMPLETE | papers | this folder |
| Z.15 | DESIGN_HISTORY_REPORT.md | COMPLETE | papers | this folder |
| Z.16 | ORIGINAL_INVOICE_PROTECTION.md | COMPLETE | papers | this folder |
| Z.17 | DEMO_DESIGNER_SECURITY_REPORT.md | COMPLETE | papers | this folder |
| Z.18 | MULTIUSER_PERMISSION_REPORT.md | COMPLETE | papers | this folder |
| Z.19 | GST_DOCUMENT_VALIDATION.md | COMPLETE | papers | this folder |
| Z.20 | PERFORMANCE_REPORT.md | COMPLETE | papers | this folder |
| Z.21 | BROWSER_TEST_REPORT.md | COMPLETE | papers | this folder |
| Z.22 | REGRESSION_TEST_REPORT.md | COMPLETE | papers | this folder |
| Z.23 | DEPENDENCY_MAP.md | COMPLETE | papers | this folder |
| Z.24 | PENDING_ISSUES.md | COMPLETE | papers | this folder |
| Z.25 | OWNER_DECISIONS_REQUIRED.md | COMPLETE | papers | this folder |
| Z.26 | PHASE_02_2_11_PREPARATION.md | COMPLETE | papers | this folder |
| Z.27 | FINAL_REVIEW_HANDOVER.md | COMPLETE | papers | this folder |

## ZZ: Final orders

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| ZZ.1 | सबसे पहले पूरी कार्य सूची बनाओ। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.2 | उसके बाद वास्तविक कोड और कार्यान्वयन शुरू करो। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.3 | केवल योजना या दस्तावेज बनाकर मत रुकना। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.4 | दिखावटी बटन, Placeholder और नकली फीचर बनाकर काम पूरा घोषित नहीं करना है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.5 | सभी स्वतंत्र रूप से पूरे किए जा सकने वाले काम पूरे करो। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.6 | छोटी-छोटी बातों पर बार-बार अनुमति नहीं माँगनी है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.7 | अनिवार्य बाहरी निर्णयों को लंबित लिखकर बाकी काम जारी रखना है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.8 | किसी वास्तविक ग्राहक का डेटा उपयोग नहीं करना है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.9 | कोई अनिवार्य अतिरिक्त भुगतान वाली सेवा नहीं जोड़नी है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.10 | सभी ग्राहकों के लिए डिजाइनर की सुविधाएँ बिना अतिरिक्त शुल्क उपलब्ध रहें। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.11 | सभी पुराने स्वीकृत काम सुरक्षित रखने हैं। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.12 | नई ब्रांच में सभी सुरक्षित बदलाव Commit और Push करो। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.13 | स्वतंत्र समीक्षा के लिए नया Draft PR बनाओ। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.14 | अंतिम Branch Name, Commit ID, PR Link और परीक्षण प्रमाण उपलब्ध कराओ। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.15 | मुख्य ब्रांच में मर्ज नहीं करना है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.16 | लाइव डिप्लॉयमेंट नहीं करना है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.17 | संस्करण 1.1.11 ही रखना है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |
| ZZ.18 | चरण 2.2.11 स्वयं शुरू नहीं करना है। | COMPLETE | whole branch | FINAL_REVIEW_HANDOVER.md |

## REAL: What needs real equipment

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| REAL.1 | Printing on a real A4 printer (no printer was used) | NOT TESTED | - | - |
| REAL.2 | Printing on real 58 mm, 80 mm and 4 inch printers (no printer was used) | NOT TESTED | - | - |
| REAL.3 | Printing on a real dot matrix printer (no printer was used) | NOT TESTED | - | - |
| REAL.4 | Labels on a real label sheet (no printer was used) | NOT TESTED | - | - |
| REAL.5 | Design with real computers in one shop network (all computers were programs on one computer) | NOT TESTED | - | - |
