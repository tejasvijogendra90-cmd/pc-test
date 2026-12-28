# Phase 01: screens

Version 1.1.11, real key presses in an automated browser, invented data.

- **PASS**: the usual job of the screen was done and checked by keys alone.
- **PARTIAL**: it opens, every control is reached and stays in sight, Esc goes back; the last step was not done by keys.

Besides this, `r57` walked over every option of the menu that has its own screen, and every list: each control must be reached by the arrows, and be in sight.

| # | Screen | Status | Checked by / what is open |
|---|---|---|---|
| 1 | Login | PASS | r51: staff name and PIN. The online account login was not tried (the live server was not to be touched) |
| 2 | Company selection and new company | PASS | r59 |
| 3 | Dashboard, Home | PASS | r51 |
| 4 | Main menu | PASS | r51 |
| 5 | Sales | PASS | r52, r56 |
| 6 | Purchase | PASS | r52 |
| 7 | Sales return | PASS | r53, as credit note |
| 8 | Purchase return | PASS | r53, as debit note |
| 9 | Receipt | PASS | r53 |
| 10 | Payment | PASS | r53 |
| 11 | Contra | PASS | r53 |
| 12 | Journal | PASS | r53 |
| 13 | Debit note | PASS | r53 |
| 14 | Credit note | PASS | r53 |
| 15 | Customer master | PASS | r52 |
| 16 | Supplier master | PASS | r52: made from the purchase bill |
| 17 | Item master | PASS | r52, r58 |
| 18 | Ledger master | PASS | r60: account made and found in the book |
| 19 | Groups | PASS | r60 |
| 20 | Stock register | PASS | r54, r57 |
| 21 | Godown | PASS | r58 |
| 22 | Stock transfer | PASS | r60 |
| 23 | Physical stock | PASS | r60 |
| 24 | Purchase order | PASS | r59 |
| 25 | Sales order | PASS | r59 |
| 26 | Delivery challan | PASS | r59 |
| 27 | Manufacturing | PASS | r60 |
| 28 | BOM | PASS | r60 |
| 29 | Cost centre | PASS | r60 |
| 30 | Budget | PASS | r60: with the cost centre |
| 31 | Cash book | PASS | r60 |
| 32 | Bank book | PASS | r55 |
| 33 | Day book | PASS | r54, r56 |
| 34 | Ledger report | PASS | r54 |
| 35 | Trial balance | PASS | r54 |
| 36 | Profit and loss | PASS | r54, r57 |
| 37 | Balance sheet | PASS | r54, r57 |
| 38 | Outstanding | PASS | r54, r57 |
| 39 | GST reports | PASS | r54, r57. The hidden portal screens are not part of this version |
| 40 | TDS / TCS | PASS | r60: a TDS entry |
| 41 | Bank reconciliation | PASS | r55 |
| 42 | Employee | PASS | r60 |
| 43 | Attendance | PASS | r60: days present in the salary sheet |
| 44 | Salary | PASS | r60 |
| 45 | PDF import | PASS | r55. The file itself is chosen in the computer's own window |
| 46 | Sheet import | PASS | r59: CSV customers |
| 47 | Counter billing | PASS | r58, r60 |
| 48 | Calculator | PASS | r53 |
| 49 | Backup | PARTIAL | r58: window and all its boxes; the file was not made by keys |
| 50 | Restore | PARTIAL | r58: window; no file was brought back by keys |
| 51 | Print preview | PASS | r55. The printer window belongs to the browser |
| 52 | Settings | PASS | r57, r58, r59 |
| 53 | Financial year | PARTIAL | r58: window; a new year was not started by keys |
| 54 | Users and rights | PARTIAL | r58: form filled up to Save; r56 for the rights |
| 55 | Audit history | PASS | r57 |
| 56 | Search | PASS | r51, r56 |
| 57 | Other reports | PASS | r57 |
| 58 | Other forms (cheques, monthly bills, other currency, stock adjustment, interest, approval) | PARTIAL | r60 saves the first four; interest and approval only r57 |
| 59 | Other windows and questions | PASS | r51, r55, r58 |
| 60 | Other menus and lists | PASS | r51, r57 |

Screens found 60, tested 60, not tried 0: PASS 55, PARTIAL 5, NOT APPLICABLE 0.
