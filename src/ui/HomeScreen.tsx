import { itemsIn } from '../catalogue/home';
import type { Home } from '../catalogue/types';
import { Icon } from './Icon';
import { RoomPicture } from './RoomPicture';
import { useFocusOnShow } from './useFocusOnShow';

export function HomeScreen({ home, onAdd }: { home: Home; onAdd: () => void }) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  return (
    <main className="screen">
      <header>
        <h1 tabIndex={-1} ref={heading}>Home</h1>
      </header>
      <div className="scroll above-add">
        <ul className="rooms">
          {home.rooms.map((room) => {
            const items = itemsIn(home, room.id);
            return (
              <li key={room.id}>
                <div role="img" aria-label={items.map((i) => i.name).join(', ') || 'Empty'}>
                  <RoomPicture items={items} />
                </div>
                <h2 className="room-name">{room.name}</h2>
              </li>
            );
          })}
        </ul>
      </div>
      <button className="main add" onClick={onAdd}>
        <Icon name="add" />
        Add
      </button>
    </main>
  );
}
