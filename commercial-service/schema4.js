'use strict';
/* The fourth step of the data file (phase 2.2.9): the history of computers is found quickly. Nothing old is deleted or rewritten. */
module.exports = { sql:`
CREATE INDEX audit_w ON audit(who, n);`,
  js(st){ st.log('system', 'data-step', '4', {}); } };
