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
    <main className="screen">
      <header>
        <h1 tabIndex={-1} ref={heading}>Home</h1>
      </header>
      <div className="scroll above-add">
        <button className="find" onClick={onSearch}>
          <Icon name="find" />
          Find something
        </button>
        {!kept && <p className="warning" role="alert">This phone could not save your last change. It will be lost when you close Nook.</p>}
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
        Add
      </button>
    </main>
  );
}
