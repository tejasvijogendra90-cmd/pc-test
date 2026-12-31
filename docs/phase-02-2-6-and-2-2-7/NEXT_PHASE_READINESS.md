# Before the next phase

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

## Can be built on
Plans, licences, offers, complaints and help stand with tests. One command runs everything: `lekha-tests/all.js`.

## Plan to keep service and app apart
Today both are in one repository that everybody can read. Before going live:
1. A private repository for `commercial-service/` with its panel and tests. The app keeps only `index.html`, its files and the shop's `data-service/`.
2. The app knows only the address and the public key of the service.
3. Keys and passwords only in the settings of the server, never in a file of a repository.
4. The panel on an address of its own, only for the owner.
5. Taking the folder out does not remove it from the **history** of the public repository. That needs the owner's decision.

Who can see the repository was **not** changed in this phase.

## Order proposed
1. The owner's decisions in PENDING_ISSUES.
2. Real printer and two real computers.
3. Gateway test mode and mail on a test server.
4. Security review. Then the next phase of the owner's plan.

## Not built (FUTURE PHASE)
Assistant that writes answers, help from a distance, service partners, training academy with its own data.
