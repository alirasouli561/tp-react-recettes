// Point d'entrée principal de l'application React
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Création de la racine React et rendu du composant principal App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
