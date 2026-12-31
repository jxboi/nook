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
    { id: 'kitchen/second', roomId: 'kitchen', name: 'Second drawer' },
    { id: 'bedroom/wardrobe/top', roomId: 'bedroom', name: 'Wardrobe, top shelf' },
    { id: 'bedroom/bedside', roomId: 'bedroom', name: 'Bedside table' },
    { id: 'living/stand', roomId: 'living', name: 'TV stand' },
    { id: 'store/box', roomId: 'store', name: 'Blue box' },
  ],
  items: [
    { id: 'demo-1', name: 'Blue measuring spoon', drawing: 'spoon', placeId: 'kitchen/second' },
    { id: 'demo-2', name: 'Corkscrew', drawing: 'corkscrew', placeId: 'kitchen/second' },
    { id: 'demo-3', name: 'White mug', drawing: 'mug', placeId: 'kitchen/second' },
    { id: 'demo-4', name: 'Red backpack', drawing: 'backpack', placeId: 'bedroom/wardrobe/top' },
    { id: 'demo-5', name: 'White mug', drawing: 'mug', placeId: 'bedroom/bedside' },
    { id: 'demo-6', name: 'Television', drawing: 'tv', placeId: 'living/stand' },
    { id: 'demo-7', name: 'Camping stove', drawing: 'stove', placeId: 'store/box' },
    { id: 'demo-8', name: 'Torch', drawing: 'torch', placeId: 'store/box' },
    { id: 'demo-9', name: 'Silver tent peg', drawing: 'peg', placeId: 'store/box' },
    { id: 'demo-10', name: 'Silver tent peg', drawing: 'peg', placeId: 'store/box' },
  ],
};
