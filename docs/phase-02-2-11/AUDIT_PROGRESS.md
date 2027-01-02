# Phase 2.2.11: progress of the whole check

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live. All data is invented.

Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`.

## Done
- All 309 runs passed on one and the same app; 46 reports written
- Ten invented shops from opening to restore: every figure right (r150)
- GST report against an independent sum (r144 g1 to g3)
- Sealed record of work (r148)
- Base run of all older tests finished; 7 failing ones read one by one: 5 had to follow phase 2.2.10, 1 was a real fault, 1 needs more time than it gets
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
- Nothing of this phase is left that can be done on this computer. What needs a real printer, a second computer, a certificate, a CA or test access stands in PENDING_ISSUES.md and OWNER_DECISIONS_REQUIRED.md
- AUD-014 (harmless): a short sign on the list of the journal page when its list button is pressed
- Phase 3 begins only after the owner has looked at this phase and given the brief

## Found
| No. | Class | Area | What | State |
|---|---|---|---|---|
| AUD-001 | P0 | Saving | With the disk full, a sale, a purchase, a receipt and a counter sale were called saved though nothing was written | FIXED |
| AUD-002 | P1 | Saving | A save stopped in the middle left the stock changed without a bill, or a bill without its payment | FIXED |
| AUD-003 | P2 | Bill design | If the record of the design could not be made, the bill was saved without it and nobody was told | FIXED |
| AUD-004 | P2 | Bill design | A copy of the company details that failed once was never tried again | FIXED |
| AUD-005 | P3 | Bill design | A bill from before the first copy of the company details showed later details without saying so | FIXED |
| AUD-006 | P2 | Saving | After the small store was full the app could compare with an older book of the large store | FIXED |
| AUD-009 | P2 | PDF | A PDF held only pictures of the pages: nothing could be searched or copied | FIXED |
| AUD-010 | P2 | DEMO | Practice data stayed after the program was taken off unless it was asked for | FIXED IN THE PAGE |
| AUD-011 | P2 | Record of work | A change made in the record of work on one computer did not show | FIXED |
| AUD-012 | P4 | Install button | A refused request of the browser was an unhandled error | FIXED |
| AUD-013 | P3 | Stock | A service given back by the customer showed a stock of its own | FIXED |
| AUD-014 | P4 | Journal | The list button of the journal page moves nothing when the list is in sight already | OPEN, harmless |
| AUD-015 | P3 | Keyboard | In the designer the rows of the sample bills counted as rows to walk on, though the arrows never reach them | FIXED |
| AUD-016 | P3 | Tests | Test browsers could reach the internet and the live server | FIXED |
| AUD-017 | P3 | Backup | When the drive was pulled out while a backup was written, the message was an English word of the browser | FIXED |
| AUD-018 | P3 | Screens | The button "Open" of the daily tasks was cut in a very small window (1024 x 768 at 175 per cent, English) | FIXED |
| AUD-019 | P4 | Complaints | Pictures of closed complaints stayed for ever | FIXED |
| AUD-020 | P4 | Foreign currency | "Save" in the window for the currency of a bill said nothing when no bill was chosen | FIXED |
| AUD-021 | P4 | Purchase | "Preview" of a purchase without goods said nothing | FIXED |
| AUD-022 | P4 | Financial year | The button of the running year said nothing when that year was open already | FIXED |
| AUD-007 | P2 | Performance | Trial balance did not finish with five lakh bills and 20,000 customers in the time of the measurement (15 minutes) | FIXED |
| AUD-008 | P3 | Receipt | The older receipt form used a date that does not exist (the form is no longer reached from the menu) | FIXED |
