# Design rules

How Nook looks, reads and moves. The judge uses these rules and, once approved, the mockups in `docs/mockups/` and working prototypes in `docs/mockups/play/`.

## The rules

1. **Value first.** Make the idea of a useful home catalogue clear before requesting a sign-in, camera permission or a detailed home setup.
2. **Fun to use.** Make the home an inviting illustrated world. Items have distinct recognisable shapes. Playfulness answers an action or communicates something.
3. **Simple, not complicated.** Remove, merge or simplify before adding. Don't add counters, controls or decoration that do not help the person.
4. **One main job per screen.** The capture screen captures, a placement screen places, and finding screens help people find.
5. **Let the design say it.** Use concise, plain words. Avoid repeating the meaning of a picture with a headline, but use words wherever the image might be ambiguous.
6. **Nothing competes with the task.** Prioritise the recognised item, its location and the next action. Keep controls reachable on small phones. Information-heavy lists remain calm.
7. **Even and aligned.** Consistent spacing, readable contrast and deliberate hierarchy.
8. **No manual effort for its own sake.** Allow a user to drag an item to a place or tap to choose it. Never require dragging. Keep editing an AI suggestion simple.
9. **Trust before delight.** An uncertain name, quantity or place is a suggestion, not a fact. An icon is a visual aid, not proof of exact identity.
10. **Works when the home grows.** Group objects by actual places and show detail on demand. Search must not require opening every room or navigating a floor plan.

## Screens to explore

| Screen | Its one job |
|---|---|
| First opening | Explain what Nook does and show value |
| My home | Explore the user's rooms and places |
| Add | Take a photo, choose one or try live scan |
| Recognition | See what was recognised and correct it |
| Put away | Choose its real location |
| Room/container | See what is in a specific place |
| Search | Find an item and its location |
| Item | Identify the specific object, move or remove it |

This list is a starting point, not a mandated navigation structure. Combine steps if a prototype demonstrates less friction. The Sticker album direction is approved; its screens are the reference for add, recognition, put away, search and item. First opening and live scan are not designed yet.

## Visual identity

**Under revision:** the owner found this look messy and too busy on 2026-12-31. A simpler redesign awaits approval; see `docs/decisions.md`. Do not build new screens from the rules below.

The approved direction was **Sticker album** (see `docs/mockups/`):

- Every item is a die-cut sticker: a flat drawing with a white outline and a small shadow, slightly tilted. Things come first; the home is a wall of stickers grouped by room.
- Each room owns one flat colour, used wherever that room appears: Kitchen `#ffd52e`, Bedroom `#ff8f68`, Living room `#7fd6c2`, Storeroom `#aebcff`. The room's name is always written too, so colour never carries meaning alone.
- Blue `#2f49d8` frames the app and marks the main action; ink is `#14194a`. The typeface is Rubik.
- Find and add stay at the bottom, within thumb reach.
- Putting away is one step: drag the sticker to a place, or tap it, from one list of every place grouped by room, then confirm. Holding a sticker near the list's edge scrolls it.
- A double tap never acts twice: a new screen ignores taps for a moment after it appears.
- A saved sticker lands in its room with a short press-down motion, and undo is offered.

Known risks to watch: places are only names, and the one list gets long as a home grows.

Do not copy Basket Buddy's pink palette, mascot, grocery assets or rewards automatically. Show new screens in phone-sized interactive mockups using fictional objects before building them.

## Motion and accessibility

- Drag follows the finger; a dropped item settles naturally into its place.
- Motion responds to an action. Avoid useless simultaneous motion, blocking animations or delaying a ready result.
- Provide tap/keyboard/screen-reader alternatives, large touch targets, visible focus, readable contrast, and reduced-motion support.
- Recognition updates must be understandable without relying on colour or animation.
- Never hide uncertainty, error, empty state or progress behind decoration.

## Wording

Speak like a helpful friend. Prefer ordinary home terms: “Where does it go?”, “Put it away”, “Find something”. These are candidate lines, not approved copy. No AI jargon, raw error payloads, technical identifiers or fake measurements.

## When the app is unsure

Present what it recognises first. Let the person update a name or count, skip an uncertain suggestion, or try another view. Never invent missing objects to make a scan feel successful. Show where a known item was last placed and when recorded where useful.

## Tried and dropped

- 2026-12-31: Open house (rooms you can see into) and Plain words (the home as sentences) were not chosen; the owner picked Sticker album. No reason was given.

Record rejected visual ideas and the reason after each owner review. Do not bring them back unless asked.
