# Phase 02.2: what changed

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

## For everybody
- Automation Center: 25 ready automations and own rules (when, if, then), preview, history, retry, main switch. **All of it is off until the person switches it on.**
- Notices with a bell and a card on the first screen.
- A date must be a day of the calendar; typed dates begin with the day.
- The change of the year carries batch, days, rate, serial numbers and cost layers, godown by godown.
- Credit that is not allowed can be posted once from the ITC check.
- The bill names the rate with and without GST when GST is inside the rate.
- Both guides and the notice of what is new are changed.

## Only when the page is opened from the data service
- One shared book, login, 11 roles, 19 rights and 4 more, approvals, limits, trail, day of the owner. A shop on one computer never sees this.

## Files
`index.html`, `release.json`, both guides, new folder `data-service/` (4 files), tests `r91` to `r98`, `svc.js`.

## Commits
- `211cec7` Dates: only days the calendar has, typed day first; old impossible dates are listed, not changed
- `6c09c60` Lines keep their own identity; batches, expiry, serials and cost layers go into the new year; GST that cannot be claimed is posted once; the bill says what its rate means
- `7f1e533` A data service for many computers (local prototype): rights, approvals, audit trail, one shared book; the app joins it only when opened from it
- `e0083ee` Automation Center: 22 ready automations, own rules, preview, retries, history and notices; the store of the service moves up step by step
- `1d2c45b` Automation tests: the close of a year, and the start of the page while something is being saved
- `e602db9` Help guides and what is new: automations, notices, batches over the year, credit not allowed
- `9bfba2e` One list for a simple and a full screen later; nothing is hidden today
- `ba7ef1e` The service keeps a checked copy of its file before moving it to a newer form
- `da6d8b5` The service can be made ready by hand: first shop and owner
- `18506d3` Tests: the old login test looks after the short message is gone; no failure is counted as known any more
