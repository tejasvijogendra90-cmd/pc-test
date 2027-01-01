# Screens in a real browser

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

Browser: Google Chrome, version 159.0.8154.113, with an empty profile of its own for every test. No personal profile was used.

Each screen was opened at 1024 × 768, 1280 × 720, 1366 × 768, 1600 × 900 and 1920 × 1080, each at 100, 125 and 150%: 15 looks a screen, in Hindi and English for the new screens of the app. The test looks for: page wider than the window, buttons outside or cut, one on another, the last button not reachable or covered. Size and scaling were set inside the browser; the display of Windows was not changed. Another make of browser: NOT TESTED.

## The checks

**r134 a: PASS, 11 checks**

- PASS a1-hi Check My Problem with its result: 15 sizes
- PASS a2-hi the complaint form with likely answers: 15 sizes
- PASS a3-hi an open complaint like this one: 15 sizes
- PASS a4-hi cash book with the match of the cash: 15 sizes
- PASS a5-hi automations: ready list, and what works while the app is closed: 15 sizes
- PASS a1-en Check My Problem with its result: 15 sizes
- PASS a2-en the complaint form with likely answers: 15 sizes
- PASS a3-en an open complaint like this one: 15 sizes
- PASS a4-en cash book with the match of the cash: 15 sizes
- PASS a5-en automations: ready list, and what works while the app is closed: 15 sizes
- PASS console no error in the browser console

**r134 b: PASS, 8 checks**

- PASS b1 summary of the day: 15 sizes
- PASS b2 the one search box with results: 15 sizes
- PASS b3 reminders: 15 sizes
- PASS b4 numbers of faults: 15 sizes
- PASS b5 verification centre: 15 sizes
- PASS b6 one complaint: 15 sizes
- PASS b7 ready answers to choose from: 15 sizes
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

**r119 a: PASS, 11 checks**

- PASS help home in all 12 sizes
- PASS search in all 12 sizes
- PASS one answer in all 12 sizes
- PASS complaint form in all 12 sizes
- PASS idea form in all 12 sizes
- PASS list of complaints in all 12 sizes
- PASS one complaint in all 12 sizes
- PASS help over the sale screen in all 12 sizes
- PASS plans in all 12 sizes
- PASS computers and licences in all 12 sizes
- PASS console no error in the browser console

**r119 b: PASS, 11 checks**

- PASS help home in all 12 sizes
- PASS search in all 12 sizes
- PASS one answer in all 12 sizes
- PASS complaint form in all 12 sizes
- PASS idea form in all 12 sizes
- PASS list of complaints in all 12 sizes
- PASS one complaint in all 12 sizes
- PASS help over the sale screen in all 12 sizes
- PASS plans in all 12 sizes
- PASS computers and licences in all 12 sizes
- PASS console no error in the browser console

**r119 c: PASS, 12 checks**

- PASS new offer in all 12 sizes
- PASS one offer in all 12 sizes
- PASS offers in all 12 sizes
- PASS morning page in all 12 sizes
- PASS list of complaints in all 12 sizes
- PASS articles in all 12 sizes
- PASS ready answers in all 12 sizes
- PASS hours and holidays in all 12 sizes
- PASS one complaint in all 12 sizes
- PASS summary in all 12 sizes
- PASS payments in all 12 sizes
- PASS prices and settings in all 12 sizes
