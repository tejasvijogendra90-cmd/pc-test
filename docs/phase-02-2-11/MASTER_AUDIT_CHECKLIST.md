# Phase 2.2.11: the whole check

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**Runs 274: PASS 261, FAIL 13, KNOWN FAIL 0, NOT TESTED 0. Checks passed 5491.**

| Part of the brief | Work | State | Paper |
|---|---|---|---|
| S04 | Requirement matrix | COMPLETE | REQUIREMENT_TRACEABILITY_MATRIX.md |
| S05 | 24 earlier open problems | PARTIAL: what needs a real device, a certificate or the owner stays open | PREVIOUS_PENDING_CLOSURE.md |
| S06 | Code | COMPLETE | COMPLETE_CODE_AUDIT.md, DUPLICATE_AND_UNUSED_CODE.md |
| S07 | Every control | COMPLETE for what the test reached; the rest is listed | UI_CONTROL_INVENTORY.md, UI_AUDIT_REPORT.md |
| S08 | Keyboard and guide | COMPLETE | KEYBOARD_AUDIT_REPORT.md, KEYBOARD_GUIDE_HI.md |
| S09 | Companies and years | COMPLETE | FINANCIAL_YEAR_AUDIT.md |
| S10 | Accounting | COMPLETE | ACCOUNTING_VERIFICATION.md, INDEPENDENT_CALCULATION_RESULTS.md |
| S11 | GST | PARTIAL: no field for cess, no return for composition; an expert has to confirm the rules | GST_AUDIT_REPORT.md |
| S12 | Stock | COMPLETE | INVENTORY_AUDIT_REPORT.md |
| S13 | Designer, old bills | COMPLETE | BILL_DESIGNER_AUDIT.md, ORIGINAL_BILL_PROTECTION.md |
| S14 | PDF and printing | PARTIAL: real printers NOT TESTED | PDF_PRINT_AUDIT.md |
| S15 | Practice mode | PARTIAL: the finished Setup NOT TESTED | DEMO_FINAL_AUDIT.md |
| S16 | Plans and payments | PARTIAL: test access of the gateway BLOCKED | SUBSCRIPTION_AUDIT.md |
| S17 | Several computers | PARTIAL: SIMULATED, no real network | MULTIUSER_AUDIT.md |
| S18 | Rights, record of work | COMPLETE | EMPLOYEE_PERMISSION_AUDIT.md |
| S19 | Backup | COMPLETE | BACKUP_RECOVERY_AUDIT.md |
| S20 | Help and automations | COMPLETE, videos FUTURE PHASE | CUSTOMER_SUPPORT_AUDIT.md, AUTOMATION_AUDIT.md, OWNER_TROUBLESHOOTING_GUIDE_HI.md |
| S21 | Speed | COMPLETE up to five lakh bills; ten lakh NOT TESTED | PERFORMANCE_BEFORE_AFTER.md |
| S22 | Security, Setup, signature | PARTIAL: signature BLOCKED | SECURITY_REVIEW.md, INSTALLER_READINESS.md, DIGITAL_SIGNING_GUIDE_HI.md |
| S23 | Screens and languages | COMPLETE in one browser; other real screens NOT TESTED | UI_AUDIT_REPORT.md |
| S24 | Ten shops | COMPLETE | REAL_BUSINESS_WORKFLOW_TESTS.md |
| S25 | All tests on one version | see the run | COMPLETE_REGRESSION_REPORT.md |
| S26 | Faults with class | COMPLETE | BUG_REGISTER.md |
| S27 | Verified base | COMPLETE | BASELINE_REPORT.md and eight more |
| S28 | Lasting rules | COMPLETE | AGENTS.md, CLAUDE.md |
| S29 | 46 papers | COMPLETE | this folder |
| S30 | 40 answers | COMPLETE | FINAL_REVIEW_HANDOVER_HI.md |
