# Phase 01.1: what was wrong and how it was put right

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Before: `38c8250` (app code `1e990bf`). After: app code `16f7b7c`, branch `feature/pc-keyboard-navigation-phase-01`.
- Places are lines of `index.html` at the new commit. All of it is in the keyboard block at the end of the file unless said otherwise.

## Fix 01: keys reached the screen behind an open window
**Seen before the fix** (`r61.js` on the old code): with the customer window open over a bill, Insert put the cursor on a new line of the bill, Alt+I replaced the window (typed words lost), Alt+M opened a part of the bill behind, Alt+L opened the account box, and keys pressed in the calculator or with a list open went to the bill.

**Real cause:** `knFirst` asked only whether a shortcut exists, not what is on top. `fkVch()` looks at the screen behind (`tab`), so it said "a bill is in hand" although a window covered it. The letters after F12 and the bar at the foot went past `knFirst` altogether.

**Solution:** one table says where each command may work. What is not named does nothing there.

| On top | Commands that work |
|---|---|
| nothing (the screen) | all |
| a group of the menu | all but those for a line of a bill |
| a window that only shows something | save, print, calculator, going to another screen |
| a window with boxes to fill | save (that window's own), print, calculator |
| the account window | account search, calculator |
| open list, calculator, question, login | none |

| Function | Line | Work |
|---|---:|---|
| `KN_MAY`, `KN_MOVE`, `KN_ROWK` | 13443 | the table |
| `knCtx` | 13444 | what is on top |
| `knNo` | 13451 | tells the person why nothing happened |
| `knSeq`, `knBar` | 13453 | letter after F12, bar at the foot: the same table |
| `knFirst` | 13547 | asks the table before any command |
| `knShut`, `knEsc` | 13350 | one Esc closes one window; the window below comes back with its words and its focus |
| `knPop` | 13634 | the browser's Back and the Close button ask before a half filled window goes |
| `knAsks`, `knUp` | 13546 | a button that deletes or asks acts when the key is let go, so a held Enter can not answer the question |
| `knRound` | 13545 | Tab goes round inside the calculator and the login page |
| wrap of `calcOpen`, `calcClose` | after `addUser` | focus returns also when a button opened the calculator |

## Fix 02: "changed" was said although nothing was stored
**Seen before:** storage full, refused, broken or read-only: each time "Changed" and "All shortcuts are back to the defaults" (17 of 40 checks of `r62.js a` failed on the old code). Two saved shortcuts with the same key left one command without any key.

**Real cause:** `knSet` and `knReset` swallowed the error of the browser's storage and never read the value back. `knLoad` took whatever it found.

**Solution:** `knStore` (13486) writes, reads back, and restores the old value if it did not stay; it returns a reason in plain words (room full, not allowed, only readable). `knSet` (13494), `knReset` (13500) say "done" only after that. `knClean` (13473) takes only sound choices from damaged data and never two on one key; Keyboard help names what was left out. `knUse` (13479) sets what is running from what is stored. A change in another window of the app is followed. The books are not touched by any of this.

## Fix 03: keys of the browser, of Windows and of typing could be chosen
**Seen before:** Ctrl+L, Ctrl+F4, Ctrl+Backspace, Ctrl+Page Up and others were taken. In the test a real Ctrl+F4 closed the page although the app had claimed the key.

**Real cause:** a list of forbidden keys with gaps.

**Solution:** the other way round. `KN_OK` (13463) names the keys that are known to arrive: F1 to F12, Insert, Alt with a digit or a letter other than D, E, F; and the app's own defaults. Everything else is refused by `knSet` with the reason (`KN_WHY`) and three keys that can be used (`knFree`). A forbidden key saved earlier is not used, and Help says so. `knCombo` (13482): AltGr, Alt with the number pad and words being put together are typing; with the Hindi layout the place of the key counts.

Defaults that some browsers keep for themselves got a second key, shown in Help: **Alt+B** for F11, **Alt+C** for Alt+D. No default was taken away.

## Found on the way
| Problem | Cause | Put right |
|---|---|---|
| On the login page Tab went to the buttons behind, and Enter pressed them | the login page was left out of the rule "nothing behind a window" | `knFirst`: Tab goes round inside, any other key returns to the login page |
| "Staff added" was said although nothing could be stored | `addUser` did not wait for the save | wrapped: stored and read back first, otherwise taken out again and told |
| A held Esc closed several windows | repeats were not left out | one press, one step |
| A bill that is only shown counted as a form, because of its paper-size box | | `knCtx` looks for a shown bill first |

## The rest of Task 23
Staff login, backup, bringing a backup back, and closing a year now run from start to end without a mouse (`r63.js`). Backup, restore and year-close code itself was found right and was not changed.
