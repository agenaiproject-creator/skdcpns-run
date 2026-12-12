import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { initPwa } from './lib/pwa';

// Satu alamat utama untuk Google & pengguna: www.suksesseleksi.my.id -> suksesseleksi.my.id
if (window.location.hostname === 'www.suksesseleksi.my.id') {
  window.location.replace(`https://suksesseleksi.my.id${window.location.pathname}${window.location.search}${window.location.hash}`);
}

initPwa();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
