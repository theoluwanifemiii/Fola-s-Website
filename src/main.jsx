import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';
import './motion.css';

// ScrollManager restores scroll itself once a page transition has swapped pages.
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
const root = document.getElementById('root');
// Built pages arrive prerendered (scripts/prerender.js); the dev server sends an empty root.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
