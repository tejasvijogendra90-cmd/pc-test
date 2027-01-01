# Every requirement of phases 1 to 2.2.10

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

One row for each distinct requirement: **2538** (50 more rows repeat one of them and are not counted). The rows with file, test and proof stand in `REQUIREMENT_TRACEABILITY_MATRIX.csv` and `.json`.

| State | Before this phase | Now |
|---|---|---|
| COMPLETE | 2476 | 2486 |
| PARTIAL | 40 | 31 |
| FAILED | 0 | 0 |
| BLOCKED | 3 | 3 |
| NOT TESTED | 9 | 8 |
| FUTURE PHASE | 10 | 10 |
| REFERENCE NOT AVAILABLE | 0 | 0 |

## By phase

| Phase | Requirements | COMPLETE now | Others now |
|---|---|---|---|
| 1 | 90 | 89 | 1 |
| 1.1 | 9 | 8 | 1 |
| 1.2 | 2 | 2 | 0 |
| 2 | 20 | 20 | 0 |
| 2.1 | 28 | 27 | 1 |
| 2.2 | 298 | 295 | 3 |
| 2.2.1-5 | 425 | 418 | 7 |
| 2.2.6-7 | 435 | 423 | 12 |
| 2.2.8 | 251 | 243 | 8 |
| 2.2.9 | 197 | 188 | 9 |
| 2.2.10 | 783 | 773 | 10 |

## Everything that is not complete

