# Phase 02: going back

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `0ba8eb8` (app code `16f7b7c`). New app code: `942f073`. Branch: `feature/pc-accounting-phase-02`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

Nothing is live and `main` was not changed. To leave this phase out, do not merge the branch.

- State before: `0ba8eb8` on `feature/pc-keyboard-navigation-phase-01`. That branch is untouched.
- Look at the old state without losing anything: `git worktree add ../old 0ba8eb8`.

## If it was merged later
1. On a new branch: `git revert -m 1 <merge commit>`.
2. Give a version number higher than the one that was live, notice, both guides, `node tools/release.js`, tests, then the owner's yes.

## Data
The app of the state before opens books used with this one, but it does not know the part `lx` and leaves it out when it saves. The money entries themselves (journals, receipts) stay. So before going back: make a backup, or use "Bring the old books back" in Voucher settings. This second way was tested (86b). Opening new books in the old app was NOT TESTED as a full run.
