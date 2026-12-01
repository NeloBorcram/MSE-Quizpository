# Quizpository architecture evolution

Two model baselines describe the same software at two stages. **v01 is the MVP**: anonymous studying, local catalogue import, browser-local progress, and maintainer-operated static publication. **v02 adds reviewed public contributions**, keeping the study experience lightweight.

| Version | Scope | Implementation evidence | Models |
| --- | --- | --- | --- |
| v01 / MVP | Minimal static learning application before public contributions | Git commit `a46264382bc62746e51668def80bde75c28f5000` | [v01 package](v01/README.md) |
| v02 | Current application with contribution preparation, safe deltas, GitHub intake/review and publication | App baseline `bca4f91`; contribution introduced in `50e5554` | [v02 package](v02/README.md) |

These are **retrospectively reconstructed models**, not a claim that the original implementation was generated from them. For the exercise, use v01 as the starting point and the completed v02 change requests as the design brief. Generation performed now is real: the diagrams produce previews, acceptance specifications and executable test source. The existing production code remains handwritten.

## Registers and exercise narrative

- [Use case register](use-cases.md): stable UC001 identifiers, roles, MVP and v02 coverage.
- [Change request register](change-requests.md): CR001 identifiers, completed v02 changes and explicitly unimplemented future ideas.
- [v01 → v02 development exercise](evolution.md): creation/update order, consistency, code impacts and the genuine generation demonstration.
- [Lecture evidence and page references](v02/lecture-basis.md).
- [Detailed model-integration method](v02/model-integration.md).

## Matching diagram types

| View | v01 / MVP | v02 |
| --- | --- | --- |
| Use cases | Study, private import, maintainer publication | Adds contributor and review goals |
| Context | Student, maintainer, GitHub hosting | Adds public contribution/review exchanges |
| Data flow | Catalogue delivery, local import/progress, static build | Adds safe delta preparation, issue/PR stores and approval flow |
| Domain classes | Course as a title, question, option, sources, session, attempts | Adds registry chapter definitions; shared study concepts retained |
| Interface classes | Manifest, catalogue, local progress | Contribution envelope, correction hash, export baseline/history |
| Components | Study UI, pure scoring rules, static build, browser APIs | Adds separate contribution UI/core, planning and platform adapters |
| Study activity | Practice/exam behaviour | Same study behaviour retained |
| Second activity | Private catalogue import | Contribution preparation/review/publication |
| State machine | Study session states | Contribution/revision/deployment states |
| Sequence | Answering in practice | Successful contribution submission |
| Deployment | Browser + manually dispatched static publication | Adds contribution modules and trusted submission/review jobs |

The second activity, state machine and sequence focus on the important use case for each version; a contribution lifecycle is not invented for the MVP. v01 models remain available when reviewing retained study behaviour in v02.

## Generate and verify

```sh
python scripts/architecture.py
python scripts/architecture.py --check
python scripts/architecture.py --version v01 --check
node --test docs/architecture/v01/generated/model.generated.test.mjs docs/architecture/v02/generated/model.generated.test.mjs
```

Each version checks in native editable `.drawio` files, generated SVG previews, and generated test artifacts. READMEs embed previews and link to the native sources. Regeneration changes derived outputs only; it never replaces handwritten application code or question banks.
