import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Calendly appends hash fragments (e.g. #calendly-booked) to the URL after
// a booking interaction. Without this, refreshing jumps the page to that anchor.
if (typeof window !== 'undefined' && window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
