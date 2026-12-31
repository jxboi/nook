import { whereIs } from '../catalogue/home';
import type { Home, Item } from '../catalogue/types';
import { Icon } from './Icon';
import { Sticker } from './Sticker';
import { useFocusOnShow } from './useFocusOnShow';

interface Props {
  home: Home;
  item: Item;
  onBack: () => void;
  onMove: () => void;
  onRemove: () => void;
}

export function ItemScreen({ home, item, onBack, onMove, onRemove }: Props) {
  const heading = useFocusOnShow<HTMLHeadingElement>();
  return (
    <main className="screen check">
      <header>
        <button className="round" onClick={onBack} aria-label="Back">
          <Icon name="back" />
        </button>
      </header>
      <div className="hero">
        <Sticker drawing={item.drawing} />
      </div>
      <div className="foot">
        <h1 tabIndex={-1} ref={heading}>{item.name}</h1>
        <p className="where">{whereIs(home, item)}</p>
        <button className="main" onClick={onMove}>Move</button>
        <button className="remove" onClick={onRemove}>Remove</button>
      </div>
    </main>
  );
}
