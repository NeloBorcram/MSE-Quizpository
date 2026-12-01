# ADR 0002: Additive contributions with GitHub-only review

Date: 2026-12-01. Status: accepted for the first contribution release.

Readers keep the existing anonymous static learning experience. Contributors use a separate page to prepare additions and explicit corrections. Complete edited banks are accepted as input but converted into deltas; missing questions never imply deletion. A per-question baseline prevents old snapshots from overwriting newer edits. Corrections retain history and require a reason.

GitHub issues act as the authenticated intake and PRs as the approval queue. Trusted main-branch code validates data, runs tests/build and opens a data-only proposal. The owner approves the exact current revision. A review workflow merges eligible owner-approved bot proposals and explicitly starts deployment. Structural checks never substitute for content review.

The first release uses a file attachment handoff to GitHub, with clear publication disclosure and a PR link. This avoids an additional backend/hosting account. A future GitHub App/API can accept the same envelope directly while keeping the preview, conflict rules and approval model. Persistent draft collaboration or richer permissions may justify a database later; neither is needed for this intake.

An explicit course registry replaces hardcoded source-bank paths. Coverage reports count representation of declared syllabus topics; they do not promise complete or correct exam preparation. Existing course data and study-progress keys remain unchanged.
