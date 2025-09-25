# 🎨 Especificaciones de Diseño - devChallenges.io Country Quiz

Este documento detalla las especificaciones exactas de diseño implementadas según el challenge de devChallenges.io.

## 📐 Breakpoints Responsive

Según las imágenes de diseño proporcionadas:

- **Mobile**: 412px
- **Tablet**: 1024px  
- **Desktop**: 1350px

## 🎨 Paleta de Colores

### Colores Principales
```css
/* Fondo de las tarjetas */
--card-background: #393F6E;

/* Gradiente del botón principal */
--button-gradient: linear-gradient(135deg, #F65895 0%, #BC6BE8 100%);

/* Colores de respuestas */
--correct-color: #3E9FFF;
--incorrect-color: #DD524C;

/* Texto */
--text-primary: #FFFFFF;
--text-secondary: rgba(255, 255, 255, 0.8);
--text-muted: rgba(255, 255, 255, 0.7);
```

### Colores de Opciones
```css
/* Estado normal */
--option-background: #343964;
--option-border: #343964;

/* Estado hover */
--option-hover-bg: #4A5282;
--option-hover-border: #F65895;
```

## 🔤 Tipografía

### Fuente Principal
- **Familia**: 'Be Vietnam Pro'
- **Fuente de Google Fonts**: `https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap`

### Jerarquía de Texto
```css
/* Título principal de inicio */
.game-title {
  font-size: 3rem;        /* Mobile: 2rem */
  font-weight: 700;
  letter-spacing: -0.02em;
}

/* Título del quiz */
.quiz-title {
  font-size: 1.5rem;
  font-weight: 700;
}

/* Preguntas */
.question-text {
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.5;
}

/* Opciones */
.option {
  font-size: 1rem;
  font-weight: 400;
}

/* Botones */
.start-button, .play-again-button {
  font-size: 1.1rem;      /* Mobile: 0.95rem */
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
```

## 📏 Espaciado y Dimensiones

### Tarjetas
```css
.quiz-card, .results-card, .start-container {
  max-width: 500px;
  border-radius: 24px;
  padding: 40px;         /* Mobile: 30px */
}
```

### Indicadores de Progreso
```css
.progress-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  gap: 8px;              /* Espacio entre puntos */
}

.progress-dot.current {
  transform: scale(1.2); /* Punto activo más grande */
}
```

### Botones
```css
.start-button {
  padding: 1rem 2.5rem;  /* Mobile: 0.8rem 1.8rem */
  border-radius: 12px;
}

.option {
  padding: 16px 20px;
  border-radius: 12px;
  margin-bottom: 12px;
}
```

## 🎭 Animaciones y Efectos

### Animaciones de Entrada
```css
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Efectos Hover
```css
/* Botones */
.start-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(246, 88, 149, 0.6);
}

/* Opciones */
.option:hover:not(.disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(246, 88, 149, 0.3);
}
```

### Animaciones de Fondo (Pantalla de Inicio)
```css
/* Decoraciones flotantes */
@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(10deg);
  }
}

/* Pulso del globo */
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
```

## 🎯 Elementos Específicos del Diseño

### Pantalla de Inicio
- **Globo emoji**: 🌍 (font-size: 5rem en desktop, 3.5rem en mobile)
- **Decoraciones flotantes**: ⭐ ✨ 🇺🇳 con animación `float`
- **Botón de inicio**: Gradiente rosa-morado con texto en mayúsculas

### Indicadores de Progreso
- **Estados**: Normal (gris transparente), Actual (gradiente), Completado (gradiente)
- **Posición**: Centrado horizontalmente bajo el título
- **Animación**: Scale transform para el punto actual

### Feedback de Respuestas
- **Correcto**: Fondo azul (#3E9FFF) con ícono ✓
- **Incorrecto**: Fondo rojo (#DD524C) con ícono ✗
- **Animaciones**: `correctPulse` y `incorrectShake`

## 📱 Consideraciones Mobile First

### Ajustes Mobile (< 768px)
- Reducir tamaños de fuente en 15-20%
- Disminuir padding de 40px a 30px
- Globo de 5rem a 4rem
- Decoraciones más pequeñas
- Botones más compactos

### Ajustes Mobile Pequeño (< 480px)  
- Título de 2.5rem a 2rem
- Globo de 4rem a 3.5rem
- Padding aún más reducido
- Botones al 95% del tamaño desktop

## ✅ Checklist de Implementación

- [x] Fuente Be Vietnam Pro cargada desde Google Fonts
- [x] Colores exactos del diseño (#393F6E, #F65895, etc.)
- [x] Pantalla de inicio con animaciones
- [x] Indicadores de progreso circulares  
- [x] Tarjetas con border-radius 24px
- [x] Feedback visual inmediato
- [x] Animaciones suaves y modernas
- [x] Diseño completamente responsive
- [x] Estados hover y active
- [x] Transiciones y efectos