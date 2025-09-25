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
  // América
  'United States': 'Estados Unidos',
  'Canada': 'Canadá',
  'Mexico': 'México',
  'Brazil': 'Brasil',
  'Argentina': 'Argentina',
  'Colombia': 'Colombia',
  'Chile': 'Chile',
  'Peru': 'Perú',
  'Venezuela': 'Venezuela',
  'Ecuador': 'Ecuador',
  'Uruguay': 'Uruguay',
  'Paraguay': 'Paraguay',
  'Bolivia': 'Bolivia',
  'Dominican Republic': 'República Dominicana',
  'Cuba': 'Cuba',
  'Jamaica': 'Jamaica',
  'Costa Rica': 'Costa Rica',
  'Panama': 'Panamá',
  'Guatemala': 'Guatemala',
  'Honduras': 'Honduras',
  'Nicaragua': 'Nicaragua',
  'El Salvador': 'El Salvador',
  'Trinidad and Tobago': 'Trinidad y Tobago',
  'Saint Kitts and Nevis': 'San Cristóbal y Nieves',
  'Saint Vincent and the Grenadines': 'San Vicente y las Granadinas',
  'Antigua and Barbuda': 'Antigua y Barbuda',
  
  // Europa
  'United Kingdom': 'Reino Unido',
  'France': 'Francia',
  'Germany': 'Alemania',
  'Italy': 'Italia',
  'Spain': 'España',
  'Portugal': 'Portugal',
  'Netherlands': 'Países Bajos',
  'Belgium': 'Bélgica',
  'Switzerland': 'Suiza',
  'Austria': 'Austria',
  'Sweden': 'Suecia',
  'Norway': 'Noruega',
  'Denmark': 'Dinamarca',
  'Finland': 'Finlandia',
  'Poland': 'Polonia',
  'Czech Republic': 'República Checa',
  'Hungary': 'Hungría',
  'Slovakia': 'Eslovaquia',
  'Slovenia': 'Eslovenia',
  'Croatia': 'Croacia',
  'Serbia': 'Serbia',
  'Bosnia and Herzegovina': 'Bosnia y Herzegovina',
  'Montenegro': 'Montenegro',
  'North Macedonia': 'Macedonia del Norte',
  'Albania': 'Albania',
  'Greece': 'Grecia',
  'Bulgaria': 'Bulgaria',
  'Romania': 'Rumania',
  'Ukraine': 'Ucrania',
  'Russia': 'Rusia',
  'Belarus': 'Bielorrusia',
  'Lithuania': 'Lituania',
  'Latvia': 'Letonia',
  'Estonia': 'Estonia',
  'Iceland': 'Islandia',
  'Ireland': 'Irlanda',
  'Malta': 'Malta',
  'Cyprus': 'Chipre',
  'Luxembourg': 'Luxemburgo',
  'Monaco': 'Mónaco',
  'Liechtenstein': 'Liechtenstein',
  'San Marino': 'San Marino',
  'Vatican City': 'Ciudad del Vaticano',
  'Andorra': 'Andorra',
  
  // Asia
  'China': 'China',
  'Japan': 'Japón',
  'South Korea': 'Corea del Sur',
  'North Korea': 'Corea del Norte',
  'India': 'India',
  'Pakistan': 'Pakistán',
  'Bangladesh': 'Bangladés',
  'Sri Lanka': 'Sri Lanka',
  'Nepal': 'Nepal',
  'Bhutan': 'Bután',
  'Maldives': 'Maldivas',
  'Myanmar': 'Birmania',
  'Thailand': 'Tailandia',
  'Vietnam': 'Vietnam',
  'Cambodia': 'Camboya',
  'Laos': 'Laos',
  'Malaysia': 'Malasia',
  'Singapore': 'Singapur',
  'Indonesia': 'Indonesia',
  'Philippines': 'Filipinas',
  'Brunei': 'Brunéi',
  'East Timor': 'Timor Oriental',
  'Mongolia': 'Mongolia',
  'Taiwan': 'Taiwán',
  'Hong Kong': 'Hong Kong',
  'Macau': 'Macao',
  'Kazakhstan': 'Kazajistán',
  'Kyrgyzstan': 'Kirguistán',
  'Uzbekistan': 'Uzbekistán',
  'Turkmenistan': 'Turkmenistán',
  'Tajikistan': 'Tayikistán',
  'Afghanistan': 'Afganistán',
  'Iran': 'Irán',
  'Iraq': 'Irak',
  'Turkey': 'Turquía',
  'Syria': 'Siria',
  'Lebanon': 'Líbano',
  'Jordan': 'Jordania',
  'Israel': 'Israel',
  'Palestine': 'Palestina',
  'Saudi Arabia': 'Arabia Saudita',
  'Yemen': 'Yemen',
  'Oman': 'Omán',
  'United Arab Emirates': 'Emiratos Árabes Unidos',
  'Qatar': 'Catar',
  'Bahrain': 'Baréin',
  'Kuwait': 'Kuwait',
  'Armenia': 'Armenia',
  'Azerbaijan': 'Azerbaiyán',
  'Georgia': 'Georgia',
  
  // África
  'South Africa': 'Sudáfrica',
  'Egypt': 'Egipto',
  'Libya': 'Libia',
  'Tunisia': 'Túnez',
  'Algeria': 'Argelia',
  'Morocco': 'Marruecos',
  'Sudan': 'Sudán',
  'South Sudan': 'Sudán del Sur',
  'Ethiopia': 'Etiopía',
  'Eritrea': 'Eritrea',
  'Somalia': 'Somalia',
  'Djibouti': 'Yibuti',
  'Kenya': 'Kenia',
  'Uganda': 'Uganda',
  'Tanzania': 'Tanzania',
  'Rwanda': 'Ruanda',
  'Burundi': 'Burundi',
  'Democratic Republic of the Congo': 'República Democrática del Congo',
  'Central African Republic': 'República Centroafricana',
  'Chad': 'Chad',
  'Cameroon': 'Camerún',
  'Nigeria': 'Nigeria',
  'Niger': 'Níger',
  'Mali': 'Malí',
  'Burkina Faso': 'Burkina Faso',
  'Senegal': 'Senegal',
  'Gambia': 'Gambia',
  'Guinea-Bissau': 'Guinea-Bisáu',
  'Guinea': 'Guinea',
  'Sierra Leone': 'Sierra Leona',
  'Liberia': 'Liberia',
  'Ivory Coast': 'Costa de Marfil',
  'Ghana': 'Ghana',
  'Togo': 'Togo',
  'Benin': 'Benín',
  'Gabon': 'Gabón',
  'Equatorial Guinea': 'Guinea Ecuatorial',
  'São Tomé and Príncipe': 'Santo Tomé y Príncipe',
  'Cape Verde': 'Cabo Verde',
  'Mauritania': 'Mauritania',
  'Madagascar': 'Madagascar',
  'Mauritius': 'Mauricio',
  'Seychelles': 'Seychelles',
  'Comoros': 'Comoras',
  'Mozambique': 'Mozambique',
  'Zimbabwe': 'Zimbabue',
  'Zambia': 'Zambia',
  'Malawi': 'Malaui',
  'Botswana': 'Botsuana',
  'Namibia': 'Namibia',
  'Lesotho': 'Lesoto',
  'Eswatini': 'Esuatini',
  
  // Oceanía
  'Australia': 'Australia',
  'New Zealand': 'Nueva Zelanda',
  'Papua New Guinea': 'Papúa Nueva Guinea',
  'Fiji': 'Fiyi',
  'Solomon Islands': 'Islas Salomón',
  'Vanuatu': 'Vanuatu',
  'Samoa': 'Samoa',
  'Tonga': 'Tonga',
  'Tuvalu': 'Tuvalu',
  'Kiribati': 'Kiribati',
  'Nauru': 'Nauru',
  'Palau': 'Palaos',
  'Marshall Islands': 'Islas Marshall',
  'Micronesia': 'Micronesia'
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