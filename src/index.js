import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

// <React.StrictMode> is a development-only wrapper you can put around your app to help you catch problems early.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);