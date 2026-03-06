// Entry file where the React app is bootstrapped into the HTML page
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';

// Find the <div id="root"> element from index.html
const rootElement = document.getElementById('root');

// Fail fast if the root element cannot be found
if (!rootElement) {
  throw new Error('Root element with id \"root\" not found');
}

// Tell React to render the <App /> component tree inside the root element
ReactDOM.createRoot(rootElement as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

