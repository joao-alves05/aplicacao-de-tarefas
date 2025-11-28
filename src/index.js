import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Cria o "root" do React 18 e o associa ao elemento com id='root' no HTML
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);