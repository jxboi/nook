import type { Problem } from '../flow/flow';
import type { Drawing } from '../catalogue/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';
import { useFocusOnShow } from './useFocusOnShow';

const problems: Record<Problem, string> = {
  nothing: 'Can\'t see anything. Try a different view.',
  failed: 'That didn\'t work. Try again.',
};

interface Props {
  drawing: Drawing | null;
  looking: boolean;
  problem: Problem | null;
  onShoot: () => void;
  onClose: () => void;
}

export function CameraScreen({ drawing, looking, problem, onShoot, onClose }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  return (
    <main className="screen camera">
      <h1 className="visually-hidden" tabIndex={-1} ref={heading}>Point at one thing</h1>
      <button className="round" onClick={onClose} aria-label="Close camera">
        <Icon name="close" />
      </button>
      <div className="view">{drawing && <Sticker drawing={drawing} />}</div>
      <p className={looking || problem ? 'view-message' : 'visually-hidden'} role="status">
        {looking ? 'Looking' : problem && problems[problem]}
      </p>
      <button className="shutter" onClick={onShoot} aria-disabled={looking} aria-label="Take the picture" />
    </main>
  );
}
