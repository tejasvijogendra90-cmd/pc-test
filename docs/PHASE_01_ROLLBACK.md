# Phase 01: going back

Nothing of this phase is live, and `main` was not changed. To leave it out, do not merge the branch.

- Before: `a3bbfcb` (1.1.10, build 2027-01-08)
- After: branch `feature/pc-keyboard-navigation-phase-01`, app code `1e990bf` (1.1.11, build 2027-01-09)

## If it was merged later
1. On a new branch: `git revert -m 1 <merge commit>`.
2. Give the app a version number higher than 1.1.11, add its notice, make both guides, run `node tools/release.js`. Computers that already have 1.1.11 take only a higher build.
3. Test, then merge with the owner's yes.

## Data
The form of the stored books did not change (`"data": 1` in `release.json`), so 1.1.10 opens books used with 1.1.11. The only new stored thing is `tb_keys` (own shortcuts) in the browser's storage of that computer. The old version ignores it.
