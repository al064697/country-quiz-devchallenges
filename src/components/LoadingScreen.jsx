import React from 'react';
import { GAME_MESSAGES } from '../constants/gameConstants';

/**
 * Componente de pantalla de carga que se muestra mientras se obtienen los datos de la API
 * 
 * Muestra un spinner animado y mensajes informativos durante la carga inicial
 * de los países desde la REST Countries API.
 * 
 * @returns {JSX.Element} Componente de carga con spinner y texto informativo
 */
const LoadingScreen = () => {
  return (
    <div className="loading-screen screen active">
      <div className="loading-container">
        <div className="loader"></div>
        <p>{GAME_MESSAGES.LOADING}</p>
        <p className="loading-subtext">{GAME_MESSAGES.LOADING_SUBTITLE}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;