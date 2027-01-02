# For the owner

## Current state

Home opens with search, uses muted room colors and highlights the newest object in three-item rooms. The ink Add item button stays below the scrolling grid.

The whole loop works in the app with sample data, a pretend camera and a scripted reader: add, put away, search, open a room, move and remove, all kept after a reload on the same device. It uses the simpler look you called "Much better". Live scan is not built. The build gate is GO for the first slice. Nothing is marked passing unless `features.json` says so.

## Open decisions

- Compare one-item and live scan on actual use; choose default after evidence.
- Decide whether to retain an item thumbnail, with clear privacy controls. No raw video retention.
- Choose recognition provider, its server hosting and budget when needed (the sample app itself is set up for GitHub Pages). No key or paid request is needed for the fake reader.
- Future household membership and sharing details are parked.

## Verification gaps

`add-one`, `place-item` and `find-item` each passed an independent check in desktop Chromium at 390×844 and 320×568, and a design review whose required fixes were made. Known and minor: a very long word can split across lines on the smallest phones. Not tested: a physical phone and its keyboard, Safari, Firefox, or a screen reader. Worth trying on a real phone: tap a room straight after flicking an item quickly, because Chromium sometimes ignored that first tap.

An independent verifier tested the first-round Sticker album mockup, not the simpler one, in desktop Chromium at 390×844 and 320×568 and passed `design-first-slice` at revision 9e68dac. Not tested: a physical phone, its on-screen keyboard, a screen reader, or a real first-time user. For the real app: keep Undo available after moving to another screen (a slow second tap on Remove can lose it in the mockup).

Project agent configuration can be inspected locally. Actual cross-model dispatch, live API bills, physical phone behavior and customer usefulness are unverified. Record the actual model IDs and observed results when tested.

## Setup verification (2026-12-31)

- Local config: all six pairs of agent definitions, both linked skills and all five feature contracts parse and match the intended models. Codex's model cache lists both requested IDs; Claude's official model documentation confirms both requested IDs.
- Codex app-server discovers the project-local Judge and Verifier skills. Its config reader reports the Nook project configuration is disabled until the owner trusts the folder. Until that happens, the user's existing default remains in effect. Open the project in Codex, review/trust its folder, and check that Sol Medium is effective. No global trust or permission settings were changed by setup.
- Claude Code project configuration and role frontmatter were checked statically. Open a new session in the project, review its trust prompt if shown, and check Opus 5.6 Medium; do not claim cross-model dispatch until tested.

The Sea Glass recognition transition uses the demo illustration palette. It does not sample real photos.
