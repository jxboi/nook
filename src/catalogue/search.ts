import { whereIs } from './home';
import type { Home, Item } from './types';

const wordsOf = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/**
 * Items matching every word typed, by the start of a word in their name, other words or place.
 * Name matches come first, so "cup" does not bury a cup under everything in the cupboard.
 */
export function search(home: Home, query: string): Item[] {
  const asked = wordsOf(query);
  if (!asked.length && query.trim()) return [];
  return home.items
    .map((item) => {
      const fields = [item.name, item.words ?? '', whereIs(home, item)].map(wordsOf);
      const ranks = asked.map((word) => {
        const singular = [word.replace(/s$/, ''), word.replace(/es$/, '')];
        return fields.findIndex((field) => field.some((w) => w.startsWith(word) || singular.includes(w)));
      });
      return { item, found: !ranks.includes(-1), rank: Math.max(0, ...ranks) };
    })
    .filter(({ found }) => found)
    .sort((a, b) => a.rank - b.rank || a.item.name.localeCompare(b.item.name))
    .map(({ item }) => item);
}
