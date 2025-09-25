/**
 * Pantalla de inicio del quiz que coincide con el diseño de devChallenges.io
 * 
 * Características:
 * - Logo del globo con decoraciones estelares
 * - Título del juego "Country Quiz"
 * - Botón para iniciar el juego
 * - Diseño responsive siguiendo las especificaciones del challenge
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Function} props.onStart - Función callback para iniciar el quiz
 * @returns {JSX.element} Pantalla de inicio
 */
import React from 'react';

/**
 * Componente de pantalla de inicio
 */
function StartScreen({ onStart }) {
  return (
    <div className="start-screen">
      <div className="start-container">
        {/* Decoraciones de fondo */}
        <div className="decoration star-1">⭐</div>
        <div className="decoration star-2">✨</div>
        <div className="decoration star-3">⭐</div>
        <div className="decoration flag-1">🇺🇳</div>
        
        {/* Logo principal */}
        <div className="logo-container">
          <div className="globe-icon">🌍</div>
        </div>
        
        {/* Contenido principal */}
        <div className="start-content">
          <h1 className="game-title">Country Quiz</h1>
          <p className="game-subtitle">¿Qué tanto sabes sobre países?</p>
          
          <button 
            className="start-button"
            onClick={onStart}
            type="button"
          >
            Comenzar Quiz
          </button>
        </div>
        
        {/* Crédito */}
        <div className="credit">
          created by <span>Sebastian Eligio Rios Fuentes</span> - devChallenges.io
        </div>
      </div>
    </div>
  );
}

export default StartScreen;