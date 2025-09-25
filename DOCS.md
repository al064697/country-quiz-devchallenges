# 📚 Documentación Técnica - Quiz de Países

## 🚀 Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
http://localhost:3000
```

## 🏗️ Arquitectura

### Flujo de Datos
```
API (REST Countries) → Service → Hook → Components → UI
```

### Componentes Principales

#### 1. `useCountryQuiz` Hook
- **Propósito**: Maneja todo el estado del juego
- **Estados**: `loading`, `playing`, `finished`, `error`
- **Funciones**: `selectAnswer()`, `nextQuestion()`, `resetQuiz()`

#### 2. `QuizScreen` Componente
- **Props**: `question`, `score`, `userAnswer`, `callbacks`
- **Responsabilidad**: Renderiza pregunta actual y opciones
- **Interacciones**: Selección de respuestas, navegación

#### 3. `ResultScreen` Componente
- **Props**: `score`, `totalQuestions`, `onPlayAgain`
- **Responsabilidad**: Muestra resultados finales
- **Características**: Mensaje personalizado según puntuación

## 🔧 Configuración

### Constantes Principales (`gameConstants.js`)
```javascript
TOTAL_QUESTIONS: 10          // Número de preguntas por quiz
OPTIONS_PER_QUESTION: 4      // Opciones por pregunta
AUTO_ADVANCE_DELAY: 2000     // Tiempo antes de avanzar (ms)
```

### Tipos de Preguntas
1. **FLAG**: ¿A qué país pertenece esta bandera?
2. **CAPITAL**: ¿Cuál es la capital de [país]?
3. **POPULATION**: ¿Qué país tiene X habitantes?
4. **REGION**: ¿Qué país está en [región]?

## 🌐 API Integration

### REST Countries API
- **Endpoint**: `https://restcountries.com/v3.1/all`
- **Campos**: `name`, `capital`, `population`, `region`, `flags`
- **Filtrado**: Solo países con datos completos
- **Cache**: No implementado (llamada en cada sesión)

## 🎨 Sistema de Estilos

### Metodología CSS
- **Modular**: Un archivo CSS por responsabilidad
- **BEM-like**: Clases semánticas y descriptivas
- **Mobile-first**: Responsive design progresivo

### Breakpoints
```css
/* Móvil */
@media (max-width: 480px) { }

/* Tablet */
@media (max-width: 768px) { }

/* Desktop */
@media (min-width: 769px) { }
```

## 🔄 Estados del Juego

```mermaid
graph LR
    A[LOADING] --> B[PLAYING]
    B --> C[FINISHED]
    C --> B
    A --> D[ERROR]
    D --> A
```

## 🚨 Manejo de Errores

### Tipos de Errores
1. **Error de Red**: Falla al cargar países
2. **Error de Datos**: Países sin información completa
3. **Error de Generación**: No se pudieron crear preguntas

### Recuperación
- **Retry automático**: No implementado
- **Fallback**: Regenerar preguntas con países disponibles
- **UI feedback**: Mensajes de error localizados

## 🎯 Optimizaciones Implementadas

### Performance
- **React.StrictMode**: Detección de efectos secundarios
- **Lazy State**: Estados calculados solo cuando necesario
- **Event Delegation**: Un handler por tipo de evento

### UX
- **Auto-advance**: Progresión automática después de respuesta
- **Visual Feedback**: Animaciones de éxito/error
- **Navegación**: Botones anterior/siguiente habilitados según contexto

## 🧪 Testing (No Implementado)

### Casos de Prueba Sugeridos
```javascript
// Hook Testing
test('should generate 10 questions')
test('should calculate score correctly')
test('should handle API errors')

// Component Testing  
test('should render quiz screen with question')
test('should show results with correct score')
test('should handle user interactions')
```

## 🔮 Mejoras Futuras

### Funcionalidades
- [ ] **Persistencia**: Guardar progreso en localStorage
- [ ] **Dificultades**: Fácil, Medio, Difícil
- [ ] **Categorías**: Solo banderas, solo capitales, etc.
- [ ] **Multijugador**: Quiz compartido en tiempo real
- [ ] **Estadísticas**: Historial de puntuaciones

### Técnicas  
- [ ] **PWA**: Service Worker y offline support
- [ ] **Testing**: Jest + Testing Library
- [ ] **TypeScript**: Tipado estático
- [ ] **i18n**: Soporte multi-idioma
- [ ] **Analytics**: Tracking de uso y métricas