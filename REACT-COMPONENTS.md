# 📱 Documentación de Componentes React

## 🏗️ Arquitectura de Componentes

### Jerarquía de Componentes
```
App
├── LoadingScreen        # Estado: loading
├── QuizScreen          # Estado: playing  
│   ├── Header (título + score)
│   ├── Question (texto + bandera)
│   ├── Options (4 opciones)
│   └── Navigation (anterior/siguiente)
└── ResultScreen        # Estado: finished
    ├── Congratulations Image
    ├── Score Display
    └── Play Again Button
```

## 📋 Props y Estados

### `<App />`
**Estado interno**: Ninguno (delegado a useCountryQuiz)
**Responsabilidad**: Routing condicional entre pantallas

### `<QuizScreen />`
```javascript
PropTypes = {
  question: {
    type: 'flag'|'capital'|'population'|'region',
    question: string,
    options: string[4],
    correctIndex: number,
    flag?: string // Solo para preguntas de tipo 'flag'
  },
  currentQuestionIndex: number,    // 0-9
  totalQuestions: number,          // Siempre 10
  score: number,                   // 0-10
  userAnswer: number|undefined,    // Índice seleccionado o undefined
  onSelectAnswer: (index) => void,
  onNextQuestion: () => void,
  onPreviousQuestion: () => void
}
```

### `<ResultScreen />`
```javascript
PropTypes = {
  score: number,                   // 0-10
  totalQuestions: number,          // 10
  onPlayAgain: () => void
}
```

### `<LoadingScreen />`
**Props**: Ninguna (sin estado)
**Uso**: Componente estático con spinner CSS

## 🔄 Flujo de Datos

### 1. Inicialización
```
App mount → useCountryQuiz → fetchAllCountries → generateQuestions
```

### 2. Durante el juego
```
User click → onSelectAnswer → updateScore → auto-advance → nextQuestion
```

### 3. Navegación
```
Previous/Next buttons → updateCurrentIndex → re-render QuizScreen
```

### 4. Finalización
```
Last question answered → gameState = 'finished' → render ResultScreen
```

## 🎨 Patrones de Diseño Utilizados

### 1. **Container/Presentational Pattern**
- **Container**: `useCountryQuiz` hook (lógica)
- **Presentational**: Todos los componentes (UI pura)

### 2. **Compound Components**
```javascript
// QuizScreen compuesto por sub-componentes lógicos
<QuizScreen>
  <QuizHeader />      // Título + puntuación
  <QuestionDisplay /> // Pregunta + bandera
  <OptionsGrid />     // 4 opciones clickeables  
  <Navigation />      // Botones anterior/siguiente
</QuizScreen>
```

### 3. **Render Props Pattern**
```javascript
// Ejemplo de uso futuro para extensibilidad
<Quiz>
  {({ question, score, onAnswer }) => (
    <CustomQuizDisplay 
      question={question}
      score={score} 
      onAnswer={onAnswer}
    />
  )}
</Quiz>
```

## 🎯 Estado Local vs Global

### Hook `useCountryQuiz` (Estado Global)
- ✅ Lista de países cargados
- ✅ Preguntas generadas  
- ✅ Índice de pregunta actual
- ✅ Puntuación del jugador
- ✅ Respuestas del usuario
- ✅ Estado del juego (loading/playing/finished)

### Componentes (Estado Local)
- ✅ Estados de UI efímeros (hover, animaciones)
- ✅ Formularios internos (si los hubiera)
- ❌ No duplican estado del hook

## 🔧 Optimizaciones de Performance

### Implementadas
- **React.StrictMode**: Detección de efectos secundarios
- **Functional components**: Sin overhead de clases
- **Hooks nativos**: useState/useEffect optimizados

### Futuras (No implementadas)
```javascript
// React.memo para evitar re-renders innecesarios
export const QuizScreen = React.memo(({ question, score, ...props }) => {
  // Solo re-renderiza si props cambian
});

// useCallback para estabilizar referencias
const handleSelectAnswer = useCallback((index) => {
  onSelectAnswer(index);
}, [onSelectAnswer]);

// useMemo para cálculos costosos
const formattedOptions = useMemo(() => 
  question.options.map(formatOption), 
  [question.options]
);
```

## 🧪 Testing Strategies

### Casos de Prueba por Componente

#### `QuizScreen`
```javascript
describe('QuizScreen', () => {
  it('renders question text correctly');
  it('displays 4 options');
  it('shows flag image for flag questions'); 
  it('calls onSelectAnswer when option clicked');
  it('disables options after answer selected');
  it('shows correct/incorrect visual feedback');
  it('enables/disables navigation buttons appropriately');
});
```

#### `ResultScreen`
```javascript
describe('ResultScreen', () => {
  it('displays final score correctly');
  it('shows appropriate message based on score');
  it('calculates percentage correctly');
  it('calls onPlayAgain when button clicked');
});
```

#### `LoadingScreen`
```javascript
describe('LoadingScreen', () => {
  it('renders loading spinner');
  it('displays loading messages');
});
```

## 🎭 Accessibility (A11y)

### Implementado
- ✅ **Alt texts**: Todas las imágenes tienen alt descriptivo
- ✅ **Semantic HTML**: Uso de elementos semánticos
- ✅ **Keyboard navigation**: Botones accesibles por teclado

### Por implementar
```javascript
// ARIA labels para mejor accesibilidad
<button 
  aria-label={`Opción ${index + 1}: ${option}`}
  aria-pressed={userAnswer === index}
>
  {option}
</button>

// Skip links para navegación rápida
<a href="#main-content" className="skip-link">
  Saltar al contenido principal
</a>

// Live regions para anuncios dinámicos
<div aria-live="polite" aria-atomic="true">
  {score > prevScore && "¡Respuesta correcta!"}
</div>
```