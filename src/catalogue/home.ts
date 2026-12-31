import type { Home, Item, Place } from './types';

export const placesIn = (home: Home, roomId: string): Place[] => home.places.filter((p) => p.roomId === roomId);

export function itemsIn(home: Home, roomId: string): Item[] {
  const places = new Set(placesIn(home, roomId).map((p) => p.id));
  return home.items.filter((i) => places.has(i.placeId));
}

/** Such as "Storeroom, blue box", or only the room when that is all the person said. */
export function whereIs(home: Home, item: Item): string {
  const place = home.places.find((p) => p.id === item.placeId)!;
  const room = home.rooms.find((r) => r.id === place.roomId)!.name;
  if (place.roomOnly) return room;
  const name = /^\p{Lu}{2}/u.test(place.name) ? place.name : place.name.charAt(0).toLowerCase() + place.name.slice(1);
  return `${room}, ${name}`;
}
