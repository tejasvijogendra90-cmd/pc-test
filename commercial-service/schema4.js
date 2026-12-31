'use strict';
/* The fourth step of the data file (phase 2.2.9): the history of computers is found quickly; a complaint has the state "under review" and an error code; reminders remember what was put off.
   The table of complaints is made again with the same rows, because the list of allowed states is part of the table. Nothing old is lost: the rows are counted before the old table goes. */
const COL = 'id, no, customer, key, same, cat, title, x, lang, callwish, callat, mod, ver, article, tech, prio, st, ask, grp, made, upd, first, solved, opens, turn, good, goodx';
module.exports = { sql:`
CREATE INDEX audit_w ON audit(who, n);
PRAGMA defer_foreign_keys=ON;
CREATE TABLE tk_keep AS SELECT * FROM tk;
CREATE TABLE tk_n(n INTEGER CHECK(n=0)); INSERT INTO tk_n SELECT (SELECT count(*) FROM tk)-(SELECT count(*) FROM tk_keep); DROP TABLE tk_n;
DROP TABLE tk;
CREATE TABLE tk(id TEXT PRIMARY KEY, no TEXT NOT NULL UNIQUE, customer TEXT NOT NULL REFERENCES customer(id), key TEXT NOT NULL, same TEXT NOT NULL, cat TEXT NOT NULL, title TEXT NOT NULL, x TEXT NOT NULL, lang TEXT NOT NULL, callwish TEXT NOT NULL DEFAULT '', callat INTEGER, mod TEXT NOT NULL DEFAULT '', ver TEXT NOT NULL DEFAULT '', article TEXT NOT NULL DEFAULT '', tech TEXT, prio INTEGER NOT NULL, st TEXT NOT NULL CHECK(st IN('OPEN','ACKNOWLEDGED','UNDER_REVIEW','IN_PROGRESS','WAITING_FOR_CUSTOMER','WAITING_FOR_UPDATE','RESOLVED','CLOSED','REOPENED')), ask INTEGER NOT NULL DEFAULT 0, grp TEXT, made INTEGER NOT NULL, upd INTEGER NOT NULL, first INTEGER, solved INTEGER, opens INTEGER NOT NULL DEFAULT 0, turn TEXT NOT NULL DEFAULT 'owner', good INTEGER, goodx TEXT, code TEXT NOT NULL DEFAULT '', UNIQUE(customer, key)) STRICT;
INSERT INTO tk(${COL}) SELECT ${COL} FROM tk_keep;
DROP TABLE tk_keep;
CREATE INDEX tk_c ON tk(customer, made); CREATE INDEX tk_s ON tk(st, prio);
CREATE TABLE remind(k TEXT PRIMARY KEY, until INTEGER NOT NULL, by TEXT NOT NULL, at INTEGER NOT NULL) STRICT;`,
  js(st){ st.log('system', 'data-step', '4', {}); } };
