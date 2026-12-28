# Phase 01.1: what changed

From `38c8250` to app code `16f7b7c`, on `feature/pc-keyboard-navigation-phase-01`. Version and build date are the same as before: 1.1.11, 2027-01-09.

| File | Change |
|---|---|
| `index.html` | keyboard block: table of permissions, stored-and-read-back shortcuts, list of allowed keys, login page, windows one by one; two more lines in the notice of 1.1.11 |
| `guide-pc-hi.pdf`, `guide-pc-en.pdf` | open windows and shortcuts, keys that can not be chosen, second keys |
| `release.json` | made again by `tools/release.js` |
| `lekha-tests/app.js` | new helper: shuts and opens a whole browser on one profile, real server off and on |
| `lekha-tests/r61.js` to `r67.js` | new tests |
| `lekha-tests/r50.js` | on request also writes debit, credit, income, expenses (`EXTRA=<file>`); the 123 values are as before |
| `lekha-tests/r4.js`, `r53.js` | wait longer on a busy computer; what they demand is the same |
| `pr3-tests/two.js` | the test browser is stopped even when it does not answer, and takes a port nobody uses |
| `docs/KEYBOARD_*.md`, `docs/PHASE_01_1_*.md` | documents |

## New functions
`knCtx knNo knSeq knBar knWhy knFree knRead knClean knUse knStore knRound knAsks knUp knPop`

## Changed functions
`knFirst knCombo knBad knLoad knSet knReset knHelp knShut knEsc knBoxDirty`, and wraps of `addUser`, `calcOpen`, `calcClose`. The browser's Back, the letters after F12 and the bar at the foot now go through the same table.

## Behaviour that is new for the person
- A shortcut that does not belong to the open window does nothing and says so.
- Alt + B also opens the bank statement, Alt + C also duplicates a bill.
- Delete buttons act when Enter is let go.
- "Changed", "defaults" and "staff added" appear only after storing.

## Not touched
Accounting rules, stock and tax working, stored data and its form, backup, restore and year-close code, licence and payment, `sw.js`, `manifest.json`, the phone app, the servers, `main`.

## Going back
Nothing is live. To drop only this phase on the branch: `git revert <the commits after 38c8250>`; the app is then the one of phase 01. To drop both: do not merge the branch. Stored books are the same in 1.1.10 and 1.1.11 (`"data": 1`). Own shortcuts are in `tb_keys` in the browser's storage of that computer; 1.1.10 does not look at it.
