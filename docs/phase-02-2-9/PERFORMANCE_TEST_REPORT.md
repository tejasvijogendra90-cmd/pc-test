# How the app does with a big book

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-security-support-automation-phase-02-2-9`, started from `348bae2`. Last commit of program and tests `1616789`. App tested (SHA-256) `824629cc9f9e…`.
- All people, shops, payments and papers in the tests are invented. **Several computers are Simulated on one computer.**
- Test names such as `r125 b4` are files in `lekha-tests` and the check inside; their results are in `lekha-tests/results/phase-02-2-9`.

Measured with `lekha-tests/vol.js` in an own browser with an empty profile, on one computer: 12th Gen Intel(R) Core(TM) i5-1235U, 8 GB memory. Opening contains the start of the page itself and, for small books, a fixed waiting time of about 3 seconds of the app. Another computer gives other figures.

| | 1,000 bills | 10,000 bills | 50,000 bills | 1,00,000 bills | 5,00,000 bills |
|---|---|---|---|---|---|
| Opening, first page ready | 3.1 s | 3.1 s | 3.1 s | 3.3 s | 16.0 s |
| Saving a bill, screen ready | 43 ms | 73 ms | 175 ms | 353 ms | 1.5 s |
| Bill written down | 75 ms | 104 ms | 208 ms | 121 ms | 442 ms |
| Empty page for the next bill | 14 ms | 19 ms | 52 ms | 112 ms | 453 ms |
| Finding a customer | 4 ms | 3 ms | 17 ms | 44 ms | 283 ms |
| List of bills | 34 ms | 54 ms | 135 ms | 262 ms | 954 ms |
| Stock report | 16 ms | 45 ms | 202 ms | 587 ms | 1.5 s |
| Ledger of a customer | 21 ms | 46 ms | 181 ms | 624 ms | 3.0 s |
| Money left at customers | 24 ms | 77 ms | 376 ms | 1.0 s | 9.6 s |
| Trial balance | 22 ms | 103 ms | 717 ms | 2.0 s | 23.7 s |
| Backup: making | 2 ms | 19 ms | 94 ms | 256 ms | 1.7 s |
| Backup: packing | 12 ms | 75 ms | 643 ms | 1.6 s | 9.8 s |
| Restore, with safe copy and check | 308 ms | 737 ms | 2.3 s | 9.6 s | 40.6 s |
| Memory at rest | 9 MB | 24 MB | 94 MB | 281 MB | 1370 MB |
| Memory at the end | 11 MB | 26 MB | 96 MB | 184 MB | 885 MB |
| Size of the book | 0.5 MB | 5.1 MB | 25.9 MB | 52.1 MB | 261.8 MB |
| Stored in the browser | 14 MB | 15.2 MB | 20.7 MB | 27.5 MB | 77.7 MB |
| Backup, packed | 0.1 MB | 0.5 MB | 2.6 MB | 5.3 MB | 26.6 MB |

The run with 5,00,000 bills came to its end. A book of that size needs more than 1 GB of memory at rest; on a computer with 8 GB it is slow and not advised. Closing the year makes the book small again.

## The checks

**r132: PASS, 8 checks**

- PASS v1 the balance of every customer and supplier
- PASS v2 the stock of every item on eight days, at the start and now: the same to the last digit
- PASS v3 the value of the stock by both ways of valuing, with the walk and without it
- PASS v4 cost and profit of what was sold, item looked up either way
- PASS v5 two items with one id: the slow and sure way is used
- PASS v6 free numbers inside the series: the same list as before, holes and deleted ones
- PASS v7 two lakh bills in one series: free numbers, the place of a bill and the cash book work and are quick
- PASS no error in the browser console
