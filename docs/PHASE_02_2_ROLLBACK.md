# Phase 02.2: going back

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

Nothing is live and `main` was not changed. To leave this phase out, do not merge the branch.

- State before: `3ea2031` on `feature/pc-advanced-vouchers-phase-02-1`, untouched. To look at it: `git worktree add ../old 3ea2031`.
- If it was merged later: `git revert -m 1 <merge commit>` on a new branch, a higher version number, notice, guides, tests, then the owner's yes.

## Data
1. Make a backup first.
2. The app of phase 02 and app 1.1.10 open books of this one (r77 r79 r89). They do not know automations, notices and opening batches; this app has them again when it opens the book.
3. Data service: stop it. The app of one computer goes on with its own book, which the service never changes. Before a new form the service keeps a copy named `<file>.form<number>-<time>.db`; put it back under the old name to use the older service.
