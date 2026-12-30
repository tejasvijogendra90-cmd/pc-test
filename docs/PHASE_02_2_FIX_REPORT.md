# Phase 02.2: faults found and repaired

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

| Fault | Cause | Repair | Proof |
|---|---|---|---|
| A quantity could go into the wrong line | a line was known only by its place, and a late key arrived after the lines had moved | every line has its own identity; a late key for a line that is gone is dropped | r91 2/2 |
| An error in the console, and another day than the typed one | impossible dates rolled over into the next month | one calendar check for typing, PDF, sheets and years | r91 1/2 |
| Batch, expiry and rate were lost for other godowns at the change of the year | only the quantity was carried | an opening line for each batch and godown, compared before the close | r92 |
| Credit not allowed stayed in the credit account | there was only a journal to do by hand | one posting, remembered over the years | r93 |
| An edited bill counted as another bill in shared work | its inner identity was dropped on editing | the identity stays | r95 |
| Two counters could make the same inner identity in the same moment | it came from the clock | random part added in shared work | r95 a |
| The first shop and owner of the service could be made only from test code | no way by hand | `--setup` | r97 106 |

## The older failures
| Test | Why it failed | What was done |
|---|---|---|
| run (3 checks) | it looked for a version number that belonged to an older release | it now compares with `release.json`; the screen and the guide show the same number |
| r12 (2) | it pressed three help links that are hidden with the government-portal part | it now presses exactly the 11 links on the screen and proves that only those three are hidden |
| r27 (2) | a fixed date of the privacy and terms pages | it now asks for the day the words last changed |
| r24 (1) | a short message stays 2 seconds, the test looked after 1.8 | it looks after the message is gone; what it asks for is the same |
| r49 | a function had the name of a list in the guide window | repaired in phase 02.1; passes |

No failure is counted as "known" any more: the list in `all.js` is empty.
