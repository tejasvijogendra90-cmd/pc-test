# What is left

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `a44efb3`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

## Not passed in the last run
- r54 a: FAIL. FAIL gstr: the line is there :: {"tag":"TR","id":"","d":{},"v":"","t":"बिक्री (B2B + B2C)\t₹500.00\t₹0.00\t₹0.00\t₹0.00","cls":"line knR","seen":true,"tab":"gstr"}
- r115: FAIL. FAIL f1 the notice of what is new waits until the whole app has been read, and then comes :: expected [0,1] · actual [0,0]
- r9: FAIL. FAIL B2 the write fails: told in one language, the new shop stays empty (screen and stored copy) :: ["RB-DB-001: Not saved, nothing changed: could not be written on this computer"]

## PARTIAL
- **A02** I08 Program that lets the app know the computer itself: works and is tested in parts; the finished Setup is not signed and was not run on this computer (see B).
- **A04** J31 Practice data after taking the program off: only when it was put on with our own Setup, and only in the browser in which the page opens.
- **E10** A shop on one computer alone has the same protection: the record is kept, but whoever can open the browser's own tools on that computer could change it; only the server for several computers keeps it apart.
- **F10** Business use of the practice mode made fully impossible: the ordinary ways are closed; a person who changes the program in the own browser can still get around it.
- **F11** Erasing practice data while taking the program off: tested in parts with a stand-in for the finished Setup.
- **G12** Order ended at the gateway itself after its time: our own payment page refuses it; ending it at the gateway needs its test access.
- **H05** Help by video: the page and its place are ready; new videos for customers were not made in this phase.
- **I03** Whether a printer is switched on: a browser does not tell this to an app; the app says so and offers a test page.

## BLOCKED
- **A01** H19 Time for keeping verification papers: set in the panel, erased by itself after it: the owner has to say how many days.
- **A05** L11 Lowest price of an offer: a page for it: works; the owner has to give the lowest price of each plan.
- **A06** B14 GST number, code and rate of the seller: the owner has to give them and have them confirmed; until then only a receipt is made.
- **A07** H09 Words of the letter and the UDIN rule confirmed by an expert: a chartered accountant has to confirm them.
- **A09** M08 Test mode of a real payment gateway: test access is needed.
- **A10** M14 A real mail service: the owner has to choose one; nothing was sent.

## NOT TESTED
- **A11** J26 Real paper: no printer was used.
- **A12** O13 Another computer and another make of browser: only one computer and one make of browser were used.
- **B11** The program as part of one ordinary installation: the finished Setup is blocked by the protection of Windows on this computer because it has no signature; it was not worked around.
- **Q07** Load on the real server: measured on this computer only; nothing was put on the internet.
- **R08** Real second computer: all computers were simulated on one.

## FUTURE PHASE
- **A08** K10 The page about the practice mode on the website: after 1.1.11 is live and with the owner's yes.
- **M04** Finished videos of all twenty subjects: only the scripts and one sample exist; a script is not a video.
- **N14** Work while the app is closed on a single computer: a page in a browser does not run when it is closed; this needs a program that is always on.

## To know
- App 1.1.10, which is live, still has the old fault of joined books until this version goes live.
- Many hours without a pause, Windows 10 and a real shop network were not tested.
