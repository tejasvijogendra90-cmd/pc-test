# Who may do what with designs

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

The rights are looked at by the data service, not only by the buttons. Owner and admin may do all. The manager designs, but does not delete and does not change bank, QR, logo or signature. Others print in the designs. Own roles can be given each right singly.

When two people change one design, the first save counts and the second person is told; nothing is written over. Changing bank or QR asks once more and is written down with the last four signs only.

**Simulated:** all computers were programs on one computer.

## T: MULTIUSER DESIGN PERMISSIONS

| No. | Task | State | Where | Proof |
|---|---|---|---|---|
| T.1 | View Design | COMPLETE | rights, data service | r139 s1 s12 |
| T.2 | Create Design | COMPLETE | rights, data service | r139 s1 |
| T.3 | Edit Design | COMPLETE | rights, data service | r139 s2 |
| T.4 | Delete Design | COMPLETE | rights, data service | r139 s5 |
| T.5 | Change Default Design | COMPLETE | rights, data service | r139 s6 |
| T.6 | Change Company Logo | COMPLETE | rights, data service | r139 s10 |
| T.7 | Change Bank Details | COMPLETE | rights, data service | r139 s10 |
| T.8 | Change Payment QR | COMPLETE | rights, data service | r139 s10 |
| T.9 | Change Signature | COMPLETE | rights, data service | r139 s10 |
| T.10 | Change Terms & Conditions | COMPLETE | rights, data service | r139 s10 |
| T.11 | Print | COMPLETE | rights, data service | r139 s12 |
| T.12 | Reprint | COMPLETE | rights, data service | r139 s11 |
| T.13 | Export PDF | COMPLETE | rights, data service | r139 s12 |

## The checks

**r139: PASS, 13 checks**

- PASS s1 who may make a design
- PASS s2 change: manager yes, cashier no; favourite: cashier too
- PASS s3 two people change one design: the second is told, nothing is written over
- PASS s4 locked: no change until it is unlocked
- PASS s5 delete and put away need their own right
- PASS s6 the default design: manager yes, cashier no
- PASS s7 the copy an issued bill stands on: every one who bills may add it, nobody may change or remove it, the owner neither
- PASS s8 the company copy: only by those who may change the company, and not with a false date
- PASS s9 older forms of a design are not changed
- PASS s10 bank, payment QR, logo, signature each need their right; terms: manager yes
- PASS s11 printing again is a right of its own and is written down
- PASS s12 all thirteen rights and "print again" are known and can be given
- PASS s13 a data file of phase 2.2.9 opens: ready roles get the new rights, an own role with "settings" keeps all it could do, one without print gets nothing
