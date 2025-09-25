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

  // Solo 3 ventanas principales: Start, Quiz, Results
  if (gameState === GAME_STATES.START || loading) {
    return <StartScreen onStart={startGame} loading={loading} error={error} />;
  }

  return (
    <div className="app">
      <div className="container">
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