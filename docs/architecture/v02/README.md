# Quizpository architecture and model integration

[Repository](../../../README.md) · [Architecture](../README.md)

**v02 — reviewed contributions.** Reconstructed current-state baseline: application commit `bca4f91`, inspected 2026-12-01. This package describes the deployed static study app and GitHub-only contribution route. It does not introduce a database, custom login, new review rules or a new course catalogue.

The system boundary includes Quizpository's browser modules and repository-owned workflow code. GitHub's platform APIs, authentication, persistence and hosting are external services. Therefore **GitHub platform** is a supporting actor in the small use case view; an owned Actions workflow is an internal component, not another user. Student, Contributor and Maintainer are roles; the same person can perform several roles.

## Read the models

| View | Question it answers | Editable source |
| --- | --- | --- |
| [01 Use cases](diagrams/01-use-cases.svg) | Which user goals are supported? | [draw.io](diagrams/01-use-cases.drawio) |
| [02 Context](diagrams/02-context.svg) | What crosses the system boundary? | [draw.io](diagrams/02-context.drawio) |
| [03 Data flow](diagrams/03-data-flow.svg) | How do data move between responsibilities and stores? | [draw.io](diagrams/03-data-flow.drawio) |
| [04 Domain classes](diagrams/04-domain.svg) | What do course, question, option and study progress mean? | [draw.io](diagrams/04-domain.drawio) |
| [05 Contribution interface classes](diagrams/05-contribution-contract.svg) | What information is exchanged in an export or delta? | [draw.io](diagrams/05-contribution-contract.drawio) |
| [06 Components](diagrams/06-components.svg) | Which modules provide and use which interfaces? | [draw.io](diagrams/06-components.drawio) |
| [07 Study activity](diagrams/07-study-activity.svg) | How does practice differ from taking an exam? | [draw.io](diagrams/07-study-activity.drawio) |
| [08 Contribution activity](diagrams/08-contribution-activity.svg) | What happens through validation, correction, review and publication? | [draw.io](diagrams/08-contribution-activity.drawio) |
| [09 Contribution states](diagrams/09-contribution-states.svg) | How do events affect proposal/publication status? | [draw.io](diagrams/09-contribution-states.drawio) |
| [10 Submission sequence](diagrams/10-submission-sequence.svg) | Which participant sends which message on the successful path? | [draw.io](diagrams/10-submission-sequence.drawio) |
| [11 Deployment](diagrams/11-deployment.svg) | Where do code, files and stored data run/live? | [draw.io](diagrams/11-deployment.drawio) |

## Diagram previews

Select a diagram to open the full-size preview. Editable draw.io sources are linked in the table above.

### Use cases

[![Use cases](diagrams/01-use-cases.svg)](diagrams/01-use-cases.svg)

### System context

[![System context](diagrams/02-context.svg)](diagrams/02-context.svg)

### Data flow

[![Data flow](diagrams/03-data-flow.svg)](diagrams/03-data-flow.svg)

### Domain class diagram

[![Domain class diagram](diagrams/04-domain.svg)](diagrams/04-domain.svg)

### Contribution interface classes

[![Contribution interface classes](diagrams/05-contribution-contract.svg)](diagrams/05-contribution-contract.svg)

### Component diagram

[![Component diagram](diagrams/06-components.svg)](diagrams/06-components.svg)

### Activity: studying

[![Activity: studying](diagrams/07-study-activity.svg)](diagrams/07-study-activity.svg)

### Activity: contributions

[![Activity: contributions](diagrams/08-contribution-activity.svg)](diagrams/08-contribution-activity.svg)

## Documentation map

- [Notation, boundaries and interpretation](model-guide.md): metamodel conventions and deliberate simplifications.
- [Use cases and requirements](requirements.md): scenarios, acceptance rules and quality concerns.
- [Creation, update, consistency and generation method](model-integration.md): maintaining models alongside requirements, code and tests.
- [Traceability to code and tests](traceability.md): model-to-implementation links and QA limits.
- [Generated acceptance cases](generated/acceptance-cases.md): an actual model-to-artifact example.
- [Diagram editing instructions](diagrams/README.md): editable files, regeneration and review.

The `.drawio` files are checked-in **concrete models**, and can also be copied as starting points for a new view. They are separate from Markdown; READMEs embed their generated SVG previews and link to the editable source. There are no duplicate Mermaid versions to maintain. Full lecture PDFs and private lecture notes are not copied into this repository.

## Reproduce the generated artifacts

From the repository root, using Python 3.10+ and its standard library:

```sh
python scripts/architecture.py
python scripts/architecture.py --check
```

The generator reads native uncompressed `.drawio` XML and emits SVGs plus acceptance case specifications from annotated state transitions. It supports the deliberately small drawing subset documented in the editing guide. It does not implement a full UML semantic validator or a general draw.io renderer.

## Version and change tracking

This is the v02 extension of [v01 / MVP](../v01/README.md). [UC001 register](../use-cases.md) and [CR001 register](../change-requests.md) identify retained behaviour, completed changes and unimplemented future candidates. The component view deliberately repeats interface classifiers to avoid long crossed connectors; repeated boxes are not separate runtime services.

The state model also produces `generated/model.generated.test.mjs`, using typed JSON input and Boolean expected-result properties. Run it with the v01 generated tests using the commands in the [architecture overview](../README.md).
