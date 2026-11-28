import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { applyTheme, getInitialTheme } from './theme';
import './index.css';



// Set light/dark before the page draws, so it never flashes the wrong colour
applyTheme(getInitialTheme());


const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Could not find the #root element');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);