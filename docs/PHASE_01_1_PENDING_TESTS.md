# Phase 01.1: what is not tested, and what waits

Nothing here is counted as PASS.

## Needs a thing or a person that the tests do not have
| What | Status | Why | How to test |
|---|---|---|---|
| Windows 10 | NOT TESTED | this computer has Windows 11 | open the branch on a Windows 10 computer, do the day in "Try it yourself" below |
| Printing on paper | NOT TESTED | only printers that write files are set up here | open a bill, Ctrl + P, choose the printer |
| A real barcode scanner | NOT TESTED | none is connected; very fast keys were sent instead | bill, item box, scan; then the counter |
| A second, outside keyboard; keys pressed by a hand on the number pad | NOT TESTED | the tests send key events | type a bill with the number pad |
| The windows of Windows for choosing a file, a folder or a printer | NOT TESTED | they belong to Windows; the tests give the answer in their place | make a backup, choose the place, bring it back |
| Real Hindi typing tools | PARTIAL | words being put together and the Hindi layout were played by events | type an item name with the Hindi keyboard of Windows and choose it |
| Display enlargement set in Windows | PARTIAL | the same sizes were set in the browser (125 %, 150 %) | set 125 % in Windows and open the app |
| A slow computer | PARTIAL | the processor was slowed four times by the browser's test tool | use it on an old computer |
| Several hours of use | PARTIAL | 220 windows, 140 reports and 100 bills in a row, not hours | an ordinary day |
| Login to the online account | NOT TESTED | needs the owner's own login; real accounts and servers were not to be used | the owner |

## Older matters of the accounts, for the next phase
Found on the way, the same in 1.1.10, not changed here:
1. A sale with a quantity below zero (for example -3) is saved, with a total below zero.

## Try it yourself (a test company only)
1. In the project folder: `git switch feature/pc-keyboard-navigation-phase-01`.
2. Open the folder through any local web server and use a new browser profile, so that no real shop is touched.
3. Bill, Alt + P, type half a name, then press Insert, Alt + I, Ctrl + Delete, F2: the window and the bill stay as they are. Esc asks.
4. Ctrl + /, Change, Ctrl + W: refused, with the reason and other keys to use. Alt + J: taken. Close and open the app: Alt + J still works.
5. `BROWSER=<path of the browser> PORT=8771 node lekha-tests/r61.js` and r62 to r67 the same way.
