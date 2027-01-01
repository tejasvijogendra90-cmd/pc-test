# Old bills stay as they were

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-smart-business-bill-designer-phase-02-2-10`, started from `149a0c3`. Last commit of program and tests `00d0673`. App tested (SHA-256) `04dcbe0ea995…`.
- All shops, people and papers are invented.
- Test names such as `r136 b2` are files in `lekha-tests` and the check inside; results: `lekha-tests/results/phase-02-2-10`.

**What is kept with a bill:** the design, the name, address, GSTIN, bank, UPI, logo, signature and terms of its day, the messages, the balance before and after, MRP and expiry of its items. Designs and company details are kept once for all bills that share them.

**What was tried on an old bill, and it stayed the same to the letter:** new name, address, bank, logo, signature and terms; design changed, put away, deleted; customer, item, rate and GST changed; app closed and opened; backup and restore; business changed.

**Corrections:** a corrected bill keeps the design and company of its day; only what was corrected is new.

**An extra copy** with the present details can be made if the person asks for it. The original stays.

**Bills from before this phase** have no kept design. They print in the older plain design. The app does not pretend to know how the company looked then: their name and address come from the present settings, as before.

## The checks

**r136 b: PASS, 15 checks**

- PASS b1 the bill carries design, form and figures of the day
- PASS b2 after a new name, address, bank, logo, signature, terms: the old bill is the same to the letter
- PASS b3 after the design itself is changed, archived and another is the default
- PASS b4 after customer, item name, rate and GST of the item change
- PASS b5 after closing and opening the app (the book is read from the store)
- PASS b6 after a backup is taken and restored
- PASS b7 the same as on the day it was made
- PASS b8 a new bill has the new details and the new design
- PASS b9 the old bill is corrected: its design and the company of that day stay, the quantity is new
- PASS b10 an extra copy with present details can be made, and the original stays
- PASS b11 every form of a design is kept and can be brought back; the bring-back is a new form
- PASS b12 a bill made before this phase keeps the older plain look, also when it is corrected
- PASS b13 the design is deleted for good: the bill made in it still has it
- PASS b14 what bills were made of is never written over: a changed stored form is a new one
- PASS no error in the browser console
