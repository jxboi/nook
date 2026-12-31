import type { Drawing } from '../catalogue/types';

export function Sticker({ drawing, className = '' }: { drawing: Drawing; className?: string }) {
  return (
    <svg className={`sticker-art ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <use href={`${import.meta.env.BASE_URL}stickers.svg#${drawing}`} />
    </svg>
  );
}

/** The white die-cut edge and shadow, used by .sticker-art. */
export function StickerEdge() {
  return (
    <svg width="0" height="0" className="hidden-svg" aria-hidden="true">
      <filter id="sticker-edge" x="-15%" y="-15%" width="130%" height="135%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="fat" />
        <feFlood floodColor="#fff" />
        <feComposite in2="fat" operator="in" result="white" />
        <feOffset in="fat" dy="3" result="low" />
        <feFlood floodColor="#14194a" floodOpacity=".32" />
        <feComposite in2="low" operator="in" result="shade" />
        <feMerge>
          <feMergeNode in="shade" />
          <feMergeNode in="white" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </svg>
  );
}
