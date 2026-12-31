/** Names of the drawings in src/ui/drawings.svg. */
export type Drawing =
  | 'spoon' | 'corkscrew' | 'mug' | 'backpack' | 'stove' | 'torch'
  | 'peg' | 'tv' | 'umbrella' | 'charger' | 'tape';

export interface Place {
  id: string;
  roomId: string;
  /** Where in the room, such as "Second drawer". */
  name: string;
  /** True for "Somewhere else": the person named only the room. */
  roomOnly?: boolean;
}

export interface Room {
  id: string;
  name: string;
}

export interface Item {
  id: string;
  name: string;
  drawing: Drawing;
  /** Other words that find it, such as "camping". */
  words?: string;
  /** Where the person last put it. */
  placeId: string;
}

export interface Home {
  rooms: Room[];
  places: Place[];
  items: Item[];
}
