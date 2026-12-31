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

  it('keeps exactly one item, with no place claimed', () => {
    const keep: Event = { type: 'keep', id: 'a' };
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella }, keep, keep);
    expect(state.items).toHaveLength(saved + 1);
    expect(state.items[0]).toEqual({ id: 'a', name: 'Teal umbrella', drawing: 'umbrella', placeId: null });
  });

  it('uses the corrected name', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella }, { type: 'editName' }, { type: 'setName', name: '  Beach umbrella ' }, { type: 'keep', id: 'a' });
    expect(state.items[0]?.name).toBe('Beach umbrella');
  });

  it('assumes no name when the reader is unsure, and will not keep a blank one', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: unsure }, { type: 'keep', id: 'a' });
    expect(state.step).toMatchObject({ at: 'check', name: '' });
    expect(state.items).toHaveLength(saved);
  });

  it('skips a suggestion without saving', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella }, { type: 'close' });
    expect(state).toMatchObject({ step: { at: 'home' }, lastAdded: null });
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

  it('stops offering undo once another picture is taken', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella }, { type: 'keep', id: 'a' }, ...looking, { type: 'close' });
    expect(state.lastAdded).toBeNull();
    expect(state.items).toHaveLength(saved + 1);
  });

  it('undoes only the last item added, even after opening the camera again', () => {
    const state = run(...looking, { type: 'read', shot: 1, reading: umbrella }, { type: 'keep', id: 'a' }, { type: 'openCamera' }, { type: 'close' }, { type: 'undo' });
    expect(state.items).toEqual(demoHome.items);
  });
});
