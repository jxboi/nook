# How it works

Adding, putting away, finding, moving and removing are implemented with a fake reader; live scan is proposed. Keep this page in sync with the code once work starts.

```mermaid
flowchart TD
  A[Photo or selected camera frame] --> B[Recognition suggestions]
  B --> C{Already seen in this scan?}
  C -->|Likely same| D[Update candidate, don't count twice]
  C -->|New or unclear| E[Show candidate with uncertainty]
  D --> F[Review]
  E --> F
  F -->|Confirm and place| G[Save item at chosen place]
  F -->|Skip or correct| H[Discard or edit candidate]
  G --> I[Find by name or browse places]
```

## Meaning of a record

- A home contains named places. A place may contain other places. An object can have one last-confirmed place, including “not yet placed”.
- Object ID identifies an individual possession or an explicitly grouped quantity; a matching name or icon alone cannot prove it is the same item.
- A candidate is not a saved object. Only user confirmation commits a record during the prototype.
- An AI description may contain category, visible text, brand if clear, colour and useful observed attributes. Estimates are labelled estimates. Unknown fields stay unknown. Users can correct fields.
- Capture source and time are not location evidence. The user chooses the location; a suggested place must never override that choice.

## Adding and putting away, as built

- The camera opens only when the person taps Add. It is a drawing for now, and no camera permission is requested.
- Each picture has a number. An answer counts only if it is for the current picture and the person is still waiting, so late answers are ignored.
- When the reader is sure, its name is a suggestion that can be changed. When it is not, no name is filled in and the person picks or types one. A blank name cannot be put away.
- Put away asks for the room, then the spot. Nothing is saved until a spot is chosen; then exactly one item is saved there and its room is shown. Every room offers Somewhere else, so a missing spot never blocks saving.
- A room can be tapped, or the item dragged onto it. A drop anywhere else does nothing.
- Cancel at the room question returns home and saves nothing. Back from the spots returns to the rooms.
- Going back to the camera drops the suggestion and saves nothing. Nothing in view, or a failed reading, also returns to the camera, with a message.
- Undo removes the item just put away and returns home. It is offered until the person leaves that room.
- Buttons ignore taps for 0.4 seconds after a new screen appears, or when the check screen turns from a question to a name, so a double tap never acts twice.

## Finding, moving and removing, as built

- Search needs every word typed to match the start of a word in the item's name, its other known words (such as "camping") or its place. Name matches come first, then other words, then place. Case, accents and a plural "s" or "es" are ignored. Before typing, it lists everything by name.
- Only the sample items have other known words. Things the person adds are found by name and place.
- Results show where each thing is, which tells similar items apart. Two identical items in one spot stay two records.
- A thing opened from a room or from search returns there, with the search still filled in and the list where it was.
- Move asks the same room and spot questions, keeps the same record and shows the new room. Undo returns to the item in its old place. Cancel changes nothing.
- Remove happens at once, stays on the same room or search, and offers Undo there. Undo ends when the person leaves that screen.
- Every change is kept in this browser's own storage, on this device only, as names, drawings and places. Nothing is sent. If the browser refuses, the Undo bar says "Could not save" and Home says the change will be lost. Two open tabs do not merge: the last one to change wins.

## Example decisions

| Case | Expected result |
|---|---|
| Camera sees same cup repeatedly | One candidate, unless evidence supports another distinct cup |
| Two similar cups seen together | Two candidates or explicitly grouped quantity; no silent merge |
| A cup is partly hidden | Uncertain candidate or skip; no invented details |
| No useful object visible | No saved object; suggest a different view |
| Move backpack from wardrobe to box | Same item ID, updated place |
| Search “camping” | Return relevant confirmed items and where they were last put |

## Live scan experiment

Compare single photo, sampled frames and (optionally) native live API on the same consented or synthetic fixtures. Sample only distinct stable frames (avoid blur and redundant views); bound concurrency, duration, image size and retries. Use a per-session candidate set plus visual tracking/matching; test mistaken merges as well as duplicate counts. The camera preview remains local; only selected frames leave the phone when permission is granted. Model candidates have stable session IDs; out-of-order responses must not resurrect discarded items or alter saved locations. Stop capture when the user leaves the view.

Measure precision/recall against manually counted objects, duplicate and mistaken merge rates, seconds to confirmed item, corrections, and actual provider cost per accepted item. Do not report projected costs as measured costs.
