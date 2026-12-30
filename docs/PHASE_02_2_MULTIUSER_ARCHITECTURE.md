# Phase 02.2: work on many computers

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

**State: a prototype for development. It was tested with simulated sessions and separate browser programs on one computer. It was not tested on really separate computers.**

| Way of work | What it is | Internet |
|---|---|---|
| One computer | the app as always, the book in the browser of this computer | not needed |
| Many persons on one computer | staff login of the app, as before | not needed |
| Many computers | one computer of the shop runs the data service, the others open the app from it | not needed, only the network of the shop |

```
app (counter 1) --+
app (counter 2) --+--> data service --> one SQLite file
app (owner)     --+    rights, numbers, stock, trail
```

- A save is **one transaction**: all of it or nothing. The app sends only what changed (`/api/commit`), with an ID of its own, so the same request again gives the same answer and no second bill.
- Each record has a revision. A save made on an older revision of the same field is refused (CLASH); changes of different fields both stay.
- The service gives the voucher number when two ask for the same one, and tells the app.
- The service checks the stock of the godown inside the transaction, so the last piece is sold once.
- Changes come to the other windows by a waiting request (`/api/changes`).
- When the line breaks, the entry waits in that window, is marked as not saved, and is sent once by itself later.
- It answers only `127.0.0.1` and only its own pages. The live server is not touched.

## Not there yet
Opening to the shop network, encryption on that network, starting with the computer, restore and closing a year in shared work, more than one company in one window, the plan and licence over the network.
