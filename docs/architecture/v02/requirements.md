# Goals, scenarios and acceptance rules

[Repository](../../../README.md) · [Architecture](../README.md) · [v02](README.md)

The small use case diagram is a navigation map. This list holds the scenarios and constraints the ellipses cannot express.

| ID | Role / goal | Main scenario | Relevant alternatives |
| --- | --- | --- | --- |
| UC001 / UC002 | Student practises or takes an exam | Load catalogue, filter questions, start, answer, review results. | Import a private compatible bank; practise mistakes; use a practice hint; finish an exam before seeing feedback; leave/reset the in-memory session. |
| UC005 / UC006 | Contributor proposes a course or additional questions | Select existing/new course, upload questions, inspect delta, select changes, describe contribution, confirm publication consent, attach prepared file to GitHub issue. | Complete edited bank accepted as input; new course needs metadata; invalid/duplicate/stale input requires correction. |
| UC007 | Contributor proposes a correction | Download current bank or select a question in the wizard, provide replacement entry/reason/evidence, explicitly select correction and submit. | Older unchanged snapshots are ignored; concurrent conflicting edits stop submission; unsupported suspected errors can be reported through an ordinary issue. |
| UC008 | Maintainer reviews and publishes | Inspect PR diff, sources and key; approve current revision; eligible workflow merges exact SHA and dispatches Pages. | Request changes/close; stale/non-owner approval cannot authorize; check failures/conflicts block publication; deployment may need retry. |

## Requirements and invariants

| ID | Requirement / acceptance rule |
| --- | --- |
| R-01 | Studying requires no account, backend or runtime AI. A failed remote catalogue load leaves local import available. |
| R-02 | Score against the exact set of stable answer IDs. Display shuffling and hiding answer type cannot change correctness. |
| R-03 | Practice hints are available before checking. Answer explanations and optional concept recaps follow checking; exam feedback is deferred until submission. |
| R-04 | Publication is an explicit add/correct delta. Corrections require a reason and an exact current baseline. Omission never deletes and an unchanged old copy never overwrites newer work. |
| R-05 | Only an eligible bot data-only PR with trusted validation and owner approval on the current SHA can auto-merge. The bot never approves its own proposal. |
| R-06 | Submitted material is JSON data; privileged workflows execute trusted main-branch code, never submitted code. Contributor-controlled paths cannot select arbitrary files. |
| R-07 | Active source banks and the comprehensive union agree; correction history retains prior content. Provenance is distinct from answer correctness. |
| R-08 | Progress is browser-local and keyed by course title and stable question ID. No server account holds results. Changing browser origin changes the storage namespace. |
| R-09 | Publishing requires a successful Pages deployment after merge. “Merged” and “Published” are distinct lifecycle states. |
| R-10 | The UI defaults to English/Neon, adapts to mobile, and permits explicit language/theme choice. Text from uploaded catalogues is rendered safely. |

## Quality concerns

- **Maintainability:** separate study UI, pure scoring rules, contribution validation, file planning and platform adapters; keep model views small and linked to those modules.
- **Reliability:** revalidate against current main, preserve history, require current-SHA approval, and distinguish deployment failures from content review failures.
- **Security:** public data only, path allowlists, no submitted code execution with write credentials, no tokens in the browser, and owner review before publication.
- **Usability:** anonymous learning remains the default path. Contribution preparation is separate and honestly discloses the GitHub attachment step.
- **Performance:** static assets and bundled JSON need no per-answer server round-trip. No measured latency/scale guarantee is claimed by these diagrams.

The models do not claim to encode every UI feature or quality attribute. Requirements without a dedicated diagram are documented here and linked to code; absence of an ellipse is not absence of a requirement.


## R-ORDER: configurable question sequence (UC001 / UC002)

Learning defaults to chapter order with shuffled questions; exams default to a full shuffle. Both modes also allow fully ordered questions. Shared URLs preserve an explicit `order`; missing `order` means random for backward compatibility. Registered course/chapter order is authoritative, with natural chapter ordering for local imports. Apply the question limit after ordering. See `apps/quiz/tests/question-order.test.mjs` and `share-setup.test.mjs`.
