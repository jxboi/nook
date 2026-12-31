import type { Home, Item, Place } from './types';

export const placesIn = (home: Home, roomId: string): Place[] => home.places.filter((p) => p.roomId === roomId);

export function itemsIn(home: Home, roomId: string): Item[] {
  const places = new Set(placesIn(home, roomId).map((p) => p.id));
  return home.items.filter((i) => places.has(i.placeId));
}
