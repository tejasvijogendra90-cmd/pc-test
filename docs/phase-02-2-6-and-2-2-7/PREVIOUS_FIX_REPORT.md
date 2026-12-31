# Older shortcomings, tasks 191 to 220

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

| What | Result | Kind of proof |
|---|---|---|
| Demo mark on A4, A5, 58 mm, 80 mm | on every page, readable in grey | PDF pages (r118); real paper NOT TESTED |
| Demo store apart, empty again, no export | holds | browser (r105) |
| Trial prints without the mark | holds | browser (r118, r106) |
| Service killed while 15 clients save, three times | nothing answered was lost, nothing twice, stock agrees | simulated, but really killed (r117) |
| 30 clients save at once from three godowns | 180 of 180 | simulated (r117) |
| One bill saved by 30 at once | 1 kept, 29 told | simulated (r117) |
| Goods without charge in purchase and return | 24 in, 6 out, godowns agree | service (r117) |
| Papers: days to keep, access, cleaning | works; the owner has not chosen the days | service (r103, r104, r107) |

Pictures and PDFs: `print-samples/` (demo and real, colour and grey).

## Checklist for a real printer
For each of A4, A5, 80 mm and 58 mm write the printer, the day and yes or no:
1. The whole width is printed, nothing is cut on the right.
2. Demo: the big DEMO and the line at the foot stand on **every** page, also in black and white.
3. The amounts under the mark can be read.
4. Real app or trial: no DEMO anywhere.
5. Hindi letters and ₹ are right.
6. A bill of many pages: the last page has the total.
7. Print size is 100% ("actual size").

## Plan for 15 real computers
1. One main computer and 15 others (14 are enough if the main one is used too) in one shop network. Set up with `docs/MULTIUSER_NETWORK_SETUP_HI.md`. Use an invented shop.
2. All log in, each with its own name. Expected: 15 of 15 places.
3. Each makes 20 bills within 10 minutes. Expected: 300 bills, 300 different numbers.
4. All open one bill and save it together. Expected: one is kept, the others are told.
5. Pull the network cable of one while a bill is open; put it back. Expected: the bill is still there and stands once.
6. Switch the main computer off at the plug, start it again. Expected: every bill that was shown as saved is there.
7. Compare stock of each godown and the trial balance. A 16th computer can look but not make an entry.

## Plan for 30 real computers
The same with a second licence, then: the 31st may only look; one licence ends (a test date on the test service): 15 work on, nobody loses a half-made entry; measure how long a save takes with all 30 working. More than 2 seconds has to be looked at.

Until these are done, 15 and 30 computers are **simulated only**.
