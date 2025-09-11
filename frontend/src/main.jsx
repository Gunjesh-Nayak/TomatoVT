import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Assuming you have a global CSS file for styles
import { BrowserRouter } from 'react-router-dom';
import StoreContextProvider from './components/context/StoreContext'; // Adjust the import path as necessary

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <StoreContextProvider>

      <App />
    </StoreContextProvider>
  </BrowserRouter>
);
