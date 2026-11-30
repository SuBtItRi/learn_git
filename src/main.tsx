import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { applyTheme, loadTheme } from './lib/theme';
import { bindVisualViewport } from './lib/visualViewport';
import './index.css';

applyTheme(loadTheme());
bindVisualViewport();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/learn_git">
      <App />
    </BrowserRouter>
  </StrictMode>,
);
