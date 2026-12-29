# Phase 02.1: going back

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build 2027-01-09). Not merged into `main`, not live.

- Original commit: `2739d89` (end of phase 02). App code tested: `e2cf149`. Branch: `feature/pc-advanced-vouchers-phase-02-1`.
- Numbers beside function names are lines of `index.html` at that commit. All data in the tests is invented.

Nothing is live and `main` was not changed. To leave this phase out, do not merge the branch.

- State before: `2739d89` on `feature/pc-accounting-phase-02`, untouched.
- To look at it: `git worktree add ../old 2739d89`.
- If it was merged later: `git revert -m 1 <merge commit>` on a new branch, a higher version number, notice, both guides, `node tools/release.js`, tests, then the owner's yes.

## Data
1. Make a backup first.
2. The app of phase 02 and app 1.1.10 open books used with this one; no entry is lost (test 55e, r79). They do not know types, some charges, references and codes. This app keeps those apart and puts them back when it opens the books again; the screen asks first.
3. **While an older app is used,** a bill with GST inside the rate, or with a percent charge, must not be edited there: the older app may work it out in another way.
4. A book of a newer app is refused by this one with a clear message and is never written.
