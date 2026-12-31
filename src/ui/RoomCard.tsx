import { itemsIn } from '../catalogue/home';
import type { Home, Room } from '../catalogue/types';
import { Sticker } from './Sticker';

const SHOWN = 4;

interface Props {
  home: Home;
  room: Room;
  over?: boolean;
  onChoose: (roomId: string) => void;
}

/** A room, pictured by the newest few things in it. */
export function RoomCard({ home, room, over, onChoose }: Props) {
  const items = itemsIn(home, room.id);
  return (
    <button className={over ? 'room is-over' : 'room'} data-room={room.id} onClick={() => onChoose(room.id)}>
      <span className={items.length === 1 ? 'pic solo' : 'pic'}>
        {items.slice(-SHOWN).map((i) => <Sticker key={i.id} drawing={i.drawing} />)}
      </span>
      <span className="room-name">{room.name}</span>
    </button>
  );
}
