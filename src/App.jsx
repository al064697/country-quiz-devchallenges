/**
 * Componente principal de la aplicación Quiz de Países
 * 
 * Maneja el enrutamiento entre las diferentes pantallas del juego:
 * - LoadingScreen: Mientras carga datos de la API
 * - QuizScreen: Durante el juego activo  
 * - ResultScreen: Al finalizar el quiz
 * - ErrorScreen: En caso de errores de red/API
 * 
 * Utiliza el hook useCountryQuiz para toda la lógica de estado.
 */

import React from 'react';
import './styles/base.css';
import './styles/quiz.css';
import './styles/results.css';
import './styles/common.css';
import './styles/animations.css';
import './styles/start.css';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import StartScreen from './components/StartScreen';
import { useCountryQuiz } from './hooks/useCountryQuiz';
import { GAME_STATES, GAME_MESSAGES } from './constants/gameConstants';

/**
 * Componente raíz de la aplicación
 * @returns {JSX.Element} Aplicación completa con routing condicional
 */
function App() {
  const {
    countries,
    questions,
    currentQuestionIndex,
    score,
    userAnswers,
    loading,
    error,
    gameState,
    startGame,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    resetQuiz,
    generateNewQuestions
  } = useCountryQuiz();

  return (
    <div className="app">
      {/* Header global con branding */}
      <header className="app-header">
        <div className="header-left">
          <div className="devchallenges-logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">devChallenges.io</span>
          </div>
        </div>
        
        <div className="header-center">
          <h1 className="app-title">
            <span className="title-country">Country</span>
            <span className="title-quizz">Quizz</span>
          </h1>
        </div>
        
        <div className="header-right">
          <div className="developer-badge">
            <span className="badge-title">Frontend developer</span>
            <span className="badge-skills">HTML, CSS, JS, API</span>
          </div>
        </div>
      </header>

      <div className="container">
        {/* Solo 3 ventanas principales: Start, Quiz, Results */}
        {(gameState === GAME_STATES.START || loading) && (
          <StartScreen onStart={startGame} loading={loading} error={error} />
        )}
        {gameState === GAME_STATES.PLAYING && (
          <QuizScreen
            question={questions[currentQuestionIndex]}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            score={score}
            userAnswer={userAnswers[currentQuestionIndex]}
            onSelectAnswer={selectAnswer}
            onNextQuestion={nextQuestion}
            onPreviousQuestion={previousQuestion}
          />
        )}

        {gameState === GAME_STATES.FINISHED && (
          <ResultScreen
            score={score}
            totalQuestions={questions.length}
            questions={questions}
            userAnswers={userAnswers}
            onPlayAgain={resetQuiz}
          />
        )}
      </div>

      <div className="author-info">
        Creado por <a href="#">Sebastian Eligio</a> | Desafío de{' '}
        <a href="https://www.devchallenges.io?ref=challenge" target="_blank" rel="noopener noreferrer">
          devChallenges.io
        </a>
      </div>
    </div>
  );
}

export default App;