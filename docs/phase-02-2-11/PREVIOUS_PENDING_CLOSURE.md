# The 24 earlier open problems

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

| No. | Problem | Cause | What was done | Test | State now |
|---|---|---|---|---|---|
| 1 | Joined books when an old backup is brought back | two books were told apart only by their time | each book has an identity and a number of restores (phase 2.2.8); tried again with a full disk | r120, r145 e | COMPLETE |
| 2 | The clock of the computer put back | the newest time decided | the number of restores decides; numbers of records do not depend on the clock | r120 A1 A3 A4 | COMPLETE |
| 3 | Several browsers of one computer | each browser is a world of its own | the small Windows program says which computer it is; without it a code joins them | r125 b1 b4, r121 | COMPLETE in the service; PARTIAL on the computer: the finished Setup was not run |
| 4 | Lasting identity of a computer | a browser has none | key in the key store of Windows | r125 b1 | PARTIAL: read and tried by a stand-in; the finished program NOT TESTED |
| 5 | Real check of the Setup | Windows refuses an unsigned program | not worked around; built in each run, its page tested | r125 b | NOT TESTED |
| 6 | Digital signature | no certificate | all steps and a guide are ready | DIGITAL_SIGNING_GUIDE_HI.md | BLOCKED, after phase 12 by the owner's word |
| 7 | Practice data stays after taking off | it had to be asked for | goes by itself while our uninstaller waits; real books compared before and after | r125 b c6 to c7b | COMPLETE in the page; finished Setup NOT TESTED; other browsers: button |
| 8 | Practice mode used for real business | a browser program can be changed by its user | marks, hidden details, no real names, no backup; now also not in the words of a PDF | r127, r138 d, r147 c | PARTIAL: a hindrance, not a lock |
| 9 | Pictures of old complaints | nothing erased them | they go a set number of days after closing; the complaint stays | r113 w1 | COMPLETE; the number of days is the owner's |
| 10 | Payment test | needs the test access of the gateway | own practice gateway with signature, late, double and false notices | r102, r110 | BLOCKED |
| 11 | Mail test | needs a mail service | own practice mailbox | r112 | BLOCKED |
| 12 | CA certificate | needs a CA | letter, number, check page and states are ready | r103, r107 | BLOCKED |
| 13 | GST settings of our own invoice | needs GSTIN, code and rate | place and checks are ready | r110 g9 | BLOCKED |
| 14 | Real shop network | one computer only | separate programs over the network address of this computer | r108, r109 | NOT TESTED on two computers; SIMULATED passed |
| 15 | Five lakh bills | names looked up in the whole list again and again; each report read the book many times; a save waited for the whole writing | lookups by key, one reading for one report, the next bill at once | vol.js 500000, r144 q | COMPLETE |
| 16 | Old bills in their own design | the bill took the present design | frozen copy with each bill (2.2.10); what is not known is said | r136, r145 a | COMPLETE |
| 17 | Record of the design fails while saving | the error went only to the console | told, kept, made up later only if nothing changed | r145 a c | COMPLETE |
| 18 | Words in a PDF | pages were pictures | words without ink over the picture | r147 | COMPLETE |
| 19 | Real printers | none here | sizes and pages checked in PDF and preview | r135, r138 | NOT TESTED |
| 20 | Record of work on one computer | no seal | sealed in a row, last seal kept apart | r148 | COMPLETE for ordinary tampering |
| 21 | Automations while the app is shut | a page cannot work when it is shut | done at the next start; the server computer does shared ones | r96, r101 c | COMPLETE within this limit |
| 22 | Real training videos | not part of a code phase | scripts and one sample are ready | - | FUTURE PHASE |
| 23 | Signed QR of an e-invoice | no connection to the portal | the layout is ready; nothing can write a false one | r135, r141 t4 | FUTURE PHASE |
| 24 | All other partial and blocked points | - | each stands with its state | REQUIREMENT_TRACEABILITY_MATRIX.csv | see PENDING_ISSUES.md |
