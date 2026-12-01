# Lecture basis and diagram choices

[Repository](../../../README.md) · [Architecture](../README.md) · [v02](README.md)

Source material supplied for the Advanced Modeling homework, read on 2026-12-01. Page references below are **one-based PDF pages**, not necessarily printed slide numbers. The PDFs remain outside the repository. The learner's pasted notes were used as context, not as authoritative UML definitions.

| Source | Relevant PDF pages | Application here |
| --- | --- | --- |
| Martin Hasitschka, *The Importance of Visualization*, V200 | 3, 8, 11, 13-15, 22-24 | Choose diagrams for an audience and purpose; use visuals to communicate and discover defects; generate useful artifacts. |
| Same | 26-32 (printed slides 74-80) | State the metamodel; prefer standard notation; keep human-facing diagrams small. |
| Martin Hasitschka, *Diagram Overview*, V120 | 7-14; 16-20 | Use cases show goals/participation, not order or data. Misuse/required-use-case treatments are explicit extensions, not capabilities silently assumed for standard UML. |
| Same | 21-30 (especially 26-29) | DFDs add data and stores; a context diagram is the top-level interface overview. Use context + one decomposed data-flow view. |
| Same | 32-35 (printed slides 53-55) | Domain classes need not be Java/C# classes. Distinguish data at rest and data in transit; show multiplicities and meaningful ownership. |
| Same | 41-42; 47-54 | Components distinguish providing and using interfaces. Behavioural messages must be possible in the structure. Activities show actions and ordering; sequences show message scenarios. |
| Same | 54-58 (printed slides 84-90) | Use proper activity decisions/merges and event-based state transitions. The activity examples and class summary were also visually inspected. |
| Martin Hasitschka, *Model Integration*, V251 | 6; 10-16 | Select views by questions/quality concerns, then define explicit inter-diagram consistency. Lane boundaries may identify interfaces and exchanged data. |
| Same | 19-24; 34 | Shared facts can drift. Combined views can help, but a list of model ingredients still needs a creation/update recipe. |
| Same | 36-38 | The actual homework: create diagrams, define order, consistency, relationships to SE artifacts, QA and generated output. Quizpository replaces the private company example. |
| Same | 41-49 | Separate domain concepts, interface data and design responsibility. Requirements-level activities can treat the system as a black box; our detailed contribution activity is explicitly a design view. |
| Same | 56; 59; 65-74 | Relationships/attributes should serve use cases. Generation must separate generated and handwritten artifacts so regeneration cannot destroy implementation work. |
| Same | 76-89 | Group models into cohesive concerns and avoid diagram overload. |
| Same | 91-94 | Generate test cases as well as automating test execution. Our annotated transitions generate acceptance specifications; typed executable guard checks now accompany the specifications; broader scenario coverage remains a next increment. |

## Why these views

The sources support strong attention to context/data flows, domain classes and activities. They do not establish an objective ranking of the professor's personal favourites. This package emphasizes those views because they directly answer Quizpository's questions.

- **Context + DFD:** distinguish anonymous learning, local data and GitHub exchanges; expose the attachment handoff.
- **Domain class model:** clarify stable question/option identity, provenance versus correctness, and ownership without inventing JavaScript classes.
- **Interface class model:** show the delta and baseline that prevent accidental replacement/deletion.
- **Activity diagrams:** express conditional processing and responsibilities for studying and contributing.
- **State machine:** express review/retry/revision/deployment events. These are derived lifecycle states, not a fictional database column.
- **Component + deployment:** separate code responsibility from runtime placement and external platform services.
- **Sequence:** illustrate the one successful contribution path without trying to carry every failure alternative.
- **Use cases:** retain the requested lightweight overview; do not make a giant ellipse inventory.

No separate ERD is added: Quizpository has no relational database. No separate communication diagram is added: the sequence and component diagrams already answer that small interaction question. A BPMN model could help a future long-running editorial process, but would duplicate the current activity/state views at this scope.
