import type { Problem } from '../add/flow';
import type { Drawing } from '../catalogue/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';
import { useFocusOnShow } from './useFocusOnShow';

const problems: Record<Problem, string> = {
  nothing: 'Can\'t see anything. Try a different view.',
  failed: 'That did not work. Try again.',
};

interface Props {
  drawing: Drawing | null;
  looking: boolean;
  problem: Problem | null;
  onShoot: () => void;
  onOther: () => void;
  onClose: () => void;
}

export function CameraScreen({ drawing, looking, problem, onShoot, onOther, onClose }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  return (
    <main className="screen camera">
      <header>
        <button className="round" onClick={onClose} aria-label="Close camera">
          <Icon name="close" />
        </button>
        <h1 tabIndex={-1} ref={heading}>Point at one thing</h1>
      </header>
      <div className="view">
        <div className="table" />
        {drawing && <Sticker drawing={drawing} className="in-view" />}
        <i /><i /><i /><i />
        <p className={looking || problem ? 'view-message' : 'visually-hidden'} role="status">
          {looking ? 'Looking' : problem && problems[problem]}
        </p>
      </div>
      <footer>
        <button className="shutter" onClick={onShoot} aria-disabled={looking} aria-label="Take the picture" />
        <button className="quiet" onClick={onOther} disabled={looking}>Point at something else</button>
      </footer>
    </main>
  );
}
