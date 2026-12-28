# Phase 01: test report

Version 1.1.11 (build 2027-01-09), app code `1e990bf`, compared with `a3bbfcb` (1.1.10). Date: 2026-12-28.

How it was tested: real key-down and key-up events sent to the app in an automated browser on Windows 11, with invented data. The screen was read back and the stored book was checked after each save. A syntax check alone was never counted as a test.

## The 30 tasks

| # | Task | Built | Tested | Where |
|---|---|---|---|---|
| 1 | One central engine | done | PASS | r51 to r60 |
| 2 | Dashboard by arrows | done | PASS | r51 |
| 3 | Menu, groups, option lists | done | PASS | r51 |
| 4 | Enter opens the selection | done | PASS | r51, r54 |
| 5 | Enter: next needed box | done | PASS | r52, r53, r60 |
| 6 | Shift + Enter: box before | done | PASS | r52, r53 |
| 7 | Esc: one step back | done | PASS | r51, r54, r57 |
| 8 | Clear border on the selection | done | PASS | r51, r57 |
| 9 | Purchase without a mouse | done | PASS | r52 |
| 10 | Sale without a mouse | done | PASS | r52, r56 |
| 11 | All vouchers | done | PASS | r53 |
| 12 | Customers and suppliers | done | PASS | r52 |
| 13 | Items, stock, godown | done | PASS | r52, r58, r60 |
| 14 | Reports and registers | done | PASS | r54, r57 |
| 15 | Enter on a report opens the source | done | PASS | r54 |
| 16 | Return keeps report, dates, search, place | done | PASS | r54 |
| 17 | Windows and warnings | done | PASS | r51, r55, r58 |
| 18 | Letters search a list | done | PASS | r51, r52 |
| 19 | Home and End | done | PASS | r51, r54 |
| 20 | Page Up and Page Down | done | PASS | r51, r54 |
| 21 | Bank statement and reconciliation | done | PASS | r55 |
| 22 | PDF import review | done | PASS | r55 |
| 23 | Settings, company, users, other forms | done | PARTIAL | r57 to r60. Not finished by keys: saving a new staff login, making a backup file, bringing one back, starting a new year |
| 24 | Useful keys shown on the screen | done | PASS | r51, r57 |
| 25 | Changing keys, conflicts, defaults | done | PASS | r51 |
| 26 | Unfinished work asks first | done | PASS | r52, r58 |
| 27 | Held Enter never saves twice | done | PASS | r52, r56 |
| 28 | Selection scrolls into sight | done | PASS | r54, r57 |
| 29 | Keyboard and mouse together | done | PASS | r56 |
| 30 | A whole day without a mouse | done | PASS | r56 |

Built 30 of 30. Tested: PASS 29, PARTIAL 1, FAIL 0, NOT TESTED 0.

## The 30 tests

| # | Test | Result | What happened |
|---|---|---|---|
| 1 | Login to Home | PASS | staff name and PIN by keys; the online account login was not tried |
| 2 | New customer | PASS | saved with the first bill |
| 3 | New supplier | PASS | made from the purchase bill |
| 4 | New item | PASS | from the bill and from the item screen |
| 5 | Purchase of 20 items | PASS | stock went up by the bill |
| 6 | Sale of 20 items | PASS | found in the stored book |
| 7 | Quantity and price in a middle line | PASS | the line total was worked out again |
| 8 | Add and remove a line | PASS | |
| 9 | Receipt and payment | PASS | |
| 10 | Contra and journal | PASS | |
| 11 | Report, ledger, voucher and back | PASS | back on the same line at each step |
| 12 | List of 1000 and more | PASS | 1200 bills; one step takes about 10 ms |
| 13 | Held Enter | PASS | exactly one bill |
| 14 | Leaving an unfinished bill | PASS | asks; nothing lost on "stay" |
| 15 | Nothing behind a window | PASS | |
| 16 | Hindi and English search | PASS | |
| 17 | Amounts by the number pad | PASS | |
| 18 | PDF import review | PASS | the file was given by the test, not by the computer's file window |
| 19 | Bank reconciliation | PASS | |
| 20 | Calculator returns to its box | PASS | |
| 21 | Print preview, open and return | PASS | the print command was given once; no paper was printed |
| 22 | Mouse first, keyboard last | PASS | |
| 23 | Keyboard first, mouse last | PASS | |
| 24 | 50 quick bills | PASS | 50 saved, 50 different numbers |
| 25 | Old and new accounts | PASS | 123 values, 0 different |
| 26 | Open and close many times | PASS | 100 times, no new listener |
| 27 | Return in a long list | PASS | |
| 28 | Without internet | PARTIAL | a bill was made and stored without internet in the browser; the installed desktop app was not tried |
| 29 | Staff rights with keys | PASS | nothing forbidden opened; vouchers only to look at |
| 30 | A whole day of business | PASS | books agree at the end |

