# Model integration method

[Repository](../../../README.md) · [Architecture](../README.md) · [v02](README.md)

This is the project's recipe for using models, based on the six homework prompts in *Model Integration*, PDF pages 37-38. The diagrams are current-state models; the generation extension at the end is a proposed next increment.

## 1. Which diagrams, and why?

The [architecture index](README.md) contains eleven concrete editable views. Context/DFD answer interface and data questions; the domain/interface class models establish shared concepts and contracts; activities carry the detailed behaviour; the state machine carries events; components, deployment and the successful sequence connect the domain to implementation. The small use case diagram is retained as a goal overview, not expanded into a complete specification.

## 2. Creation order

1. Establish scope/boundary, roles, quality concerns and the use case list. Draw the small use case overview.
2. Draw the context diagram. Name every external data exchange before decomposing internals.
3. Build the domain class model early: stable identity, multiplicities, owned values and derived values.
4. Decompose the context into the level-1 DFD and the contribution interface classes. Check that data flows and stores have defined contents.
5. Draw the study and contribution activities. Add guarded alternatives and responsibility partitions; keep sequential work sequential instead of inserting decorative forks.
6. Draw the contribution state machine for review/revision/deployment events. Cross-check guards against requirements.
7. Map responsibilities/interfaces to components and placement to deployment nodes. Create the one successful sequence from the activity; do not create an independent, contradictory happy path.
8. Link model elements to implementation and tests. Generate previews and acceptance cases, inspect the diagrams, then review the model package together with the code.

This is an iterative order, not a waterfall rule. Discovering an unknown input in an activity can require returning to the context or class model. For this existing system, code inspection is the evidence for the initial reverse-engineered baseline.

## 3. Update order

Start with the changed requirement and update the view that owns the fact, then its dependants:

| Change trigger | Update first | Then inspect/update |
| --- | --- | --- |
| New external participant or exchange | Context + use case list | DFD, interface classes, components, activities, sequence, deployment if placement changes |
| Question/export/delta field changes | Domain/interface class model | Contract docs, DFD payloads, validators, export/build, UI, tests |
| Different approval/revision rule | Requirements + state-machine guard | Contribution activity, sequence, approval policy, acceptance cases and executable tests |
| Different processing sequence | Activity | DFD if data changes, component interfaces, sequence, tests |
| Moving hosting/storage | Deployment + context | Components, trust boundaries, persistence rules and browser-origin/progress tests |
| Styling-only change | UI implementation | No semantic diagram update unless a modelled interaction changes |

The use case overview stays unchanged while goals and roles stay unchanged. A new technical check is not automatically a new user goal. Make diagram, documentation, generated artifact and implementation changes in the same reviewed change set.

## 4. Consistency and links to other SE artifacts

| Rule | Concrete check |
| --- | --- |
| C-01: One system boundary vocabulary | “GitHub platform” is external; owned workflows are internal in context, components, activities, sequence and deployment. |
| C-02: Balance context and DFD | All external inputs/outputs in context appear in the level-1 responsibilities; internal stores do not invent external participants. The DFD decomposes information, not execution order. |
| C-03: Data flow has a defined shape | ContributionEnvelope, Question, CourseExport and ContributionBase in interface classes correspond to actual fields/functions. Logical catalogue stores map to registered source banks. |
| C-04: Message is structurally possible | Each sequence participant maps to a component, actor or external service. Each software interaction uses a documented interface/platform event; no direct UI-to-repository write is invented. |
| C-05: Scenario follows the activity | Successful sequence proceeds through local preparation, explicit handoff, trusted server validation, review, merge and deployment. Failure alternatives live in the activity/state models. |
| C-06: State guard has an implementation | Current-SHA owner approval, trusted status and data-only PR eligibility map to approvalDecision; exact-SHA merge is enforced by the platform adapter. |
| C-07: Associations/multiplicities match data | Answer IDs reference present options, shipped questions have learning support, baseline maps use stable IDs; optional chapter inventories remain optional. |
| C-08: Derived data has one source | Source banks own questions; comprehensive and exported files are derived. SVG previews and generated acceptance cases are derived from editable draw.io sources. |
| C-09: Requirement has a verification link | Each R-ID maps to code/test evidence in traceability. Automated structural checks do not replace manual source/answer review. |

Stories, issues and PRs should reference a UC-ID and R-ID when applicable. ADRs explain *why* a decision was made; these diagrams describe *what currently exists*. Test IDs and code paths provide traceability without pretending every box is a source-language class.

## 5. Model quality assurance

Run `python scripts/architecture.py --check` to parse all diagrams, check cell identities/edge references, validate preview text bounds, and detect stale SVGs or generated cases. Review every regenerated SVG for semantic clarity, labels, clipping and layout. Open changed native files in diagrams.net for ordinary editing; retain uncompressed XML.

Review activities with tokens: a decision selects one guarded outgoing flow, a merge combines alternatives without synchronization, and an activity final terminates the current execution. These models do not introduce concurrency requiring a fork/join. Walk the successful path, invalid input, stale correction, missing approval and deployment failure. Verify every behavioural message against the component/interfaces view and each data structure against the implementation.

Execute the existing Node suite and build after changes affecting data/behaviour. For model-only changes, the generator's check and visual review are the relevant checks. The acceptance document is a specification; its sibling generated JavaScript checks can be run separately. Report executed tests only after running that file. Manual review must still verify source fidelity and answer quality. Automated generation cannot establish lecture completeness.

The preview renderer is a limited project tool, not a UML compliance checker. Cross-view semantic consistency remains a reviewer responsibility; this package does not claim that generic XML parsing proves UML validity.

## 6. What is generated now?

`scripts/architecture.py` reads the checked-in `.drawio` models and produces:

1. Eleven deterministic SVG previews for repository/README viewing.
2. [Acceptance case specifications](generated/acceptance-cases.md) from custom properties on two state transitions (`testId`, `requirement`, `testPrecondition`, `testAction`, `testExpected`). This is model-based **test specification generation**, not just executing handwritten tests.
3. `generated/model.generated.test.mjs` with two executable approval-policy checks, using typed JSON model inputs and Boolean expected results. The production policy remains handwritten.

The model contains the scenario semantics; the generator contains the formatting. Rename/change the transition's test properties in diagrams.net, regenerate, and the acceptance document changes with it. Generated files are separate from handwritten app code and documentation. No “protected regions” or overwriting of handwritten implementations are needed.

## Next increment: expand the executable model cases

1. Extend the existing two typed cases into a fuller guard/scenario metamodel for the approval gate: owner identity, head SHA, review SHA/state, bot identity, trusted status and changed paths. Keep layout coordinates out of that behavioural contract.
2. Express positive and negative scenarios: valid owner approval; absent/non-owner/stale/revoked approval; untrusted status; non-data path; closed/draft/non-bot PR.
3. Generate a transition/decision preview and a separate `*.generated.test.mjs` fixture table from that model.
4. A handwritten adapter supplies representative GitHub objects and calls the existing `approvalDecision`. Assertions compare against independently modelled expected results, rather than generating the production policy and its oracle from the same expressions.
5. Run those generated tests alongside existing tests; deliberately mutate one policy condition in a temporary local experiment to confirm a scenario catches the regression, then restore it.
6. Review model + generated diff + test results together before changing any publication behaviour.

This is a plan to expand the two existing model-generated checks, without changing product behaviour. It gives the homework a small, meaningful generation demonstration without inventing a database or rewriting working code merely to fit a diagram.
