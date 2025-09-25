/**
 * Punto de entrada principal de la aplicación React
 * 
 * Configura React 18 con el nuevo createRoot API y StrictMode
 * para detección temprana de problemas en desarrollo.
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Crear root de React 18 y renderizar la aplicación
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)