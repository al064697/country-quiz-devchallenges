/**
 * Utilidades para la generación de preguntas y lógica del quiz
 * 
 * Este módulo contiene todas las funciones necesarias para:
 * - Generar preguntas aleatorias de diferentes tipos
 * - Formatear datos (población, nombres de países)
 * - Calcular puntuaciones y mensajes
 * - Manejar traducciones al español
 */

import { 
  GAME_CONSTANTS, 
  REGION_TRANSLATIONS, 
  COUNTRY_TRANSLATIONS, 
  GAME_MESSAGES,
  QUESTION_TYPES 
} from '../constants/gameConstants.js';

/**
 * Mezcla un array aleatoriamente usando el algoritmo Fisher-Yates
 * @param {Array} array - Array a mezclar
 * @returns {Array} Nuevo array con elementos mezclados aleatoriamente
 */
export const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

/**
 * Formatea la población en español con unidades apropiadas
 * 
 * Convierte números de población a formato legible:
 * - >= 1,000,000,000: "X.X mil millones" 
 * - >= 1,000,000: "X.X millones"
 * - >= 1,000: "X mil"
 * - < 1,000: formato con comas
 * 
 * @param {number} population - Número de población a formatear
 * @returns {string} Población formateada en español
 * @example formatPopulation(29800000) // "29.8 millones"
 */
export const formatPopulation = (population) => {
  if (population >= 1000000000) {
    return `${(population / 1000000000).toFixed(1)} mil millones`;
  } else if (population >= 1000000) {
    return `${(population / 1000000).toFixed(1)} millones`;
  } else if (population >= 1000) {
    return `${Math.round(population / 1000)} mil`;
  }
  return population.toLocaleString('es-ES');
};

/**
 * Traduce el nombre de un país al español si existe traducción
 * @param {string} countryName - Nombre del país en inglés
 * @returns {string} Nombre del país en español
 */
export const translateCountryName = (countryName) => {
  return COUNTRY_TRANSLATIONS[countryName] || countryName;
};

/**
 * Traduce el nombre de una región al español
 * @param {string} region - Nombre de la región en inglés
 * @returns {string} Nombre de la región en español
 */
export const translateRegion = (region) => {
  return REGION_TRANSLATIONS[region] || region;
};

/**
 * Obtiene países aleatorios excluyendo uno específico
 * @param {Array} countries - Lista de países
 * @param {Object} excludeCountry - País a excluir
 * @param {number} count - Número de países a obtener
 * @returns {Array} Países aleatorios
 */
export const getRandomCountries = (countries, excludeCountry, count) => {
  const filtered = countries.filter(country => 
    country.name.common !== excludeCountry.name.common
  );
  const shuffled = shuffleArray(filtered);
  return shuffled.slice(0, count);
};

/**
 * Genera una pregunta sobre banderas
 * @param {Object} correctCountry - País correcto
 * @param {Array} countries - Lista de todos los países
 * @returns {Object} Pregunta generada
 */
const generateFlagQuestion = (correctCountry, countries) => {
  const options = getRandomCountries(countries, correctCountry, 3);
  options.push(correctCountry);
  const shuffledOptions = shuffleArray(options);

  return {
    type: QUESTION_TYPES.FLAG,
    question: GAME_MESSAGES.QUESTIONS.FLAG,
    flag: correctCountry.flags.png,
    options: shuffledOptions.map(country => translateCountryName(country.name.common)),
    correctAnswer: translateCountryName(correctCountry.name.common),
    correctIndex: shuffledOptions.findIndex(country => country.name.common === correctCountry.name.common)
  };
};

/**
 * Genera una pregunta sobre capitales
 * @param {Object} correctCountry - País correcto
 * @param {Array} countries - Lista de todos los países
 * @returns {Object|null} Pregunta generada o null si no es válida
 */
const generateCapitalQuestion = (correctCountry, countries) => {
  if (!correctCountry.capital?.[0]) return null;
  
  const options = getRandomCountries(countries, correctCountry, 3);
  options.push(correctCountry);
  const shuffledOptions = shuffleArray(options);

  // Filtrar países sin capital válida
  const validOptions = shuffledOptions.filter(country => country.capital?.[0]);
  if (validOptions.length < 4) return null;

  return {
    type: QUESTION_TYPES.CAPITAL,
    question: GAME_MESSAGES.QUESTIONS.CAPITAL(translateCountryName(correctCountry.name.common)),
    options: validOptions.slice(0, 4).map(country => country.capital[0]),
    correctAnswer: correctCountry.capital[0],
    correctIndex: validOptions.slice(0, 4).findIndex(country => country.capital[0] === correctCountry.capital[0])
  };
};

