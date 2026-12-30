# What is left

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

## Not passed in the last run
None.

## BLOCKED
- 180: a CA has to confirm the letter and the UDIN rule.

## Partly done
- 247 to 248: Seen as PDF pages in colour and by grey value. Not yet printed on real paper.
- 277: The email is proved by a code. The mobile number is confirmed by a person in the panel; a code by phone message would need a paid service and the owner decided against it.
- 351: The network door is built and tested on one computer at a second address. Two real computers were not available.
- 354: No internet is needed for the shared work. Not proved in a real shop network.
- 401: Tested with a practice gateway of our own that behaves like a real one (signature, late, double and false notices). The gateway's own test mode was not used: it needs the owner's test key.

## Decisions of the owner
1. GST inside the price or added to it.
2. People, companies and computers in the business and the two professional plans.
3. How long verification papers are kept.
4. Whether real accounts move to the new service, and when.

## To know
- The repository of this branch can be read by everybody. It holds the program of the commercial service and the panel, but no key, password or customer data. The owner may want a private place for it before going live.
- In shared work each computer also logs into the commercial account by itself.
- The services are started by hand; they do not start with the computer.
- The practice mail box does not send real mail.
- Before going live: real gateway, mail, address with a certificate, daily backup of the service, privacy page and terms, and a security review by somebody else.
- The SQLite inside Node is still called young by its makers.
- Not tested: second browser and Windows 10 in this phase, real paper, scanner, more than 10 clients, many hours without a pause.
