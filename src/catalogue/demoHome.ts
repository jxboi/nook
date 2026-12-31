import type { Home } from './types';

/** Invented sample data. Never put a real home here. */
export const demoHome: Home = {
  rooms: [
    { id: 'kitchen', name: 'Kitchen' },
    { id: 'bedroom', name: 'Bedroom' },
    { id: 'living', name: 'Living room' },
    { id: 'store', name: 'Storeroom' },
  ],
  places: [
    { id: 'kitchen/top', roomId: 'kitchen', name: 'Top drawer' },
    { id: 'kitchen/second', roomId: 'kitchen', name: 'Second drawer' },
    { id: 'kitchen/cupboard', roomId: 'kitchen', name: 'Cupboard' },
    { id: 'kitchen/else', roomId: 'kitchen', name: 'Somewhere else', roomOnly: true },
    { id: 'bedroom/wardrobe/top', roomId: 'bedroom', name: 'Wardrobe, top shelf' },
    { id: 'bedroom/wardrobe/rail', roomId: 'bedroom', name: 'Wardrobe, rail' },
    { id: 'bedroom/bedside', roomId: 'bedroom', name: 'Bedside table' },
    { id: 'bedroom/else', roomId: 'bedroom', name: 'Somewhere else', roomOnly: true },
    { id: 'living/stand', roomId: 'living', name: 'TV stand' },
    { id: 'living/bookshelf', roomId: 'living', name: 'Bookshelf' },
    { id: 'living/else', roomId: 'living', name: 'Somewhere else', roomOnly: true },
    { id: 'store/box', roomId: 'store', name: 'Blue box' },
    { id: 'store/shelf', roomId: 'store', name: 'Shelf' },
    { id: 'store/hooks', roomId: 'store', name: 'Hooks' },
    { id: 'store/else', roomId: 'store', name: 'Somewhere else', roomOnly: true },
  ],
  items: [
    { id: 'demo-1', name: 'Blue measuring spoon', drawing: 'spoon', words: 'baking cooking', placeId: 'kitchen/second' },
    { id: 'demo-2', name: 'Corkscrew', drawing: 'corkscrew', words: 'wine bottle opener', placeId: 'kitchen/second' },
    { id: 'demo-3', name: 'White mug', drawing: 'mug', words: 'cup coffee tea', placeId: 'kitchen/second' },
    { id: 'demo-4', name: 'Red backpack', drawing: 'backpack', words: 'bag rucksack travel', placeId: 'bedroom/wardrobe/top' },
    { id: 'demo-5', name: 'White mug', drawing: 'mug', words: 'cup coffee tea', placeId: 'bedroom/bedside' },
    { id: 'demo-6', name: 'Television', drawing: 'tv', words: 'tv screen', placeId: 'living/stand' },
    { id: 'demo-7', name: 'Camping stove', drawing: 'stove', words: 'camping cooking gas', placeId: 'store/box' },
    { id: 'demo-8', name: 'Torch', drawing: 'torch', words: 'camping light flashlight', placeId: 'store/box' },
    { id: 'demo-9', name: 'Silver tent peg', drawing: 'peg', words: 'camping stake', placeId: 'store/box' },
    { id: 'demo-10', name: 'Silver tent peg', drawing: 'peg', words: 'camping stake', placeId: 'store/box' },
  ],
};