/**
 * Genera una pregunta sobre población
 * @param {Object} correctCountry - País correcto
 * @param {Array} countries - Lista de todos los países
 * @returns {Object|null} Pregunta generada o null si no es válida
 */
const generatePopulationQuestion = (correctCountry, countries) => {
  if (!correctCountry.population) return null;
  
  const options = getRandomCountries(countries, correctCountry, 3);
  options.push(correctCountry);
  const shuffledOptions = shuffleArray(options);

  return {
    type: QUESTION_TYPES.POPULATION,
    question: GAME_MESSAGES.QUESTIONS.POPULATION(formatPopulation(correctCountry.population)),
    options: shuffledOptions.map(country => translateCountryName(country.name.common)),
    correctAnswer: translateCountryName(correctCountry.name.common),
    correctIndex: shuffledOptions.findIndex(country => country.name.common === correctCountry.name.common)
  };
};

/**
 * Genera una pregunta sobre regiones
 * @param {Object} correctCountry - País correcto
 * @param {Array} countries - Lista de todos los países
 * @returns {Object|null} Pregunta generada o null si no es válida
 */
const generateRegionQuestion = (correctCountry, countries) => {
  if (!correctCountry.region) return null;
  
  const options = getRandomCountries(countries, correctCountry, 3);
  options.push(correctCountry);
  const shuffledOptions = shuffleArray(options);

  const regionInSpanish = translateRegion(correctCountry.region);

  return {
    type: QUESTION_TYPES.REGION,
    question: GAME_MESSAGES.QUESTIONS.REGION(regionInSpanish),
    options: shuffledOptions.map(country => translateCountryName(country.name.common)),
    correctAnswer: translateCountryName(correctCountry.name.common),
    correctIndex: shuffledOptions.findIndex(country => country.name.common === correctCountry.name.common)
  };
};

/**
 * Genera todas las preguntas del quiz
 * @param {Array} countries - Lista de países
 * @param {number} totalQuestions - Número total de preguntas
 * @returns {Array} Array de preguntas generadas
 */
export const generateQuestions = (countries, totalQuestions = GAME_CONSTANTS.TOTAL_QUESTIONS) => {
  const questions = [];
  const questionTypes = Object.values(QUESTION_TYPES);
  
  // Mezclar países para obtener variedad
  const shuffledCountries = shuffleArray(countries);
  
  let attempts = 0;
  const maxAttempts = countries.length;
  
  while (questions.length < totalQuestions && attempts < maxAttempts) {
    const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];
    const correctCountry = shuffledCountries[attempts % shuffledCountries.length];
    
    let question = null;
    
    switch (questionType) {
      case QUESTION_TYPES.FLAG:
        question = generateFlagQuestion(correctCountry, countries);
        break;
      case QUESTION_TYPES.CAPITAL:
        question = generateCapitalQuestion(correctCountry, countries);
        break;
      case QUESTION_TYPES.POPULATION:
        question = generatePopulationQuestion(correctCountry, countries);
        break;
      case QUESTION_TYPES.REGION:
        question = generateRegionQuestion(correctCountry, countries);
        break;
      default:
        question = generateFlagQuestion(correctCountry, countries);
    }
    
    // Validar que la pregunta tenga exactamente 4 opciones válidas
    if (question && question.options && question.options.length === 4 && question.correctIndex !== -1) {
      questions.push(question);
    }
    
    attempts++;
  }
  
  // Si no logramos generar suficientes preguntas, completar con preguntas de banderas
  while (questions.length < totalQuestions && shuffledCountries.length > 0) {
    const country = shuffledCountries[questions.length % shuffledCountries.length];
    const flagQuestion = generateFlagQuestion(country, countries);
    
    if (flagQuestion && flagQuestion.options.length === 4) {
      questions.push(flagQuestion);
    } else {
      break; // Evitar bucle infinito
    }
  }
  
  return questions.slice(0, totalQuestions);
};

/**
 * Calcula el mensaje de puntuación basado en el porcentaje
 * @param {number} score - Puntuación obtenida
 * @param {number} total - Puntuación total
 * @returns {string} Mensaje de puntuación
 */
export const getScoreMessage = (score, total) => {
  const percentage = (score / total) * 100;
  
  if (percentage === 100) {
    return GAME_MESSAGES.SCORE_MESSAGES.PERFECT;
  } else if (percentage >= 80) {
    return GAME_MESSAGES.SCORE_MESSAGES.EXCELLENT;
  } else if (percentage >= 60) {
    return GAME_MESSAGES.SCORE_MESSAGES.GOOD;
  } else if (percentage >= 40) {
    return GAME_MESSAGES.SCORE_MESSAGES.FAIR;
  } else {
    return GAME_MESSAGES.SCORE_MESSAGES.POOR;
  }
};