# Prints of the demo

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `ea403a1`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

Samples made by the app are in `print-samples`: the demo on A4, A5, 80 mm and 58 mm in colour and in grey, a long bill over several pages, and the same bill of the real app beside it. They are PDF pages and pictures of them. **No printer was used: real paper is NOT TESTED.**

- Printed with "background graphics" off, so the marks do not depend on it.
- Each page has DEMO, FOR EDUCATIONAL PURPOSE ONLY and NOT A VALID BUSINESS DOCUMENT, and a large dark slanting DEMO.
- Name, phone, address, GSTIN, PAN, bank and email are shown as ****; other lines are light grey; no payment QR.

## The checks

**r118: PASS, 14 checks**

- PASS demo A4 every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS demo A4 long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS demo A5 every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS demo A5 long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS demo 80mm every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS demo 80mm long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS demo 58mm every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS demo 58mm long every page: DEMO and the note; in grey the mark is at least twice as dark as the paper, and all other writing is very light (rule of phase 02.2.8)
- PASS size the paper asked for is the paper of the page: A4 210 mm, A5 148 mm, rolls 80 and 58 mm wide
- PASS real A4 the real app prints the same bill without DEMO, and the writing is there
- PASS real A5 the real app prints the same bill without DEMO, and the writing is there
- PASS real 80mm the real app prints the same bill without DEMO, and the writing is there
- PASS real 58mm the real app prints the same bill without DEMO, and the writing is there
- PASS reset after the demo is emptied the real shop is as before

**r122: PASS, 22 checks**

- PASS p-a4 a bill for a real person on a4: the three lines on every page, the identity is ****, no picture
- PASS p-a5 a bill for a real person on a5: the three lines on every page, the identity is ****, no picture
- PASS p-thermal a bill for a real person on thermal: the three lines on every page, the identity is ****, no picture
- PASS p-th58 a bill for a real person on th58: the three lines on every page, the identity is ****, no picture
- PASS p-dot a bill for a real person on dot: the three lines on every page, the identity is ****, no picture
- PASS p-land sideways paper carries the same marks
- PASS p-scr reports and ledgers printed from the screen hide the same identity
- PASS p-prev the preview on the screen shows the same marks and hides the same identity
- PASS p-draw a PDF drawn by the app hides a name that is written into it
- PASS p-pay no payment QR and no usable bank details can be made
