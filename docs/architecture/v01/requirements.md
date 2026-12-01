# MVP requirements

[Repository](../../../README.md) · [Architecture](../README.md) · [v01](README.md)

Use cases: UC001 practice, UC002 exam, UC003 private catalogue import, UC004 maintainer publication, UC009 template download. See the [root register](../use-cases.md).

| ID | MVP rule |
| --- | --- |
| R-01 | Anonymous static learning; imported JSON stays private in browser memory. |
| R-02 | Exact stable-ID answer-set scoring; shuffling or hiding answer type cannot change the key. |
| R-03 | Practice hints before checking; explanations/concept recaps after checking; exam feedback after submission. |
| R-07 | Verified/generated source banks form the comprehensive union; provenance does not prove answer correctness. |
| R-08 | Progress is localStorage at the browser origin, keyed by course title and question ID. |
| R-09 | Maintainer edits repository source banks; a manually dispatched Pages workflow tests, builds and deploys static files. |
| R-10 | English/Neon defaults, optional explicit language/theme preferences, mobile layout and text-safe imported content. |

An invalid/oversize/private import or conflicting duplicate ID displays an error and retains the previously loaded catalogue. There is no public add/correct operation, collaboration login, proposal approval rule or server-side student account in this version. R-04/R-05/R-06 are introduced by the v02 contribution scope; they are not retroactively requirements of the MVP.
