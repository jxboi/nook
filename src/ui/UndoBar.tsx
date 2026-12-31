import type { Done } from '../flow/flow';
import { useFocusOnShow } from './useFocusOnShow';

export function UndoBar({ done, kept, onUndo }: { done: Done; kept: boolean; onUndo: () => void }) {
  const bar = useFocusOnShow<HTMLDivElement>();
  return (
    <div className="note" role="status" tabIndex={-1} ref={bar}>
      <span>{kept ? done.label : 'Could not save'}</span>
      <button onClick={onUndo}>Undo</button>
    </div>
  );
}
