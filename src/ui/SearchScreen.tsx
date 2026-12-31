import { useEffect, useLayoutEffect, useRef } from 'react';
import { whereIs } from '../catalogue/home';
import { search } from '../catalogue/search';
import type { Home } from '../catalogue/types';
import type { Done } from '../flow/flow';
import { Icon } from './Icon';
import { Sticker } from './Sticker';
import { UndoBar } from './UndoBar';

interface Props {
  home: Home;
  query: string;
  done: Done | null;
  /** False when the phone refused to keep the latest change. */
  kept: boolean;
  scroll: number;
  onQuery: (query: string) => void;
  onOpen: (itemId: string, scroll: number) => void;
  onCancel: () => void;
  onUndo: () => void;
}

export function SearchScreen({ home, query, done, kept, scroll, onQuery, onOpen, onCancel, onUndo }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    list.current!.scrollTop = scroll;
  }, [done, scroll, query]);
  useEffect(() => {
    if (done) return;
    // Coming back to results should not bring the phone's keyboard up over them.
    (box.current?.value ? heading.current : box.current)?.focus({ preventScroll: true });
  }, [done]);

  const found = search(home, query);
  return (
    <main className="screen">
      <h1 className="visually-hidden" tabIndex={-1} ref={heading}>Find something</h1>
      <header className="search-top">
        <label className="find">
          <Icon name="find" />
          <span className="visually-hidden">Find something</span>
          <input
            ref={box}
            value={query}
            placeholder="Find something"
            autoComplete="off"
            enterKeyHint="search"
            onChange={(e) => onQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          />
        </label>
        <button className="cancel" onClick={onCancel}>Cancel</button>
      </header>
      <div className={done ? 'scroll above-note' : 'scroll'} ref={list}>
        <p className={found.length ? 'visually-hidden' : 'empty'} role="status">
          {found.length ? query.trim() && `${found.length} found` : 'No match for that'}
        </p>
        {found.length > 0 && (
          <ul className="list">
            {found.map((item) => (
              <li key={item.id}>
                <button className="result" onClick={() => onOpen(item.id, list.current!.scrollTop)}>
                  <Sticker drawing={item.drawing} />
                  <span>
                    {item.name}
                    <small>{whereIs(home, item)}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {done && <UndoBar done={done} kept={kept} onUndo={onUndo} />}
    </main>
  );
}
