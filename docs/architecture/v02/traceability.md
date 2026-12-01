# Traceability and verification

[Repository](../../../README.md) · [Architecture](../README.md) · [v02](README.md)

Code references are repository-relative and point to the current-state baseline; symbol names are more stable than line numbers. These links provide concrete evidence, not a claim that every possible path is covered.

| Requirement | Model views | Implementation evidence | Verification evidence |
| --- | --- | --- | --- |
| R-01 anonymous static study | 01, 02, 07, 11 | [app.js](../../../apps/quiz/app.js): loadDefaultCatalogue, local import; [build](../../../apps/quiz/scripts/build.mjs) | Static build; manual default-load/import browser flow |
| R-02 exact stable-ID scoring | 04, 07 | [quiz core](../../../apps/quiz/quiz-core.mjs): isCorrect, shuffled; app.js: renderQuestion | [quiz-core tests](../../../apps/quiz/tests/quiz-core.test.mjs): exact set, shuffled options, invalid answer refs |
| R-03 feedback timing | 07 | app.js: submitOrAdvance, finishSession/renderResults, renderHint, concept rendering | Manual practice hint → Check → recap, exam → submission → recap |
| R-04 deltas and baseline | 03, 05, 08 | [contribution core](../../../apps/quiz/contribution-core.mjs): previewContribution, packageContribution, fingerprint; [planner](../../../scripts/contribution-store.mjs): planContribution | [contribution tests](../../../apps/quiz/tests/contributions.test.mjs): omission, older unchanged snapshot, concurrent edits, explicit reason, crafted stale correction |
| R-05 approval gate | 06, 08, 09, 10 | [policy](../../../scripts/approval-policy.mjs): approvalDecision; [merge adapter](../../../scripts/merge-approved-contribution.mjs) | Contribution tests: valid current approval, stale/non-owner/revoked approval, untrusted status, code changes and human PRs; [generated model cases](generated/acceptance-cases.md) |
| R-06 trusted execution/data-only writes | 03, 06, 08, 11 | [submission workflow](../../../.github/workflows/submissions.yml): main checkout; [processor](../../../scripts/process-submission.mjs): attachment/path allowlists; planner path checks | Contribution tests: unsafe course IDs, stale bypass, whitelisted new-course outputs; manual privileged-workflow review |
| R-07 exact union and history | 03, 04, 05 | planner: revisionHistory and comprehensive union; [registry](../../../courses.json) | Quiz-core test: registered source-bank union; contribution test: preserves history and unrelated entries |
| R-08 browser-local progress | 02, 04, 11 | app.js: STORAGE_KEY, recordAnswer, saveProgress; quiz core: parseProgress; [contribution UI](../../../apps/quiz/contribute.mjs): study-origin return link | Quiz-core test: malformed progress sanitization; manual return-to-study origin check |
| R-09 merge versus deployment | 08, 09, 10, 11 | merge adapter: exact SHA + dispatch; [Pages workflow](../../../.github/workflows/pages.yml): build/deploy dependency | Policy unit tests plus manual workflow/deployment inspection; deployment success is not implied by gate success |
| R-10 defaults/mobile/safe text | 01, 07, 11 | app.js DOM rendering; [i18n](../../../apps/quiz/i18n.mjs), [theme](../../../apps/quiz/theme.js), [styles](../../../apps/quiz/styles.css) | Manual mobile/default-language/theme/import inspection |

## Interface mapping

| Model interface | Provider | Consumers |
| --- | --- | --- |
| IQuizRules | quiz-core.mjs | Study UI; contribution validation indirectly uses normalization |
| IDeltaRules | contribution-core.mjs | Contribution UI; contribution-store.mjs; build metadata/export |
| IStaticCatalogue | Generated manifest and bank files delivered by Pages | Study UI and Contribution UI |
| GitHub REST API / events | External GitHub platform | Submission and approval workflow adapters; GitHub's UI supplies sign-in/review |

The readJson injection in `planContribution` separates data planning from network access. The workflow adapter reads latest main and supplies data; the planner cannot select submitted code to execute.

## Checks and limitations

```sh
python scripts/architecture.py --check
node --test apps/quiz/tests/*.test.mjs
node apps/quiz/scripts/build.mjs
```

The application suite is unchanged by the architecture package. The model generator verifies its supported XML/export subset and freshness; it does not prove semantic agreement with all source code. The acceptance document is generated specification; the sibling model.generated.test.mjs provides two executable policy checks. These are separate from the unchanged application suite. Manual checks above are review instructions, not permanent CI coverage claims.

Current integration evidence: new-course and correction proposal workflows were exercised with temporary data-only PRs, and an unapproved proposal was refused by the merge workflow. Test proposals were closed without merging. A real owner-approved automatic merge was not exercised with fake teaching data; the policy's allowing branch is covered by unit tests. The diagrams describe implemented behaviour and this verification limit is retained explicitly.


R-ORDER (UC001 / UC002): domain StudySession.order; study activity prepare-session; `orderQuestions` and `defaultQuestionOrder` in quiz-core; setup selector and shared URL application in app.js; `question-order.test.mjs` and legacy-order/share round trips in `share-setup.test.mjs`.
