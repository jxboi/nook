import { useEffect, useRef } from 'react';
import type { Candidate } from '../reader/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';
import { useFocusOnShow } from './useFocusOnShow';

interface Props {
  candidate: Candidate;
  name: string;
  editing: boolean;
  onEdit: () => void;
  onName: (name: string) => void;
  onBack: () => void;
  onPutAway: () => void;
}

export function CheckScreen({ candidate, name, editing, onEdit, onName, onBack, onPutAway }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  const box = useRef<HTMLInputElement>(null);
  const blank = !name.trim();
  const asking = blank && !editing;
  const wasAsking = useRef(asking);
  useEffect(() => {
    if (editing) box.current?.focus();
    // The tapped answer has gone, so move to the name it became.
    else if (wasAsking.current && !asking) heading.current?.focus({ preventScroll: true });
    wasAsking.current = asking;
  }, [editing, asking, heading]);

  return (
    <main className="screen check recognition" data-item={candidate.drawing}>
      <header>
        <button className="round" onClick={onBack} aria-label="Back to camera">
          <Icon name="back" />
        </button>
      </header>
      <div className="hero">
        <Sticker drawing={candidate.drawing} />
      </div>
      <form
        className="foot"
        onSubmit={(e) => {
          e.preventDefault();
          if (!blank) onPutAway();
        }}
      >
        {editing ? (
          <>
            <h1 className="visually-hidden">Change the name</h1>
            <input ref={box} aria-label="Name" placeholder="Name" value={name} maxLength={60} autoComplete="off" enterKeyHint="done" onChange={(e) => onName(e.target.value)} />
          </>
        ) : (
          <div className="title">
            <h1 tabIndex={-1} ref={heading}>{asking ? 'What is this?' : name}</h1>
            {!asking && (
              <button type="button" className="round" onClick={onEdit} aria-label="Change the name">
                <Icon name="edit" />
              </button>
            )}
          </div>
        )}
        {asking ? (
          <div className="answers">
            {candidate.maybe.map((option) => (
              <button key={option} type="button" onClick={() => onName(option)}>{option}</button>
            ))}
            <button type="button" onClick={onEdit}>Something else</button>
          </div>
        ) : (
          <button type="submit" className="main" disabled={blank}>Choose a room</button>
        )}
      </form>
    </main>
  );
}
