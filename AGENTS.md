# Nook

A phone-first, visual home catalogue: know what you own and where it is.

## Build status: GO

The owner approved starting the first slice on 2026-12-31, and then preferred the simpler second look (`docs/mockups/play/calm.dc.html`) over Sticker album. Build only the scope in `docs/first-slice.md`, one feature at a time. The owner can change the gate back to DESIGN.

## Read before working

- `docs/vision.md`: purpose, non-goals, unresolved hypotheses. Read before planning features.
- `docs/design.md`: experience rules. Read before changing any user-facing screen.
- `docs/first-slice.md` and `features.json`: current scope and acceptance checks.
- `docs/logic.md`: recognition, location, deduplication. Update with changes to behavior.
- `docs/backend.md`: camera, data, provider, privacy and cost boundaries.
- `docs/decisions.md`: choices already made. Don't reopen without evidence.
- `docs/mockups/` and `docs/mockups/play/`: approved pictures and working copies, once available.
- `docs/roadmap.md`, `docs/for-owner.md`: next work and handover.

## Claude and Codex

One canonical AGENTS.md, imported by CLAUDE.md. Shared skills in .agents/skills, linked from .claude/skills. Update paired agent definitions together. The harness-specific configuration owns model names and effort; see docs/agent-workflow.md. Do not change global settings or route silently to a different model.

One builder at a time: check branch/status and coordinate before edits; pull latest main when safe, never clobber uncommitted work. Handover through the repo: update decisions, feature states and owner notes accurately. Work on a branch unless explicitly asked otherwise. Never force push, delete history, or merge/deploy without authority.

## Run one feature at a time

1. Builder reads the first in-scope failing feature, implements only accepted behavior, runs tests and hands off the exact revision.
2. Independent Verifier uses the verifier skill on the real running app; only Verifier changes a feature to passing with evidence.
3. Independent Judge uses the judge skill after the feature checks pass, comparing live UI with approved designs; send findings back to Builder. Nobody grades their own work.
4. Reverify after changes. Stop after three failed attempts at the same check, mark blocked and explain. Do not increase effort to compensate automatically.
5. If no independent reviewer is available, stop with feature failing and give owner a specific next action. Once the agreed slice passes, report, then advance only within approved roadmap scope.

Use scout and test-runner for read-only search and tests; they report, never implement or mark features passing. Keep reports plain: steps, observed outcome, screenshot where relevant, actual test/build/device. Distinguish mock, browser, real device and real provider evidence.

## Guardrails

Use invented demo data; do not commit private photos, home locations, secrets or real catalogue contents. No API spending, new external accounts, real media upload, deployment or publication without owner authorization. Unknown recognition facts stay unknown; user confirms mutations. No video is retained by default. Do not silently claim tests ran or features pass.

## Pull request evidence

For every UI change, embed screenshots or a short demo video in the PR description. Show before and after when useful, use fictional data, identify the device or browser size, and verify that reviewers can see the media on GitHub.
