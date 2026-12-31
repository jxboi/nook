import { useRef, useState, type PointerEvent } from 'react';
import type { Draft } from '../add/flow';
import { itemsIn } from '../catalogue/home';
import type { Home } from '../catalogue/types';
import { Icon } from './Icon';
import { RoomPicture } from './RoomPicture';
import { Sticker } from './Sticker';
import { useFocusOnShow } from './useFocusOnShow';

interface Props {
  home: Home;
  draft: Draft;
  onChoose: (roomId: string) => void;
  onCancel: () => void;
}

const roomUnder = (e: PointerEvent) =>
  document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest<HTMLElement>('[data-room]')).find(Boolean)?.dataset.room ?? null;

/** Tap a room, or drag the item onto it. */
export function RoomsScreen({ home, draft, onChoose, onCancel }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  const from = useRef<{ finger: number; x: number; y: number; moved: boolean } | null>(null);
  const [drag, setDrag] = useState<{ x: number; y: number; over: string | null } | null>(null);
  const drop = () => {
    from.current = null;
    setDrag(null);
  };

  return (
    <main className="screen">
      <header className="over">
        <button className="round" onClick={onCancel} aria-label="Cancel">
          <Icon name="close" />
        </button>
        <div className="holding">
          <div
            className={drag ? 'held can-drag dragging' : 'held can-drag'}
            style={drag ? { translate: `${drag.x}px ${drag.y}px`, scale: 1.1 } : undefined}
            onPointerDown={(e) => {
              if (e.button !== 0 || from.current) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              // It may still be gliding home from a missed drop, so pick it up from where it is.
              const [x, y] = getComputedStyle(e.currentTarget).translate.split(' ').map((n) => parseFloat(n) || 0);
              from.current = { finger: e.pointerId, x: e.clientX - (x ?? 0), y: e.clientY - (y ?? 0), moved: false };
            }}
            onPointerMove={(e) => {
              if (from.current?.finger !== e.pointerId) return;
              from.current.moved = true;
              setDrag({ x: e.clientX - from.current.x, y: e.clientY - from.current.y, over: roomUnder(e) });
            }}
            onPointerUp={(e) => {
              if (from.current?.finger !== e.pointerId) return;
              const room = from.current.moved && roomUnder(e);
              drop();
              if (room) onChoose(room);
            }}
            onPointerCancel={(e) => from.current?.finger === e.pointerId && drop()}
          >
            <Sticker drawing={draft.drawing} />
          </div>
          <h1 tabIndex={-1} ref={heading}>Which room?</h1>
        </div>
      </header>
      <div className="scroll">
        <ul className="rooms">
          {home.rooms.map((room) => (
            <li key={room.id}>
              <button className={drag?.over === room.id ? 'room is-over' : 'room'} data-room={room.id} onClick={() => onChoose(room.id)}>
                <RoomPicture items={itemsIn(home, room.id)} />
                <span className="room-name">{room.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
