# Help, checking and complaints

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `e33e6f5`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

The search works with words and rules inside the app; no outside service and no cost. Nothing is sent to customers by itself.

## H: Help centre

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| H01 | Find my trouble, learn, questions | COMPLETE | index.html, commercial-service | r129 h1 h7, r113 |
| H02 | Check it myself | COMPLETE | index.html | r129 i0 to i11 |
| H03 | Make a complaint, my complaints, state | COMPLETE | index.html | r130 s1 to s7, r113 |
| H04 | Add a picture | COMPLETE | index.html | r113, r115 |
| H05 | Help by video (the page and its place are ready; new videos for customers were not made in this phase) | PARTIAL | index.html | r129 h7 |
| H06 | Help by email, news of updates | COMPLETE | index.html | r129 h7 |
| H07 | Simple Hindi and English | COMPLETE | index.html | r129 h3 i11, r134 |
| H08 | Search in one's own words, also Hindi in English letters | COMPLETE | index.html | r129 h5 |
| H09 | Search needs no outside service | COMPLETE | index.html | r129 h5 (no internet) |
| H10 | At least 250 answers without repeats | COMPLETE | index.html | r129 h1 h2 |
| H11 | All twenty subjects | COMPLETE | index.html | r129 h4 |
| H12 | Cause, steps and the way to a complaint in each | COMPLETE | index.html | r129 h3 |
| H13 | Nothing is said that the app cannot do | COMPLETE | help sources | r129 h6, read through by hand |

## I: Check My Problem

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| I01 | One button | COMPLETE | index.html | r129 h7 i1 |
| I02 | All thirteen checks of the brief | COMPLETE | index.html | r129 i1 to i9 |
| I03 | Whether a printer is switched on (a browser does not tell this to an app; the app says so and offers a test page) | PARTIAL | index.html | r129 i1 |
| I04 | Green, yellow, red in simple words | COMPLETE | index.html | r129 i3 i5 i6 i8 |
| I05 | Short steps where safe | COMPLETE | index.html | r129 i3 |
| I06 | Nothing in the books is changed | COMPLETE | index.html | r129 i4 |

## J: Complaints

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| J01 | Number such as RB-2027-000001 | COMPLETE | commercial-service/support.js | r130 j1 |
| J02 | The eight states | COMPLETE | commercial-service/support.js | r130 j3 s7 |
| J03 | Five priorities, suggested by the program, changed by the owner | COMPLETE | commercial-service/support.js | r130 j4 |
| J04 | Customer number, plan, version, subject, code, words, picture, date, history | COMPLETE | commercial-service/support.js, panel.js | r130 j5 j2 |
| J05 | No books or private data without permission | COMPLETE | index.html, commercial-service/support.js | r129 i10, r113 s1 s3 |

## K: Automatic help

| No. | Task | State | File | Proof |
|---|---|---|---|---|
| K01 | First answer by itself, in the words of the brief | COMPLETE | commercial-service/support.js | r130 k1 |
| K02 | Likely solutions while writing | COMPLETE | index.html | r130 s1 |
| K03 | "Solved" or "still there" | COMPLETE | index.html | r130 s2 s3 |
| K04 | What was typed goes on into the complaint | COMPLETE | index.html | r130 s2, r129 i10 |
| K05 | The same complaint again is seen; more can be added to it | COMPLETE | commercial-service/support.js, index.html | r130 k2 s4 s5 |
| K06 | Different troubles are not joined | COMPLETE | commercial-service/support.js | r130 k3 s6 |
| K07 | The seven reminders (the need of a backup is told in the customer's own app; the owner's service does not know it) | COMPLETE | commercial-service/desk.js, index.html | r130 m1 m2 m4, r131 a |
| K08 | Nothing is really sent | COMPLETE | commercial-service/desk.js | r130 m3 |
| K09 | At least 50 ready answers | COMPLETE | commercial-service/ready.js | r130 k4 (56) |
| K10 | An answer is changed before sending | COMPLETE | commercial-service/panel.js | r130 d5 |

## The checks

**r130 a: PASS, 25 checks**

