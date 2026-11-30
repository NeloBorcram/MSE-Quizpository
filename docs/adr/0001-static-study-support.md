# ADR 0001: Static, source-backed study support

Date: 2026-11-30. Status: accepted for the current MVP.

## Context

Students need both quick feedback and optional context without access to the lecture PDFs. The static app must accept unrelated courses and remain usable on GitHub Pages without credentials or a database.

## Decision

Bundle explanations, literal PDF hints and editorial concept summaries in each catalogue. Keep the existing concise answer rationale and source reference. Offer hints during practice; offer a collapsed native details panel titled Learn the concept after checked practice answers and in submitted exam review. Neither hints nor recaps are shown before exam submission. Native details avoids a modal and works on small screens and with keyboard navigation.

Keep provenance, answer verification and editorial study priority independent. Add optional schema 1.3 fields while continuing to accept older imports. Missing imported learning content is unavailable, never fabricated at runtime. Ship a slim downloadable template covering single and multiple selection. English and Neon are defaults, with explicit saved language/theme choices.

## Consequences

No runtime PDF extraction, AI endpoint, database or account is required. New material requires an authoring and source-review pass; adding a PDF alone cannot produce trusted hints. Bundled excerpts and summaries are public whenever the static site is public. Do not bundle full lecture PDFs without publication authorization. Content remains in its original language when UI language changes.

## Alternatives

Runtime retrieval and generation could automate updates but would require a service, secrets, cost controls and a source-quality workflow. Shared submissions and database-backed editing remain outside this MVP.

See ../catalogue-authoring.md for the repeatable workflow.

## Answer presentation option (2026-11-30)

Hide answer type presents every question using checkboxes and the same Select all that apply instruction. Default on for mixed catalogues, off for single-answer-only catalogues; an explicit session choice can override it. The canonical answer type and exact-set scoring remain unchanged. Reloading a catalogue recalculates the default; changing UI language preserves the choice. This avoids revealing answer count through the control type.
