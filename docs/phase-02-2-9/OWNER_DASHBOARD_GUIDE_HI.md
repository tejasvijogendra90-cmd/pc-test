# मालिक का पन्ना: कहाँ क्या है

A product by REJOTEJ SOFTWARE. वर्शन 1.1.11 ही है। यह काम LIVE नहीं है और `main` में नहीं है।

यह पन्ना सिर्फ़ मालिक और उसके बनाए लोगों के लिए है। खोलने के लिए नाम, पासवर्ड और फ़ोन का 6 अंकों का कोड चाहिए। ग्राहक इसे नहीं खोल सकता।

| पन्ना | क्या मिलता है |
|---|---|
| 📊 सारांश | आज का सार, ग्राहक, पैसा, शिकायतें, ख़त्म होने वाले प्लान और server की बची जगह। डिब्बे पर दबाने से उसकी सूची खुलती है। |
| 🔎 खोज (सारांश में) | एक ही डिब्बे में ग्राहक नंबर, कंपनी, मोबाइल, ईमेल, लाइसेंस, भुगतान या शिकायत का नंबर। |
| 👥 ग्राहक | एक ग्राहक का प्लान, भुगतान, कंप्यूटर और शिकायतें एक जगह। |
| 🎓 सत्यापन | CA और अकाउंटेंट के आवेदन: नए, प्रतीक्षा में, मंज़ूर, नामंज़ूर, और काग़ज़ चाहिए, दोहरे, इतिहास। |
| 💳 भुगतान | सफल और अटके भुगतान। |
| 📈 रिपोर्ट | महीने और प्लान के हिसाब से पैसा। |
| 🎉 ऑफर | ऑफर और कूपन। चालू करने से पहले असर दिखता है। |
| 🛟 सहायता | शिकायतें, सुझाव, तैयार जवाब, याद दिलाना, गड़बड़ के नंबर। |
| ✉️ भेजे गए ईमेल | कौन सा ईमेल बना। असली भेजना बंद है। |
| 🏷️ प्लान और सेटिंग | दाम, दाम रुकने का समय, सबसे कम दाम, काग़ज़ रखने के दिन। |
| 🧾 कामों का रिकॉर्ड | panel में किसने क्या किया। |

## रोज़ का क्रम
1. `सारांश` में "आज का सार" पढ़ें।
2. गंभीर शिकायतें (P1, P2) पहले खोलें।
3. अटके भुगतान देखें।
4. `याद दिलाना` में देखें कि किसका जवाब बाकी है। वहाँ से कुछ अपने-आप नहीं जाता।
5. सत्यापन के आवेदन देखें।

## याद रखें
- बिना इंटरनेट DEMO चलाने वालों की गिनती पन्ना नहीं जानता, इसलिए दिखाता भी नहीं।
- ग्राहक ने आख़िरी बैकअप कब लिया, यह भी server को पता नहीं होता।
- `🔒 अंदर का नोट` ग्राहक को नहीं दिखता, `📨 जवाब` दिखता है।

## L: The owner's panel

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| L01 | Closed to customers | COMPLETE | commercial-service/admin.js | r130 l7, r104 |
| L02 | All figures of the first page | COMPLETE | commercial-service/desk.js | r130 l1 l2 d1 |
| L03 | Space on the server | COMPLETE | commercial-service/desk.js | r130 d1 |
| L04 | People who only try the practice mode without internet are not guessed | COMPLETE | commercial-service/desk.js | r130 l1 |
| L05 | One search by seven kinds of number and name | COMPLETE | commercial-service/desk.js | r130 l5 d2 |
| L06 | Everything about a customer in one place | COMPLETE | commercial-service/panel.js | r130 l5, r104 |
| L07 | Verification centre with its eight parts | COMPLETE | commercial-service/panel.js, pro.js | r130 d6, r103 |
| L08 | Papers only for those with the right | COMPLETE | commercial-service/pro.js | r103 b4 to b10 |
| L09 | Summary of the day | COMPLETE | commercial-service/desk.js | r130 l3 |
| L10 | No email is sent outside | COMPLETE | commercial-service/desk.js | r130 m3 |
