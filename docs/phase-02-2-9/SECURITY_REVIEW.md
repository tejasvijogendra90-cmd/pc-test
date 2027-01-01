# Security

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `e33e6f5`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

This is a review by the builder. A review by somebody else is needed before going live.

| Danger | What stands against it | Proof |
|---|---|---|
| Another page asks the program on the computer | only the app's own address is answered | r125 b2 |
| The key of a computer is copied | it is kept in the key store of Windows and marked as not to be given out | NOT TESTED (r125 b3 was not run) |
| A false or borrowed proof | bound to one browser and one word of the server | r125 b5 |
| Two want the last place | one step in the data store | r125 b22 |
| An employee gets past the screen | the service looks at the right again | r126 d1 d2, r95 146 |
| The record of work is changed | each line is tied to the one before | r126 e3 |
| Passwords in the record or in a complaint | never written; taken out before sending | r126 e4, r113 s1 |
| A raised price is taken without a word | asked again; the server decides | r128 a3 u3 |
| Customers open the owner's panel | own login with a second factor | r130 l7 |
| A helper sees too much | each role only the own part | r130 l4 l6 |

What stays:
- Somebody who changes the program in the own browser can change what that computer shows. The practice mode is a hindrance, not a lock.
- On a single computer without the service the record of work is only as safe as the computer itself.
- The program for Windows is not signed.
- The repository can be read by everybody. It holds no key, password, paper or customer data.
- The services were tried only on this computer, not on the internet.
