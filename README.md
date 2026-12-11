# Laboratorio Pygame · Del Protoboard al Videojuego

Presentación interactiva y entorno de prácticas en vivo sobre **desarrollo de videojuegos con Python y Pygame**, enfocada en el prototipado rápido y diseñada para audiencia con conocimientos de electrónica sin experiencia previa en programación.

---

## Características principales

- **Presentación progresiva de 14 diapositivas**: Introducción paulatina desde registros de memoria, tipos de datos y operadores (`=` vs `==`), pasando por condicionales, tuplas, listas y bucles, hasta llegar a `pygame.Rect`, colisiones, máquinas de estados (FSM), funciones, diccionarios y conexión con hardware real (`pyserial`).
- **Inspector de código línea por línea**: Cada bloque de Python/Pygame incluye explicaciones interactivas (*qué hace*, *por qué se usa en ese contexto*, *qué ocurre si falta* y su *analogía en electrónica*), botón de copia rápida y navegación paso a paso.
- **5 simuladores en vivo en el navegador** (sin instalar Python):
  1. **Osciloscopio XY y Control PWM RGB**: Canales `(R, G, B)` de 0–255 y coordenadas `(x, y)` con código en tiempo real.
  2. **Oscilador del Game Loop (60 Hz)**: Flujo interactivo `Leer Entradas → Actualizar Lógica → Dibujar Pantalla`.
  3. **Interrupción por flanco (`KEYDOWN`) vs. muestreo (`get_pressed`)**: Control con teclado o pulsadores virtuales, modo Turbo y límites (`clamp_ip`).
  4. **Colisiones (`colliderect`) y Máquina de Estados (FSM)**: Visualización de cajas `Rect` (hitboxes) y transiciones de estado.
  5. **Juego completo ("Cazador de Electrones")**: Prototipo jugable en Canvas con audio sintetizado estilo 8-bit.
- **Quizes y actividades prácticas de código**: Comprobaciones rápidas integradas en las diapositivas y un **Banco de Práctica** dedicado con quizes de diagnóstico y ejercicios de completar código con pistas.
- **Dinámica grupal y marcador XP**: Sistema de mesas/equipos con roles rotativos y puntaje persistente en `localStorage`.
- **Controles de presentación**: Barra de navegación fija en pantalla, paginación inferior, temporizador integrado, modo claro/oscuro para proyector y vista en pantalla completa.

---

## Stack tecnológico

- **Frontend**: React 19, TypeScript, Vite 8
- **Estilos**: Tailwind CSS v4
- **Iconos**: Lucide React
- **Despliegue**: GitHub Actions + Cloudflare Pages

---

## Estructura del repositorio

```text
.
├── .github/workflows/
│   └── deploy-cloudflare.yml   # Build y despliegue automático a Cloudflare Pages
├── src/
│   ├── assets/images/          # Ilustraciones técnicas del taller
│   ├── components/
│   │   ├── AgendaView.tsx             # Ruta del taller y verificación local
│   │   ├── CodeBlock.tsx              # Visor de código con explicaciones línea a línea
│   │   ├── InteractiveClockDiagram.tsx# Simulador visual del Game Loop a 60 Hz
│   │   ├── QuizCard.tsx               # Tarjetas de quizes y completar código
│   │   ├── QuizWorkshopView.tsx       # Banco de práctica y autoevaluación
│   │   ├── Simulators.tsx             # Simuladores Canvas de Pygame y juego final
│   │   ├── SimulatorsPlaygroundView.tsx
│   │   ├── SlideView.tsx              # Renderizado de diapositivas y retos
│   │   ├── TeamGamificationView.tsx   # Marcador XP y roles colaborativos
│   │   ├── TopBar.tsx                 # Navegación principal
│   │   └── WorkshopToolbar.tsx        # Controles de diapositiva, temporizador y tema
│   ├── data/
│   │   └── workshopData.ts     # Contenido teórico, ejemplos, quizes y retos
│   ├── types/
│   │   └── workshop.ts         # Tipos TypeScript del taller
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── metadata.json
├── package.json
└── vite.config.ts
```

---

## Desarrollo local

Requiere **Node.js 20+** (recomendado Node 22).

```bash
# 1. Instalar dependencias
npm install --legacy-peer-deps

# 2. Iniciar servidor de desarrollo (puerto 3000)
npm run dev

# 3. Verificar tipos TypeScript
npm run lint

# 4. Compilar versión de producción en dist/
npm run build
```

> **Nota para ejecutar los ejercicios en Python localmente**: los participantes que deseen correr los archivos `.py` en sus computadoras necesitan `Python 3.10+` y ejecutar `pip install pygame` (y opcionalmente `pip install pyserial` para la sección de Arduino/ESP32).

---

## Despliegue automático con Cloudflare Pages

El repositorio incluye el workflow [`.github/workflows/deploy-cloudflare.yml`](.github/workflows/deploy-cloudflare.yml), que se ejecuta automáticamente en cada `push` a la rama `main` (o manualmente desde la pestaña **Actions**).

### Configuración requerida en GitHub

En tu repositorio ve a **Settings → Secrets and variables → Actions** y configura:

1. **Secrets** (obligatorios):
   - `CLOUDFLARE_API_TOKEN`: Token de API de Cloudflare con permisos de edición sobre **Cloudflare Pages** (*Account → Cloudflare Pages → Edit*).
   - `CLOUDFLARE_ACCOUNT_ID`: ID de tu cuenta de Cloudflare.

2. **Variables** (opcional):
   - `CLOUDFLARE_PROJECT_NAME`: Nombre del proyecto en Cloudflare Pages (si no se define, usará `laboratorio-pygame` y se publicará en `https://laboratorio-pygame.pages.dev`).
