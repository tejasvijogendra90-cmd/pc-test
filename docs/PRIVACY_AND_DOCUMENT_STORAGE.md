# Private data and papers

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-commercial-readiness-phase-02-2-1`, started from `c3c43fe`. Last code commit `1e4f708`. App build tested (SHA-256) `04754745f7ca…`.
- All data in the tests is invented.

- Asked for: only what the account or the check needs. No Aadhaar, no PAN, no bank number.
- Applicants' details and papers lie locked (AES-256-GCM) on the disk. A paper has no public address and is given only to a logged-in person with that right; each look is written down.
- Only real PDF, JPG and PNG up to 5 MB, judged by what is inside the file.
- The QR on the letter shows no name and no contact.
- Passwords are kept only as slow hashes.
- Papers are not in the source code. A data folder inside the source folder is refused.

## The owner has to decide
How long papers are kept after a decision. Until then nothing is deleted by itself. When a time is set, the file is really removed. Before going live the privacy page has to say what is kept, why and how long, and a lawyer should look at it.
