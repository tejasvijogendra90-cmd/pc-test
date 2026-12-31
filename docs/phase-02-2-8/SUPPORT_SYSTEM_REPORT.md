# Help centre and complaints

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-commercial-demo-phase-02-2-8`, started from `1658606`. Last commit of program and tests `db57970`. App tested (SHA-256) `faa54278ca20…`.
- All people, shops, payments and papers in the tests are invented. Several computers are simulated on one computer.
- Test names such as `r121 e1` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-8`.

Looked at again: complaint with number, state and picture; answers without internet; priority; repeated problems; ready answers; close and open again. 126 answers in Hindi and English (two new ones: change of plan, second browser). No paid assistant and no remote control is switched on.

## The checks

**r113: PASS, 63 checks**

- PASS n1 a complaint gets its own number of the year and starts as OPEN
- PASS n2 the customer is told that it is noted, with the number and no promise of an hour
- PASS n3 the next one has the next number
- PASS n4 the same press sent again (lost answer) is the same complaint
- PASS n5 the same words within a day do not make a second complaint
- PASS n6 five presses at the same moment make one
- PASS n7 numbers of twenty complaints at the same moment are all different and without a gap
- PASS n8 too short or without a title: said clearly
- PASS s1 passwords, codes, card and identity numbers are taken out: 10 ways of writing
- PASS s2 ordinary words, amounts, dates, bill numbers and the word "password" in a question stay
- PASS s3 the server takes them out too, even if the app did not
- PASS s4 the technical report comes only with the person's consent, and without mobile, email or GSTIN
- PASS s5 a whole book cannot be sent as a technical report: it is cut at 20,000 letters
- PASS f1 a picture is added, and read back by its owner exactly
- PASS f2 a short recording (WEBM or MP4) is taken
- PASS f3 a program, a page and an empty file are refused, whatever their name
- PASS f4 a picture over 5 MB is refused
- PASS f5 on the disk the file is locked: the picture cannot be read there
- PASS f6 not more than five files in one complaint
- PASS i1 another customer cannot read, answer, close or add to it, nor open its file
- PASS i2 nor by its number, and nobody without a login
- PASS i3 each sees only the own list
- PASS i4 the owner's door: someone without the right sees no complaint and no file
- PASS i5 private notes never reach the customer
- PASS t1 the owner takes it, answers in the same complaint; the customer reads it there
- PASS t2 waiting for the customer; the customer writes and it goes on
- PASS t3 waiting for the next update
- PASS t4 solved by the owner, the customer agrees and is content: closed with 5
- PASS t5 closed wrongly: the customer opens it again, the old answers are still there
- PASS t6 the history has every state with its time
- PASS t7 the same message pressed twice stands once
- PASS t8 a solved complaint closes itself after 7 days
- PASS p1 the first priority from kind and words
- PASS p2 money taken and no licence: found from the payments too, not only from the words
- PASS p3 the owner changes the priority only with a reason, and the reason stays
- PASS p4 the serious ones stand on top
- PASS p5 a serious complaint is not closed by the owner alone: the customer is asked, and only the yes closes it
- PASS p6 and it never closes by itself, even after 60 days
- PASS p7 the customer says yes: now it is closed
- PASS g1 four complaints about the same thing are found
- PASS g2 joined under one name
- PASS g3 one answer: first only shown, nothing sent
- PASS g4 then sent to each one apart, in the own language; no name of another customer in it
- PASS g5 the complaints of the group are now solved, and the group is done
- PASS d1 the figures of the page are the figures of the data
- PASS d2 the summary of the morning has the serious ones first and can be copied
- PASS d3 average time to the first answer and to the solution, content of the customers
- PASS d4 the most frequent problem is the joined one with four
- PASS d5 complaints waiting for seven days stand apart
- PASS d6 found by number, name or mobile; filtered by day and priority
- PASS d7 the plan and payment of the customer stand beside the complaint; amounts, books and passwords do not
- PASS d8 a time for a call is set and seen by the customer
- PASS h1 nothing decided: no hours are claimed
- PASS h2 working hours, holiday and absence each have their own honest word
- PASS h3 a wrong time is refused, and so is anybody without the right
- PASS r1 ready answers are there from the start; the owner adds, changes and removes
- PASS r2 an article from a real complaint: a draft without the customer's name, number or mail
- PASS r3 a draft is not seen by customers; published it is, with its version; the earlier text is kept
- PASS r4 an article without the English part cannot be published
- PASS r5 the report for the repair: number, version, module, steps, expected, real, error, seriousness; without a person's data
- PASS r6 how many helped themselves with an article: counted once each
- PASS r7 every step of the owner is in the record, and the record is whole
- PASS r8 after a restart of the service every complaint is there

**r115: PASS, 25 checks**

- PASS a1 the form opens with 14 subjects and the working hours of the company
- PASS a2 nothing is sent without a title or a clear text
- PASS a3 the page is closed and opened again: what was written is still there
- PASS a4 only pictures and short recordings can be added
- PASS a5 sending: a number is shown, the picture goes too, the draft is empty
- PASS a6 the password was taken out before it left this computer
- PASS a7 the technical part has version, screen and counts, and no name of shop or customer
- PASS a8 the picture opens in the app
- PASS b1 the company asks something: the bar shows 1, the list marks it, the words are seen
- PASS b2 the answer of the customer goes, without a one-time code written in it
- PASS b3 "solved" by the company is only asked; the customer says no: open again
- PASS b4 the customer says yes: closed, and gives four stars
- PASS c1 no internet: the complaint is kept here and says so
- PASS c2 the answers of the help centre and the search work without internet
- PASS c3 the internet is back: it goes by itself, once
- PASS c4 the answer of the server is lost after it has noted the complaint: no second one is made
- PASS c5 without the yes to sending by itself: it waits when the internet is back, and goes at "Send now"
- PASS d1 what people say about answers reaches the company as counts
- PASS d2 an answer written by the company is in the app, found by search, and opens without internet
- PASS e1 another customer on this computer sees none of these complaints
- PASS e2 an idea is sent from its own page
- PASS e3 code in a complaint stays text on the screen
- PASS e4 the screens in English have no Hindi of our own
- PASS f1 the notice of what is new waits until the whole app has been read, and then comes
- PASS console no error in the browser console
