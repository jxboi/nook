import '@fontsource-variable/rubik';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createFakeReader } from './reader/fakeReader';
import { App } from './ui/App';
import './ui/styles.css';

// For trying the unhappy paths by hand and in tests: ?reader=fail or ?reader=slow
const mode = new URLSearchParams(location.search).get('reader');
const reader = createFakeReader({ fails: mode === 'fail', delay: mode === 'slow' ? 4000 : 700 });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App reader={reader} />
  </StrictMode>,
);