Total 30: PASS 29, PARTIAL 1, FAIL 0.

## Screen sizes
r57 checked 1280x720, 1366x768, 1600x900, 1920x1080 and 2560x1440, each at 80, 100, 125 and 150 percent: the selection was never hidden.

## Checks in each file
| File | What | Passed | Failed |
|---|---|---:|---:|
| r51 | login, Home, menu, lists, search, windows, own shortcuts | 51 | 0 |
| r52 a, b | new parties and items, purchase and sale of 20 items | 49 | 0 |
| r53 | vouchers, notes, calculator | 33 | 0 |
| r54 a, b | reports to vouchers and back, 1200 bills | 66 | 0 |
| r55 | PDF import, bank, preview | 30 | 0 |
| r56 a, b, c | mouse and keys, 50 bills, staff rights, no internet, a whole day | 38 | 0 |
| r57 0 to 3 | every screen and list, sizes and zoom, guide links | 186 | 0 |
| r58 | item, godown, counter sale, settings, staff, other windows | 29 | 0 |
| r59 | orders, sheet, company | 18 | 0 |
| r60 | smaller entry screens saved by keys | 18 | 0 |
| r50 | accounts, old and new | 123 values, 0 different | 0 |

This is the last run, on the final app code. In the parallel run one part of r57 and one of r56 did not start properly, and r5 began before the page was open; run again they passed, and the test helper now waits for the page.

r51 to r56 and r58 were also run on an imitated slow computer (3 to 5 times slower) before the last small change; all passed, except that r58 at 4 times slower ran past its own time limit. At 3 times slower r58 passed.

## Older tests
The tests made before this phase were run on both versions. New failures: none. These fail in the same way on the old version, because they expect older texts or an older guide:

- `r12`: 2 (Help buttons), `run`: 3 (guide version), `r11`: 2 when run alone (F12 then Esc), `r27`: 2 (an e-mail address in two web pages)
- `r13`, `r43`, `r44`, `r46`, `r47`, `r48` need a server folder or an older guide and were not run here. They cover accounts, keys and payment, which this phase did not touch.

## Found and fixed while testing
- On a slow computer a choice in an open list could be lost when the screen redrew itself.
- On a slow computer Enter on Save could be lost while the button was being redrawn.
- In Settings the pinned Save bar kept the arrows from the Backup and Help lines.
- An unfinished item form was left without a question.
- In orders the item needed the Add button. Enter now adds it.
- The box for a new company did not lead to its own button.
- On the account page Enter went into the small "new group" form and never reached Save account.

## Remaining
- No known keyboard bug.
- Older remarks, not part of this phase: staff without the right to reports still see the Dashboard word in the side bar. The "new group" form is always open on the account page.

## Not available for testing
Windows 10, the installed desktop app, the computer's own file window, a real printer and its window, a real bar code reader (its fast typing was imitated), a real slow computer.

## How to run
Set `BROWSER` to the path of an installed browser, then for example `PORT=9301 node lekha-tests/r52.js a`. r52 takes a or b, r54 a or b, r56 a, b or c, r57 0 to 3. `SLOW=4` imitates a slow computer.
