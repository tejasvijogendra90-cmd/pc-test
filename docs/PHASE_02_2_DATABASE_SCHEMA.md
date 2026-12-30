# Phase 02.2: the forms of the data

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

## The app on one computer
The book is one object in the browser, form number `lx.v`; older books are brought up when opened. Lists of this phase: `lx.au` rules, `lx.ar` runs, `lx.nt` notices, and opening batches in `lx.ob`. New fields: identity and day of making on lines and batches, inner `id` of a bill in shared work. An older app leaves unknown fields alone.

## The data service, form 2
`PRAGMA user_version` holds the number. Every table is STRICT.

| Table | Fields |
|---|---|
| `company` | id PRIMARY KEY, name, policy, created |
| `user` | id PRIMARY KEY, login, name, pass, salt, active, created |
| `role` | company, id, hi, en, perms, mods, std, PRIMARY KEY(company, id) |
| `member` | company, user, role, add_perms, cut_perms, fys, godown, series, prefs, active, PRIMARY KEY(company, user) |
| `device` | id PRIMARY KEY, name, counter, first, last |
| `session` | token PRIMARY KEY, user, company, device, created, last, ends |
| `fy` | id PRIMARY KEY, company, label, d1, d2, closed, (company, label) |
| `rec` | company, col, id, uid, ord, rev, data, fy, gone, c_by, c_at, c_dev, u_by, u_at, u_dev, said, PRIMARY KEY(company, col, id) |
| `num` | company, kind, no, owner, PRIMARY KEY(company, kind, no) |
| `feed` | seq PRIMARY KEY, company, col, id, tx |
| `tx` | company, id, body, user, device, at, answer, PRIMARY KEY(company, id) |
| `wait` | id PRIMARY KEY, company, tx, user, device, at, why, ops, st, by_user, by_at, note, (company, tx) |
| `audit` | n PRIMARY KEY, company, at, user, uname, device, counter, tx, op, col, id, vno, rev, before, after, reason, prev, hash |
| `claim` | company, r, s, n, user, at, PRIMARY KEY(company, r, s, n) |

- `rec` holds each record of the book once: list, ID, lasting `uid`, order, revision, data, year, who and when.
- Two triggers refuse to change or delete a line of `audit`; each line holds the fingerprint of the one before.
- A step to a newer form: a checked copy beside the file, then one transaction for each step.
