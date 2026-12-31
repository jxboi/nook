import type { Item } from '../catalogue/types';
import type { Candidate, Reading } from '../reader/types';

export type Problem = 'nothing' | 'failed';

/** Named by the person, but not saved until it has a place. */
export type Draft = Pick<Item, 'name' | 'drawing'>;

export type Step =
  | { at: 'home' }
  | { at: 'camera'; problem: Problem | null }
  | { at: 'looking'; shot: number }
  | { at: 'check'; candidate: Candidate; name: string; editing: boolean }
  | { at: 'rooms'; draft: Draft }
  | { at: 'spots'; draft: Draft; roomId: string }
  | { at: 'room'; roomId: string; added: Item };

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
  | { type: 'undo' };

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
      return go({ at: 'rooms', draft: { name: step.name.trim(), drawing: step.candidate.drawing } });
    case 'chooseRoom':
      return step.at === 'rooms' ? go({ at: 'spots', draft: step.draft, roomId: event.roomId }) : state;
    case 'backToRooms':
      return step.at === 'spots' ? go({ at: 'rooms', draft: step.draft }) : state;
    case 'place': {
      if (step.at !== 'spots') return state;
      const added: Item = { ...step.draft, id: event.id, placeId: event.placeId };
      return { ...state, items: [...state.items, added], step: { at: 'room', roomId: step.roomId, added } };
    }
    case 'undo':
      if (step.at !== 'room') return state;
      return { ...state, items: state.items.filter((i) => i.id !== step.added.id), step: { at: 'home' } };
  }
}
