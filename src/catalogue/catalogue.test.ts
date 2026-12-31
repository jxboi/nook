import { describe, expect, it } from 'vitest';
import { demoHome } from './demoHome';
import { whereIs } from './home';
import { loadItems, saveItems } from './saved';
import { search } from './search';

const find = (query: string) => search(demoHome, query).map((i) => `${i.name}: ${whereIs(demoHome, i)}`);

describe('search', () => {
  it('finds by known words as well as names', () => {
    expect(find('camping')).toEqual(['Camping stove: Storeroom, blue box', 'Silver tent peg: Storeroom, blue box', 'Silver tent peg: Storeroom, blue box', 'Torch: Storeroom, blue box']);
  });
  it('tells similar items apart by where they are', () => {
    expect(find('White MUG ')).toEqual(['White mug: Kitchen, second drawer', 'White mug: Bedroom, bedside table']);
    expect(find('mug bedroom')).toEqual(['White mug: Bedroom, bedside table']);
  });
  it('accepts plurals, and finds nothing for nonsense', () => {
    expect(find('pegs')).toHaveLength(2);
    expect(find('torches')).toHaveLength(1);
    expect(find('tvs')).toHaveLength(1);
    expect(find('🙂')).toEqual([]);
    expect(find('zebra')).toEqual([]);
    expect(find('mug zebra')).toEqual([]);
  });
  it('lists everything by name before anything is typed', () => {
    expect(find(' ')).toHaveLength(demoHome.items.length);
  });
  it('puts name matches before place matches', () => {
    const item = { ...demoHome.items[1]!, id: 'x', placeId: 'kitchen/cupboard' };
    const cup = { ...item, id: 'y', name: 'Tin cup', placeId: 'store/box' };
    expect(search({ ...demoHome, items: [item, cup] }, 'cup').map((i) => i.id)).toEqual(['y', 'x']);
  });
});

describe('where something is', () => {
  it('names only the room when that is all that is known', () => {
    const at = (placeId: string) => whereIs(demoHome, { ...demoHome.items[0]!, placeId });
    expect(at('kitchen/else')).toBe('Kitchen');
    expect(at('living/stand')).toBe('Living room, TV stand');
  });
});

describe('keeping items', () => {
  const store = (text: string | null = null) => ({ text, getItem: () => text, setItem(_: string, v: string) { text = v; } });
  it('brings back what was kept, even an empty home', () => {
    for (const items of [demoHome.items.slice(2), []]) {
      const kept = store();
      expect(saveItems(items, kept)).toBe(true);
      expect(loadItems(demoHome, kept)).toEqual(items);
    }
  });
  it('starts from the sample home when nothing usable was kept', () => {
    for (const text of [null, 'not json', '{}']) expect(loadItems(demoHome, store(text))).toBe(demoHome.items);
  });
  it('leaves out records it cannot place', () => {
    const good = demoHome.items[0]!;
    expect(loadItems(demoHome, store(JSON.stringify([null, { ...good, placeId: 'gone' }, { ...good, words: 7 }, { ...good, drawing: 'cat' }, { ...good, name: ' ' }, good, good])))).toEqual([good]);
  });
  it('still works, and says so, when the phone refuses', () => {
    // There is no localStorage here, as when a browser blocks site data.
    expect(loadItems(demoHome)).toBe(demoHome.items);
    expect(saveItems([])).toBe(false);
    expect(saveItems([], { setItem() { throw new Error('full'); } })).toBe(false);
  });
});
