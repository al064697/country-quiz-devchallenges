# 🚀 Deploy Instructions - Country Quiz

## Deployment a Vercel

### Opción 1: Deploy desde GitHub (Recomendado)

1. **Subir código a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "feat: Country Quiz completo para devChallenges.io"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/country-quiz.git
   git push -u origin main
   ```

2. **Conectar con Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "New Project"
   - Conecta tu cuenta de GitHub
   - Selecciona el repositorio `country-quiz`
   - Vercel detectará automáticamente que es un proyecto Vite
   - Haz clic en "Deploy"

### Opción 2: Deploy directo con Vercel CLI

1. **Instalar Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login a Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

## ⚙️ Configuración Automática

El archivo `vercel.json` ya está configurado con:
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## 📱 URLs para devChallenges.io

Después del deploy tendrás:

**🔗 Repository URL:** `https://github.com/TU_USUARIO/country-quiz`
**🌐 Live Demo URL:** `https://country-quiz-TU_PROYECTO.vercel.app`

## ✅ Checklist Pre-Deploy

- [x] Proyecto funciona localmente
- [x] Build ejecuta sin errores (`npm run build`)
- [x] Assets están en `/public/resources/`
- [x] API funciona correctamente
- [x] Responsive design implementado
- [x] Documentación completa

## 🎯 Listo para devChallenges.io

Una vez deployed, puedes enviar:
- Repository URL (GitHub)
- Demo URL (Vercel)
- Screenshot del proyecto funcionando