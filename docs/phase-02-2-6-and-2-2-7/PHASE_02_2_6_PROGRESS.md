# चरण 2.2.6: कहाँ तक पहुँचे

A product by REJOTEJ SOFTWARE. वर्शन 1.1.11 ही है। यह काम LIVE नहीं है और `main` में नहीं है।

**पूरे 450 काम: COMPLETE 436, PARTIAL 6, BLOCKED 2, FUTURE PHASE 6।** फ़ैसला: CONDITIONAL PASS। शर्तें PENDING_ISSUES में हैं।

- Branch `feature/pc-pricing-support-phase-02-2-6`, शुरुआत 1f19dc6, code का आख़िरी commit `f08d1b8`।
- **Runs 183: PASS 182, FAIL 1, KNOWN FAIL 0, NOT TESTED 0. Checks passed 4407. Older runs 171: PASS 170. New different checks 356.**

| भाग | स्थिति | जाँच |
|---|---|---|
| A: पुराना काम देखना, अलग branch | पूरा | git |
| B: नई कीमत और GST | पूरा; असली GST बिल के लिए GSTIN चाहिए | r110 |
| C: हर लाइसेंस पर 15 कंप्यूटर | पूरा, नक़ली कंप्यूटरों पर जाँचा | r111 |
| D: सदस्यता और भुगतान की हालत | पूरा; असली gateway और mail नहीं जुड़े | r112 |
| E, F: ऑफर, coupon, छूट | पूरा | r110 r116 |
| G: पुरानी कमियाँ | पूरा; काग़ज़ पर छपाई, असली network और CA की पुष्टि बाकी | r117 r118 |

## पास न होने वाली जाँचें
- r95 d: FAIL

## अगला सटीक काम
मालिक की समीक्षा और PENDING_ISSUES के फ़ैसले। सभी 12 चरण पूरे होने और मालिक की साफ़ हाँ से पहले कुछ LIVE नहीं होगा।
