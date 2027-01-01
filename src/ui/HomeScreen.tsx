import type { Home } from '../catalogue/types';
import { Icon } from './Icon';
import { RoomCard } from './RoomCard';
import { useFocusOnShow } from './useFocusOnShow';

interface Props {
  home: Home;
  /** False when the phone refused to keep the latest change. */
  kept: boolean;
  onAdd: () => void;
  onOpen: (roomId: string) => void;
  onSearch: () => void;
}

export function HomeScreen({ home, kept, onAdd, onOpen, onSearch }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  return (
    <main className="screen home">
      <h1 className="visually-hidden" tabIndex={-1} ref={heading}>Home</h1>
      <div className="scroll above-add">
        <button className="find" onClick={onSearch}>
          <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24"
            stroke="#796347" strokeWidth="1.5" fill="none" strokeLinejoin="round">
            <path d="M11 10a5.6 5.6 0 1 1 3 3L11 16H8v3H5v2H2v-3Z" />
            <circle cx="17.5" cy="6.5" r="1" />
          </svg>
          Find something
          <Icon name="find" />
        </button>
        {!kept && <p className="warning" role="alert">Your last change could not be saved. Closing Nook will lose it.</p>}
        <ul className="rooms">
          {home.rooms.map((room) => (
            <li key={room.id}>
              <RoomCard home={home} room={room} onChoose={onOpen} />
            </li>
          ))}
        </ul>
      </div>
      <button className="main add" onClick={onAdd}>
        <Icon name="add" />
        Add item
      </button>
    </main>
  );
}
