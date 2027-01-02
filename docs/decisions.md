# Decisions

## 2026-12-31 — product/workflow discussion

- Nook is a separate home catalogue inspired by Basket Buddy. Both knowing what you own and finding where it is matter equally.
- Dependable baseline: single object photo. Multiple objects are supported as an experiment; accuracy and experience must be tested before choosing the default.
- Include experimental hands-free live camera capture in the first build. User points the camera rather than pressing the shutter repeatedly. Try selected frames while preview runs and compare with true live models if useful; no video file required.
- AI proposes details and an icon from a fixed visual vocabulary; exact weight, size and brand are unknown unless supported. User picks the place. Nested places should be possible.
- Friendly illustrated experience, not spreadsheet-like. Dragging with tap alternative. Final visual identity, photos vs icons and thumbnail retention remain open.
- Single-user prototype, eventual shared household access.
- User created GitHub repository jxboi/nook. Name is provisional pending naming checks.
- Reuse Basket Buddy's separation of product vision, design, first slice, logic, decisions, feature checks and owner handover; Builder/Verifier/Judge must be independent. Do not copy approved visuals or grocery-specific implementation.
- Codex default Sol 6.2 Medium; Astra 6.3 Medium for meaningful design, architecture and judgment. Claude Code default Opus 5.6 for design AND main implementation; Sonnet 5.6 only for simpler helpers. Medium where supported.
- Setup is documentation/agent scaffold first. No approved mockups or working app yet. Do not mark features passing or claim live recognition has been tested.

## 2026-12-31 — visual direction

- Owner chose **Sticker album** from three interactive mockups (Open house, Sticker album, Plain words). Its screens: `docs/mockups/first-round/`; look and interaction rules: `docs/design.md`.
- This settles the look and the add, place and find journey. Still open: item photo versus sticker only, first opening, live scan, room and place editing, and how the place list scales.
- The owner then approved starting the first slice, so the build gate is GO.

## 2026-12-31 — first-slice tools

- Vite, React and TypeScript, with Vitest for rules and Playwright for the real app at both phone sizes. Chosen by the builder as small, local and free of accounts or keys; the owner can change it.
- The Rubik font and all drawings are served by the app itself, so it makes no outside requests.
- Recognition sits behind a small `Reader` interface. Only the fake reader exists.
- New items wait under "Not put away yet" until `place-item` is built.

## 2026-12-31 — first look rejected as too busy

- After using the mockups, the owner said the designs are messy, have too many things happening, and are not simple or polished enough: graphics, rooms, menus and search, not only the actions.
- Building is paused. A simpler redesign, `docs/mockups/play/calm.dc.html`, is proposed and **not yet approved**. Do not extend the Sticker album look meanwhile. The rules and reader code already built do not depend on the look.

## 2026-12-31 — simpler look

- The owner's reply to the simpler redesign was "Much better", with nothing named as still off. Read as a yes to the direction, so building resumed in that look. Details can still change.
- Typeface is now Figtree. Drawings live in the page itself, because their shading may not load from a separate file on every phone browser.

## 2026-12-31 — putting away

- An item is saved only once it has a spot, as in the mockup. The temporary Not put away yet group on Home is gone.
- After saving, the app shows the room the item is now in. Opening a room from Home comes with `find-item`.

## 2026-12-31 — finding things

- After Remove, the app stays in the room or search the item was opened from, with Undo. The mockup went Home, where the Undo bar would hide Add.
- Items are kept in the browser's local storage for this slice. The long-term store is still open; see `docs/backend.md`.

## 2027-01-02 — hosting the sample app

- The owner asked to publish the app to GitHub. Read as GitHub Pages, which is free for this public repository. It is live only once the owner turns Pages on and the publishing workflow is merged.
- Only the built app is published, with sample data, the pretend camera and no server. Items stay in each browser, so nothing is shared between devices. Real recognition needs a server and a separate decision.
