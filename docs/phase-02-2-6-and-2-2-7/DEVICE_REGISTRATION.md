# Computers

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

- A computer gets a number of its own, kept in the browser. More tabs, a new version or another worker on the same computer are not a new computer.
- **Two different browsers on one computer count as two**, and so does a browser whose data was cleared. Then use "this computer in its place".
- Shown for each: name, state, last use. Actions: replace, take off, block (stolen), allow again.
- Twenty new computers at the same moment never take more than the free places.
- Taking one off never touches bills, stock or payments.
