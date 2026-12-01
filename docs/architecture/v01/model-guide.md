# MVP model guide

[Repository](../../../README.md) · [Architecture](../README.md) · [v01](README.md)

Use the [shared notation conventions](../v02/model-guide.md) for UML/DFD shapes. Version-specific interpretation:

- The system boundary includes the static study app and its build/publication workflow. GitHub platform and browser APIs provide infrastructure; a student is not authenticated by the application.
- Course is a conceptual subject/title from catalogue data. There is no courses.json or registered ChapterDefinition; chapter labels are carried by questions.
- The class model describes domain concepts/value parts, not a database schema or JavaScript class hierarchy. Progress is an aggregate local record, and the session is in memory.
- Interface classes describe the read-only catalogue/manifest and local progress. Do not add contributionBase, operation deltas, new-course metadata or revision history to this baseline.
- The study activity/state/sequence represent existing behaviour. The second activity describes a private import, not a precursor public-submission feature.
- The import activity abstracts parse/normalization exceptions into a single error outcome. The study state diagram abstracts back navigation/confirmed exit in notes; it is not a complete formal UI statechart.
- Deployment contains a manual test/build/deploy job, not the later issue/PR preparation or approval jobs. There is no always-on API or central learning database.

The same visual notation is reused in [v02](../v02/README.md), so added contracts, actors and components are visible rather than silently projected back into the MVP.
