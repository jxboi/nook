import { useEffect, useRef } from 'react';
import type { Home, Item } from '../catalogue/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';

const SHOWN_IN_ROOM = 4;

interface Props {
  home: Home;
  lastAdded: Item | null;
  onAdd: () => void;
  onUndo: () => void;
}

export function HomeScreen({ home, lastAdded, onAdd, onUndo }: Props) {
  const note = useRef<HTMLParagraphElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => (note.current ?? heading.current)?.focus({ preventScroll: true }), [lastAdded]);

  const unplaced = home.items.filter((i) => i.placeId === null);
  const roomOf = new Map(home.places.map((p) => [p.id, p.roomId]));

  return (
    <main className="screen">
      <header>
        <h1 tabIndex={-1} ref={heading}>Home</h1>
      </header>
      <div className="scroll">
        {unplaced.length > 0 && (
          <section className="unplaced" aria-labelledby="unplaced">
            <div className="unplaced-top">
              <h2 id="unplaced">Not put away yet</h2>
              {lastAdded && (
                <>
                  <p className="visually-hidden" role="status" tabIndex={-1} ref={note}>{lastAdded.name} added</p>
                  <button onClick={onUndo}>Undo</button>
                </>
              )}
            </div>
            <ul className="shelf">
              {unplaced.map((item) => (
                <li key={item.id} className={item.id === lastAdded?.id ? 'thing is-new' : 'thing'}>
                  <Sticker drawing={item.drawing} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <ul className="rooms">
          {home.rooms.map((room) => {
            const items = home.items.filter((i) => i.placeId && roomOf.get(i.placeId) === room.id);
            return (
              <li key={room.id}>
                <div
                  className={items.length === 1 ? 'pic solo' : 'pic'}
                  role="img"
                  aria-label={items.map((i) => i.name).join(', ') || 'Empty'}
                >
                  {items.slice(-SHOWN_IN_ROOM).map((i) => <Sticker key={i.id} drawing={i.drawing} />)}
                </div>
                <h2>{room.name}</h2>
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
