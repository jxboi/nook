import type { Drawing } from '../catalogue/types';

/** What the reader thinks it saw. A suggestion, never a saved item. */
export interface Candidate {
  drawing: Drawing;
  /** Set only when the reader is confident. */
  name: string | null;
  /** Possible names to offer when it is not. */
  maybe: string[];
}

export type Reading = { kind: 'item'; candidate: Candidate } | { kind: 'nothing' };

export interface Reader<Picture> {
  read(picture: Picture, signal: AbortSignal): Promise<Reading>;
}
