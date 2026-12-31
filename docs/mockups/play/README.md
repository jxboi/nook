# Interactive prototypes

The current look is **`calm.dc.html`**, the second round. The three first-round directions below are kept only as a record. Fictional items, a pretend camera and a scripted recogniser; nothing is stored, sent or photographed. Mockups only: do not ship or extend them as the app.

**Second round, current:** `calm.dc.html`, which the owner called "Much better" on 2026-12-31. The owner found the first round messy, too busy and unpolished, so this is a simpler redesign of every screen: rooms as four quiet cards, one accent colour, redrawn items, plain search list, and placing in two short steps (room, then spot).

Open a file in a browser at phone size (no build or server needed). Fonts load from Google Fonts, with fallbacks offline.

| File | Direction | Placing an item | Main tradeoff |
|---|---|---|---|
| `house.dc.html` | Open house: rooms you can see into | Drag or tap a room, then a piece of furniture | Shows *where* best; needs a drawing for every kind of room, and many rooms will not fit one screen |
| `stickers.dc.html` | Sticker album: your things come first, grouped by room | Drag or tap one place from a single list | Shows *what* best and has the fewest steps; places are only names, and the list grows with the home |
| `sentences.dc.html` | Plain words: the home as sentences | Tap to fill the blanks in a sentence, no dragging | Clearest answer to "where is it?"; least playful, and wording needs care in other languages |

Each covers add, an unsure result, correct the name, place (including a nested place), find, move, remove and undo. The camera shows an umbrella, then a charger it is unsure about, then a tape measure; "Point at something else" skips ahead.

Not covered: first opening, live scan, choosing an existing photo, editing rooms, and keeping data after a reload.

`support.js` is a small stand-in for the design canvas's runtime, so the same files work here and on the canvas.
