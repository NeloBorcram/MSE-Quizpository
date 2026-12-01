# MVP traceability

[Repository](../../../README.md) · [Architecture](../README.md) · [v01](README.md)

Historical evidence is the file content at commit `a46264382bc62746e51668def80bde75c28f5000`. Current file links are navigation aids only: some files have since gained v02 behaviour.

| Concern / model | Historical implementation evidence |
| --- | --- |
| Study activity/state/sequence; R-02/R-03 | `app.js`: startSession, submitOrAdvance, finishSession, renderQuestion, renderHint, appendConcept. `quiz-core.mjs`: isCorrect and scoreSession. |
| Private-import activity; R-01 | `catalogue-file` change handler: 10 MB per-file check, JSON parsing, normalizeCatalogue, mergeCatalogues, applyCatalogue; catch displays an import error without replacing the prior catalogue. |
| Domain/interface classes | Question-bank JSON; normalizeCatalogue; session object; quizpository.progress.v1 local history. Course identity in stored progress is a title, not a course-registry ID. |
| Components/deployment; R-09 | `apps/quiz/scripts/build.mjs`: fixed two-bank list, flat data paths and manifest. `.github/workflows/pages.yml`: workflow_dispatch only, then tests/build/deploy. |
| Scoring verification | Historical `apps/quiz/tests/quiz-core.test.mjs`: exact-set scoring, stable option identity, duplicate/conflict rejection, progress parsing and source-bank union. |

Inspect without changing the running app:

```sh
git show a462643:apps/quiz/scripts/build.mjs
git show a462643:.github/workflows/pages.yml
git show a462643:apps/quiz/app.js
```

[Generated model cases](generated/acceptance-cases.md) and `generated/model.generated.test.mjs` check two scoring outcomes against the unchanged current pure scoring function. This does not claim that a historical deployment was re-executed or that all UI paths are covered. The [v02 traceability](../v02/traceability.md) covers the added contribution implementation.
