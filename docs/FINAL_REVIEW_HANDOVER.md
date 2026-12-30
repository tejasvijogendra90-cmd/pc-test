# For the independent review

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

**Position: CONDITIONAL PASS.** 430 tasks: COMPLETE 423, BLOCKED 1, PARTIAL 6.

**Runs 171: PASS 171, FAIL 0, KNOWN FAIL 0, NOT TESTED 0. Checks passed 4015. Older runs 155: PASS 155. New different checks 338.**

## Read in this order
1. COMMERCIAL_TASK_STATUS, PENDING_ISSUES
2. FULL_TEST_REPORT, REGRESSION_REPORT
3. SUBSCRIPTION_ARCHITECTURE, PLAN_AND_PRICE_MATRIX, LICENSE_MANAGEMENT
4. PROFESSIONAL_VERIFICATION, PRIVACY_AND_DOCUMENT_STORAGE
5. MULTIUSER_NETWORK_SETUP_HI, ROLLBACK_PLAN

## Run it again
Set BROWSER to the full path of a Chromium browser.
```powershell
node lekha-tests/all.js E
```
```powershell
node tools/test-report.js --check
```
Four tests at a time is right for a computer with 8 GB. With eight at a time the memory ran out and older tests failed for that reason; that run was stopped and is not counted.

## What to look at hardest
- `commercial-service/store.js`: order, message of the gateway, two payments, upgrade.
- `commercial-service/pro.js`: who sees a paper.
- `data-service/net.js`: the shop's own certificate and joining.
- `data-service/store.js`: stock rule, restore, year close.

## Why conditional
Real payment, two real computers, real paper, and a CA's word on the letter are outside what could be done here.
