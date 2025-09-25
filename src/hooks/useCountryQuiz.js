import { useState, useEffect } from 'react';
import { generateQuestions } from '../utils/quizUtils';
import { fetchAllCountries } from '../services/countryService';
import { GAME_CONSTANTS, GAME_STATES, GAME_MESSAGES } from '../constants/gameConstants';

/**
 * Hook personalizado para manejar la lógica del Quiz de Países
 * 
 * @returns {Object} Estado y funciones del juego
 * @property {Array} countries - Lista de países obtenidos de la API
 * @property {Array} questions - Preguntas generadas para el quiz actual
 * @property {number} currentQuestionIndex - Índice de la pregunta actual (0-9)
 * @property {number} score - Puntuación actual del jugador
 * @property {Array} userAnswers - Respuestas del usuario indexadas por pregunta
 * @property {boolean} loading - Estado de carga de datos
 * @property {string|null} error - Mensaje de error si ocurre algún problema
 * @property {string} gameState - Estado actual del juego (loading/playing/finished/error)
 * @property {boolean} hasAnsweredCurrent - Si el usuario ya respondió la pregunta actual
 * @property {Function} selectAnswer - Función para seleccionar una respuesta
 * @property {Function} nextQuestion - Navegar a la siguiente pregunta
 * @property {Function} previousQuestion - Navegar a la pregunta anterior
 * @property {Function} resetQuiz - Reiniciar el quiz con nuevas preguntas
 */

export const useCountryQuiz = () => {
  const [countries, setCountries] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [gameState, setGameState] = useState(GAME_STATES.START);
  const [hasAnsweredCurrent, setHasAnsweredCurrent] = useState(false);

  const totalQuestions = GAME_CONSTANTS.TOTAL_QUESTIONS;

  // Función para iniciar el juego desde la pantalla de inicio
  const startGame = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const countriesData = await fetchAllCountries();
      setCountries(countriesData);
      
      // Generar preguntas
      const newQuestions = generateQuestions(countriesData, totalQuestions);
      setQuestions(newQuestions);
      setCurrentQuestionIndex(0);
      setLoading(false);
      setScore(0);
      setUserAnswers([]);
      setHasAnsweredCurrent(false);
      
      // Cambiar al estado de juego
      setGameState(GAME_STATES.PLAYING);
    } catch (error) {
      console.error('Error al iniciar el juego:', error);
      setError('Error de conexión. Por favor, intenta de nuevo.');
      setLoading(false);
    }
  };

  const loadCountries = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const countriesData = await fetchAllCountries();
      setCountries(countriesData);
      
      // Generar preguntas iniciales
      const initialQuestions = generateQuestions(countriesData, totalQuestions);
      setQuestions(initialQuestions);
      setGameState(GAME_STATES.PLAYING);
      
    } catch (err) {
      console.error('Error cargando países:', err);
      setError(GAME_MESSAGES.ERROR_CONNECTION);
      setGameState(GAME_STATES.ERROR);
    } finally {
      setLoading(false);
    }
  };

  const selectAnswer = (selectedIndex) => {
    if (hasAnsweredCurrent) return; // Prevenir múltiples respuestas

    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestionIndex] = selectedIndex;
    setUserAnswers(newUserAnswers);
    setHasAnsweredCurrent(true);

    // Calcular puntuación
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedIndex === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }

    // Auto-avanzar después del tiempo configurado
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        // Avanzar a la siguiente pregunta
        setCurrentQuestionIndex(prev => prev + 1);
        setHasAnsweredCurrent(newUserAnswers[currentQuestionIndex + 1] !== undefined);
      } else {
        // Última pregunta - terminar quiz
        setGameState(GAME_STATES.FINISHED);
      }
    }, GAME_CONSTANTS.AUTO_ADVANCE_DELAY);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setHasAnsweredCurrent(userAnswers[currentQuestionIndex + 1] !== undefined);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setHasAnsweredCurrent(userAnswers[currentQuestionIndex - 1] !== undefined);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
    setHasAnsweredCurrent(false);
    setGameState(GAME_STATES.START);
  };

  const generateNewQuestions = () => {
    const newQuestions = generateQuestions(countries, totalQuestions);
    setQuestions(newQuestions);
  };

  return {
    countries,
    questions,
    currentQuestionIndex,
    score,
    userAnswers,
    loading,
    error,
    gameState,
    hasAnsweredCurrent,
    totalQuestions,
    startGame,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    resetQuiz,
    generateNewQuestions
  };
};