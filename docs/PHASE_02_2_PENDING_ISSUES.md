# Phase 02.2: what is left

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

## Partly done
- **093** The full official text about reverse charge was not read; an accountant has to confirm.
- **105** The service listens on its own computer only. For a shop network: firewall, a protected line, and a test with two or more real computers.
- **144** Restore and closing a year are switched off in shared work.

## Not tested
Really separate computers; the second browser; Windows 10; a paper printer; a real barcode scanner; many hours of work without a pause; more than 10 clients.

## Limits to know
1. Automations run only while the app is open.
2. An own rule can tell or prepare, not decide.
3. Shared work: no way back to one computer by a button; the plan and licence screen in shared work is not settled (the tests keep it off, so the way past it by hand was NOT TESTED); the service has to be started by hand.
4. SQLite inside Node is still called young by its makers; look at this again before real shops use it.
5. The box "Counter name" of the shared login cuts its hint on a narrow card; only the look.
6. A browser page opened over the network without protection cannot be installed as an app and has no protected storage.

## For the next phases
Test with real computers, protected connection, start with the computer, year close and restore in the service, the split into a simple and a full screen (240).
