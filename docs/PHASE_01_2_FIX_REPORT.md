# Phase 01.2: two keyboard problems put right

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `15dc57d`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

Both are in commit `2718925`, file `index.html`. The books are not touched by either.

## Fix 01: a shortcut was stored but not in use
**Problem.** A new shortcut was written and read back well. Then the app read the store a second time to put it in use. When that second read failed, the old shortcut went on working while the person was told "changed".

**Root cause.** Storing and using were two separate steps with two reads, and only the first was checked.

**Solution.** The very same choices that were stored are put in use, without a second read. "Changed" is said only when both are true. If putting in use fails, the old choice goes back in both places. If even that fails, the message names what runs now and what is stored.

| Function | Work |
|---|---|
| `knPut` 13584 | writes one text and says whether it is really there |
| `knStore` 13589 | stores with a reason in plain words when it fails |
| `knKeep` 13598 (new) | stores, puts in use, checks both, goes back when needed |
| `knLive` 13577 (new) | true only when exactly these keys are in use |
| `knTruth` 13586 (new) | tells the true state when going back failed |
| `knSync` 13612 (new) | follows a change made in another window |
| `knSet` 13604, `knReset` 13610 | both go through `knKeep` |

## Fix 02: damaged settings stopped the app
**Problem.** `{"save":{"toString":null}}` in the store gave "Cannot convert object to primitive value".

**Root cause.** `knClean` turned whatever it found into text.

**Solution.** `knClean` 13569 takes only text. An object, list, number, true/false or null is left out; only that one command goes back to its default and the sound ones stay. Text that is not JSON gives the defaults. Reserved keys and two commands on one key are still refused.

Remaining: nothing known.
