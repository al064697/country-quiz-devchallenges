import React from 'react';
import { GAME_MESSAGES, QUESTION_TYPES } from '../constants/gameConstants';

/**
 * Componente principal del quiz que renderiza la pregunta actual y las opciones
 * 
 * @param {Object} props - Propiedades del componente
 * @param {Object} props.question - Pregunta actual con opciones y respuesta correcta
 * @param {number} props.currentQuestionIndex - Índice de la pregunta actual
 * @param {number} props.totalQuestions - Total de preguntas en el quiz
 * @param {number} props.score - Puntuación actual del jugador
 * @param {number|undefined} props.userAnswer - Índice de la respuesta seleccionada por el usuario
 * @param {Function} props.onSelectAnswer - Callback para seleccionar una respuesta
 * @param {Function} props.onNextQuestion - Callback para ir a la siguiente pregunta
 * @param {Function} props.onPreviousQuestion - Callback para ir a la pregunta anterior
 * @returns {JSX.Element} Componente renderizado
 */
const QuizScreen = ({
  question,
  currentQuestionIndex,
  totalQuestions,
  score,
  userAnswer,
  onSelectAnswer,
  onNextQuestion,
  onPreviousQuestion
}) => {
  if (!question) return null;

  const handleOptionClick = (index) => {
    if (userAnswer !== undefined) return; // Ya respondida
    onSelectAnswer(index);
  };

  const getOptionClass = (index) => {
    let className = 'option';
    
    if (userAnswer !== undefined) {
      className += ' disabled';
      
      if (index === question.correctIndex) {
        className += ' correct';
      } else if (index === userAnswer && index !== question.correctIndex) {
        className += ' incorrect';
      }
    }
    
    return className;
  };

  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <div className="quiz-screen screen active">
      <div className="quiz-card">
        <div className="quiz-header">
          <h1 className="quiz-title">{GAME_MESSAGES.QUIZ_TITLE}</h1>
          
          {/* Indicadores de progreso */}
          <div className="progress-indicators">
            {Array.from({ length: totalQuestions }, (_, index) => (
              <div
                key={index}
                className={`progress-dot ${index < currentQuestionIndex ? 'completed' : ''} ${index === currentQuestionIndex ? 'current' : ''}`}
              />
            ))}
          </div>
          
          <div className="score-container">
            <div className="score">
              {GAME_MESSAGES.POINTS_FORMAT(score, totalQuestions)}
            </div>
          </div>
        </div>
        
        <div className="question-container">
          <div className="question-text">
            {question.type === QUESTION_TYPES.FLAG ? (
              <>
                {question.question}
                <div className="flag-container">
                  <img 
                    src={question.flag} 
                    alt={GAME_MESSAGES.ALT_TEXTS.FLAG}
                    className="flag"
                  />
                </div>
              </>
            ) : (
              question.question
            )}
          </div>
          
          <div className="options-container">
            {question.options.map((option, index) => (
              <div
                key={index}
                className={getOptionClass(index)}
                onClick={() => handleOptionClick(index)}
              >
                <span>{option}</span>
                {userAnswer !== undefined && (
                  <img 
                    className="option-icon"
                    src={index === question.correctIndex 
                      ? "resources/Check_round_fill.svg" 
                      : "resources/Close_round_fill.svg"
                    }
                    alt={index === question.correctIndex 
                      ? GAME_MESSAGES.ALT_TEXTS.CORRECT 
                      : GAME_MESSAGES.ALT_TEXTS.INCORRECT
                    }
                  />
                )}
              </div>
            ))}
          </div>
          
          <div className="navigation-buttons">
            <button 
              className="nav-btn"
              onClick={onPreviousQuestion}
              disabled={currentQuestionIndex === 0}
            >
              {GAME_MESSAGES.PREVIOUS}
            </button>
            
            <span className="question-number">
              {GAME_MESSAGES.QUESTION_NUMBER(currentQuestionIndex + 1, totalQuestions)}
            </span>
            
            <button 
              className="nav-btn"
              onClick={onNextQuestion}
              disabled={userAnswer === undefined}
            >
              {isLastQuestion ? GAME_MESSAGES.FINISH : GAME_MESSAGES.NEXT}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizScreen;