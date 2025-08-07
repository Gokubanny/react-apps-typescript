import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// TypeScript ensures type safety even in the root file
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
