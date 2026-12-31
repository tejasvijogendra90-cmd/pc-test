# Security

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

This is a review by the builder. A review by somebody else is needed before going live.

| Danger | What stands against it | Proof |
|---|---|---|
| Price changed on the customer's side | the server works it out | r110 p8 |
| Professional price without the right | not in the answers; looked at again when ordering | r121 h1 h2, r110 p7 |
| Copied login | signed by a key of the browser | r121 i1 to i3 |
| Copied number of a computer | another key is refused, also with the right password | r121 i2 |
| Guessing a joining code | five tries, five minutes, one use | r121 i6 i7 |
| Two want the last place | one step in the data store | r121 i11 |
| Payment message sent twice or false | seal and one-time use | r102 m3 m4, r121 n2 |
| Clock changed | time of the server; offline seven days at most | r121 g6, r106 f3 |
| Papers of applicants | locked, limited, every look written down | r103 b4 to b10 |
| Secrets in a complaint | taken out before sending and again on the server | r113 s1 s3 |
| Demo used for real business | marks, masking, no backup or export | r105, r122 |

What stays:
- Someone who changes the app's own program in the browser can change what that computer shows or prints. The demo is a hindrance, not a lock.
- A copied browser profile carries its key. See MULTIUSER_DEVICE_REPORT.
- The repository can be read by everybody. It holds no key, password, paper or customer data.
- The service was tried only on this computer; not on the internet.
