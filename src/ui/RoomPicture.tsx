import type { Item } from '../catalogue/types';
import { Sticker } from './Sticker';

const SHOWN = 4;

/** The newest few things in a room. */
export function RoomPicture({ items }: { items: Item[] }) {
  return (
    <span className={items.length === 1 ? 'pic solo' : 'pic'}>
      {items.slice(-SHOWN).map((i) => <Sticker key={i.id} drawing={i.drawing} />)}
    </span>
  );
}
