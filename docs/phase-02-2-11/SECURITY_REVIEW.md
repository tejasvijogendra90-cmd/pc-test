# Security

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

A review by the builder, defensive only. No outside system was tested. **Somebody else should look before going live.**

| Point | What was looked at | Result |
|---|---|---|
| Login | wrong PIN or password is slowed down; the owner's panel needs a second factor | r63 a, r126, r130 l7 |
| Passwords | `scrypt` with an own salt on the services; PBKDF2 with 200,000 rounds for the PIN in the app | read in the source |
| Session | ends by itself after rest and after a longest time | data-service/store.js `idle`, `life` |
| Rights | looked at again by the service at every work, not only on the buttons | r94, r95, r126 |
| Typed text that could run as code | `<img onerror>` typed into every box of every screen | r146: none ran; the test proves that it would notice (r146 self) |
| Files | kind is read from the bytes, size and number are limited, the name is cleaned | r113 f, r103 |
| Backup | locked with the person's own password; a changed, cut or foreign file is refused | r74, r120 |
| Payments | the amount comes from the server; the signature of the gateway is checked; double and late notices count once | r102, r110 |
| Private things in logs and complaints | taken out before sending | r113 s1, r126 e4 |
| PDF | what the practice mode hides is not in the words, the bytes or the details of the file | r147 c |
| Record of work on one computer | sealed in a row; changes are seen | r148 |
| Secrets in the repository | looked for private keys and keys of gateways and clouds | none found |
| Tests | browsers of the tests are cut off from every address outside this computer | pr3-tests/two.js |

## Who is responsible for what
- **Server:** prices, plans, rights, limits, numbers of shared vouchers, its own record of work.
- **App:** the book of one computer, printing, practice mode. Whatever stands only in the app can be changed by a person who changes the program in the own browser.

## What stays
- The sealed record of one computer shows ordinary tampering, not that of an expert.
- The practice mode is a hindrance, not a lock.
- The Setup has no signature.
- The services were never tried on the internet.
