import { useEffect, useReducer, useRef, useState, type MouseEvent } from 'react';
import { reduce, start, type State } from '../flow/flow';
import { demoHome } from '../catalogue/demoHome';
import { loadItems, saveItems } from '../catalogue/saved';
import { scenes, type Scene } from '../reader/fakeReader';
import type { Reader } from '../reader/types';
import { CameraScreen } from './CameraScreen';
import { CheckScreen } from './CheckScreen';
import { HomeScreen } from './HomeScreen';
import { ItemScreen } from './ItemScreen';
import { RoomScreen } from './RoomScreen';
import { RoomsScreen } from './RoomsScreen';
import { SearchScreen } from './SearchScreen';
import { SpotsScreen } from './SpotsScreen';
import { Drawings } from './Sticker';

const SETTLE_MS = 400;
/** What the person sees as one screen. Buttons move when the check screen turns from a question to a name. */
const screenOf = ({ step }: State) => {
  if (step.at === 'looking') return 'camera';
  if (step.at === 'room' || step.at === 'search') return step.done ? `${step.at}: ${step.done.label}` : step.at;
  if (step.at !== 'check') return step.at;
  return step.editing ? 'check: editing' : step.name.trim() ? 'check: named' : 'check: asking';
};

export function App({ reader, firstScene }: { reader: Reader<Scene>; firstScene: number }) {
  const [state, send] = useReducer(reduce, demoHome, (home) => start(loadItems(home)));
  const [sceneIndex, setSceneIndex] = useState(firstScene);
  const scene = scenes[sceneIndex % scenes.length]!;
  const { step } = state;
  const home = { ...demoHome, items: state.items };

  const [kept, setKept] = useState(true);
  const loaded = useRef(state.items);
  useEffect(() => {
    if (state.items === loaded.current) return;
    loaded.current = state.items;
    setKept(saveItems(state.items));
  }, [state.items]);

  const shot = step.at === 'looking' ? step.shot : null;
  useEffect(() => {
    if (shot === null) return;
    const stop = new AbortController();
    reader.read(scene, stop.signal).then(
      (reading) => send({ type: 'read', shot, reading }),
      () => stop.signal.aborted || send({ type: 'readFailed', shot }),
    );
    return () => stop.abort();
    // The scene cannot change while looking.
  }, [shot, reader]);

  // The second tap of a double tap must not act on, or take focus from, the screen that just appeared.
  const screen = screenOf(state);
  const shown = useRef({ screen, since: -Infinity });
  if (shown.current.screen !== screen) shown.current = { screen, since: performance.now() };
  const ignoreEarlyTaps = (e: MouseEvent) => {
    if (performance.now() - shown.current.since < SETTLE_MS) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div className="app" onClickCapture={ignoreEarlyTaps} onMouseDownCapture={ignoreEarlyTaps}>
      <Drawings />
      {step.at === 'home' && (
        <HomeScreen
          home={home}
          kept={kept}
          onAdd={() => send({ type: 'openCamera' })}
          onOpen={(roomId) => send({ type: 'openRoom', roomId })}
          onSearch={() => send({ type: 'openSearch' })}
        />
      )}
      {(step.at === 'camera' || step.at === 'looking') && (
        <CameraScreen
          drawing={scene.drawing}
          looking={step.at === 'looking'}
          problem={step.at === 'camera' ? step.problem : null}
          onShoot={() => {
            // The person was told to try a different view, so the pretend camera now has one.
            if (step.at === 'camera' && step.problem === 'nothing') setSceneIndex((i) => i + 1);
            send({ type: 'shoot' });
          }}
          onClose={() => send({ type: 'close' })}
        />
      )}
      {step.at === 'check' && (
        <CheckScreen
          candidate={step.candidate}
          name={step.name}
          editing={step.editing}
          onEdit={() => send({ type: 'editName' })}
          onName={(name) => send({ type: 'setName', name })}
          onBack={() => send({ type: 'openCamera' })}
          onPutAway={() => send({ type: 'putAway' })}
        />
      )}
      {step.at === 'rooms' && (
        <RoomsScreen
          home={home}
          draft={step.draft}
          onChoose={(roomId) => send({ type: 'chooseRoom', roomId })}
          onCancel={() => send({ type: 'back' })}
        />
      )}
      {step.at === 'spots' && (
        <SpotsScreen
          home={home}
          roomId={step.roomId}
          draft={step.draft}
          onChoose={(placeId) => {
            send({ type: 'place', placeId, id: crypto.randomUUID() });
            if (!step.moving) setSceneIndex((i) => i + 1);
          }}
          onBack={() => send({ type: 'backToRooms' })}
        />
      )}
      {step.at === 'room' && (
        <RoomScreen
          home={home}
          roomId={step.roomId}
          done={step.done}
          kept={kept}
          scroll={step.scroll}
          onOpen={(itemId, scroll) => send({ type: 'openItem', itemId, scroll })}
          onBack={() => send({ type: 'back' })}
          onUndo={() => send({ type: 'undo' })}
        />
      )}
      {step.at === 'search' && (
        <SearchScreen
          home={home}
          query={step.query}
          done={step.done}
          kept={kept}
          scroll={step.scroll}
          onQuery={(query) => send({ type: 'setQuery', query })}
          onOpen={(itemId, scroll) => send({ type: 'openItem', itemId, scroll })}
          onCancel={() => send({ type: 'back' })}
          onUndo={() => send({ type: 'undo' })}
        />
      )}
      {step.at === 'item' && (
        <ItemScreen
          home={home}
          item={state.items.find((i) => i.id === step.itemId)!}
          onBack={() => send({ type: 'back' })}
          onMove={() => send({ type: 'move' })}
          onRemove={() => send({ type: 'remove' })}
        />
      )}
    </div>
  );
}
