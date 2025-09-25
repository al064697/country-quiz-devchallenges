/**
 * Barrel exports - Punto de entrada para importaciones centralizadas
 * 
 * Este archivo facilita las importaciones permitiendo hacer:
 * import { QuizScreen, useCountryQuiz, GAME_CONSTANTS } from './src'
 * 
 * En lugar de múltiples imports desde diferentes carpetas.
 */

// Constantes y configuración
export * from './constants/gameConstants';

// Servicios de API
export * from './services/countryService';

// Utilidades del juego
export * from './utils/quizUtils';

// Componentes React
export { default as QuizScreen } from './components/QuizScreen';
export { default as ResultScreen } from './components/ResultScreen';
export { default as LoadingScreen } from './components/LoadingScreen';

// Hooks personalizados
export { useCountryQuiz } from './hooks/useCountryQuiz';