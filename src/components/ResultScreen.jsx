import React from 'react';
import { GAME_MESSAGES } from '../constants/gameConstants';
import { getScoreMessage } from '../utils/quizUtils';

/**
 * Componente de pantalla de resultados que muestra la puntuación final
 * 
 * @param {Object} props - Propiedades del componente
 * @param {number} props.score - Puntuación obtenida por el jugador (0-10)
 * @param {number} props.totalQuestions - Número total de preguntas del quiz
 * @param {Function} props.onPlayAgain - Callback para reiniciar el quiz
 * @returns {JSX.Element} Componente de resultados con puntuación y botón para jugar de nuevo
 */
const ResultScreen = ({ score, totalQuestions, onPlayAgain }) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="results-screen screen active">
      <div className="results-card">
        <div className="congrats-image">
          <img src="resources/congrats.svg" alt={GAME_MESSAGES.ALT_TEXTS.CONGRATULATIONS} />
        </div>
        
        <h2 className="congrats-title">{GAME_MESSAGES.CONGRATULATIONS}</h2>
        <p className="congrats-message">{GAME_MESSAGES.QUIZ_COMPLETED}</p>
        <p className="score-message">{getScoreMessage(score, totalQuestions)}</p>
        
        <div className="final-score">
          {GAME_MESSAGES.FINAL_SCORE_FORMAT(score, totalQuestions)}
        </div>
        
        <div className="score-details">
          <div className="score-percentage">
            {GAME_MESSAGES.PERCENTAGE_FORMAT(percentage)}
          </div>
        </div>
        
        <button className="play-again-btn" onClick={onPlayAgain}>
          {GAME_MESSAGES.PLAY_AGAIN}
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;