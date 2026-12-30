'use strict';
/* The doors for a service that sends emails and for a later one that sends codes to mobiles. Nothing is joined here: both say so, and nothing is ever called "confirmed" because of them.
   To join a mail service later: write make({ settings }) with one function send({ to, code }) and give it to serve({ mail }) ; its settings come from the environment of the server, never from this folder.
   A mobile is confirmed by hand today: a person with the right "contact" talks to the customer on that number and notes it in the panel. */
const shut = what => ({ on:false, async send(){ throw Object.assign(Error(what + ': no service is joined'), { code:'BLOCKED' }); } });
module.exports = { mail:o => o && typeof o.send === 'function' ? { on:true, send:o.send } : shut('email'), mobile:o => o && typeof o.send === 'function' ? { on:true, send:o.send } : shut('mobile code') };
