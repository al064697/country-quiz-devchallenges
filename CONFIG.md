# ⚙️ Configuración del Proyecto

## 📦 Dependencias

### Producción
- **react** `^18.2.0` - Biblioteca principal de React
- **react-dom** `^18.2.0` - Renderizado de componentes React

### Desarrollo
- **vite** `^4.4.5` - Herramienta de build rápida
- **@vitejs/plugin-react** `^4.0.3` - Plugin de React para Vite

## 🔧 Scripts Disponibles

```json
{
  "dev": "vite",           // Servidor de desarrollo
  "build": "vite build",   // Build de producción  
  "preview": "vite preview" // Vista previa del build
}
```

## 🌍 Variables de Entorno

### API Configuration
```bash
# .env (opcional)
VITE_API_BASE_URL=https://restcountries.com/v3.1
VITE_QUIZ_QUESTIONS=10
VITE_AUTO_ADVANCE_DELAY=2000
```

## 📁 Estructura de Archivos Públicos

```
public/
├── resources/              # Recursos estáticos
│   ├── bg.jpg             # Fondo principal (desktop)
│   ├── bg-sm.jpg          # Fondo móvil (responsive)
│   ├── congrats.svg       # Imagen de felicitaciones
│   ├── Check_round_fill.svg # Ícono respuesta correcta
│   ├── Close_round_fill.svg # Ícono respuesta incorrecta
│   └── favicon.ico        # Ícono del sitio
└── index.html             # Punto de entrada HTML
```

## 🎨 Convenciones de Código

### Archivos y Carpetas
- **Componentes**: PascalCase (`QuizScreen.jsx`)
- **Hooks**: camelCase con prefijo `use` (`useCountryQuiz.js`)
- **Utilidades**: camelCase (`quizUtils.js`)
- **Constantes**: UPPER_SNAKE_CASE (`GAME_CONSTANTS`)

### CSS
- **Clases**: kebab-case (`.quiz-screen`, `.option-container`)
- **Archivos**: kebab-case (`base.css`, `animations.css`)
- **Variables CSS**: `--` prefix (no implementadas aún)

### JavaScript
- **Funciones**: camelCase (`generateQuestions`, `selectAnswer`)
- **Constantes**: UPPER_SNAKE_CASE (`TOTAL_QUESTIONS`)
- **Objetos**: camelCase (`gameState`, `userAnswers`)

## 🚀 Despliegue

### Build de Producción
```bash
npm run build
```

### Archivos Generados
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── resources/
    └── [archivos copiados]
```

### Servicios Compatibles
- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop de carpeta `dist/`
- **GitHub Pages**: Push de rama `gh-pages`
- **Firebase Hosting**: `firebase deploy`

## 🔍 Debugging

### Herramientas de Desarrollo
- **React DevTools**: Inspección de componentes y estado
- **Vite DevTools**: Hot reload y análisis de build
- **Browser DevTools**: Network, Console, Elements

### Console Logs
```javascript
// Activar logs detallados (desarrollo)
localStorage.setItem('debug', 'quiz:*');

// Logs disponibles
console.log('Countries loaded:', countries.length);
console.log('Questions generated:', questions);
console.log('User selected answer:', selectedIndex);
```

## 📊 Métricas de Performance

### Core Web Vitals (Objetivos)
- **FCP**: < 1.5s (First Contentful Paint)
- **LCP**: < 2.5s (Largest Contentful Paint)  
- **CLS**: < 0.1 (Cumulative Layout Shift)
- **FID**: < 100ms (First Input Delay)

### Bundle Size
- **JavaScript**: ~150KB (sin gzip)
- **CSS**: ~20KB (sin gzip)
- **Imágenes**: ~500KB total
- **Total inicial**: ~670KB