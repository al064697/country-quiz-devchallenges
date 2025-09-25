/**
 * Constantes, traducciones y configuración del juego Quiz de Países
 * 
 * Este archivo centraliza toda la configuración del juego:
 * - Parámetros de gameplay (número de preguntas, timing, etc.)
 * - Traducciones de países y regiones al español
 * - Mensajes de la interfaz de usuario
 * - Estados del juego y tipos de preguntas
 */

// Configuración principal del juego
export const GAME_CONSTANTS = {
  TOTAL_QUESTIONS: 10,        // Número de preguntas por quiz
  OPTIONS_PER_QUESTION: 4,    // Opciones de respuesta por pregunta
  AUTO_ADVANCE_DELAY: 2000,   // Tiempo antes de avanzar automáticamente (ms)
};

// Traducciones de regiones
export const REGION_TRANSLATIONS = {
  'Africa': 'África',
  'Americas': 'América',
  'Asia': 'Asia',
  'Europe': 'Europa',
  'Oceania': 'Oceanía',
  'Antarctic': 'Antártida',
  'North America': 'América del Norte',
  'South America': 'América del Sur',
  'Central America': 'América Central',
  'Caribbean': 'Caribe',
  'Western Europe': 'Europa Occidental',
  'Eastern Europe': 'Europa Oriental',
  'Northern Europe': 'Europa del Norte',
  'Southern Europe': 'Europa del Sur',
  'Western Asia': 'Asia Occidental',
  'Central Asia': 'Asia Central',
  'Eastern Asia': 'Asia Oriental',
  'South-Eastern Asia': 'Sudeste Asiático',
  'Southern Asia': 'Asia Meridional',
  'Northern Africa': 'Norte de África',
  'Western Africa': 'África Occidental',
  'Central Africa': 'África Central',
  'Eastern Africa': 'África Oriental',
  'Southern Africa': 'África Meridional',
  'Australia and New Zealand': 'Australia y Nueva Zelanda',
  'Melanesia': 'Melanesia',
  'Micronesia': 'Micronesia',
  'Polynesia': 'Polinesia'
};

// Traducciones de países comunes
export const COUNTRY_TRANSLATIONS = {
  'United States': 'Estados Unidos',
  'United Kingdom': 'Reino Unido',
  'South Korea': 'Corea del Sur',
  'North Korea': 'Corea del Norte',
  'South Africa': 'Sudáfrica',
  'New Zealand': 'Nueva Zelanda',
  'Saudi Arabia': 'Arabia Saudita',
  'Czech Republic': 'República Checa',
  'Dominican Republic': 'República Dominicana',
  'Central African Republic': 'República Centroafricana',
  'Democratic Republic of the Congo': 'República Democrática del Congo',
  'United Arab Emirates': 'Emiratos Árabes Unidos',
  'Bosnia and Herzegovina': 'Bosnia y Herzegovina',
  'Trinidad and Tobago': 'Trinidad y Tobago',
  'Saint Kitts and Nevis': 'San Cristóbal y Nieves',
  'Saint Vincent and the Grenadines': 'San Vicente y las Granadinas',
  'Antigua and Barbuda': 'Antigua y Barbuda',
  'São Tomé and Príncipe': 'Santo Tomé y Príncipe',
  'Cape Verde': 'Cabo Verde',
  'Ivory Coast': 'Costa de Marfil',
  'Burkina Faso': 'Burkina Faso',
  'Papua New Guinea': 'Papúa Nueva Guinea'
};

// Mensajes del juego
export const GAME_MESSAGES = {
  // Títulos
  QUIZ_TITLE: 'Quiz de Países',
  CONGRATULATIONS: '¡Felicitaciones!',
  
  // Puntuación
  POINTS_FORMAT: (score, total) => `🏆 ${score}/${total} Puntos`,
  FINAL_SCORE_FORMAT: (score, total) => `Tu puntuación final: ${score}/${total}`,
  PERCENTAGE_FORMAT: (percentage) => `${percentage}% correcto`,
  
  // Navegación
  PREVIOUS: 'Anterior',
  NEXT: 'Siguiente',
  FINISH: 'Finalizar',
  PLAY_AGAIN: 'Jugar de Nuevo',
  QUESTION_NUMBER: (current, total) => `Pregunta ${current} de ${total}`,
  
  // Estados
  LOADING: 'Cargando países del mundo... 🌍',
  LOADING_SUBTITLE: 'Preparando tu quiz personalizado',
  QUIZ_COMPLETED: '¡Has completado el quiz!',
  
  // Mensajes de puntuación
  SCORE_MESSAGES: {
    PERFECT: '¡Perfecto! 🎉',
    EXCELLENT: '¡Excelente! 🌟',
    GOOD: '¡Bien hecho! 👍',
    FAIR: '¡Puedes mejorar! 💪',
    POOR: '¡Sigue intentando! 🚀'
  },
  
  // Errores
  ERROR_LOADING: 'Error al cargar los países',
  ERROR_CONNECTION: 'No se pudieron cargar los datos de los países. Por favor, revisa tu conexión a internet.',
  TRY_AGAIN: 'Intentar de nuevo',
  
  // Preguntas
  QUESTIONS: {
    FLAG: '¿A qué país pertenece esta bandera?',
    CAPITAL: (country) => `¿Cuál es la capital de ${country}?`,
    POPULATION: (population) => `¿Qué país tiene una población de aproximadamente ${population}?`,
    REGION: (region) => `¿Qué país está ubicado en ${region}?`
  },
  
  // Alt texts para imágenes
  ALT_TEXTS: {
    FLAG: 'Bandera del país',
    CONGRATULATIONS: 'Felicitaciones',
    CORRECT: 'Correcto',
    INCORRECT: 'Incorrecto'
  }
};

// Tipos de preguntas
export const QUESTION_TYPES = {
  FLAG: 'flag',
  CAPITAL: 'capital',
  POPULATION: 'population',
  REGION: 'region'
};

// Estados del juego
export const GAME_STATES = {
  START: 'start',
  LOADING: 'loading',
  PLAYING: 'playing',
  FINISHED: 'finished',
  ERROR: 'error'
};