- PASS j1 the number is RB, the year and six digits
- PASS j2 the code in the words is noted by itself; the one sent by the app is noted too; a wrong one is not
- PASS j3 the eight states of the brief, one after the other
- PASS j4 the priority is suggested: missing data 1, licence after payment 2, print 3, a question 4, a wish 5
- PASS j5 the owner sees customer number, plan, version, subject, code, date and history in one place
- PASS k1 the first answer comes by itself, in the words of the brief, with the number
- PASS k2 a complaint like an open one of the same customer is found, and nothing is made
- PASS k3 a different trouble is not taken for the same; another customer's complaint is never shown
- PASS k4 at least 50 ready answers in both languages, the subject known; none asks for a secret
- PASS k5 they are put in once only, and one that the owner removed does not come back
- PASS m1 after some days: serious, waiting, long open, payment, and the plan that ends
- PASS m2 in the last three days the same plan says that the next one can be taken
- PASS m3 nothing was sent and nothing was put into the queue of letters by looking
- PASS m4 put off for three days: gone, and back on the fourth
- PASS m5 who has no right for money is not told of payments
- PASS l1 the figures of the day are the figures of the data
- PASS l2 money that was given back is taken off the money of the day
- PASS l3 the summary says it in words and has the serious ones
- PASS l4 each sees only the own part: finance no complaints, support no money, verifier neither
- PASS l5 one box: customer number, company, mobile, email, licence, payment and complaint number each find the right person
- PASS l6 support does not find by payment, finance not by complaint
- PASS l7 an ordinary customer cannot open any of it
- PASS o1 a code tells the owner trouble, likely causes and solution
- PASS o2 and is found by a word too
- PASS u1 the data file of phase 2.2.8 with complaints opens: same rows, same answers, all rights of the table kept, new states possible

**r129: PASS, 24 checks**

- PASS h1 at least 250 answers
- PASS h2 no number, Hindi question or English question stands twice
- PASS h3 each one has question, cause, steps and how to see that it is right, in both languages, with equal steps
- PASS h4 every subject of the brief has answers
- PASS h5 the seven sentences of the brief find the right answer on top
- PASS h6 no answer speaks of the private key or carries a tool or company of others
- PASS h7 the first page has check, video, updates and the address of support
- PASS i0 a bill is made first, so there is a book to look at
- PASS i1 thirteen things are looked at, each with its mark
- PASS i2 the book opens and is whole
- PASS i3 never backed up: said in red, with the way to put it right
- PASS i4 the check changes nothing in the books, neither on the screen nor in the store
- PASS i5 after a backup of today the mark is green
- PASS i6 no internet: a yellow mark, not a red one, and the check still ends
- PASS i7 a clock that is an hour fast is found
- PASS i8 little space: red
- PASS i9 a half-made bill is told
- PASS i10 the result and what was typed go on into the complaint; no name, bill or amount in it
- PASS i11 in English too
- PASS o1 the ten codes of the brief have an explanation, and typing one brings exactly it
- PASS o2 every code that the app can show has its article
- PASS o3 a message with a code is remembered and goes with the technical details
- PASS o4 without the right a page says it with the code
- PASS console no error in the browser console

**r130 b: PASS, 14 checks**

- PASS s1 while the trouble is written the likely answers stand below; one is opened from there
- PASS s2 "still there": nothing has to be written again, and the answer that was tried goes along
- PASS s3 "solved": no complaint is made and the draft is gone
- PASS s4 the same trouble again: the open complaint is shown, and nothing is made yet
- PASS s5 added to it: the words stand in the old complaint
- PASS s6 or "this is a different one": a new complaint
- PASS s7 the state is told in the words of the brief
- PASS d1 the first page has the money, the complaints, the plans that end and the space
- PASS d2 a complaint number typed into the box finds its customer
- PASS d3 reminders: the page says that nothing is sent from it
- PASS d4 the dictionary of codes
- PASS d5 a ready answer: those of the subject first; it is changed before it is sent
- PASS d6 the verification centre shows how many wait
- PASS console no error in the browser console
