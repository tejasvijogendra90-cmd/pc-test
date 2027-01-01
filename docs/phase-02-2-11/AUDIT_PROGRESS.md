# Phase 2.2.11: progress of the whole check

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live. All data is invented.

Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`.

## Done
- PDF with words (r147)
- DEMO data erased at uninstall (r125 b)
- Quicker reports for big books (r144 seeds 2 and 3 passed on it)
- Every control of every screen: test made (r146); frame, new and cust passed
- Base 0b81c53 checked: all earlier phases are in it; work tree clean
- Requirement matrix built from the briefs and the status papers
- Code read as a syntax tree: tools/code-audit.js
- Independent ledger with random work: lekha-tests/r144.js
- Errors put in on purpose: lekha-tests/r145.js; the faults proved on the base and put right

## Left
- r148 c2: after a backup is brought back one entry is called tampered: find why and put it right, then run r148 again
- After lekha27 run the tests of approval (the record now keeps the entry and adds one), and r147 a once more
- Base run was stopped by the owner at 129 results: 124 PASS, 5 FAIL (r57 1, r74 3/4, r16, r20, r21): look whether app or test is wrong; the rest of the list was not run
- r146 was stopped after part 8 of 16: part 8 says the button "list" of the journal screen does nothing: look at it; run parts 9 to 16 and part 1 again
- Five lakh: measure trial balance, save, backup, restore again with nothing else running
- Base run of the older tests
- Every control of the screens
- Keyboard check and shortcut guide
- GST, stock and reports with independent figures
- Backup, restore, DEMO removal, plans, several computers
- Text in the PDF that can be selected and searched
- Record of work on one computer that shows tampering
- Storage of pictures of old complaints
- Speed with five lakh bills
- Full run on the frozen version
- Baseline files, 46 reports, final report

## Found
| No. | Class | Area | What | State |
|---|---|---|---|---|
| AUD-001 | P1 | Saving | With the disk full, a sale, a purchase, a receipt and a counter sale were called saved though nothing was written | FIXED |
| AUD-002 | P1 | Saving | A save stopped in the middle left the stock changed without a bill, or a bill without its payment | FIXED |
| AUD-003 | P2 | Bill design | If the record of the design could not be made, the bill was saved without it and nobody was told | FIXED |
| AUD-004 | P2 | Bill design | A copy of the company details that failed once was never tried again | FIXED |
| AUD-005 | P3 | Bill design | A bill from before the first copy of the company details showed later details without saying so | FIXED |
| AUD-006 | P2 | Saving | After the small store was full the app could compare with an older book of the large store | FIXED |
| AUD-009 | P2 | PDF | A PDF held only pictures of the pages: nothing could be searched or copied | FIXED, LAST CHECK TO RUN AGAIN |
| AUD-010 | P2 | DEMO | Practice data stayed after the program was taken off unless it was asked for | FIXED IN THE PAGE |
| AUD-011 | P2 | Record of work | A change made in the record of work on one computer did not show | IN WORK |
| AUD-012 | P4 | Install button | A refused request of the browser was an unhandled error | FIXED |
| AUD-007 | P2 | Performance | Trial balance did not finish with five lakh bills and 20,000 customers in the time of the measurement (15 minutes) | FIXED, MEASUREMENT LEFT |
| AUD-008 | P3 | Receipt | The older receipt form used a date that does not exist (the form is no longer reached from the menu) | FIXED |
