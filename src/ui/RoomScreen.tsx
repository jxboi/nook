import { useEffect, useLayoutEffect, useRef } from 'react';
import { placesIn } from '../catalogue/home';
import type { Home } from '../catalogue/types';
import type { Done } from '../flow/flow';
import { Icon } from './Icon';
import { Sticker } from './Sticker';
import { UndoBar } from './UndoBar';

interface Props {
  home: Home;
  roomId: string;
  done: Done | null;
  /** False when the phone refused to keep the latest change. */
  kept: boolean;
  scroll: number;
  onOpen: (itemId: string, scroll: number) => void;
  onBack: () => void;
  onUndo: () => void;
}

export function RoomScreen({ home, roomId, done, kept, scroll, onOpen, onBack, onUndo }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const changed = useRef<HTMLLIElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    list.current!.scrollTop = scroll;
  }, [done, scroll]);
  useEffect(() => {
    if (done) changed.current?.scrollIntoView({ block: 'nearest' });
    else heading.current?.focus({ preventScroll: true });
  }, [done]);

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
        <h1 tabIndex={-1} ref={heading}>{room.name}</h1>
      </header>
      <div className={done ? 'scroll above-note' : 'scroll'} ref={list}>
        {!shelves.length && <p className="empty">Nothing here yet</p>}
        {shelves.map(({ place, items }) => (
          <section key={place.id} className="place" aria-labelledby={place.id}>
            <h2 id={place.id}>{place.name}</h2>
            <ul className="shelf">
              {items.map((item) => (
                <li key={item.id} className={item.id === done?.itemId ? 'is-new' : ''} ref={item.id === done?.itemId ? changed : null}>
                  <button className="thing" onClick={() => onOpen(item.id, list.current!.scrollTop)}>
                    <Sticker drawing={item.drawing} />
                    <span>{item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {done && <UndoBar done={done} kept={kept} onUndo={onUndo} />}
    </main>
  );
}
