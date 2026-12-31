import { useEffect, useRef } from 'react';
import type { Home, Item } from '../catalogue/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';

interface Props {
  home: Home;
  lastAdded: Item | null;
  onAdd: () => void;
  onUndo: () => void;
}

export function HomeScreen({ home, lastAdded, onAdd, onUndo }: Props) {
  const note = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => (note.current ?? heading.current)?.focus({ preventScroll: true }), [lastAdded]);

  const unplaced = home.items.filter((i) => i.placeId === null);
  const placeName = new Map(home.places.map((p) => [p.id, p]));

  return (
    <main className="screen">
      <h1 className="visually-hidden" tabIndex={-1} ref={heading}>My home</h1>
      <div className="scroll wall-list">
        {unplaced.length > 0 && <Band title="Not put away yet" colour="#fff" items={unplaced} newId={lastAdded?.id} />}
        {home.rooms.map((room) => (
          <Band
            key={room.id}
            title={room.name}
            colour={room.colour}
            items={home.items.filter((i) => i.placeId && placeName.get(i.placeId)?.roomId === room.id)}
            where={(i) => placeName.get(i.placeId!)?.name}
          />
        ))}
        <p className="sample">Sample home</p>
      </div>
      {lastAdded && (
        <div className="note" role="status" tabIndex={-1} ref={note}>
          <span>{lastAdded.name} added</span>
          <button onClick={onUndo}>Undo</button>
        </div>
      )}
      <div className="bar">
        <button className="main add" onClick={onAdd}>
          <Icon name="camera" />
          Add something
        </button>
      </div>
    </main>
  );
}

interface BandProps {
  title: string;
  colour: string;
  items: Item[];
  newId?: string;
  where?: (item: Item) => string | undefined;
}

function Band({ title, colour, items, newId, where }: BandProps) {
  if (!items.length) return null;
  return (
    <section className="band" style={{ background: colour }} aria-label={title}>
      <h2>{title}</h2>
      <ul className="wall">
        {items.map((item) => (
          <li key={item.id} className={item.id === newId ? 'sticker is-new' : 'sticker'}>
            <Sticker drawing={item.drawing} />
            <span className="sticker-name">{item.name}</span>
            {where && <span className="sticker-place">{where(item)}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}
