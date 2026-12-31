# Screens in a real browser

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `db57970`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

Browser: Google Chrome, version 159.0.8154.113, with an empty profile of its own for every test. No personal profile was used.

Each screen was opened at 1024 × 768, 1280 × 720, 1366 × 768, 1600 × 900 and 1920 × 1080, each at 100, 125 and 150%: 15 looks a screen. The test looks for: page wider than the window, buttons outside or cut, one on another, the last button not reachable or covered. The pictures were looked at as well. Size and scaling were set inside the browser; the display of Windows was not changed.

At 1024 × 768 and 150% the list of items of a bill has its own small sideways scroll; the page itself has none.

## O: Looking at the real screens

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| O01 | Prices, demo and first pages | COMPLETE | index.html | r124 s1 to s4 d1 |
| O02 | New company, real and demo | COMPLETE | index.html | r124 t3 d3 |
| O03 | Subscription settings and renewal | COMPLETE | index.html | r124 s7 s8 |
| O04 | Change of plan | COMPLETE | index.html | r124 s9 |
| O05 | Application of an accountant and of a CA | COMPLETE | index.html | r124 s5, r106 h1 |
| O06 | Computers | COMPLETE | index.html | r124 s10 |
| O07 | Payment | COMPLETE | index.html | r124 s6, r106 b2 i1 i2 |
| O08 | Support | COMPLETE | index.html | r124 t1 t2, r115 |
| O09 | Invoice and print preview | COMPLETE | index.html | r124 t6 d4, r106 e3 |
| O10 | Lists, buttons, messages and questions | COMPLETE | index.html | r124, r106, r115 |
| O11 | Shortcuts | COMPLETE | index.html | r63, r114 k1 to k4 |
| O12 | Five sizes of window, each at 100, 125 and 150% | COMPLETE | index.html | r124 |
| O13 | The same on real screens of other computers and on another make of browser (sizes and scaling were set inside one browser) | NOT TESTED | none | none |

## The checks

**r123: PASS, 24 checks**

- PASS a1 the pricing page has the practice button at the very top with its line, and no word on professional prices
- PASS a2 only a small line for accountants and chartered accountants stands at the foot
- PASS b1 before paying: first day, last day and 31 days are shown
- PASS b2 a monthly plan bought directly: the page in Settings shows everything
- PASS b3 the last day on the screen is the last day that can be used, not the day after
- PASS b4 who bought directly is told that the trial was not used, and cannot buy it
- PASS b5 after a paid plan the practice button is gone from every page
- PASS c1 four days before the last day the renewal is closed and its opening date is shown
- PASS c2 three days before the last day it is open; the new plan starts after the last day
- PASS c3 a failed payment changes nothing
- PASS c4 paid: Renewal Scheduled with its days, today's plan goes on, and a second renewal is not offered
- PASS c5 the history shows both purchases and an invoice button for each
- PASS d1 the new plan begins by itself; a bigger one can be taken at once, with the full working before paying
- PASS d2 paid: several computers may work now, and the books are the same
- PASS e1 a new computer waits; the owner sees it with a number, a date and two buttons, and lets it in
- PASS e2 a code for the second browser of this computer is shown for five minutes
- PASS e3 the other browser types that code at the login: it works and no further place is taken
- PASS e4 this browser in place of a stranger: a copied login without the key of the browser is refused
- PASS e5 the word is known only for a short time: after the clock moves the app asks for a new one by itself
- PASS f1 on the waiting computer: entries are closed, the reason and three ways are shown
- PASS f2 the master key lets it in on the spot, and a bill can be saved
- PASS g1 after the last day: old books open, new entries stop, no practice mode is offered
- PASS g2 one minute before midnight of the last day it still worked: the days are whole days of India
- PASS console no error in the browser console

**r124 a: PASS, 13 checks**

- PASS s1 the first page: 15 sizes
- PASS s2 opening an account: 15 sizes
- PASS s3 the master key is shown: 15 sizes
- PASS s4 pricing with the practice button: 15 sizes
- PASS s5 application of an accountant: 15 sizes
- PASS s6 look before you pay: 15 sizes
- PASS s7 My Plan & Subscription in Settings: 15 sizes
- PASS s8 renewal: 15 sizes
- PASS s9 change of plan at once, with its working: 15 sizes
- PASS s10 computers and licences: 15 sizes
- PASS s11 my account: 15 sizes
- PASS s12 a new computer that waits for a yes, both ways opened: 15 sizes
- PASS console no error in the browser console

**r124 b: PASS, 11 checks**

- PASS t1 help centre: 15 sizes
- PASS t2 writing a complaint: 15 sizes
- PASS t3 a new company: 15 sizes
- PASS t0 the menu, the bars and the foot of the app: 15 sizes
- PASS t4 a sale: 15 sizes
- PASS t5 the first page of the app: 15 sizes
- PASS t6 the printed bill before printing: 15 sizes
- PASS n1 renewal is paid, but the app was closed before the answer came: opened again it shows Renewal Scheduled, once
- PASS n2 the internet goes while paying: nothing breaks, bills go on, and after it is back the plan is there
- PASS n3 the plan ends without internet: books stay, new entries stop; with internet and a new plan they go on
- PASS console no error in the browser console

**r124 c: PASS, 13 checks**

- PASS d0 the red bar of the practice mode can be seen and its button pressed, also after scrolling
- PASS d1 practice, home: 15 sizes
- PASS d2 practice, sale: 15 sizes
- PASS d3 practice, companies: 15 sizes
- PASS d4 practice, preview: 15 sizes
- PASS w-hi the web page about the practice mode in hi: 15 sizes
- PASS w-en the web page about the practice mode in en: 15 sizes
- PASS w-m also on a phone nothing is wider than the page
- PASS w-1 the words people search for stand on it in full
- PASS w-2 the button leads to the address of the app itself, and nowhere else
- PASS w-3 it is a draft: closed for search engines, no promise of a place in the search
- PASS w-4 every picture loads and both languages have the same parts
- PASS w-5 the data for search engines is well-formed
