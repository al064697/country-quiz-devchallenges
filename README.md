# 🌍 Country Quiz - devChallenges.io

![Thumbnail for the Country Quiz coding challenge](./thumbnail.jpg)

## ¡Bienvenido! 👋

Esta es una aplicación de quiz interactiva sobre países del mundo, desarrollada con **React** siguiendo exactamente las especificaciones de diseño de **devChallenges.io**. La aplicación está completamente en **español** con traducciones de países y regiones.

## 🎯 El Desafío devChallenges.io

Implementar un Country Quiz que coincida con el diseño proporcionado, utilizando la REST Countries API para generar preguntas dinámicas sobre países del mundo. La aplicación incluye una pantalla de inicio, indicadores de progreso, feedback visual inmediato y una pantalla de resultados.

### Especificaciones de Diseño Implementadas
- ✅ **Fuente Be Vietnam Pro** con pesos 400, 500, 600, 700
- ✅ **Esquema de colores exacto**: #393F6E (fondo), gradientes rosa-morado
- ✅ **Pantalla de inicio** con logo del globo y animaciones flotantes  
- ✅ **Indicadores de progreso** circulares con estados visuales
- ✅ **Feedback inmediato** con colores de respuesta correcta/incorrecta
- ✅ **Animaciones** suaves y transiciones modernas
- ✅ **Diseño responsivo** Mobile First (412px, 1024px, 1350px)

## 📋 Documentación Rápida

### Estructura del Proyecto
```
src/
├── components/           # Componentes React reutilizables
│   ├── QuizScreen.jsx   # Pantalla principal del quiz
│   ├── ResultScreen.jsx # Pantalla de resultados
│   └── LoadingScreen.jsx # Pantalla de carga
├── constants/           # Constantes y traducciones
│   └── gameConstants.js # Mensajes, traducciones y configuración
├── hooks/              # React Hooks personalizados
│   └── useCountryQuiz.js # Lógica principal del juego
├── services/           # Servicios de API
│   └── countryService.js # Llamadas a REST Countries API
├── styles/             # Estilos CSS organizados
│   ├── base.css        # Estilos base y layout
│   ├── quiz.css        # Estilos del componente quiz
│   ├── results.css     # Estilos de la pantalla de resultados
│   ├── common.css      # Componentes comunes (loading, error)
│   └── animations.css  # Animaciones y responsive design
└── utils/              # Utilidades y helpers
    └── quizUtils.js    # Generación de preguntas y lógica del juego
```

## ✨ Características

- 🏳️ **Preguntas sobre banderas**: ¿A qué país pertenece esta bandera?
- 🏛️ **Capitales**: ¿Cuál es la capital de este país?
- 👥 **Población**: ¿Qué país tiene esta población?
- 🌍 **Regiones**: ¿En qué región está ubicado este país?
- 🎯 **10 preguntas aleatorias** por sesión
- 🏆 **Sistema de puntuación** en tiempo real
- ✅ **Feedback inmediato** con indicadores visuales
- 🔄 **Navegación** entre preguntas
- 📱 **Diseño responsivo** para móvil, tablet y desktop
- 🌐 **Datos en tiempo real** desde REST Countries API

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de JavaScript para interfaces de usuario
- **Vite** - Herramienta de build rápida
- **REST Countries API** - Datos reales de países
- **CSS3** - Estilos modernos con animaciones
- **JavaScript ES6+** - Lógica moderna con hooks y async/await

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. Clona este repositorio:
```bash
git clone [tu-repositorio]
cd country-quiz-master
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:3000`

### Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción

## 🎮 Cómo Jugar

1. **Inicio**: La aplicación carga automáticamente los datos de países
2. **Preguntas**: Responde a 10 preguntas sobre geografía mundial
3. **Puntuación**: Obtén puntos por cada respuesta correcta
4. **Navegación**: Puedes ir hacia atrás y adelante entre preguntas
5. **Resultados**: Al final, ve tu puntuación y juega de nuevo

## 🎨 Tipos de Preguntas

### 🏳️ Banderas
Se muestra la imagen de una bandera y debes identificar el país correcto.

### 🏛️ Capitales
Se proporciona el nombre de un país y debes seleccionar su capital.

### 👥 Población
Se da una cifra de población y debes identificar qué país la tiene.

### 🌍 Regiones
Se menciona una región geográfica y debes elegir qué país pertenece a ella.

