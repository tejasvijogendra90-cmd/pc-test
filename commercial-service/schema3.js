'use strict';
/* The third step of the data file (phase 2.2.8): browsers and computers told apart, codes to join a browser, emails that wait to be sent. Nothing old is deleted or rewritten: every paid time keeps its dates. */
module.exports = { sql:`
ALTER TABLE customer ADD COLUMN pro_let INTEGER;
ALTER TABLE device ADD COLUMN pc TEXT NOT NULL DEFAULT ''; ALTER TABLE device ADD COLUMN key TEXT; ALTER TABLE device ADD COLUMN ip TEXT NOT NULL DEFAULT ''; ALTER TABLE device ADD COLUMN who TEXT NOT NULL DEFAULT ''; ALTER TABLE device ADD COLUMN ask INTEGER; ALTER TABLE device ADD COLUMN odd INTEGER NOT NULL DEFAULT 0; ALTER TABLE device ADD COLUMN sure INTEGER NOT NULL DEFAULT 0;
UPDATE device SET pc=id; CREATE INDEX device_pc ON device(customer, pc);
CREATE TABLE pair(h TEXT PRIMARY KEY, customer TEXT NOT NULL, pc TEXT NOT NULL, ip TEXT NOT NULL, traits TEXT NOT NULL, at INTEGER NOT NULL, until INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0) STRICT;
CREATE TABLE mailq(n INTEGER PRIMARY KEY, k TEXT NOT NULL UNIQUE, customer TEXT NOT NULL, kind TEXT NOT NULL, to_ TEXT NOT NULL, d TEXT NOT NULL, st TEXT NOT NULL CHECK(st IN('WAITS','SENT','GAVE_UP','NO_ADDRESS')), tries INTEGER NOT NULL DEFAULT 0, next INTEGER NOT NULL, at INTEGER NOT NULL, sent INTEGER, why TEXT) STRICT; CREATE INDEX mailq_s ON mailq(st, next);`,
  js(st){ st.log('system', 'data-step', '3', {}); } };
