# What is set for each business

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

**By itself:** only the design of the bill, its paper and its columns.
**Only suggested, each with its own yes:** own fields and screens of the app that fit the business.
**Never touched:** accounts, GST rates, the counting of stock. An empty field stays empty; nothing is made up.

| Business | Fields with each item | Fields on the bill |
|---|---|---|
| Grocery Store | Net weight | Delivery date |
| Provision Store | Net weight | Delivery date |
| Supermarket | Brand | Counter no., Member no. |
| Medical Store | Packing, Manufacturer, Schedule | Patient reference, Doctor, Doctor reg. no. |
| Pharma Wholesale | Packing, Manufacturer, PTR, PTS | LR number, Cases |
| Jewellery Store | Purity, Carat, HUID, Gross weight, Net weight, Stone weight, Stone charges, Making charges, Wastage, Hallmark | Old gold details, Old gold weight |
| Mobile Shop | Model, IMEI 1, IMEI 2, Colour, Storage, Warranty, Accessories | Finance, Exchange |
| Mobile Accessories | Brand, Model, Warranty, Colour | - |
| Mobile Repairing | Model, Serial number, Warranty | Job no., Complaint, Condition received, Service date, Return date |
| Electronics Store | Brand, Model, Serial number, Warranty | Installation, Service information, Finance |
| Electrical Store | Brand, Watt, Warranty | Site |
| Computer Shop | Brand, Model, Serial number, Configuration, Warranty | Service information |
| Computer Service | Serial number, Warranty | Job no., Complaint, Service date, Next service, Engineer |
| Garment Store | Design number, Article number, Fabric, Metre, Brand | Delivery date |
| Readymade Garments | Design number, Article number, Brand | Exchange till |
| Saree Shop | Design number, Fabric, Colour, Work | - |
| Footwear Shop | Article number, Brand, Colour, Warranty | Exchange till |
| Cosmetics Shop | Brand, Shade | Member no. |
| Gift Shop | Brand | Occasion, Message |
| Stationery Shop | Brand | School / class |
| Book Store | ISBN, Author, Publisher | School / class |
| Toy Shop | Brand, Age | - |
| Hardware Store | Brand, Size / spec | Site |
| Auto Parts | Part number, Brand, Fits | Vehicle no. |
| Vehicle Service Centre | Part number, Labour | Vehicle no., Vehicle model, Meter reading, Job no., Complaint, Service date, Next service, Mechanic |
| Tyre & Battery | Brand, Serial number, Size / spec, Warranty | Vehicle no., Meter reading |
| Machinery | Model, Serial number, HP / kW, Warranty | Installation, Service information |
| Sanitary Store | Brand, Size / spec, Colour | Site |
| Utensils Shop | Net weight, Metal, Brand | - |
| Plastic Goods | Brand, Size / spec | - |
| Furniture Store | Dimensions, Wood, Polish, Warranty | Delivery date, Site |
| Plywood Store | Brand, Dimensions, Thickness, Sq. ft., Grade | Site |
| Tiles & Marble | Brand, Dimensions, Boxes, Sq. ft., Shade | Site, Total weight |
| Paint Shop | Brand, Shade, Packing | Site |
| Cement & Steel | Brand, Bags, Total weight, Grade, Dia (mm) | Vehicle no., Weigh slip no., Site |
| Building Material | Trips, Total weight, Volume | Vehicle no., Site, Weigh slip no. |
| Agriculture Store | Packing, Manufacturer, Lot number, Composition | Crop, Land area |
| Farm Equipment | Model, Serial number, HP / kW, Warranty | Installation, Service information, Subsidy ref. |
| Grain Merchant | Bags, Gross weight, Empty bag weight, Net weight, Moisture %, Deduction | Vehicle no., Weigh slip no., Farmer, Mandi |
| Fruits & Vegetables | Net weight, Crates, Grade | Vehicle no. |
| Dairy | Fat, SNF, Shift | Route no. |
| Sweet Shop | Net weight, Best before | Delivery date, Occasion |
| Bakery | Net weight, Flavour, Best before | Delivery date, Delivery time, Occasion, Message |
| Restaurant | Instruction | Table no., Token no., Order no., Persons, Waiter |
| Hotel & Lodging | Room no., Nights | Room no., Check-in, Check-out, Persons, ID reference |
| Cafe | Instruction | Token no., Table no., Order no. |
| Transport | From, To, Packages, Weight, LR number | Vehicle no., Driver, E-way bill no., Consignor, Consignee, Advance |
| Courier | AWB number, To, Weight, Mode | Consignor, Consignee |
| Printing Press | Size / spec, GSM, Colours | Job no., Delivery date, Proof passed |
| Photography | Package | Event, Event date, Venue, Delivery date, Advance |
| Salon | Done by | Appointment, Member no. |
| Tailoring | Measurement, Fabric, Design number | Delivery date, Trial date, Job no. |
| Packaging | Dimensions, GSM, Ply | PO no., Delivery date |
| Manufacturing | Grade, Drawing no., Lot number | PO no., PO date, Vehicle no., E-way bill no. |
| General Wholesale | Cases, Packing | Vehicle no., LR number |
| General Retail | Brand | - |
| Distribution Agency | Cases, Packing | Vehicle no., Route, Beat |
| Service Business | Details of work, Period | Project, Service date, PO no. |
| Online Seller | SKU | Order no., Order date, Sales channel, AWB number |
| Other Business | - | - |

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
