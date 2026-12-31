import { useEffect, useRef } from 'react';
import { placesIn } from '../catalogue/home';
import type { Home, Item } from '../catalogue/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';

interface Props {
  home: Home;
  roomId: string;
  added: Item;
  onBack: () => void;
  onUndo: () => void;
}

export function RoomScreen({ home, roomId, added, onBack, onUndo }: Props) {
  const note = useRef<HTMLDivElement>(null);
  const newest = useRef<HTMLLIElement>(null);
  useEffect(() => {
    newest.current?.scrollIntoView({ block: 'nearest' });
    note.current?.focus({ preventScroll: true });
  }, []);

  const room = home.rooms.find((r) => r.id === roomId)!;
  const shelves = placesIn(home, roomId)
    .map((place) => ({ place, items: home.items.filter((i) => i.placeId === place.id) }))
    .filter(({ items }) => items.length);

  return (
    <main className="screen">
      <header>
        <button className="round" onClick={onBack} aria-label="Back to home">
          <Icon name="back" />
        </button>
        <h1>{room.name}</h1>
      </header>
      <div className="scroll above-note">
        {shelves.map(({ place, items }) => (
          <section key={place.id} className="place" aria-labelledby={place.id}>
            <h2 id={place.id}>{place.name}</h2>
            <ul className="shelf">
              {items.map((item) => (
                <li key={item.id} className={item === added ? 'thing is-new' : 'thing'} ref={item === added ? newest : null}>
                  <Sticker drawing={item.drawing} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="note" role="status" tabIndex={-1} ref={note}>
        <span>Put away</span>
        <button onClick={onUndo}>Undo</button>
      </div>
    </main>
  );
}
