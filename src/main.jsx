import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted fonts: no render-blocking request to Google Fonts.
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/source-sans-3/latin-400.css';
import '@fontsource/source-sans-3/latin-500.css';
import '@fontsource/source-sans-3/latin-600.css';

import App from './App';
import './index.scss';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

const redirect = sessionStorage.redirect;
if (redirect) {
  delete sessionStorage.redirect;
  // "//host/path" reads as another site's address, which replaceState rejects
  // with an error that leaves the page blank. Keep a single leading slash.
  window.history.replaceState(null, null, redirect.replace(/^\/+/, '/'));
}

root.render(
  <StrictMode><App /></StrictMode>,
);