# First slice

Build status: design preparation. The first vertical slice is add one object → confirm → put away → find it again. Start with fictional data and a fake recogniser so design can be tested without a key.

## In scope

- Phone-first experience with a small illustrated home and editable rooms/places.
- One-item capture flow, recognition result with name and visual representation, correction, location selection (tap and optional drag), saved item.
- Browse by room and nested container; search by item name or known descriptive words. Reopen and find a saved object.
- Move/remove an item; reload without losing local state.
- An experimental hands-free scan: while the camera view is open, automatically sample useful frames, recognise items asynchronously and present candidates; no video file. Pause/stop, confirm or discard; test duplicates and multiple items. Live provider work starts only with separate approval and a bounded budget; simulated frames first.
- Design prototypes before implementation decisions; test at 390×844 and 320×568, plus physical phone when available.

## Not in scope

Public release, real shared accounts, payments, valuation, insurance, rewards, barcode databases, automatic floor-plan generation, always-on surveillance, external sync, persistent video. Do not use real household images or paid model calls until authorised.

## Fictional fixtures

Kitchen → Second drawer: blue measuring spoon, corkscrew, white mug. Bedroom → Wardrobe → Top shelf: red backpack. Storeroom → Blue box: camping stove, torch, two identical-looking silver tent pegs. Living room: television. Another white mug in the Bedroom.

Use these to test exact object vs category, distinct identical objects, repeated viewpoints, occlusion, correction, moving and removal. Show a demo home as demo data only.
