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

This list is a starting point, not a mandated navigation structure. Combine steps if a prototype demonstrates less friction. The second-round screens are the reference for add, recognition, put away, room, search and item. First opening and live scan are not designed yet.

## Visual identity

The [approved Home design](nook-home-character-design.md) uses a search row, muted room colors, system type and a dark Add item button. Other screens retain their existing controls and white sticker edges.

The original look is the simpler second round (`docs/mockups/play/calm.dc.html`, pictures in `docs/mockups/current/`):

- A plain light page `#f1f2f4`, white cards, ink `#1a1d21`, softer text `#666c75`. Blue `#2f5fd0` is the only accent and marks the main action. The items supply the rest of the colour. The typeface is Figtree.
- Items are redrawn in one style: soft shading, a thin white cut edge and a small shadow, always upright and never tilted.
- Home is a search bar, one card per room showing up to four things, and Add item. For three items only, Home shows the newest large on the left and stacks the other two on the right. Room, place and item detail appears only when opened.
- Search is a plain list: picture, name, where it is.
- Putting away is two short steps, room then spot. Tap or drag to a room.
- One question or action per screen, and no helper text a person can do without.
- A double tap never acts twice: a new screen ignores taps for a moment after it appears.
- A saved item settles into place with a short motion, and undo is offered.

Known risks to watch: how the cards work with many rooms, and two identical items look the same in lists.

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
- 2026-12-31: Sticker album (coloured room bands, tilted stickers, one long list of places). The owner found it messy, with too many things happening, and not simple or polished enough.

Record rejected visual ideas and the reason after each owner review. Do not bring them back unless asked.

## Recognition transition

After capture, fade the camera into warm ivory with a soft glow keyed to the demo drawing. Use teal for the umbrella, slate blue for the charger, amber for the tape measure and neutral gray for an unknown scene. Keep the object visible, show “Identifying item…” and rotate a fine ring only while the reader is pending. Reduced motion keeps the ring static. Carry the glow into review. The “Choose a room” button opens the room picker and requires a nonblank item name. Keep the camera retry path for empty or failed readings.
