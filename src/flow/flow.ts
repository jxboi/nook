import type { Item } from '../catalogue/types';
import type { Candidate, Reading } from '../reader/types';

export type Problem = 'nothing' | 'failed';

/** Named by the person, but not saved until it has a place. */
export type Draft = Pick<Item, 'name' | 'drawing'>;

/** A change just made, and how to take it back. */
export interface Done {
  label: 'Put away' | 'Moved' | 'Removed';
  itemId: string;
  undo: { items: Item[]; step: Step };
}

/** `scroll` is how far down the list was when an item was opened from it. */
export type RoomStep = { at: 'room'; roomId: string; done: Done | null; scroll: number };
export type SearchStep = { at: 'search'; query: string; done: Done | null; scroll: number };
/** Remembers where it was opened from. */
export type ItemStep = { at: 'item'; itemId: string; from: RoomStep | SearchStep };

export type Step =
  | { at: 'home' }
  | { at: 'camera'; problem: Problem | null }
  | { at: 'looking'; shot: number }
  | { at: 'check'; candidate: Candidate; name: string; editing: boolean }
  /** `moving` is set when the item is already saved. */
  | { at: 'rooms'; draft: Draft; moving: ItemStep | null }
  | { at: 'spots'; draft: Draft; moving: ItemStep | null; roomId: string }
  | RoomStep
  | SearchStep
  | ItemStep;

export interface State {
  step: Step;
  items: Item[];
  /** Counts pictures taken, so that a late answer to an old one is ignored. */
  shots: number;
}

export type Event =
  | { type: 'openCamera' }
  | { type: 'close' }
  | { type: 'shoot' }
  | { type: 'read'; shot: number; reading: Reading }
  | { type: 'readFailed'; shot: number }
  | { type: 'editName' }
  | { type: 'setName'; name: string }
  | { type: 'putAway' }
  | { type: 'chooseRoom'; roomId: string }
  | { type: 'backToRooms' }
  | { type: 'place'; placeId: string; id: string }
  | { type: 'undo' }
  | { type: 'openRoom'; roomId: string }
  | { type: 'openSearch' }
  | { type: 'setQuery'; query: string }
  | { type: 'openItem'; itemId: string; scroll: number }
  | { type: 'back' }
  | { type: 'move' }
  | { type: 'remove' };

export const start = (items: Item[]): State => ({ step: { at: 'home' }, items, shots: 0 });

export function reduce(state: State, event: Event): State {
  const { step } = state;
  const go = (next: Step): State => ({ ...state, step: next });
  const answers = (shot: number) => step.at === 'looking' && step.shot === shot;

  switch (event.type) {
    case 'openCamera':
      return go({ at: 'camera', problem: null });
    case 'close':
      return go({ at: 'home' });
    case 'shoot': {
      if (step.at !== 'camera') return state;
      const shot = state.shots + 1;
      return { ...state, shots: shot, step: { at: 'looking', shot } };
    }
    case 'read': {
      if (!answers(event.shot)) return state;
      if (event.reading.kind === 'nothing') return go({ at: 'camera', problem: 'nothing' });
      const { candidate } = event.reading;
      return go({ at: 'check', candidate, name: candidate.name ?? '', editing: false });
    }
    case 'readFailed':
      return answers(event.shot) ? go({ at: 'camera', problem: 'failed' }) : state;
    case 'editName':
      return step.at === 'check' ? go({ ...step, editing: true }) : state;
    case 'setName':
      return step.at === 'check' ? go({ ...step, name: event.name }) : state;
    case 'putAway':
      if (step.at !== 'check' || !step.name.trim()) return state;
      return go({ at: 'rooms', draft: { name: step.name.trim(), drawing: step.candidate.drawing }, moving: null });
    case 'chooseRoom':
      return step.at === 'rooms' ? go({ ...step, at: 'spots', roomId: event.roomId }) : state;
    case 'backToRooms':
      return step.at === 'spots' ? go({ at: 'rooms', draft: step.draft, moving: step.moving }) : state;
    case 'place': {
      if (step.at !== 'spots') return state;
      const { moving, draft, roomId } = step;
      const old = moving && state.items.find((i) => i.id === moving.itemId);
      const item: Item = old ? { ...old, placeId: event.placeId } : { ...draft, id: event.id, placeId: event.placeId };
      const done: Done = {
        label: moving ? 'Moved' : 'Put away',
        itemId: item.id,
        undo: { items: state.items, step: moving ?? { at: 'home' } },
      };
      return { ...state, items: [...state.items.filter((i) => i.id !== item.id), item], step: { at: 'room', roomId, done, scroll: 0 } };
    }
    case 'undo':
      if ((step.at !== 'room' && step.at !== 'search') || !step.done) return state;
      // In search, keep what has been typed since.
      return { ...state, items: step.done.undo.items, step: step.at === 'search' ? { ...step, done: null } : step.done.undo.step };
    case 'openRoom':
      return step.at === 'home' ? go({ at: 'room', roomId: event.roomId, done: null, scroll: 0 }) : state;
    case 'openSearch':
      return step.at === 'home' ? go({ at: 'search', query: '', done: null, scroll: 0 }) : state;
    case 'setQuery':
      return step.at === 'search' ? go({ ...step, query: event.query, scroll: 0 }) : state;
    case 'openItem':
      if (step.at !== 'room' && step.at !== 'search') return state;
      return go({ at: 'item', itemId: event.itemId, from: { ...step, done: null, scroll: event.scroll } });
    case 'back':
      if (step.at === 'item') return go(step.from);
      return go(step.at === 'rooms' && step.moving ? step.moving : { at: 'home' });
    case 'move': {
      const item = step.at === 'item' && state.items.find((i) => i.id === step.itemId);
      return item ? go({ at: 'rooms', draft: { name: item.name, drawing: item.drawing }, moving: step }) : state;
    }
    case 'remove': {
      if (step.at !== 'item') return state;
      const done: Done = { label: 'Removed', itemId: step.itemId, undo: { items: state.items, step: step.from } };
      return { ...state, items: state.items.filter((i) => i.id !== step.itemId), step: { ...step.from, done } };
    }
  }
}
