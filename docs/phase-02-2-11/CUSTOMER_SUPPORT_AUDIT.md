# Help centre and complaints

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

**9 runs, 7 passed, 263 checks.**

- 265 answers in 22 subjects: every button, screen and setting named in them was looked for in the app (r129, r141). Two answers were rewritten for this phase: a bill that is not saved, and who changed what.
- 21 codes of faults, 13 own checks, 56 ready answers, 11 exercises: r129, r116, r127.
- Pictures of closed complaints can go by themselves after a number of days set by the owner (r113 w1).
- 20 training subjects: private, on the owner's computer. Finished videos: FUTURE PHASE.

## The checks

**r113: PASS, 64 checks**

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
- PASS w1 pictures of closed complaints go only when the owner has set the days, and only the file: words, number and name stay; an open complaint keeps its picture
- PASS r8 after a restart of the service every complaint is there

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

**r141: PASS, 21 checks**

- PASS t1 the thirteen search words of the brief
- PASS t2 the special fields of the nine businesses are there, on the line or on the bill
- PASS t3 columns batch, making day, expiry, MRP, size, barcode, free quantity, serial, saving can be put on the bill
- PASS t4 forty documents of the brief
- PASS t5 the words that fill themselves
- PASS t6 font, size, bold, italic, underline, colours, border, padding, line space, turning, see-through: each reaches the page
- PASS t7 hidden part: not on the page; first page, last page, every page
- PASS t8 very long customer and item names, in both languages: nothing out of the paper, nothing lost
- PASS t9 a paper without tax: no tax table and no CGST line on it; the rupee sign and Hindi are there
- PASS t10 own size in mm, margins, head and foot height, black and white, larger letters
- PASS t11 watermark and head picture go on the page; a picture is stored once however many bills have it
- PASS t12 the menu of a design: duplicate, lock, favourite, put away, bring back, delete; in use is never put away or deleted
- PASS t13 separate designs for print, PDF, office, transport and thermal
- PASS t14 message only for print or only for PDF
- PASS t15 the business is changed later: new design, books the same, old bill the same; a company without a business works too
- PASS t16 own thing: design from an empty page is drawn and saved
- PASS t17 the year is closed: designs, versions kept with bills, businesses, messages, own fields and choices go along into the new book
- PASS t18 own fields typed in a quotation come along when it becomes a bill
- PASS t20 the same from an order to a bill, from an order to a challan and from a purchase order to a purchase
- PASS t19 the words on the copies: tax invoice, challan, other papers
- PASS no error in the browser console
