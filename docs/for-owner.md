# For the owner

## Current state

Project foundation prepared. No application has been built. You chose the Sticker album direction; its approved screens are in `docs/mockups/approved/`. Build gate is still DESIGN: say GO to start building the first slice. Nothing is marked passing unless `features.json` says so.

## Open decisions

- Say whether to start building the first slice (changes the gate in AGENTS.md to GO).
- Compare one-item and live scan on actual use; choose default after evidence.
- Decide whether to retain an item thumbnail, with clear privacy controls. No raw video retention.
- Choose first-slice implementation stack, hosting, provider and budget when needed. No key or paid request is needed for the fake reader.
- Future household membership and sharing details are parked.

## Verification gaps

An independent verifier tested the Sticker album mockup in desktop Chromium at 390×844 and 320×568 and passed `design-first-slice` at revision 9e68dac. Not tested: a physical phone, its on-screen keyboard, a screen reader, or a real first-time user. For the real app: keep Undo available after moving to another screen (a slow second tap on Remove can lose it in the mockup).

Project agent configuration can be inspected locally. Actual cross-model dispatch, live API bills, physical phone behavior and customer usefulness are unverified. Record the actual model IDs and observed results when tested.

## Setup verification (2026-12-31)

- Local config: all six pairs of agent definitions, both linked skills and all five feature contracts parse and match the intended models. Codex's model cache lists both requested IDs; Claude's official model documentation confirms both requested IDs.
- Codex app-server discovers the project-local Judge and Verifier skills. Its config reader reports the Nook project configuration is disabled until the owner trusts the folder. Until that happens, the user's existing default remains in effect. Open the project in Codex, review/trust its folder, and check that Sol Medium is effective. No global trust or permission settings were changed by setup.
- Claude Code project configuration and role frontmatter were checked statically. Open a new session in the project, review its trust prompt if shown, and check Opus 5.6 Medium; do not claim cross-model dispatch until tested.
