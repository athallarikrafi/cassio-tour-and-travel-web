/**
 * index.tsx - Application Entry Point (TypeScript)
 * 
 * This file bridges HTML and React. It takes the "App" component
 * and puts it inside the <div id="root"> defined in index.html.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// 1. Find the HTML element where the app will live
const rootElement = document.getElementById('root');

// Safety check: Ensure the element actually exists
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// 2. Create the React Root
const root = ReactDOM.createRoot(rootElement);

// 3. Render the App
// <React.StrictMode> helps catch coding errors during development
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);