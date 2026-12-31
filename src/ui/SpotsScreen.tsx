import type { Draft } from '../flow/flow';
import { placesIn } from '../catalogue/home';
import type { Home } from '../catalogue/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';
import { useFocusOnShow } from './useFocusOnShow';

interface Props {
  home: Home;
  roomId: string;
  draft: Draft;
  onChoose: (placeId: string) => void;
  onBack: () => void;
}

export function SpotsScreen({ home, roomId, draft, onChoose, onBack }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  const room = home.rooms.find((r) => r.id === roomId)!;
  return (
    <main className="screen">
      <header>
        <button className="round" onClick={onBack} aria-label="Back to rooms">
          <Icon name="back" />
        </button>
        <div className="holding">
          <div className="held"><Sticker drawing={draft.drawing} /></div>
          <h1 tabIndex={-1} ref={heading}>Where in the {room.name.toLowerCase()}?</h1>
        </div>
      </header>
      <div className="scroll">
        <ul className="list">
          {placesIn(home, roomId).map((place) => (
            <li key={place.id}>
              <button onClick={() => onChoose(place.id)}>{place.name}</button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
