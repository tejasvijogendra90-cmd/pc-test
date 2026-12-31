# Accountants and chartered accountants

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `db57970`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

The answer of the server to an ordinary customer holds no professional price, percentage or plan (r121 h1). The price comes only after approval by the owner, and only the own one.

Papers lie locked in the data folder of the service, outside the program folder. The number of days after which they are deleted is for the owner to set. The words of the letter and the UDIN rule have to be confirmed by a CA.

## H: Accountants and chartered accountants

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| H01 | Their prices are not on the ordinary price page | COMPLETE | index.html, commercial-service/service.js | r123 a1, r121 h1 |
| H02 | Small line "For Accountants & Chartered Accountants" below the plans | COMPLETE | index.html | r123 a2 |
| H03 | It opens the application | COMPLETE | index.html | r124 s5 |
| H04 | CA: name, mobile, email, membership number, papers | COMPLETE | index.html, commercial-service/pro.js | r103 a2 a3 b2 b3 |
| H05 | CA: state of the application and check by the owner | COMPLETE | commercial-service/pro.js | r103 a4 a6 a7 |
| H06 | Accountant: own details, name and number of the CA | COMPLETE | commercial-service/pro.js | r103 b1 b2 |
| H07 | Accountant: letter to print, signed and stamped paper sent back, check by the owner | COMPLETE | commercial-service/pro.js | r106 h1 to h3, r103 d1 d2 |
| H08 | Form of the letter in Hindi and English | COMPLETE | docs/ACCOUNTANT_CERTIFICATE_HI.pdf, _EN.pdf | r103 c1 c2 |
| H09 | Words of the letter and the UDIN rule confirmed by an expert (a CA has to confirm them) | BLOCKED | docs | none |
| H10 | Applying alone gives no lower price | COMPLETE | commercial-service/pro.js | r103 a1 a4, r121 h4 |
| H11 | The price shows after approval | COMPLETE | commercial-service/service.js | r121 h4 |
| H12 | An accountant sees only the own price, a CA only the own | COMPLETE | commercial-service/service.js | r110 p6, r121 h4 |
| H13 | The plan stands in Settings after buying | COMPLETE | index.html | r106 h3 |
| H14 | An ordinary paying customer sees no application in Settings; the way is the support | COMPLETE | index.html, commercial-service/pro.js | r106 h0, r121 h2 h3 |
| H15 | The rule holds on the server, not only on the screen | COMPLETE | commercial-service/service.js | r121 h1 h2, r110 p4 |
| H16 | Papers are not public | COMPLETE | commercial-service/pro.js | r103 b9 |
| H17 | Locked store and limited access | COMPLETE | commercial-service/pro.js | r103 b7 b8 b10 |
| H18 | No personal detail is asked that is not needed | COMPLETE | commercial-service/pro.js | read through |
| H19 | Time after which papers are deleted can be set (the way is ready; the owner has to give the number of days) | PARTIAL | commercial-service/pro.js | r103 g1 |
| H20 | No real paper or customer data in the repository | COMPLETE | all | git, read through |
