# Complaints

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

Number: RJB-year-six digits, given only by the service. Before that the app never says "sent".

States: OPEN, ACKNOWLEDGED, IN_PROGRESS, WAITING_FOR_CUSTOMER, WAITING_FOR_UPDATE, RESOLVED, CLOSED, REOPENED.

| Priority | What | Rule |
|---|---|---|
| P0 | data may be lost | top; closed only by the customer's yes, never by itself |
| P1 | paid without licence, or no work possible | the payments are looked at too |
| P2 | a main part does not work | |
| P3 | settings and use | |
| P4 | ideas | |

- The owner can change a priority, only with a reason.
- The same press, or the same words within a day, make one complaint.
- Without internet it waits on the computer. It goes by itself only when the tick for that is on; else with "Send now".
- Files: up to 5; pictures to 5 MB, WEBM or MP4 to 20 MB; the content is looked at, not the name.
- Solved and no answer: closed after 7 days (not P0). A wrong closing is opened again with one press.

## Example (invented, from the test)
"बिल का PDF नहीं बनता" → number RJB-…-000001, P2 → owner: "कौन सा प्रिंटर है?" → customer answers in the same complaint → solved → the customer agrees and gives 4 stars. The password written in the first text was taken out before it left the computer.
