# Phase 01.1: test report

Version 1.1.11 (build 2027-01-09, not changed), app code `16f7b7c`. Date: 2026-12-28. All data is invented.

**The 50 tests: 50 PASS.** What could not be tried on this computer is not hidden in that number: it is named beside the test and in PHASE_01_1_PENDING_TESTS.md.

## Real and imitated
| What | How it was done |
|---|---|
| Keys | real key-down and key-up events of the browser, sent by a program; no hand on a keyboard |
| Browsers | two installed browsers, Windows 11 |
| Installed desktop app | **real**: installed into a new test profile, opened in its own window, taken off again |
| No internet | **real for the app**: the server was shut and the whole browser closed and opened again. The network of the computer itself stayed on |
| Backup | **real file** written to the disk and read back; the window of Windows for choosing a place was answered by the test |
| Storage full, refused, read only, broken | imitated in the browser |
| Scanner | imitated by very fast keys |
| Slow computer | imitated, processor slowed 3 times |
| Printer | the page for printing was really made as a PDF; no paper |

## Before and after the three critical fixes
The same test files, first on the code of phase 01 (`1e990bf`), then on this one.

| File | Before | After |
|---|---|---|
| r61: windows | keys worked behind the window, in the calculator and past an open list; the run did not reach its end | 33 of 33 |
| r62 a: storage | 23 of 40 | 40 of 40 |
| r62 b: reserved keys, layouts | not run on the old code | 17 of 17 |

## The 50 tests
| # | Test | Result | Where, and limits |
|---|---|---|---|
| 1 | Login to Home | PASS | r51, r63; the online account login was not tried |
| 2 to 4 | New customer, supplier, item | PASS | r52 |
| 5, 6 | Purchase and sale of 20 items | PASS | r52 |
| 7, 8 | Middle line, adding and removing a line | PASS | r52 |
| 9, 10 | Receipt, payment, contra, journal | PASS | r53 |
| 11, 12 | Report to voucher and back; 1200 bills | PASS | r54 |
| 13, 14 | Held Enter; unfinished bill | PASS | r52, r56, r58 |
| 15 | Nothing behind a window | PASS | r51, r61 |
| 16, 17 | Hindi and English search; number pad | PASS | r51 to r54 |
| 18, 19 | PDF import; bank | PASS | r55; the file was given by the test |
| 20 | Calculator returns to its box | PASS | r53, r61 |
| 21 | Print preview | PASS | r55, r66; no paper |
| 22, 23 | Mouse and keys in turn | PASS | r56 |
| 24 | 50 quick bills | PASS | r56 |
| 25 | Old and new accounts | PASS | r50: 123 values, 0 different |
| 26, 27 | Open and close many times; long list | PASS | r51, r54, r56 |
| 28 | Without internet | PASS | was PARTIAL. r56 in the browser; r64 a in a tab, r64 b in the really installed app |
| 29, 30 | Staff rights; a whole day | PASS | r56 |
| 31 | Customer window over a bill, Insert | PASS | r61 a |
| 32 | Alt+I and Alt+P in the open window | PASS | r61 a |
| 33 | Ctrl+Delete in the window | PASS | r61 a: 35 shortcuts, one by one |
| 34 | Three levels, Esc one by one | PASS | r61 c |
| 35 | Focus on the old box | PASS | r61 b, c |
| 36 | Storage fails | PASS | r62 a: refused, unknown error, read only |
| 37 | Storage full | PASS | r62 a |
| 38 | Damaged settings | PASS | r62 a |
| 39 | Reserved shortcut | PASS | r62 b |
| 40 | Change, close, open again | PASS | r62 a |
| 41 | Staff login by keys, saved | PASS | r63 a |
| 42 | Backup by keys | PASS | r63 b; real file, imitated answer of the place window |
| 43 | Restore by keys | PASS | r63 b; same limit for the file window |
| 44 | New financial year | PASS | r63 c |
| 45 | Bill without internet, close, open | PASS | r64 a, b |
| 46 | Same window 100 times | PASS | r65 a: 111 listeners before and after |
| 47 | Same report 100 times | PASS | r65 b |
| 48 | 100 quick bills | PASS | r65 c: 100 bills, 100 numbers, stock and dues right |
| 49 | Commands and rights | PASS | r63 a |
| 50 | A day without a mouse | PASS | r65 d: login to evening backup and the next morning |

PASS 50, PARTIAL 0, FAIL 0, BLOCKED 0, NOT TESTED 0. Task 23 of phase 01 is now PASS as well, with the same limit for the windows of Windows.

## Screens
The five screens that were PARTIAL in phase 01 were carried to the end by keys: staff login, backup, restore, year closing (r63), interest on dues and the owner's approval (r67). Now 60 of 60 PASS.

## Checks per file, final code
| File | Passed | Failed |
|---|---:|---:|
| r51 | 51 | 0 |
| r52 a, b | 49 | 0 |
| r53 | 33 | 0 |
| r54 a, b | 66 | 0 |
| r55 | 30 | 0 |
| r56 a, b, c | 38 | 0 |
| r57 0 to 3 | 186 | 0 |
| r58, r59, r60 | 65 | 0 |
| r61 a, b, c | 33 | 0 |
| r62 a, b | 57 | 0 |
| r63 a, b, c | 75 | 0 |
| r64 a, b, c | 30 | 0 |
| r65 a to e | 39 | 0 |
| r66 | 12 | 0 |
| r67 | 23 | 0 |

r64 c plays the update: a day's work made in 1.1.10, then 1.1.11 comes, everything is there.

Second browser: r51, r52 a, r61, r62, r63, r64 a, b, r65 c, d and r66 all passed. That run was made before the last edit, which changed only four sentences of text.

Imitated slow computer (processor slowed 3 times), final code: r61 a and c, 21 of 21.

## Runs that failed first, and why
Nothing is left out here.
- Two tests running side by side could take the same port and talk to each other's browser. One r64 a, r64 c and r28 stopped because of that. The tests now ask Windows for a port nobody uses; all passed after it.
- r53 (1 check) and r4 (1 check) looked too early on a busy computer. They now wait for the same result; what they demand did not change. Alt+3 pressed in the first moment after opening was tried 6 times more and worked each time.
- r64 b ran past its time limit while three others were running; alone it passed twice, 13 of 13.
- r19 (1 check) ran past 20 seconds in the first run. Run again on the final code it passed, 206 of 206.
