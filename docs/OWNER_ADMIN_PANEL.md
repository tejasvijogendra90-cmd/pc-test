# The owner's panel

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

Only for the maker of the software, not for a shop owner. It has its own door and login and is not live.

- Login: name, password and a changing code. Five wrong tries lock it for 15 minutes; 20 minutes without use end the login.

| Role | Sees and does |
|---|---|
| owner | everything |
| verifier | applications and papers |
| finance | payments, returns, reports |
| support | customers and computers, no payments |

Pages: summary, customers, verification, payments, reports, plans and settings, record of work, admins. Search, filter, 25 on a page; empty, waiting and error are shown.

- Every delicate step needs a reason and goes into a record that cannot be changed; a break in its chain is found.
- No accounting book of any customer is here.

## Try it on this computer
```powershell
node commercial-service/service.js --data D:\REJOBAHI\pc\panel-test --setup
```
```powershell
node commercial-service/service.js --data D:\REJOBAHI\pc\panel-test
```
Then open http://127.0.0.1:8431/ in the browser. The first command asks for a name and a password and shows a secret for the phone's code app once.
