# For the owner

## Current state

Project foundation prepared. No application has been built. Three interactive mockups (Open house, Sticker album, Plain words) are ready to compare in `docs/mockups/play/`; none is approved. Build gate is DESIGN: settle visually important choices with interactive mockups first. Nothing is marked passing.

## Open decisions

- Choose a visual direction from the three mockups, or name the parts to combine. `design-first-slice` stays failing until then.
- Compare one-item and live scan on actual use; choose default after evidence.
- Decide whether to retain an item thumbnail, with clear privacy controls. No raw video retention.
- Choose first-slice implementation stack, hosting, provider and budget when needed. No key or paid request is needed for the fake reader.
- Future household membership and sharing details are parked.

## Verification gaps

The mockups were run in desktop Chromium at 390×844 and 320×568 by their builder, not on a physical phone, with a screen reader or by an independent reviewer.

Project agent configuration can be inspected locally. Actual cross-model dispatch, live API bills, physical phone behavior and customer usefulness are unverified. Record the actual model IDs and observed results when tested.

## Setup verification (2026-12-31)

- Local config: all six pairs of agent definitions, both linked skills and all five feature contracts parse and match the intended models. Codex's model cache lists both requested IDs; Claude's official model documentation confirms both requested IDs.
- Codex app-server discovers the project-local Judge and Verifier skills. Its config reader reports the Nook project configuration is disabled until the owner trusts the folder. Until that happens, the user's existing default remains in effect. Open the project in Codex, review/trust its folder, and check that Sol Medium is effective. No global trust or permission settings were changed by setup.
- Claude Code project configuration and role frontmatter were checked statically. Open a new session in the project, review its trust prompt if shown, and check Opus 5.6 Medium; do not claim cross-model dispatch until tested.