| No. | Requirement | Now | What is left |
|---|---|---|---|
| P01-SC58 | Keyboard work of the screen: Other forms (cheques, monthly bills, other currency, stock adjustment, interest, approval) | PARTIAL | r60 saves the first four; interest and approval only r57 |
| P01.1-HW | Other Windows, keyboards, screens and computers | NOT TESTED |  |
| P02.1-G | real browsers | PARTIAL | PHASE_02_1_BROWSER_TESTS.md; browser test tool itself is not on this computer |
| P2.2-093 | GST संबंधित बदलावों के लिए वर्तमान आधिकारिक सरकारी नियमों की पुष्टि करना। | PARTIAL | The official text was not reachable in full; reports about the notifications were read. The app therefore keeps no list |
| P2.2-105 | Local Network आधारित Multi-Computer व्यवस्था के लिए वास्तविक और परीक्षण योग्य संरचना बनाना। | PARTIAL | Service and client are made and work over HTTP between separate browser programs. It listens on this computer only: opening it to the shop network needs a change of the firewall, which was not allowed |
| P2.2-240 | अंतिम Mode विभाजन बाद के चरण में करना। भाग 12 — पुरानी महत्वपूर्ण सुविधाओं की सुरक्षा | FUTURE PHASE | The split itself |
| P2.2.1-5-180 | वास्तविक व्यावसायिक उपयोग से पहले CA द्वारा प्रारूप और लागू UDIN नियमों की पुष्टि आवश्यक दर्शाना। | BLOCKED | A CA has to confirm the wording of the letter and the UDIN rule before real use |
| P2.2.1-5-247 | Black and White Print में जाँच करना। | PARTIAL | Seen as PDF pages in colour and by grey value. Not yet printed on real paper |
| P2.2.1-5-248 | Colour Print में जाँच करना। | PARTIAL | Seen as PDF pages in colour and by grey value. Not yet printed on real paper |
| P2.2.1-5-277 | मोबाइल और ईमेल की सत्यापित पहचान। | PARTIAL | The email is proved by a code. The mobile number is confirmed by a person in the panel; a code by phone message would need a paid service and the owner decided against it |
| P2.2.1-5-351 | मौजूदा Data Service को वास्तविक Local Network उपयोग के लिए तैयार करना। | PARTIAL | The network door is built and tested on one computer at a second address. Two real computers were not available |
| P2.2.1-5-354 | इंटरनेट के बिना दुकान के अधिकृत स्थानीय Network पर कार्य करने की तैयारी। | PARTIAL | No internet is needed for the shared work. Not proved in a real shop network |
| P2.2.1-5-401 | ₹1 Trial Payment का सुरक्षित Sandbox Test। | PARTIAL | Tested with a practice gateway of our own that behaves like a real one (signature, late, double and false notices). The gateway's own test mode was not used: it needs the owner's test key |
| P2.2.6-7-124 | Email Verification की वास्तविक Integration के लिए सुरक्षित Configuration। | PARTIAL | The sender of mail is a separate part and tested with a practice box. A real mail service is not joined: it needs the owner to choose and give access |
| P2.2.6-7-192 | Black and White Print Sample। | PARTIAL | A4, A5, 58 mm and 80 mm in colour and in grey: DEMO is on every page and readable in grey. These are PDF pages drawn as dots, not real paper |
| P2.2.6-7-193 | Colour Print Sample। | PARTIAL | A4, A5, 58 mm and 80 mm in colour and in grey: DEMO is on every page and readable in grey. These are PDF pages drawn as dots, not real paper |
| P2.2.6-7-194 | Demo Watermark की स्पष्टता। | PARTIAL | A4, A5, 58 mm and 80 mm in colour and in grey: DEMO is on every page and readable in grey. These are PDF pages drawn as dots, not real paper |
| P2.2.6-7-195 | A4, A5, 58mm और 80mm Format की जाँच। | PARTIAL | A4, A5, 58 mm and 80 mm in colour and in grey: DEMO is on every page and readable in grey. These are PDF pages drawn as dots, not real paper |
| P2.2.6-7-196 | प्रत्येक Page पर Demo पहचान। | PARTIAL | A4, A5, 58 mm and 80 mm in colour and in grey: DEMO is on every page and readable in grey. These are PDF pages drawn as dots, not real paper |
| P2.2.6-7-360 | भविष्य में AI आधारित Ticket Summary की तैयारी। | FUTURE PHASE | Not built. The data of a complaint is kept so that a later summary, suggested answer or help from a distance can be added; nobody is called today |
| P2.2.6-7-361 | भविष्य में AI आधारित उत्तर सुझाव की तैयारी। | FUTURE PHASE | Not built. The data of a complaint is kept so that a later summary, suggested answer or help from a distance can be added; nobody is called today |
| P2.2.6-7-362 | भविष्य में ग्राहक की अनुमति आधारित Remote Assistance की तैयारी। | FUTURE PHASE | Not built. The data of a complaint is kept so that a later summary, suggested answer or help from a distance can be added; nobody is called today |
| P2.2.6-7-365 | भविष्य में Service Partner जोड़ने की तैयारी। | FUTURE PHASE | Service partners are not built |
| P2.2.6-7-367 | मालिक के लिए निजी Training Academy का अलग भविष्य Module। | FUTURE PHASE | A private training academy and its own training data are not built; the demo shop is separate already |
| P2.2.6-7-368 | वास्तविक ग्राहक डेटा से अलग Training Data। | FUTURE PHASE | A private training academy and its own training data are not built; the demo shop is separate already |
| P2.2.8-B14 | GST rate, GSTIN and tax code as confirmed by the owner | BLOCKED | the owner has to give the GSTIN and code and have the rate confirmed; 18% is only a value for trying |
| P2.2.8-H19 | Time after which papers are deleted can be set | PARTIAL | the way is ready; the owner has to give the number of days |
| P2.2.8-I08 | Joining with a code, or a small installed program | PARTIAL | the code is ready; the program "computer-key" is a prototype without an installer |
| P2.2.8-J31 | Demo data removed when the app is uninstalled | PARTIAL | goes by itself with our own Setup (proved in the page); the finished Setup cannot run here without a signature; practice data in another browser has to be erased with the button |
| P2.2.8-K10 | Putting the page on the website | BLOCKED | after 1.1.11 is live and with the owner's yes |
| P2.2.8-L11 | Lowest selling price | PARTIAL | works; the owner has to give the lowest price of each plan |
| P2.2.8-M21 | A paid assistant or remote control | FUTURE PHASE | not switched on, as ordered |
| P2.2.8-O13 | The same on real screens of other computers and on another make of browser | NOT TESTED | real screens of other computers and another make of browser |
| P2.2.9-B04 | The identity stays after an update | PARTIAL | it stays after a restart; a real update of the installed program is NOT TESTED |
| P2.2.9-B11 | The program as part of one ordinary installation | NOT TESTED | the finished Setup is blocked by the protection of Windows on this computer because it has no signature; it was not worked around |
| P2.2.9-F10 | Business use of the practice mode made fully impossible | PARTIAL | the ordinary ways are closed; a person who changes the program in the own browser can still get around it |
| P2.2.9-G12 | Order ended at the gateway itself after its time | PARTIAL | our own payment page refuses it; ending it at the gateway needs its test access |
| P2.2.9-H05 | Help by video | PARTIAL | the page and its place are ready; new videos for customers were not made in this phase |
| P2.2.9-I03 | Whether a printer is switched on | PARTIAL | a browser does not tell this to an app; the app says so and offers a test page |
| P2.2.9-M04 | Finished videos of all twenty subjects | FUTURE PHASE | only the scripts and one sample exist; a script is not a video |
| P2.2.9-N14 | Work while the app is closed on a single computer | FUTURE PHASE | a page in a browser does not run when it is closed; this needs a program that is always on |
| P2.2.9-Q07 | Load on the real server | NOT TESTED | measured on this computer only; nothing was put on the internet |
| P2.2.10-I.7 | E-Invoice Print | PARTIAL | the design is there and can be drawn; no real IRN or signed QR exists in this phase, so it cannot be issued |
| P2.2.10-M.10 | Dot Matrix: अनुकूल प्रारूप | PARTIAL | the layout is there; no dot matrix printer was tried |
| P2.2.10-M.17 | Print Density के समर्थित विकल्प। | PARTIAL | ink saving and black and white are in the design; the darkness of the printer itself is set in the printer, a browser cannot do it |
| P2.2.10-S.6 | E-Invoice Print। | PARTIAL | no real e-invoice exists in this phase |
| P2.2.10-S.8 | नवीनतम लागू आधिकारिक आवश्यकताओं का सत्यापन करो। | PARTIAL | read from the public rules page on 01-01-2027; an expert has to confirm it: OWNER / EXPERT REVIEW REQUIRED |
| P2.2.10-S.10 | वास्तविक IRN या हस्ताक्षरित QR Code में कोई बदलाव नहीं होना चाहिए। | NOT TESTED | the designer has no way to write an IRN or a signed QR, but none was there to try |
| P2.2.10-U.13 | डेमो की सहायता से वैध व्यावसायिक दस्तावेज बनाने के सामान्य रास्ते बंद। | PARTIAL | the ordinary ways are closed; somebody who changes the program inside the own browser can get around it |
| P2.2.10-REAL.2 | Printing on real 58 mm, 80 mm and 4 inch printers | NOT TESTED | no printer was used |
| P2.2.10-REAL.3 | Printing on a real dot matrix printer | NOT TESTED | no printer was used |
| P2.2.10-REAL.4 | Labels on a real label sheet | NOT TESTED | no printer was used |
