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
  onRetry: () => void;
  onSkip: () => void;
  onKeep: () => void;
}

export function CheckScreen({ candidate, name, editing, onEdit, onName, onRetry, onSkip, onKeep }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  const box = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (editing) box.current?.focus();
  }, [editing]);

  const sure = candidate.name !== null;
  const blank = !name.trim();
  return (
    <main className="screen check">
      <header>
        <button className="round" onClick={onSkip} aria-label="Skip this">
          <Icon name="close" />
        </button>
      </header>
      <div className="big">
        <Sticker drawing={candidate.drawing} />
      </div>
      <form
        className="panel"
        onSubmit={(e) => {
          e.preventDefault();
          if (!blank) onKeep();
        }}
      >
        <h1 tabIndex={-1} ref={heading}>{sure ? name.trim() || candidate.name : 'Not sure. Is it one of these?'}</h1>
        {sure && !editing && (
          <button type="button" className="quiet" onClick={onEdit}>Change the name</button>
        )}
        {!sure && (
          <div className="options">
            {candidate.maybe.map((option) => (
              <button key={option} type="button" aria-pressed={option === name} onClick={() => onName(option)}>{option}</button>
            ))}
          </div>
        )}
        {(!sure || editing) && (
          <label className="name">
            What is it?
            <input ref={box} value={name} maxLength={60} autoComplete="off" enterKeyHint="done" onChange={(e) => onName(e.target.value)} />
          </label>
        )}
        <div className="row">
          <button type="button" className="quiet" onClick={onRetry}>Try again</button>
          <button type="submit" className="main" disabled={blank}>Add it</button>
        </div>
      </form>
    </main>
  );
}
