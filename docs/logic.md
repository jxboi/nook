# How it works

Proposed behavior, not implemented. Keep this page in sync with the code once work starts.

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
