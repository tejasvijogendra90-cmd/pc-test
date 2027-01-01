# GST papers: what the app looks for

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

## OWNER / EXPERT REVIEW REQUIRED
This is not legal advice. A tax adviser has to confirm it before the app is offered for it.

**Read on 01-01-2027:** the invoice rules on the public page of the CBIC (`cbic-gst.gov.in/gst-invoice-rules.html`; the page says it was updated on 21-09-2026, its text is the archived one). Some points come only from secondary pages and are marked *.

| Paper | What the rule asks for | What the app does |
|---|---|---|
| Tax invoice (rule 46) | name, address, GSTIN of the supplier; number (at most 16 signs *) and date; name, address, GSTIN of the recipient; HSN/SAC; description; quantity and unit; total; taxable value; rate; tax; place of supply with state between states; reverse charge; signature | each is looked for when a design is saved. Number, date, name, items and total cannot be removed; for the others the person is told |
| Buyer without GSTIN, taxable value ₹50,000 or more | name, address, state | the fields are there; the person has to fill them |
| Copies for goods (rule 48) | recipient, transporter, supplier | words as in the rule |
| Copies for services (rule 48) | original for recipient, duplicate for supplier | **the app does not tell goods from services; the person chooses the copies** |
| Bill of supply (rule 49) | like the invoice, without tax | own list, own title |
| Credit and debit note (rule 53 *) | also number and date of the original invoice | shown on the paper and looked for |
| Delivery challan (rule 55) | consigner, consignee, goods, place of supply, signature; three copies | own list, words as in the rule |
| E-invoice (rule 48(4)) | IRN and signed QR | **not possible in this phase.** The designer has no way to write or change them |

## Not confirmed
- The wording that a composition dealer has to print.
- From which turnover e-invoices are compulsory today.
- Whether a change of 2025 or 2026 touches these rules. None was found; that is no proof.
- Medicine, jewellery, food, fertiliser and other regulated trades have rules of their own. The places for licence, batch, hallmark and so on are there, **but no design is called certified.**

Tax numbers are never made up. Sums come from the app's own GST part. For purchases the supplier's own bill stays the original.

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
