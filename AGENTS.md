# REJOBAHI PC: rules for everybody who works on this repository

A product by REJOTEJ SOFTWARE. These rules come from the owner. They are added to, never thinned out.

## Before you begin
1. Read the newest `docs/phase-*/NEXT_SESSION_HANDOVER.md` or `FINAL_REVIEW_HANDOVER*`, and `docs/phase-02-2-11/BASELINE_REPORT.md`.
2. Find what your change touches in `docs/phase-02-2-11/DEPENDENCY_MAP.md` and follow `CHANGE_IMPACT_RULES.md`.

## Never without the owner's own yes
- Merge into `main`, a release tag, going live, changing a live server, buying anything, a real payment or message.
- Removing an approved feature, or changing prices, days of a plan, or the rules of the practice mode.

## Always
- Own branch and own work folder for each phase; small commits that can be taken back.
- Talk to the owner in simple Hindi.
- Data first: an older book must open unchanged. A change of the store format needs a way forward, a way back and a test of both.
- "Saved" is said only after it is stored. No silent error in saving, money, tax or stock.
- Every change goes into both help guides (Hindi and English) and into "What is new", and into the answers of the help centre if a button or a step has changed.
- No key, password, token, customer data or personal papers in this repository. It can be read by everybody.
- No name of another company or product in the app, texts, tests or documents.
- Invented data only. Test browsers use an empty profile and reach no address outside the computer.
- Windows protection is never switched off or worked around.

## Testing
- New work: full tests. Affected parts: their tests. Every phase: the smoke tests (`docs/phase-02-2-11/SMOKE_TESTS.md`).
- A whole check after phase 5, after phase 8 and after phase 12. In between, unaffected old tests are not run again and never deleted.
- The scope grows when the store, sums of money, tax, rights, security or the keyboard engine change, or when the effect is not clear.
- An expected result is not changed only to make a test pass. Results of an older commit are never shown as fresh.
- States to use: COMPLETE, PARTIAL, FAILED, BLOCKED, NOT TESTED, FUTURE PHASE, REFERENCE NOT AVAILABLE. Work with several counters on one computer is called SIMULATED.

## How the app is made
- `index.html` is the whole app. `release.json` and `sw.js` belong to it: after any change run `node tools/release.js` last.
- Tests: `node lekha-tests/all.js <files or groups>`; the head of that file says how.
- Services: `data-service` (several computers of a shop), `commercial-service` (plans, panel, help). Program for Windows: `computer-key`.
