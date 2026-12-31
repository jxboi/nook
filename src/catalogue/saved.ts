import { drawings, type Home, type Item } from './types';

const KEY = 'nook.items.v1';

const text = (x: unknown): x is string => typeof x === 'string' && x.trim() !== '';

/** What was kept on this phone, or the sample home the first time. Records that make no sense are left out. */
export function loadItems(home: Home, store?: Pick<Storage, 'getItem'>): Item[] {
  try {
    // Even naming localStorage throws when the browser blocks site data.
    const kept: unknown = JSON.parse((store ?? localStorage).getItem(KEY) ?? 'null');
    if (!Array.isArray(kept)) return home.items;
    const places = new Set(home.places.map((p) => p.id));
    const seen = new Set<string>();
    return kept.filter((i) => {
      const good = i && text(i.id) && !seen.has(i.id) && text(i.name) && drawings.includes(i.drawing)
        && places.has(i.placeId) && (i.words === undefined || text(i.words));
      if (good) seen.add(i.id);
      return good;
    });
  } catch {
    return home.items;
  }
}

/** False when the phone will not keep them, such as when storage is full or blocked. */
export function saveItems(items: Item[], store?: Pick<Storage, 'setItem'>): boolean {
  try {
    (store ?? localStorage).setItem(KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}
