import React from 'react';
import { createRoot } from 'react-dom/client';  // Correct import for React 18
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Make sure your public/index.html has <div id="root"></div>
const container = document.getElementById('root');  

// Create a React 18 root and render your App
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Web vitals (optional)
reportWebVitals();
