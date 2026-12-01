# Home exercise: evolving MVP v01 into v02

[Repository](../../README.md) · [Architecture](README.md)

This is a teaching reconstruction grounded in actual Git history. Describe the sequence as **the model-driven development approach we propose/demonstrate**, rather than claiming the production feature was originally generated from these models.

## Demonstration sequence

1. Present [v01 / MVP](v01/README.md): static anonymous study, private JSON import and manual catalogue publication. Show its domain model, study/import activities and runtime placement.
2. Introduce [CR001-CR009](change-requests.md) as the v02 change brief. Keep UC001-UC003 stable, extend UC004/UC009, and add UC005-UC008. The use case diagram only needs to change when those external goals/roles change.
3. Update context and data flows: add public proposal data, reasons/evidence, issue/PR review data and publication outcomes. Private learning data still stays local.
4. Update domain/interface models: course registry and optional inventories, explicit add/correct operations, canonical hash baseline and revision history. These model the new contracts without inventing JavaScript classes.
5. Refine the contribution activity and state guards. Connect them to a successful sequence and the separate contribution/automation components. Preserve the existing study activity.
6. Generate SVG previews, human-readable acceptance cases and **executable JavaScript tests from transition annotations**. Run those tests against the implemented scoring and approval functions.
7. Walk the code changes corresponding to the completed CRs. The implementation is evidence of realization; it is not mislabelled as generated production code.
8. Recheck cross-view consistency, the generated diff and test results. Keep v01 frozen as a reference and update v02 for v02 CRs. A future accepted CR gets its own target/version rather than silently changing the MVP.

## What actually gets generated

Each version's state diagram holds reviewable Given/When/Then notes plus typed `modelTestKind`, JSON `testInput` and Boolean `testExpectedBoolean` properties. The generator supports two fixed adapters: scoring (`isCorrect`) and approval (`approvalDecision`). The model supplies concrete inputs and independent expected outcomes; it does not supply executable expressions or production logic.

`scripts/architecture.py` emits the diagrams' SVG previews, `generated/acceptance-cases.md`, and `generated/model.generated.test.mjs`. Each version currently contributes two executable cases. Generated JavaScript imports the existing handwritten production function and checks its result. v01 scoring checks target unchanged scoring semantics in the current code; the historical baseline was inspected, not silently checked out over the working app.

```sh
python scripts/architecture.py
python scripts/architecture.py --check
node --test docs/architecture/v01/generated/model.generated.test.mjs docs/architecture/v02/generated/model.generated.test.mjs
```

This is actual model-based test-source generation, not merely running manually written tests. It covers selected guard/scoring outcomes, not all lifecycle paths. Production app code, schemas and deployment jobs remain handwritten. A more complete generator could add typed stale-approval/revocation/path scenarios later; that is distinct from the completed contribution feature.

## Consistency to show in the presentation

- Every CR identifies affected use cases, views, code and acceptance rules.
- External exchanges in context agree with the decomposed DFD and interface classes.
- Activity partitions agree with actor/component responsibilities; decision alternatives merge without accidental synchronization.
- Sequence messages follow one path of the activity and use existing interfaces.
- State guards agree with explicit requirements and the policy under test.
- Repeated component-interface symbols represent the same classifier, not extra services. Use them to avoid long crossed wires.
- A generated test file is reproducible and separated from handwritten code; changing a model annotation changes the generated artifact on regeneration.

The [lecture source map](v02/lecture-basis.md) and [detailed integration recipe](v02/model-integration.md) supply the remaining homework discussion: diagram choice, creation/update order, model QA and links to other SE artifacts.
