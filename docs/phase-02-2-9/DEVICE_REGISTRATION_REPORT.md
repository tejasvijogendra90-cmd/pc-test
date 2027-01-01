# Computers and licences

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `e33e6f5`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

**How it works.** A small program on the computer keeps a key in the key store of Windows, marked so that it is not given out. Whether Windows really refuses to give it out could not be tried here (r125 b3, b8 were not run, because the program has no signature). It answers only the app and only on this computer (127.0.0.1). Every browser on the computer is known through it, so a second browser takes no further place. Without the program the way of phase 2.2.8 stays: joining with a code.

**What was not tested.** The finished Setup has no signature. The protection of Windows on this computer blocks it; the protection was neither switched off nor worked around. The same talk between app and program was tested with a stand-in. **The Setup itself is NOT TESTED** and should not be given to customers before it is signed.

**To know.** The key belongs to one Windows user. Two Windows users of one computer are two computers. A browser may ask the person once whether the page may speak to a program on this computer.

## B: Computers and licences

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| B01 | Each registered computer has a safe identity of its own | COMPLETE | computer-key/computer-key.js, commercial-service/devices.js | r125 b1 b5 |
| B02 | Another browser of the same computer takes no further place | COMPLETE | commercial-service/devices.js | r125 b4 b6, r121 i5 |
| B03 | Browser profiles joined in a proper way | COMPLETE | commercial-service/devices.js | r125 b6, r123 e3 |
| B04 | The identity stays after an update (it stays after a restart; a real update of the installed program is NOT TESTED) | PARTIAL | computer-key/computer-key.js | r125 b1 |
| B05 | Work goes on without internet by the approved rules | COMPLETE | index.html | r106 f3, r124 c |
| B06 | An old computer is taken off when it is changed | COMPLETE | commercial-service/devices.js | r121 i, r123 e |
| B07 | A broken computer can be taken off by the owner | COMPLETE | commercial-service/devices.js, panel.js | r121 i8, r125 b25 |
| B08 | Registration without permission is held back | COMPLETE | commercial-service/devices.js | r121 i1 to i7, r125 b2 b5 |
| B09 | Date of registration and last work | COMPLETE | commercial-service/devices.js | r125 b23 b26 |
| B10 | A computer can be stopped for a while and started again | COMPLETE | commercial-service/devices.js | r125 b7 |
| B11 | The program as part of one ordinary installation (the finished Setup is blocked by the protection of Windows on this computer because it has no signature; it was not worked around) | NOT TESTED | computer-key/RejobahiSetup.cs, build.cmd | - |
| B12 | No needless private data | COMPLETE | commercial-service/devices.js | r125 b26 |
| B13 | Page: total, active, offline, free places | COMPLETE | index.html, panel.js | r125 b23 c4 |
| B14 | Page: name, employee, last active, registration date | COMPLETE | index.html, panel.js | r125 c4, r123 e |
| B15 | Page: replace, remove, block, unblock | COMPLETE | index.html, panel.js | r125 b7 c4, r123 e |
| B16 | Page: history of approvals | COMPLETE | commercial-service/devices.js | r125 b25 c4 |
| B17 | 1 to 5 licences: 15, 30, 45, 60, 75 computers | COMPLETE | commercial-service/plans.js | r125 b20 b21 |
| B18 | The 16th computer is offered a second licence, the 31st a third | COMPLETE | index.html, commercial-service/service.js | r111, r125 b20 |
| B19 | Two computers ask for the last place at once | COMPLETE | commercial-service/store.js | r125 b22 |
| B20 | Each licence has its own last day | COMPLETE | commercial-service/store.js | r125 b24 |
| B21 | One licence ends, the others go on | COMPLETE | commercial-service/store.js | r125 b24 |
| B22 | The owner of the shop chooses which computers stay | COMPLETE | index.html | r125 b24, r123 e |
| B23 | Taking a computer off erases no business data | COMPLETE | index.html, commercial-service/store.js | r125 b24 |

## The checks

**r125 a: PASS, 13 checks**

- PASS b1 the small program answers the app's page, and its key stays the same after a restart
- PASS b2 other pages, pages without a name and other words get nothing
- PASS b4 a browser that is logged in already is known as this computer as soon as the program is there; the second one is the same computer without a code
- PASS b5 a proof made for one browser is of no use to another, nor a false one
- PASS b6 two browsers joined with a code before stay together when the program comes
- PASS b7 a blocked computer stays blocked, also for a new browser on it
- PASS b20 one licence 15, two 30, three 45, four 60, five 75 computers
- PASS b21 75 computers come in, the 76th does not (Simulated)
- PASS b22 two computers ask for the last place at the same moment: only one gets it (20 times)
- PASS b23 the counts of the page: all, working, open now, closed now, free, blocked
- PASS b24 every licence keeps its own dates; when fewer remain the owner chooses, and no data is taken away
- PASS b25 the history shows what was done with the computers, newest first, and nothing of another account
- PASS b26 nothing needless is kept about a computer

**r125 b: PASS, 8 checks**

- PASS c1 without the program no page asks this computer anything, also not at a login
- PASS c2 an account is made and the plan for several people bought
- PASS c3 opened from the shortcut of the program: the app knows the computer by itself and says so
- PASS c4 the page shows the numbers and the history
- PASS c5 practice data is there in two places of the browser beside the real data
- PASS c6 the page of the uninstaller asks first; "keep" erases nothing
- PASS c7 taken off with "erase": the uninstaller waits, the page erases only the practice data and tells it
- PASS console no error in the browser console
