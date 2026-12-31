import type { Item } from '../catalogue/types';
import type { Candidate, Reading } from '../reader/types';

export type Problem = 'nothing' | 'failed';

export type Step =
  | { at: 'home' }
  | { at: 'camera'; problem: Problem | null }
  | { at: 'looking'; shot: number }
  | { at: 'check'; candidate: Candidate; name: string; editing: boolean };

export interface State {
  step: Step;
  items: Item[];
  /** Counts pictures taken, so that a late answer to an old one is ignored. */
  shots: number;
  lastAdded: Item | null;
}

export type Event =
  | { type: 'openCamera' }
  | { type: 'close' }
  | { type: 'shoot' }
  | { type: 'read'; shot: number; reading: Reading }
  | { type: 'readFailed'; shot: number }
  | { type: 'editName' }
  | { type: 'setName'; name: string }
  | { type: 'keep'; id: string }
  | { type: 'undo' };

export const start = (items: Item[]): State => ({ step: { at: 'home' }, items, shots: 0, lastAdded: null });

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
      return { ...state, shots: shot, lastAdded: null, step: { at: 'looking', shot } };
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
    case 'keep': {
      if (step.at !== 'check' || !step.name.trim()) return state;
      const item: Item = { id: event.id, name: step.name.trim(), drawing: step.candidate.drawing, placeId: null };
      return { ...state, step: { at: 'home' }, items: [item, ...state.items], lastAdded: item };
    }
    case 'undo':
      return { ...state, items: state.items.filter((i) => i.id !== state.lastAdded?.id), lastAdded: null };
  }
}
