# Automations that are cut off

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

| State | Meaning |
|---|---|
| PENDING | due, not started |
| RUNNING | one computer has it for 90 seconds at a time |
| SUCCESS | done, saved in one step with what it wrote |
| INTERRUPTED | that computer went off in the middle |
| RETRY | an error; tried again later |
| FAILED | three times without success; the reason is shown |
| CANCELLED | the rule was switched off |

- Each run has its own id, made from the rule and its day or event. The same id never makes a second draft or notice.
- What a run writes and its SUCCESS are one transaction: both or neither.
- After the time is over another computer, or the same one after a new start, takes it up.
- Automations run only while the app is open.

Proof: r96, r99, r100, r101.
