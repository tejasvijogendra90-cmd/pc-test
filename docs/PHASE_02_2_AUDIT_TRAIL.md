# Phase 02.2: the trail and approvals

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

Each line: time of the service, person, computer, counter, request, what was done, list, record, voucher number, revision, before, after, reason.

- The trail is only added to. The database refuses a change or deletion, and a chain of fingerprints shows a change made from outside the program. Someone with full rights on the computer could still replace the whole file; keep backups elsewhere.
- Passwords, PIN, codes and keys are never written; such fields become dots.
- Deleting asks for a reason; without one nothing is deleted.
- The owner sets limits: discount %, amount, how many days back. Above them the entry waits and touches no account until a yes. An entry that could not be saved anyway is refused at once.
- Search by person, voucher, list and day; the screen shows before and after, and what else the same save changed.
- In a shop on one computer the earlier change list of the app goes on as before.
