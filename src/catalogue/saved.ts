import type { Home, Item } from './types';

const KEY = 'nook.items.v1';

/** What was kept on this phone, or the sample home the first time. Records that make no sense are left out. */
export function loadItems(home: Home, store: Pick<Storage, 'getItem'> = localStorage): Item[] {
  try {
    const kept: unknown = JSON.parse(store.getItem(KEY) ?? 'null');
    if (!Array.isArray(kept)) return home.items;
    const places = new Set(home.places.map((p) => p.id));
    return kept.filter((i) => i && typeof i.id === 'string' && typeof i.name === 'string' && typeof i.drawing === 'string' && places.has(i.placeId));
  } catch {
    return home.items;
  }
}

/** False when the phone will not keep them, such as when storage is full or blocked. */
export function saveItems(items: Item[], store: Pick<Storage, 'setItem'> = localStorage): boolean {
  try {
    store.setItem(KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}
