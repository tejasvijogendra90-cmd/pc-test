# Phase 02.2: ready for a simple and a full screen

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Start of this phase: `3ea2031`. App code tested: `ba7ef1e`. Last code commit: `18506d3`. Branch: `feature/pc-multiuser-automation-phase-02-2`.
- All data in the tests is invented.

There is no switch. **Everything is shown to everyone.** One engine, one book.

`MD_CFG` in `index.html` is one list of what belongs together; `mdSet([...])` hides those fields and menu lines. Nothing calls it today.

| Group | Fields | Menu lines |
|---|---|---|
| vch | sale and purchase type | vch, vset, setl |
| itc | ITC on the purchase | |
| gd | godown | gd, trf |
| usr | | team, users, apr |
| auto | | auto, notif |
| acct | | loan, fasset, accr, doubt, recon |

- Hiding changes no record and no figure (r98): the calculation reads the entry, not the screen.
- It is not a right: who may do what is decided by the roles.
- Charges, GST nature, voucher series and short notes are to be added to the list when the split is made (240).
