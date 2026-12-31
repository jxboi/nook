import type { Drawing } from '../catalogue/types';
import drawings from './drawings.svg?raw';

export function Sticker({ drawing }: { drawing: Drawing }) {
  return (
    <svg className="sticker" viewBox="0 0 120 120" aria-hidden="true">
      <use href={`#i-${drawing}`} />
    </svg>
  );
}

/** Every drawing and the white cut edge. In the page itself, because shading does not load reliably from a separate file. */
export function Drawings() {
  return <div className="drawings" dangerouslySetInnerHTML={{ __html: drawings }} />;
}
