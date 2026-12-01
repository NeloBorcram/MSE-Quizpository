# Editable diagrams and previews

[Repository](../../../../README.md) · [Architecture](../../README.md) · [v01](../README.md)

Each numbered `.drawio` file is one editable, uncompressed diagrams.net document. The sibling `.svg` is a generated preview embedded or linked from the architecture READMEs. Check in both so readers can see diagrams on GitHub without running an editor, while contributors can edit native shapes and connectors.

## Editing

1. Open a `.drawio` file in the diagrams.net desktop app, VS Code draw.io extension, or diagrams.net using File → Open from Device. Do not upload lecture PDFs or private company models.
2. Edit the existing shapes/connectors. Keep stable model IDs when possible and keep the system boundary, names and requirement IDs consistent with the other views.
3. Save native **uncompressed XML** (XML export with compression disabled, retaining the `.drawio` extension if needed). The generator rejects compressed pages. Do not replace native editable diagrams with flat imported SVGs.
4. Run `python scripts/architecture.py`, inspect the regenerated SVG, and commit source + preview + generated acceptance case changes together.
5. Run `python scripts/architecture.py --check` to confirm that the checked-in artifacts match their sources.

The repository renderer uses only Python's standard library. Supported: flat absolute-position cells, plain multiline text, rectangles/rounded rectangles/ellipses/rhombi, actor and final-node shapes, open-ended stores, explicitly anchored/polyline edges, dashed lines and UML open/triangle/diamond markers. Keep boundary rectangles before their contents. Component/interface stereotypes are labels on native rectangles. HTML labels, rich-text styling, nested coordinate systems, compressed diagrams, automatic routing and arbitrary shape libraries require a real diagrams.net SVG export instead of this limited renderer; update the renderer before adopting them into this reproducible package.

The limited renderer validates references and text bounds, but the canonical editing experience remains diagrams.net. Native editor re-routing may differ slightly from the deterministic preview; retain explicit waypoints/anchors when adjusting a route. Do not regenerate a model from its preview.

## Transition annotations

The state diagram has custom properties on two connectors. Select the connector and use Edit Data to change `testId`, `requirement`, `testPrecondition`, `testAction` and `testExpected`. Its XML wrapper is a native draw.io `object` with the connector inside it. The generator turns those properties into [acceptance case specifications](../generated/acceptance-cases.md).

These are complete model instances, rather than empty generic templates. Copy a view when a new diagram is needed, then change its concepts, identities and links deliberately. There is one authoritative editable version of each view, not a second model hidden inside a README code block.

## Versioned generation and layout

Run the generator from the repository root; it handles both v01 and v02 by default. Use `--version v01` or `--version v02` to check one baseline. Transition custom properties also include `modelTestKind`, JSON `testInput` and `testExpectedBoolean`; these generate executable checks using fixed scoring/approval imports, not arbitrary model-supplied code. See the [model integration method](../../v02/model-integration.md).

Prefer orthogonal routes, distinct parallel channels and consistent alignment. Keep connectors out of unrelated node interiors; move labels away from bends and arrowheads. Repeated interface classifiers are explicitly labelled as the same interface. In sequence diagrams, a message crossing another participant's lifeline is normal UML notation, not a routing junction.
