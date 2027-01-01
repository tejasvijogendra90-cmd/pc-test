# The Setup for Windows

A product by REJOTEJ SOFTWARE. Version stays 1.1.11. Not merged into `main`, not live.

- Branch `feature/pc-complete-audit-phase-02-2-11`, started from `0b81c53`. Last commit of program and tests: `6767d8d`. App tested (SHA-256): `846011a1f4c355b2db54fe49f2c811fa15fe49cc3fd48c3b2c10b1431a2d9f02`.
- Tested 2027-01-01, Google Chrome, version 159.0.8154.113, Node v26.13.0, Windows. All shops, people and payments are invented; several computers are **SIMULATED on one computer**.

| Point | State | Proof or reason |
|---|---|---|
| The Setup is built from its source with the compiler that is part of Windows | COMPLETE | `computer-key/build.cmd`; lekha-tests/ckexe.js builds it in every run |
| No administrator right, files only in the person's own folder | COMPLETE (read in the source) | RejobahiSetup.cs `Folder` |
| Practice data goes by itself when the program is taken off | COMPLETE in the page, NOT TESTED in the finished program | r125 b c6 c6b c7 c7b |
| Real books are never touched by taking it off | COMPLETE in the page | r125 b c7b compares every store before and after |
| The finished Setup was run | **NOT TESTED** | Windows refuses an unsigned program on this computer. That protection was not switched off and not worked around |
| Signature | **BLOCKED** | no certificate; decided by the owner for after the last phase |

## What the uninstaller can and cannot clean
- It opens the app's own page in the **default browser** and that page erases only stores whose name begins with the mark of the practice mode.
- Practice data in another browser, or in another Windows account, is not reached. Reading other programs' data was not tried. There the button "Erase all DEMO data" has to be used first.
- If the page does not answer within 90 seconds, the uninstaller says that the erasing could not be confirmed.
- A link from anywhere else with the same address still asks; nothing is erased without our own uninstaller waiting on the computer.

## EXE and MSIX
| | EXE (now) | MSIX |
|---|---|---|
| Signature | wanted in practice | always required; the publisher in the package must be exactly the name in the certificate |
| Starts with Windows (computer key) | own entry of the person | declared in the package |
| Key store of Windows | works | works; has to be tried in the package |
| Answering the app's page on this computer (127.0.0.1) | works | a packaged full trust program may listen; has to be tried |
| Taking off | our own uninstaller, which erases practice data | Windows removes it; **no program of ours runs then**, so practice data stays in the browser |
| Update | a new Setup | by Windows |

**Recommendation:** stay with the EXE, signed, because of the last but one line. MSIX only if a store asks for it.

## Updates of the app itself
The app is a web page kept by the browser. `sw.js` takes a new version only when every file fits the SHA-256 written in `release.json`; otherwise the old one stays. Proof: r64 c, r42.
