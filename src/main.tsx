import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import '@fontsource-variable/figtree';
// Nunito covers Cyrillic (including Uzbek ў қ ғ ҳ), which Figtree does not.
import '@fontsource-variable/nunito';
import '@fontsource/stix-two-text/400.css';
import '@fontsource/stix-two-text/400-italic.css';
import '@fontsource/stix-two-text/600-italic.css';
import './styles/tokens.css';
import './styles/app.css';
import './styles/games.css';
import { LangProvider } from './i18n';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>,
);
