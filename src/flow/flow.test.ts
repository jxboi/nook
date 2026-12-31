import { describe, expect, it } from 'vitest';
import { demoHome } from '../catalogue/demoHome';
import type { Reading } from '../reader/types';
import { reduce, start, type Event, type State } from './flow';

const umbrella: Reading = { kind: 'item', candidate: { drawing: 'umbrella', name: 'Teal umbrella', maybe: [] } };
const unsure: Reading = { kind: 'item', candidate: { drawing: 'charger', name: null, maybe: ['Laptop charger'] } };
const run = (...events: Event[]): State => events.reduce(reduce, start(demoHome.items));
const looking: Event[] = [{ type: 'openCamera' }, { type: 'shoot' }];
const saved = demoHome.items.length;

describe('adding one item', () => {
  it('saves nothing until the person keeps the suggestion', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella });
    expect(state.step).toMatchObject({ at: 'check', name: 'Teal umbrella' });
    expect(state.items).toHaveLength(saved);
  });

  it('uses the corrected name', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella }, { type: 'editName' }, { type: 'setName', name: '  Beach umbrella ' }, { type: 'putAway' });
    expect(state.step).toEqual({ at: 'rooms', draft: { name: 'Beach umbrella', drawing: 'umbrella' }, moving: null });
  });

  it('assumes no name when the reader is unsure, and will not put away a blank one', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: unsure }, { type: 'putAway' });
    expect(state.step).toMatchObject({ at: 'check', name: '' });
    expect(state.items).toHaveLength(saved);
  });

  it('skips a suggestion without saving', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella }, { type: 'close' });
    expect(state.step).toEqual({ at: 'home' });
    expect(state.items).toHaveLength(saved);
  });

  it('ignores an answer that arrives after leaving, or for an older picture', () => {
    const left = run(...looking, { type: 'close' }, { type: 'read', shot: 1, reading: umbrella });
    expect(left.step.at).toBe('home');
    const retaken = run(...looking, { type: 'openCamera' }, { type: 'shoot' }, { type: 'read', shot: 1, reading: umbrella });
    expect(retaken.step).toEqual({ at: 'looking', shot: 2 });
  });

  it('goes back to the camera when nothing is seen or reading fails', () => {
    expect(run(...looking, { type: 'read', shot: 1, reading: { kind: 'nothing' } }).step).toEqual({ at: 'camera', problem: 'nothing' });
    expect(run(...looking, { type: 'readFailed', shot: 1 }).step).toEqual({ at: 'camera', problem: 'failed' });
  });
});

describe('putting it away', () => {
  const ready: Event[] = [...looking, { type: 'read', shot: 1, reading: umbrella }, { type: 'putAway' }];
  const place: Event = { type: 'place', placeId: 'store/hooks', id: 'a' };
  const umbrellaOnHook = { id: 'a', name: 'Teal umbrella', drawing: 'umbrella', placeId: 'store/hooks' };

  it('saves exactly one item, at the chosen place', () => {
    const state = run(...ready, { type: 'chooseRoom', roomId: 'store' }, place, place);
    expect(state.items).toEqual([...demoHome.items, umbrellaOnHook]);
    expect(state.step).toMatchObject({ at: 'room', roomId: 'store', done: { label: 'Put away', itemId: 'a' } });
  });

  it('saves nothing until a spot is chosen', () => {
    expect(run(...ready, place).items).toEqual(demoHome.items);
    expect(run(...ready, { type: 'chooseRoom', roomId: 'store' }).items).toEqual(demoHome.items);
  });

  it('can change the room before choosing a spot', () => {
    const state = run(...ready, { type: 'chooseRoom', roomId: 'kitchen' }, { type: 'backToRooms' }, { type: 'chooseRoom', roomId: 'store' }, place);
    expect(state.items.at(-1)).toEqual(umbrellaOnHook);
  });

  it('saves nothing when cancelled', () => {
    expect(run(...ready, { type: 'close' })).toMatchObject({ step: { at: 'home' }, items: demoHome.items });
  });

  it('undoes only the item just put away', () => {
    const state = run(...ready, { type: 'chooseRoom', roomId: 'store' }, place, { type: 'undo' }, { type: 'undo' });
    expect(state).toMatchObject({ step: { at: 'home' }, items: demoHome.items });
  });
});

describe('finding, moving and removing', () => {
  const torch = 'demo-8';
  const openTorch: Event[] = [{ type: 'openRoom', roomId: 'store' }, { type: 'openItem', itemId: torch, scroll: 70 }];
  const moveIt: Event[] = [{ type: 'move' }, { type: 'chooseRoom', roomId: 'kitchen' }, { type: 'place', placeId: 'kitchen/top', id: 'unused' }];
  const ids = (state: State) => state.items.map((i) => i.id).sort();

  it('returns to where the item was opened from', () => {
    expect(run(...openTorch, { type: 'back' }).step).toEqual({ at: 'room', roomId: 'store', done: null, scroll: 70 });
    const searched = run({ type: 'openSearch' }, { type: 'setQuery', query: 'tor' }, { type: 'openItem', itemId: torch, scroll: 70 }, { type: 'back' });
    expect(searched.step).toEqual({ at: 'search', query: 'tor', done: null, scroll: 70 });
  });

  it('moves the same item, without adding or losing any', () => {
    const state = run(...openTorch, ...moveIt);
    expect(state.items.find((i) => i.id === torch)).toEqual({ ...demoHome.items.find((i) => i.id === torch), placeId: 'kitchen/top' });
    expect(ids(state)).toEqual(ids(run()));
    expect(state.step).toMatchObject({ at: 'room', roomId: 'kitchen', done: { label: 'Moved', itemId: torch } });
  });

  it('changes nothing when a move is cancelled or undone', () => {
    const item = { at: 'item', itemId: torch };
    expect(run(...openTorch, { type: 'move' }, { type: 'back' })).toMatchObject({ step: item, items: demoHome.items });
    expect(run(...openTorch, ...moveIt, { type: 'undo' })).toMatchObject({ step: item, items: demoHome.items });
  });

  it('removes one of two identical items, and can bring it back', () => {
    const removed = run({ type: 'openSearch' }, { type: 'setQuery', query: 'peg' }, { type: 'openItem', itemId: 'demo-10', scroll: 0 }, { type: 'remove' }, { type: 'remove' });
    expect(removed.items).toEqual(demoHome.items.filter((i) => i.id !== 'demo-10'));
    expect(removed.step).toMatchObject({ at: 'search', query: 'peg', done: { label: 'Removed' } });
    expect(reduce(removed, { type: 'undo' })).toMatchObject({ items: demoHome.items, step: { at: 'search', query: 'peg', done: null } });
    const typedMore = reduce(reduce(removed, { type: 'setQuery', query: 'mug' }), { type: 'undo' });
    expect(typedMore).toMatchObject({ items: demoHome.items, step: { at: 'search', query: 'mug', done: null } });
  });
});
