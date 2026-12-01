# Quizpository v01 — MVP

[Repository](../../../README.md) · [Architecture](../README.md)

Reconstructed from the last pre-contribution app baseline: `a46264382bc62746e51668def80bde75c28f5000` (*Use a natural fairy-tale line for the pea mascot*). This is a historical model of actual implemented behaviour, not a claim that the models existed at that commit.

The MVP already had practice/exam modes, filters, hints, post-answer concept recaps, local JSON import, answer-type hiding, themes/language choice and browser-local progress. “Minimal” means no shared contribution subsystem; it does not remove study features that already existed.

The static build hardcoded the two ASE source-bank filenames and produced a manifest without a course registry. Pages publication was manually dispatched. There was no `contribute.html`, `contribution-core.mjs`, public issue intake, correction baseline, PR approval bot or `courses.json` registry.

| View | Preview | Editable source |
| --- | --- | --- |
| Use cases | [Preview](diagrams/01-use-cases.svg) | [draw.io](diagrams/01-use-cases.drawio) |
| Context | [Preview](diagrams/02-context.svg) | [draw.io](diagrams/02-context.drawio) |
| Data flow | [Preview](diagrams/03-data-flow.svg) | [draw.io](diagrams/03-data-flow.drawio) |
| Domain classes | [Preview](diagrams/04-domain.svg) | [draw.io](diagrams/04-domain.drawio) |
| Catalogue interface classes | [Preview](diagrams/05-catalogue-contract.svg) | [draw.io](diagrams/05-catalogue-contract.drawio) |
| Components | [Preview](diagrams/06-components.svg) | [draw.io](diagrams/06-components.drawio) |
| Study activity | [Preview](diagrams/07-study-activity.svg) | [draw.io](diagrams/07-study-activity.drawio) |
| Private-import activity | [Preview](diagrams/08-import-activity.svg) | [draw.io](diagrams/08-import-activity.drawio) |
| Study states | [Preview](diagrams/09-study-states.svg) | [draw.io](diagrams/09-study-states.drawio) |
| Practice sequence | [Preview](diagrams/10-study-sequence.svg) | [draw.io](diagrams/10-study-sequence.drawio) |
| Deployment | [Preview](diagrams/11-deployment.svg) | [draw.io](diagrams/11-deployment.drawio) |

## Diagram previews

Select a diagram to open the full-size preview. Editable draw.io sources are linked in the table above.

### Use cases

[![Use cases](diagrams/01-use-cases.svg)](diagrams/01-use-cases.svg)

### Data flow

[![Data flow](diagrams/03-data-flow.svg)](diagrams/03-data-flow.svg)

### Domain class diagram

[![Domain class diagram](diagrams/04-domain.svg)](diagrams/04-domain.svg)

### Catalogue interface classes

[![Catalogue interface classes](diagrams/05-catalogue-contract.svg)](diagrams/05-catalogue-contract.svg)

### Component diagram

[![Component diagram](diagrams/06-components.svg)](diagrams/06-components.svg)

### Activity: studying

[![Activity: studying](diagrams/07-study-activity.svg)](diagrams/07-study-activity.svg)

### Activity: private import

[![Activity: private import](diagrams/08-import-activity.svg)](diagrams/08-import-activity.svg)

Use the [shared use case register](../use-cases.md), [MVP requirements](requirements.md), [traceability](traceability.md) and [notation guide](model-guide.md). [Completed v02 change requests](../change-requests.md) explain the next increment. [v02](../v02/README.md) is the implemented contribution extension, not a replacement of private study.

Native sources and generated previews are checked in together. [Generated acceptance cases](generated/acceptance-cases.md) and their sibling executable test source demonstrate scoring cases from the study-state model.
