import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { initAnalytics } from '@/lib/analytics';
import { preloadPage } from '@/pages';
import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Prerendered pages ship with markup already in #root; the dev server and 404 fallback do not.
function start() {
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}

// A tab left open across a deploy asks for page chunks that no longer exist: reload to get the new
// version, at most once a minute so that a real outage cannot cause a reload loop.
window.addEventListener('vite:preloadError', () => {
  const last = Number(sessionStorage.getItem('chunk-reload') ?? 0);
  if (Date.now() - last < 60_000) return;
  sessionStorage.setItem('chunk-reload', String(Date.now()));
  window.location.reload();
});

preloadPage(window.location.pathname).then(start, start);

initAnalytics();
