# REJOBAHI PC: keyboard navigation

A product by REJOTEJ SOFTWARE. Phase 01, version 1.1.11 (build 2027-01-09), branch `feature/pc-keyboard-navigation-phase-01`.

## One central engine
All key handling added in this phase is in one block at the end of `index.html` (state object `KN`, functions `kn…`). There is one listener that sees a key first (`knFirst`), one that sees it after the screen's own handling (`knLast`), and one that remembers the focus (`knIn`). They are added once, when the app starts.

The engine knows: the open screen (`tab`), the topmost layer (`knBox`: question, login, window, account box, menu, screen), the box, table, row and column in hand, whether a word is being typed or put together, an open drop-down list, the calculator, unfinished work (`knWork`), and per screen the last selection and scroll place (`KN.tabs`, `KN.lay`).

## Order of priority
1. A word being put together (Hindi and other input methods): the key belongs to the typing.
2. The topmost window. Nothing behind it reacts.
3. An open drop-down list or the calculator.
4. The box being edited.
5. The table row, then the screen.

## Keys everywhere
| Key | What it does |
|---|---|
| ↑ ↓ ← → | Move the selection. In a bill table ↑ ↓ stay in the same column, ← → go to the next box |
| Enter | Opens the selection, or accepts the box and goes to the next needed one |
| Shift + Enter | The box before |
| Tab / Shift + Tab | Next / previous control; stays inside an open window |
| Esc | One step back: list, window, screen |
| Home / End | First / last line |
| Page Up / Page Down | One page |
| Letters on a list | Start the search (Hindi and English) |
| Space | Ticks a line, opens a drop-down list |

## Editing and moving
- While text is typed ← → move inside the word. They leave the box only at its end, or when all of it is selected.
- ↑ ↓ never change a closed drop-down list, an amount or a date by themselves.
- `+ - * /` never open a screen. The number pad works like the main keys, its Enter too.
- Copy, paste, cut, undo and select-all are left to the browser and cannot be given to a shortcut.
- An empty item followed by Enter goes to Save, so empty lines do not pile up.

## Safety
- A held Enter counts once. A second Enter on the same Save within 450 ms does nothing.
- Leaving an unfinished bill, voucher, note, order, item or form asks first: keep, stay, save (bills and vouchers) or clear.
- Staff rights are checked by the same functions as before. From a report, staff without the edit right can only look at an entry.

## From a report to the entry
Report lines carry `data-dk`, which says what the line is made of. Enter or a click opens the account or the list of entries; Enter there opens the voucher. Esc returns to the same line, dates, search and scroll place.

## For the programmer
- New screens need nothing special: visible inputs, buttons, links and rows with `onclick` or `tr.row` are found by themselves.
- Give a report line `data-dk` to make it open its source.
- New shortcuts go into the table `KN_BIND`. Do not add another key listener.
