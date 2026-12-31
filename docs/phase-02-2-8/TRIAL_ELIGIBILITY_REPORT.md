# Who may have the ₹1 trial

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

The right is kept on the server with the account, and also with the confirmed email. Installing again, another browser or another computer changes nothing. A person who makes a new account with another mobile and another email cannot be recognised for certain; from the third account on one computer the owner is shown it, nobody is refused by the program.

## G: The ₹1 trial

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| G01 | Only 15 days | COMPLETE | commercial-service/plans.js | r102 t3 |
| G02 | Once for a customer | COMPLETE | commercial-service/store.js | r121 g3 g4, r102 t5 |
| G03 | Buying a paid plan first ends the right to the trial | COMPLETE | commercial-service/store.js | r121 g1 |
| G04 | A failed payment does not end it | COMPLETE | commercial-service/store.js | r121 g2 |
| G05 | The right is kept on the server | COMPLETE | commercial-service/store.js | r121 g1 g3 |
| G06 | Installing again gives no new trial | COMPLETE | commercial-service/store.js | r121 g3 |
| G07 | Another browser gives no new trial | COMPLETE | commercial-service/store.js | r121 g3 |
| G08 | Shared computer: different people are let in, from the third on somebody looks | COMPLETE | commercial-service/store.js | r121 g5 |
| G09 | "You did not use your ₹1 trial." in both languages, no button to buy it | COMPLETE | index.html | r123 b4 |