## 📱 Diseño Responsivo

La aplicación se adapta perfectamente a:
- 📱 **Móviles** (320px - 768px)
- 📱 **Tablets** (768px - 1024px)
- 💻 **Desktop** (1024px+)

## 🌐 API Utilizada

- **REST Countries API**: `https://restcountries.com/v3.1/all`
- Campos utilizados: nombre, capital, población, región, banderas

## 🎨 Características de UX/UI

- ✨ **Animaciones suaves** para transiciones
- 🎯 **Feedback visual inmediato** para respuestas
- 🌈 **Gradientes modernos** y efectos de hover
- 📊 **Indicadores de progreso** claros
- 🎊 **Pantalla de felicitaciones** personalizada
- ⚡ **Carga rápida** con componentes optimizados

## 🔄 Estados de la Aplicación

1. **Cargando**: Mientras se obtienen los datos de la API
2. **Jugando**: Durante el quiz activo
3. **Finalizado**: Pantalla de resultados final
4. **Error**: En caso de problemas con la API

## 🏆 Sistema de Puntuación

- ✅ **1 punto** por respuesta correcta
- ❌ **0 puntos** por respuesta incorrecta
- 🎯 **Máximo**: 10 puntos
- 📊 **Porcentaje** mostrado al final

## 🌟 Funcionalidades Avanzadas

- 🔄 **Auto-avance** después de responder
- 💫 **Animaciones** de éxito y error
- 🎯 **Preguntas aleatorias** en cada sesión
- 📱 **Navegación optimizada** para móvil
- 🎨 **Tema visual cohesivo** con la marca

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Haz fork del proyecto
2. Crea una rama para tu funcionalidad (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

## 👨‍💻 Autor

**Sebastian Eligio**
- GitHub: [@tuusuario](https://github.com/tuusuario)
- LinkedIn: [Tu perfil](https://linkedin.com/in/tuperfil)

## 🙏 Agradecimientos

- [devChallenges.io](https://devchallenges.io/) por proporcionar este desafío
- [REST Countries](https://restcountries.com/) por la API gratuita
- La comunidad de React por las herramientas increíbles

---

⭐ ¡Si te gustó este proyecto, no olvides darle una estrella! ⭐

## Deploying your project

Our recommended hosting options include:

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

You can choose any of these solutions or explore other trusted providers. For more information, please refer to our guide on [free hosting platforms](https://devchallenges.io/learn/1-fundamentals/free-hosting-for-web-projects).

## Create your own `README.md`

To use the Readme template, follow these steps:

1. Open the `README-template.md` file in your text editor.
2. Replace the placeholder content with your own project information.
3. Customize the sections and headings to fit your project's needs.
4. Add a detailed description of your project, including its purpose and features.
5. Reflect on your learning experience and any challenges you encountered during development.
6. Delete the original `README.md` file.
7. Rename the `README-template.md` file to `README.md`.
8. Save the changes and commit the updated `README.md` file to your repository.

By following these instructions, you can create a customized `README.md` file that effectively communicates your project to others.

## More guides

Don't forget to check out the [devChallenges Curriculum](https://devchallenges.io/learn), which covers basic to advanced topics that are essential for your web development journey.

## Sharing your solution

There are several platforms where you can share your solution:

1.  Tweet [@devchallengesio](https://x.com/devchallengesio) and mention **@devchallengesio**, including the repository and live URLs in your tweet. We would love to see what you have built and help spread the word.
2.  Share your solution on other social channels such as LinkedIn and tag [devchallenges](https://www.linkedin.com/company/devchallenges).
3.  Write a blog post about your experience building the project. Documenting your workflow, technical choices, and explaining your code is an excellent way to reinforce your learning. Popular platforms for writing include [dev.to](https://dev.to/), [Hashnode](https://hashnode.com/), and [CodeNewbie](https://community.codenewbie.org/).

We provide templates to help you share your solution once you have submitted it on the platform. Feel free to edit them and include specific questions when seeking feedback.

The more specific your questions are, the more likely it is that another community member will provide feedback.

## Feedback

We value feedback and are always looking to improve our challenges and platform. If you have any suggestions or comments, please email us at hi\[at]devchallenges\[dot]io.

This challenge is completely free. Please share it with anyone who would find it useful for practice.

**Enjoy building!** 🚀
