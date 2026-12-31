# Computers and licences

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

**How a computer is known.** Each browser makes a key that cannot be taken out of it and signs a word of the server. A new computer waits for a yes from one that is joined, or for the master key of the owner. Another browser of the same computer is joined with a code: five minutes, one use, at most three browsers, and the computer has to look the same.

**What a browser alone cannot do.** No web page can prove that two browsers are on one computer. Somebody in the same shop with a computer that looks the same could misuse a code to get a further browser in; this is limited to three and shown to the owner. Copying the whole profile folder of a browser copies its key too. The small program `computer-key` closes this; it is a prototype (r121 i14, i15) and has no installer yet.

## I: Several computers

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| I01 | 15, 30, 45 and 60 computers for one to four licences | COMPLETE | commercial-service/devices.js | r111 k1 to k13 |
| I02 | Another browser of the same computer takes no further place | COMPLETE | commercial-service/devices.js, index.html | r121 i5 i9, r123 e2 e3 |
| I03 | Safe registration of a computer | COMPLETE | commercial-service/devices.js, index.html | r121 i1 to i3 |
| I04 | A new computer needs a yes | COMPLETE | commercial-service/devices.js | r121 i4, r123 e1 |
| I05 | Changing and removing a computer | COMPLETE | commercial-service/devices.js | r111 d2 d3 |
| I06 | A copied registration is refused | COMPLETE | commercial-service/seal.js, devices.js | r121 i1 i2 |
| I07 | No needless tracking of persons | COMPLETE | computer-key, devices.js | read through; only system, number of cores and size of screen in coarse form |
| I08 | Joining with a code, or a small installed program (the code is ready; the program "computer-key" is a prototype without an installer) | PARTIAL | commercial-service/devices.js, computer-key/computer-key.js | r121 i5 to i8, i14 i15 |
| I09 | Computer name, short number, registration date, last active, online, user | COMPLETE | commercial-service/devices.js, index.html | r121 i12, r123 e1 |
| I10 | Remove, block, replace | COMPLETE | commercial-service/devices.js | r111 d2 to d4, r121 i13 |
| I11 | Free places | COMPLETE | index.html | r111 k13, r123 e1 |
| I12 | The 16th computer is offered a second licence | COMPLETE | commercial-service/devices.js, index.html | r111 k3 k6 |
| I13 | Two computers want the last place at one moment: one gets it | COMPLETE | commercial-service/store.js | r121 i11, r111 s1 |
