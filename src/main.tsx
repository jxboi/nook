import '@fontsource-variable/figtree';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createFakeReader, scenes } from './reader/fakeReader';
import { App } from './ui/App';
import './ui/styles.css';

// For trying other paths by hand and in tests: ?reader=fail or slow, and ?scene=charger, tape or empty
const asked = new URLSearchParams(location.search);
const mode = asked.get('reader');
const firstScene = Math.max(0, scenes.findIndex((s) => s.id === asked.get('scene')));
const reader = createFakeReader({ fails: mode === 'fail', delay: mode === 'slow' ? 4000 : 700 });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App reader={reader} firstScene={firstScene} />
  </StrictMode>,
);
