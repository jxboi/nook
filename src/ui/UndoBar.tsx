import type { Done } from '../flow/flow';
import { useFocusOnShow } from './useFocusOnShow';

export function UndoBar({ done, onUndo }: { done: Done; onUndo: () => void }) {
  const bar = useFocusOnShow<HTMLDivElement>();
  return (
    <div className="note" role="status" tabIndex={-1} ref={bar}>
      <span>{done.label}</span>
      <button onClick={onUndo}>Undo</button>
    </div>
  );
}
