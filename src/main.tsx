import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// The page arrives prerendered (readable without JavaScript and by crawlers).
// The app renders fresh over it rather than hydrating, so a visitor's saved
// theme or motion preference can never cause a hydration mismatch.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
