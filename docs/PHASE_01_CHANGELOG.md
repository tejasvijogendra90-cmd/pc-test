# Phase 01: what changed

- Start: `a3bbfcb` (1.1.10). App code of this phase: `1e990bf` (1.1.11, build 2027-01-09). The commit that adds these documents comes after it.
- Branch: `feature/pc-keyboard-navigation-phase-01`. Not merged, not live.

## Changed files
| File | Change |
|---|---|
| `index.html` | the keyboard engine at the end, and the small edits listed below |
| `release.json` | made by `tools/release.js` for 1.1.11 |
| `guide-pc-hi.pdf`, `guide-pc-en.pdf` | new part "Keyboard keys", list of keys, version |
| `lekha-tests/kb.js`, `r50.js` to `r60.js`, `base/` | new tests and the accounts of the old version |
| `lekha-tests/r11.js`, `r19.js`, `r17.js` | one more letter after F12 (K) is expected; r17 has more time for the longer notice list |
| `pr3-tests/two.js` | `NOWALL=1` keeps the first page and the backup question out of the older tests |
| `docs/` | these documents |

## Added functions
`knSide knVis knText knBtn knGrid knIsRow knRowOf knFile knFiles knBox knView knZone knAll knCtls knFocus knSee knKey knMark knFind knStart knBoxStart knSettle knNear knPin knNext2 knMore knSib knRows knStep knMove knScroll knMenu knJump knScope knFields knNext knPrev knPrim knOpen knType knBoxDirty knShut knEsc knBack knEditing knWork knLeave knAsk knPer knDrill knSrc knGo knTabGo knLoad knKeyOf knBad knCombo knSet knReset knInGrid knDel knAdd knDetail knHere knHelp knHint knMode knStop knQt knFirst knLast knIn`

## Changed functions
- `fkGo` goes through the unfinished-work question; `kbBar` shows the keys in use, also changed ones.
- `qSelOpen`: every drop-down list opens the same searching list, with the present choice marked. A second list opened quickly is no longer closed by the first.
- `liveDraw`: the screen is not redrawn under an open list, and focus returns to the same button after a redraw.
- `acSheet`: opens a ledger for the dates of the report it came from.
- `entOpen`: staff without the edit right get a view only.
- `showTab`, `editInv`, `editPurch`: remember selection and the bill as it was opened.
- `bkAskOpen`, `newsOpen`: windows that open by themselves wait while a form is half filled.
- Bill table: a line without quantity gives a message and the cursor goes there.
- Reports (trial balance, balance sheet, profit and loss, stock, outstanding, GST, ledger list): lines carry `data-dk`. Figures and texts are the same.

## Removed
The old `PC_ALT` list with its Alt, Ctrl and Esc listener, and the F-key branch of the old listener. Their work is in the `KN_BIND` table.

## Not touched
Accounting rules, stock and tax working, PDF reading, bill numbers, stored data and its form, backup files, licence and payment, print layouts, import and export formats, `sw.js`, `manifest.json`.
