# Messages and words that fill themselves

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

- 16 conditions; festival messages end by themselves.
- The messages of a bill are kept with it. A later change does not reach old bills.
- A word without information is left out with its label, or shows what the person wrote for that case: `{DueDate|-}`.
- **Balance before and after:** `{PreviousBalance}` is the balance before the bill, `{OutstandingBalance}` the balance after it. Both are kept with the bill.

82 words: `{CompanyName}`, `{TradeName}`, `{OwnerName}`, `{CompanyAddress}`, `{CompanyCity}`, `{CompanyState}`, `{CompanyPIN}`, `{CompanyMobile}`, `{CompanyPhone2}`, `{CompanyEmail}`, `{CompanyWebsite}`, `{CompanyGSTIN}`, `{CompanyPAN}`, `{Licences}`, `{BankHolder}`, `{BankName}`, `{BankAccount}`, `{BankIFSC}`, `{UPI}`, `{Terms}`, `{FooterText}`, `{CustomerName}`, `{CustomerAddress}`, `{ShippingAddress}`, `{CustomerMobile}`, `{CustomerGSTIN}`, `{CustomerState}`, `{PlaceOfSupply}`, `{CustomerCode}`, `{CreditDays}`, `{CustomerExtra}`, `{DocTitle}`, `{InvoiceNumber}`, `{InvoiceDate}`, `{InvoiceTime}`, `{VoucherSeries}`, `{PaymentMode}`, `{BillType}`, `{DueDate}`, `{OrderNumber}`, `{ReferenceNumber}`, `{Transport}`, `{VehicleNumber}`, `{LRNumber}`, `{SalesmanName}`, `{CounterNumber}`, `{PreparedBy}`, `{ReverseCharge}`, `{OriginalBill}`, `{Period}`, `{Note}`, `{WarrantyDate}`, `{NextServiceDate}`, `{CopyLabel}`, `{Page}`, `{Pages}`, `{BillAmount}`, `{AmountInWords}`, `{SubTotal}`, `{TotalTax}`, `{CGST}`, `{SGST}`, `{IGST}`, `{TotalDiscount}`, `{ItemDiscount}`, `{BillDiscount}`, `{OtherCharges}`, `{RoundOff}`, `{TotalQty}`, `{TotalItems}`, `{ReceivedAmount}`, `{BillDue}`, `{PreviousBalance}`, `{OutstandingBalance}`, `{TotalSaving}`, `{ItemName}`, `{ItemMRP}`, `{ItemRate}`, `{ItemBarcode}`, `{ItemSize}`, `{ItemColour}`, `{ItemUnit}`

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
