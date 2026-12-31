/** Names of the drawings in public/stickers.svg. */
export type Drawing =
  | 'spoon' | 'corkscrew' | 'mug' | 'backpack' | 'stove' | 'torch'
  | 'peg' | 'tv' | 'umbrella' | 'charger' | 'tape';

export interface Place {
  id: string;
  roomId: string;
  /** Where in the room, such as "Second drawer". */
  name: string;
}

export interface Room {
  id: string;
  name: string;
  colour: string;
}

export interface Item {
  id: string;
  name: string;
  drawing: Drawing;
  /** Where the person last put it. Null means they have not said yet. */
  placeId: string | null;
}

export interface Home {
  rooms: Room[];
  places: Place[];
  items: Item[];
}
