
# Apaga la Ansiedad en 3 Minutos - Aplicación Móvil (APK)

Esta aplicación es una transformación digital interactiva del eBook "Apaga la Ansiedad en 3 Minutos". Diseñada para ofrecer un acceso rápido, guiado y eficaz a las herramientas de gestión de ansiedad en momentos de crisis.

## Estructura de la Aplicación

### 1. Pantalla de Inicio (WelcomeScreen)
- **Objetivo:** Introducción inmediata y acceso rápido al método.
- **Contenido:** Título, subtítulo y botón de "Comenzar Ahora".
- **UX:** Diseño limpio, oscuro con acentos dorados para transmitir calma y seriedad.

### 2. Menú Principal (MenuScreen)
- **Objetivo:** Navegación centralizada a los 4 módulos del método.
- **Módulos:**
  1. **Interruptor Nervioso Inmediato:** Técnica de respiración para apagar la alarma física.
  2. **Protocolo de Emergencia Emocional:** Pasos concretos para momentos de pánico.
  3. **Guía Visual Calmante:** Herramienta visual pasiva para regular el sistema nervioso.
  4. **Anclaje de Paz Reutilizable:** Técnica para prevenir la ansiedad futura.
- **Extras:** Acceso al Asistente IA.

### 3. Pantalla de Lectura (ReaderScreen)
- **Objetivo:** Presentación del contenido del eBook sin distracciones.
- **Interactividad:**
  - **Generación de Visualizaciones IA:** En cada sección, el usuario puede generar una imagen calmante única usando Gemini 2.5 Flash Image, basada en el contexto del capítulo.
  - **Navegación:** Botones grandes y claros para volver o avanzar.
  - **Formato:** Texto optimizado para lectura móvil, con resaltados en dorado para ideas clave.

### 4. Asistente IA (AIAssistantScreen)
- **Objetivo:** Acompañamiento personalizado.
- **Tecnología:** Gemini 2.5 Flash Lite.
- **Funcionalidad:** Chatbot entrenado con el contexto del libro para responder dudas, guiar en los ejercicios o simplemente ofrecer palabras de calma en tiempo real.

## Arquitectura Técnica

- **Framework:** React + Vite (Optimizado para web y empaquetado móvil).
- **Estilos:** Tailwind CSS (Diseño "Dark Luxury").
- **Animaciones:** Framer Motion (Transiciones suaves para mantener la calma del usuario).
- **Inteligencia Artificial:** Google Gemini API.
  - `gemini-2.5-flash-image`: Para generar ayudas visuales.
  - `gemini-2.5-flash-lite-latest`: Para el chat de asistencia.

## Guía de Uso

1. **Inicio:** Al abrir la app, presiona "Comenzar Ahora".
2. **Selección:** Elige el módulo que necesitas según tu estado actual (¿Crisis? ¿Prevención? ¿Necesitas calma visual?).
3. **Práctica:** Sigue las instrucciones en pantalla.
4. **Apoyo:** Si tienes dudas, usa el botón del chat (icono de destello) en la barra superior para hablar con el Asistente.

---
*Desarrollado como una herramienta de emergencia y entrenamiento mental.*
