# Use case register

[Repository](../../README.md) · [Architecture](README.md)

**v01 = MVP.** v02 extends it with public contributions. IDs are stable across versions; the small diagram may group UC001/UC002 and UC005/UC006 into one overview ellipse each. The tables hold distinctions/scenarios; ellipses do not encode order.

| ID | Use case | Primary role | v01 / MVP | v02 | Main result |
| --- | --- | --- | --- | --- | --- |
| UC001 | Practise questions | Student | Implemented | Retained | Exact-set scoring, immediate answer explanation, optional hint/concept recap, browser-local progress. |
| UC002 | Take a practice exam | Student | Implemented | Retained | Answer multiple questions; see correctness and concept recaps after submission. |
| UC003 | Import a private question catalogue | Student | Implemented | Retained | Use compatible local JSON without publishing it; failed import retains the prior catalogue. |
| UC004 | Maintain and publish shipped catalogues | Maintainer | Implemented, manual source editing + workflow dispatch | Extended with course registry and push/review publication | Valid source banks and a static deployed learning site. |
| UC005 | Propose a new course | Contributor | Not available | Implemented | Reviewed proposal with course metadata and initial questions; no direct publication. |
| UC006 | Propose additional questions | Contributor | Not available | Implemented | One or many explicit additions to an existing course. |
| UC007 | Propose a question/answer correction | Contributor | Not available through the app | Implemented | Explicit supported correction with reason, baseline protection and retained prior content. |
| UC008 | Review and approve a public proposal | Maintainer | No managed contribution route | Implemented | Review current data-only PR; eligible current-SHA approval permits merge and Pages publication. |
| UC009 | Obtain catalogue authoring material | Student / Contributor / Maintainer | Slim example template | Extended | Template plus authoring guide and current-course export with correction baseline. |

The same person may act as Student, Contributor and Maintainer. GitHub platform is an external supporting system. Repository-owned workflows are internal components, not independent human roles. Anonymous study needs no sign-in; contribution handoff uses GitHub's own UI and account.

Implementation/version status is separate from individual acceptance testing. The register does not claim that every contributor has tried the feature or that structural validation establishes answer correctness.
