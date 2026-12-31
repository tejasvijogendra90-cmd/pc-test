# How the help is built

A product by REJOTEJ SOFTWARE. Version stays 1.1.11 (build and version date unchanged). Not merged into `main`, not live.

- Branch `feature/pc-pricing-support-phase-02-2-6`, started from `1f19dc6`. Last code commit `f08d1b8`. App build tested (SHA-256) `ff60251f7bcf…`.
- All data in the tests is invented. Several "computers" are simulated on one computer unless a line says otherwise.

```
customer's words -> search on this computer -> answer step by step -> solved?
                                                     no -> complaint -> service -> owner's panel -> answer in the app
```
- **Answers:** 124 articles are inside the app, so they need no internet. The owner's own articles come from the service, are kept on the computer, and take the place of a built-in one with the same number.
- **Search:** on the computer. Hindi, English, Hindi in English letters, near spellings, words of the same meaning. No outside service is asked.
- **Complaint:** `commercial-service/support.js`. Kept in the same data file as the accounts; files locked beside it.
- **Later assistant:** one place (`HC_BRAIN`) where another answerer can be put in. Today it only uses the articles.
- **More articles:** one plain text form for each; the form and the search have no fixed number. Speed was measured with 124 (under 60 thousandths of a second), **not** with 1,000.
- **Pictures, video, tour, voice:** the places are in the form and empty.
