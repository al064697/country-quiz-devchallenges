import React from 'react';
import { GAME_MESSAGES } from '../constants/gameConstants';
import { getScoreMessage } from '../utils/quizUtils';

/**
 * Componente de pantalla de resultados que muestra la puntuación final
 * 
 * @param {Object} props - Propiedades del componente
 * @param {number} props.score - Puntuación obtenida por el jugador (0-10)
 * @param {number} props.totalQuestions - Número total de preguntas del quiz
 * @param {Array} props.questions - Array de preguntas del quiz
 * @param {Array} props.userAnswers - Array de respuestas del usuario
 * @param {Function} props.onPlayAgain - Callback para reiniciar el quiz
 * @returns {JSX.Element} Componente de resultados con puntuación y botón para jugar de nuevo
 */
const ResultScreen = ({ score, totalQuestions, questions, userAnswers, onPlayAgain }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  const correctAnswers = score;
  const wrongAnswers = totalQuestions - score;
  const answeredQuestions = userAnswers.filter(answer => answer !== undefined).length;

  return (
    <div className="results-screen screen active">
      <div className="results-card">
        <div className="congrats-image">
          <img src="resources/congrats.svg" alt={GAME_MESSAGES.ALT_TEXTS.CONGRATULATIONS} />
        </div>
        
        <h2 className="congrats-title">{GAME_MESSAGES.CONGRATULATIONS}</h2>
        <p className="congrats-message">{GAME_MESSAGES.QUIZ_COMPLETED}</p>
        
        <div className="final-score">
          {GAME_MESSAGES.FINAL_SCORE_FORMAT(score, totalQuestions)}
        </div>
        
        <div className="score-breakdown">
          <div className="score-item correct">
            <span className="score-icon">✓</span>
            <span className="score-label">Correctas:</span>
            <span className="score-value">{correctAnswers}</span>
          </div>
          
          <div className="score-item wrong">
            <span className="score-icon">✗</span>
            <span className="score-label">Incorrectas:</span>
            <span className="score-value">{wrongAnswers}</span>
          </div>
          
          <div className="score-item answered">
            <span className="score-icon">📝</span>
            <span className="score-label">Respondidas:</span>
            <span className="score-value">{answeredQuestions}/{totalQuestions}</span>
          </div>
        </div>
        
        <div className="score-percentage">
          <span className="percentage-value">{percentage}%</span>
          <span className="percentage-label">de acierto</span>
        </div>
        
        <button className="play-again-btn" onClick={onPlayAgain}>
          {GAME_MESSAGES.PLAY_AGAIN}
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;