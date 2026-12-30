'use strict';
/* The place of the real payment service, kept apart from the practice one (gateway.js) on purpose. It is locked: with or without a key it takes no money.
   It is opened only after the owner's own yes, with a key given from the environment of the server. Before that:
   - create, look and refund must be written for the chosen service; they answer later (network), so the order is first written down, then asked for, then completed;
   - the message of the service is believed only with its own seal, as in gateway.js;
   - everything is tried with the test key of the service, never with real money. */
const shut = () => { throw Object.assign(Error('the real payment service is not open'), { code:'BLOCKED' }); };
module.exports = { make:() => ({ name:'production', live:false, create:shut, look:shut, refund:shut, check:() => false }) };
