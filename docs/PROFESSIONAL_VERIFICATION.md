# Verification of a CA or an accountant

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

Choosing "CA" or "accountant" gives nothing. The ₹7,500 plan opens only after a person approved the application, and the approval is looked at again when the order is made.

| Step | CA | Accountant |
|---|---|---|
| Details | name, contact, ICAI membership number, firm | name, contact, work, and the CA's details |
| Paper | proof as asked | letter signed and stamped by a CA (needed) |
| Checked by a person | membership in the official public list, and that the applicant is the owner of it | the letter, the CA, the UDIN where it applies |

States: DRAFT, SUBMITTED, UNDER_REVIEW, MORE_INFORMATION_REQUIRED, APPROVED, REJECTED, EXPIRED, REVOKED.

- Approval holds 12 months, then a new check. Time already paid is not shortened.
- Rejection needs a reason; the applicant can correct, send again or appeal.
- Shown to the person who checks, never refused by the program alone: the same paper, person or membership number twice; more than 10 letters of one CA in 30 days.
- No official site is read by a program, and no official interface is assumed.

## The letter
`ACCOUNTANT_CERTIFICATE_HI.pdf` and `ACCOUNTANT_CERTIFICATE_EN.pdf` are samples with invented people. The QR shows the number and the state only.

**BLOCKED (180):** a CA has to confirm the wording and the UDIN rule. What the institute's own pages say: since 1 February 2019 every certificate signed by a member in full-time practice needs a UDIN, and anybody can check one on the institute's UDIN site. So the letter has a line for it. A notice of 10 December 2025 speaks of moving that site to a new platform; the owner's checker should look at the current steps.
