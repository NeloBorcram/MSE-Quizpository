# Model interpretation and notation

[Repository](../../../README.md) · [Architecture](../README.md) · [v02](README.md)

## Scope and model packages

There are three logical concerns: **Study**, **Catalogue**, and **Contribution/Publication**. A concept has one definition and can appear in several views; diagrams are views of these shared concepts rather than independent specifications. The package is a current-state abstraction, not a complete formal UML repository.

The boundary includes browser code and Quizpository-owned workflow scripts. GitHub platform services are outside it. A runner executing owned workflow code is a deployment location for an internal component, while the platform's event/API/hosting services remain external. A supporting actor need not be a human. There is no need to draw both “GitHub” and “GitHub Action” as separate actors for this boundary.

## Reading the notation

| View | Convention |
| --- | --- |
| Use cases | UML actors/ellipses and a named system boundary. Plain associations mean participation, with no sequence implied. |
| Context / DFD | Yourdon-inspired subset: external entity rectangle, process circle/rounded oval, open-ended store, directed named data flow. DFD is not UML. Process numbers identify decomposition, not chronology. |
| Class models | UML classes, associations, multiplicities and black composition diamonds at the owning whole. `/attribute` is derived. Plain associations avoid asserting an unsupported shared lifecycle. |
| Components | `«component»` classifiers and explicit `«interface»` rectangles. Dashed open arrows mean uses; dashed hollow triangles mean realization/provides. File names map these abstractions to code. |
| Activities | Rounded action, filled initial node, diamond decision/merge, bullseye activity final. `[condition]` is a guard. Partitions assign responsibility. These views use control flow; the labelled envelope transfer identifies the data associated with that step, rather than pretending every control arrow is a formal typed object flow. |
| States | Rounded state; transition is triggered by an event and may have a guard/effect. Multi-source lifecycle is a documented abstraction. |
| Sequence | Time downward, dashed lifeline, solid open message arrow, dashed return/data message. Platform triggers are asynchronous. Local work is annotated, not an invented network call. |
| Deployment | Stereotyped device/execution-environment/artifact boxes; dashed links identify delivery/access dependencies. Nesting identifies placement. |

Blue identifies owned software/concepts, green human actions or workflow execution (the stereotype/lane provides the precise meaning), gold data/contracts or a waiting/error condition, and grey external infrastructure. Colour is supplementary: labels, shapes and stereotypes carry meaning without colour. Geometry is editable; colour never changes an approval rule.

## Semantic details that matter

- A **course** is a lecture, e.g. Advanced Software Engineering. A chapter is a subdivision. Questions are identified within a course, and option IDs remain attached to text when shuffled.
- `ChapterDefinition` is optional registry metadata. Current code does not enforce the question's chapter label as a foreign key into that inventory.
- A domain `Question` is conceptual. The source bank and exported copy are separate representations, not a reason to create a runtime class hierarchy.
- `Question` composes its option values and shipped hint/recap values. It is only associated with Course; deletion semantics for copies in history/exports are not implied.
- A question's correct-answer subset has cardinality one for single-select and at least two for multi-select. Published contribution validation permits 2-12 options. Older private imports are more permissive about learning-support fields.
- `StudySupport` represents two roles on a shipped question: `hint` and `conceptSummary`; both reference a PDF filename and one-based page numbers. They do not require a live PDF server.
- `ContributionEnvelope.newCourse` is optional, but required when its `courseId` is not registered. Correction fields are conditional JSON fields, not actual subclass instances.
- An export baseline and correction `baseHash` compare canonical SHA-256 question snapshots. A missing entry in an uploaded bank is never a deletion.
- The comprehensive catalogue is an exact derived union, not an independent editable source or an extra set of questions.
- A state named “Awaiting owner review” is derived from issue/PR/check facts. It is not a stored enum and can become stale; the approval workflow re-fetches the current PR head, reviews, statuses and changed files.
- Structural checks do not prove truthful provenance, source fidelity, correct answers, sufficient learning depth or complete syllabus coverage.

## Abstraction limits

The activity and sequence diagrams omit browser paint events, API pagination, all UI navigation and network retry detail. The study activity includes a compact exam branch but omits early exit/back navigation; see the requirements for those observable behaviours. The DFD separates logical stores hosted on the same GitHub platform, so those boxes do not imply extra servers. Deployment shows node placement; components show code responsibility. These are distinct views of the same implementation.
