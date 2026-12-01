# Change request register

[Repository](../../README.md) · [Architecture](README.md)

Starting point: **v01 / MVP**. The completed requests below define the design/implementation scope of **v02**. “Completed” means present in the implementation and associated checks, not personally accepted by every user or fully exercised on live teaching data.

| ID | Change request / acceptance criteria | Use cases | Target | Status | Main affected models / implementation |
| --- | --- | --- | --- | --- | --- |
| CR001 | Add a separate public contribution page while keeping anonymous study and its startup path lightweight. | UC001, UC002, UC005-UC008 | v02 | **Completed** | Context, use cases, components, deployment; contribute.html / contribute.mjs. |
| CR002 | Register courses explicitly; isolate source banks per course; build a manifest and namespaced downloads without hardcoding one lecture. | UC004, UC005 | v02 | **Completed** | Domain/interface/data-flow/deployment; courses.json and build.mjs. |
| CR003 | Accept one or many new questions for an existing course, with stable IDs and an inspectable proposal preview. | UC006 | v02 | **Completed** | Interface classes and contribution activity; previewContribution / packageContribution. |
| CR004 | Support explicit corrections with a reason, evidence field and server-retained revision history. | UC007 | v02 | **Completed** | Interface classes, activity, domain history; correction wizard / planContribution. |
| CR005 | Accept complete edited banks as input but publish explicit deltas only. Omitted questions stay; stale/concurrent changes cannot silently overwrite published content. | UC006, UC007 | v02 | **Completed** | DFD, baseline classes and guards; canonical hashes / conflict and omission tests. |
| CR006 | Supply authoring guidance and current-course exports with baseline hashes, alongside the slim template. | UC005-UC007, UC009 | v02 | **Completed** | Interface/export/deployment; generated authoring download and exportCourse. |
| CR007 | Use GitHub-only authenticated intake: prepared attachment → issue → trusted validation → data-only PR and visible proposal link. Require public-publication consent. | UC005-UC007 | v02 | **Completed** | Context, activity, sequence, components; submissions workflow / process-submission. |
| CR008 | Require owner approval of the current proposal SHA and a trusted success status; merge exact SHA and explicitly dispatch Pages. The bot never approves its own proposal. | UC008, UC004 | v02 | **Completed** | State guards, activity, sequence and deployment; approvalDecision / merge adapter. |
| CR009 | Validate identifiers, keys, support-field/source syntax, duplicate patterns and declared-topic representation. Keep source fidelity, answer correctness and sufficient coverage as human review tasks. | UC005-UC008 | v02 | **Completed** | Class constraints, validation activity; contribution validators, tests and review notes. |
| CR010 | Replace the attachment handoff with seamless in-page sign-in/submission using an appropriate authenticated service. Preserve explicit public-review disclosure. | UC005-UC008 | Later / undecided | **Proposed — not implemented** | Would change context, interface/security contracts, sequence, components and deployment. Requires a separate design decision; no backend is provisioned. |
| CR011 | Add shared server-side drafts and collaborative editing across a semester, with ownership, conflict handling and suitable persistence. | UC005-UC007 | Later / undecided | **Proposed — not implemented** | Would add persistence/domain states and access rules. Browser-local private study remains separate. |
| CR012 | Delegate course-specific review to approved maintainers rather than one repository owner, with explicit authorization and audit rules. | UC008 | Later / undecided | **Proposed — not implemented** | Would change actors/roles, approval guards and tests; current owner-only policy must not be described as supporting this. |
| CR013 | Add a guided authoring form for brand-new questions, beyond the existing correction wizard and JSON upload route. | UC005, UC006 | Later / undecided | **Proposed — not implemented** | Would extend authoring activities/UI while retaining the same reviewed delta contract. |

## Evidence and verification limits

v01 code baseline: `a462643`. Contribution implementation starts at `50e5554`; v02 inspection baseline: `bca4f91`. See [v02 traceability](v02/traceability.md) for precise code/test links.

The historical integration check created new-course and correction PRs and confirmed that unapproved content could not merge; those temporary proposals were closed without publication. A real approved merge was not tested by publishing fake teaching content. The approval policy's allowing branch is exercised by unit tests and the model-generated acceptance tests. Future requests are candidates, not a commitment or an extension already shipped.
