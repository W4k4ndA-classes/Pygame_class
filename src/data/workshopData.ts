import { AgendaBlock, HardwareMapping, SlideDefinition, TeamScore } from '../types/workshop';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_circuit_to_game_1795775347644.jpg';
export const WORKBENCH_IMAGE_PATH = '/src/assets/images/hardware_pygame_bridge_1795775347464.jpg';

export const HARDWARE_MAPPINGS: HardwareMapping[] = [
  {
    id: 'variables',
    electronicsConcept: 'Registro de Memoria / Nivel de Voltaje',
    electronicsSymbol: 'V_ref = 5.0 V · Pin_13 = HIGH',
    pythonConcept: 'Variables y Tipos de Datos',
    pythonCode: `voltaje = 5.0          # float (lectura analógica)\npulsos = 60            # int (contador entero)\nled_encendido = True   # bool (HIGH / LOW)\netiqueta = "Sensor A"  # str (texto en pantalla)`,
    explanation:
      'En Python no necesitas declarar el tamaño en bits ni el tipo antes de usar un registro. Le asignas un nombre claro y Python reserva la memoria automáticamente.',
    tryHint: 'Regla de oro: Usa True/False para estados lógicos de 1 bit, int para píxeles y float para física.',
  },
  {
    id: 'conditionals',
    electronicsConcept: 'Comparador de Voltaje / Compuerta Lógica',
    electronicsSymbol: 'Si V_in > 3.3V → Activar Relé',
    pythonConcept: 'Condicionales (if / elif / else)',
    pythonCode: `if energia > 80:\n    estado = "NOMINAL"\nelif energia > 20:\n    estado = "PRECAUCION"\nelse:\n    estado = "CORTOCIRCUITO"`,
    explanation:
      'Es exactamente un circuito comparador en cascada. Ojo con la sangría (4 espacios): en Python la indentación reemplaza a los corchetes o llaves físicas.',
    tryHint: 'Si olvidas los dos puntos (:) al final del if o desalineas la sangría, Python te avisará al instante.',
  },
  {
    id: 'loops',
    electronicsConcept: 'Oscilador de Reloj / void loop()',
    electronicsSymbol: 'f = 60 Hz · T = 16.67 ms',
    pythonConcept: 'Bucle While (while ejecutando:)',
    pythonCode: `ejecutando = True\nwhile ejecutando:\n    leer_botones()\n    actualizar_fisica()\n    dibujar_pantalla()\n    reloj.tick(60)  # Sincronía exacta a 60 Hz`,
    explanation:
      'Todo microcontrolador repite un ciclo infinito mientras tenga alimentación. En Pygame, ese ciclo corre 60 veces por segundo para dar ilusión de movimiento continuo.',
    tryHint: 'Sin reloj.tick(60), el bucle correría a máxima velocidad de CPU y variaría según la computadora.',
  },
  {
    id: 'lists',
    electronicsConcept: 'Bus Paralelo / Registro de Desplazamiento',
    electronicsSymbol: 'BUS[0..3] = [D0, D1, D2, D3]',
    pythonConcept: 'Listas (list) y Bucles for',
    pythonCode: `sensores = [120, 240, 360, 480]\nfor pos_x in sensores:\n    # Dibuja un capacitor en cada posición del bus\n    pygame.draw.circle(pantalla, (16, 185, 129), (pos_x, 200), 14)`,
    explanation:
      'Cuando tienes 20 enemigos o 15 monedas en pantalla, no creas 20 variables distintas: los guardas en una lista y los recorres con un bucle for.',
    tryHint: 'sensores.append(520) conecta un nuevo elemento al bus en tiempo de ejecución.',
  },
  {
    id: 'functions',
    electronicsConcept: 'Circuito Integrado Modular (Subcircuito)',
    electronicsSymbol: 'IC 74HC595 (Entradas → Salida)',
    pythonConcept: 'Funciones (def)',
    pythonCode: `def calcular_distancia(x1, y1, x2, y2):\n    dx = x2 - x1\n    dy = y2 - y1\n    return (dx**2 + dy**2) ** 0.5\n\nd = calcular_distancia(100, 100, 220, 180)`,
    explanation:
      'Igual que encapsulas transistores dentro de un chip con pines de entrada y salida, una función def empaqueta lógica reutilizable bajo un solo nombre.',
    tryHint: 'Ideal para dividir el trabajo en equipo: un docente programa la función de colisión y otro la de puntaje.',
  },
];

export const DEFAULT_TEAMS: TeamScore[] = [
  { id: 't1', name: 'Equipo Osciloscopio', station: 'Mesa 1', xp: 100, completedChallenges: [] },
  { id: 't2', name: 'Equipo Protoboard', station: 'Mesa 2', xp: 100, completedChallenges: [] },
  { id: 't3', name: 'Equipo Transistor', station: 'Mesa 3', xp: 100, completedChallenges: [] },
  { id: 't4', name: 'Equipo Microcontrolador', station: 'Mesa 4', xp: 100, completedChallenges: [] },
];

export const AGENDA_BLOCKS: AgendaBlock[] = [
  {
    id: 'b1',
    time: '08:00 – 09:00',
    duration: '60 min',
    title: 'Bloque 1 · Del Protoboard a Python y Primer Encendido',
    type: 'teoria',
    description:
      'Por qué Python lidera el prototipado rápido, equivalencias hardware-software en 15 minutos y creación de la primera ventana Pygame con mezcla RGB.',
    deliverable: 'Reto 1: Semáforo de laboratorio interactivo por teclado.',
    targetSlideIndex: 0,
  },
  {
    id: 'b2',
    time: '09:00 – 10:00',
    duration: '60 min',
    title: 'Bloque 2 · El Reloj a 60 Hz y Sensores de Entrada',
    type: 'practica',
    description:
      'Arquitectura del Game Loop (Input → Update → Render), interrupciones por flanco (KEYDOWN) vs muestreo continuo (get_pressed) y límites de pantalla.',
    deliverable: 'Reto 2: Sonda móvil con botón de turbo y contención en bordes.',
    targetSlideIndex: 5,
  },
  {
    id: 'break',
    time: '10:00 – 10:15',
    duration: '15 min',
    title: 'Pausa de Café e Intercambio entre Mesas',
    type: 'pausa',
    description:
      'Descanso breve. Los equipos prueban los prototipos de las mesas vecinas e intercambian ideas de diseño.',
    deliverable: 'Recarga de energía y revisión de marcadores XP.',
    targetSlideIndex: 7,
  },
  {
    id: 'b3',
    time: '10:15 – 11:15',
    duration: '60 min',
    title: 'Bloque 3 · Física, Colisiones Rect y Máquina de Estados',
    type: 'reto',
    description:
      'Sensores de barrera con pygame.Rect.colliderect(), generación dinámica de objetos con listas y control del juego mediante máquina de estados finitos (FSM).',
    deliverable: 'Reto 3: Atrapa el capacitor y esquiva el cortocircuito.',
    targetSlideIndex: 8,
  },
  {
    id: 'b4',
    time: '11:15 – 12:00',
    duration: '45 min',
    title: 'Bloque 4 · Juego Completo, Torneo Express y Puente a Arduino',
    type: 'torneo',
    description:
      'Integración de marcador HUD, sonidos retro, personalización libre por equipos, torneo de 2 minutos por mesa y hoja de ruta hacia hardware real (pyserial / GPIO).',
    deliverable: 'Videojuego "Cazador de Electrones" funcional y premiación.',
    targetSlideIndex: 10,
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 'slide-1-hero',
    number: 1,
    blockLabel: 'Bloque 1 · Bienvenida y Visión',
    timeRange: '08:00 – 08:15',
    title: 'Del Protoboard al Videojuego con Python y Pygame',
    subtitle:
      'Ya dominan circuitos, señales y lógica secuencial. Hoy convertirán esa intuición en un videojuego funcional en menos de 4 horas, usando Python como protoboard digital.',
    kind: 'hero',
    keyTakeaways: [
      'No necesitas saber programar de memoria: pensarás en señales, estados y ciclos de reloj.',
      'Python es al software lo que la protoboard es a la electrónica: pruebas ideas en minutos sin soldar.',
      'Trabajarán en mesas colaborativas de 3–4 docentes con roles rotativos y retos cronometrados.',
    ],
    presenterNotes: {
      talkingPoints: [
        'Dar la bienvenida y validar la experiencia del grupo: diseñar un circuito ya es programar en paralelo.',
        'Formar 4 mesas/equipos ahora mismo y elegir un nombre técnico (pueden editarlos en la pestaña Retos y Equipos).',
        'Explicar la meta de las 12:00 PM: cada mesa tendrá su propio juego jugable funcionando en vivo.',
      ],
      groupDynamicTip:
        'Pide que cada mesa elija hoy su primer "Piloto de Teclado" (quien escribe) y un "Copiloto de Lógica" (quien revisa). Rotarán en cada bloque.',
      commonPitfall:
        'Miedo inicial a la sintaxis. Asegúrales que copiar, modificar y experimentar con valores es la forma correcta de aprender.',
    },
  },
  {
    id: 'slide-2-translator',
    number: 2,
    blockLabel: 'Bloque 1 · Python para Electrónica',
    timeRange: '08:15 – 08:30',
    title: 'Python en 15 Minutos: Tu Diccionario Hardware → Software',
    subtitle:
      'Haz clic en cada concepto electrónico a la izquierda para revelar su equivalente directo en código Python real. No hay magia oculta: es la misma lógica que ya enseñas.',
    kind: 'hardware-translator',
    keyTakeaways: [
      'Las variables son registros etiquetados donde guardas voltajes (float), conteos (int) o estados lógicos (bool).',
      'La sangría de 4 espacios agrupa bloques igual que las llaves o los subsistemas en un esquemático.',
      'Los comentarios con # son anotaciones en el plano: Python los ignora, pero ayudan al equipo.',
    ],
    presenterNotes: {
      talkingPoints: [
        'Recorre los 5 conceptos interactivos en orden: Variables → Condicionales → Bucle while → Listas → Funciones.',
        'Enfatiza que `=` significa "guardar valor en el registro", mientras que `==` significa "comparar dos señales".',
      ],
      groupDynamicTip:
        'Haz una micro-dinámica oral de 2 minutos: pregunta a una mesa qué símbolo usarían en un circuito para un `if/else` (un comparador o multiplexor).',
      commonPitfall:
        'Confundir `=` (asignación) con `==` (comparación), u olvidar los dos puntos `:` al final de `if` y `while`.',
    },
  },
  {
    id: 'slide-3-prototyping',
    number: 3,
    blockLabel: 'Bloque 1 · Prototipado Rápido',
    timeRange: '08:30 – 08:45',
    title: 'Por qué Python + Pygame es el Rey del Prototipado Rápido',
    subtitle:
      'Comparativa real entre compilar en motores pesados y prototipar mecánicas jugables en 20 líneas de Python puro.',
    kind: 'rapid-prototyping',
    keyTakeaways: [
      'Cero compilación pesada: guardas el archivo .py, ejecutas y ves el resultado en menos de 1 segundo.',
      'Pygame es ligero, multiplataforma (corre hasta en una Raspberry Pi del laboratorio) y sin cajas negras.',
      'Permite validar si un juego es divertido antes de invertir semanas en motores 3D complejos.',
    ],
    codeTitle: 'hola_pygame.py — La estructura mínima completa (18 líneas)',
    code: `import pygame

pygame.init()
pantalla = pygame.display.set_mode((600, 400))
reloj = pygame.time.Clock()
ejecutando = True

while ejecutando:
    for evento in pygame.event.get():
        if evento.type == pygame.QUIT:
            ejecutando = False

    pantalla.fill((15, 23, 42))
    pygame.draw.circle(pantalla, (29, 78, 216), (300, 200), 40)
    pygame.display.flip()
    reloj.tick(60)

pygame.quit()`,
    annotations: [
      {
        lineNumber: 3,
        title: 'Encendido de periféricos',
        electronicsAnalogy: 'Secuencia de Power-On Reset (POR)',
        explanation: 'Inicializa los módulos internos de video, teclado y audio de Pygame.',
      },
      {
        lineNumber: 4,
        title: 'Lienzo de 600 × 400 px',
        electronicsAnalogy: 'Matriz de píxeles / Pantalla OLED',
        explanation: 'Crea la ventana. El origen (0, 0) está en la esquina superior izquierda.',
      },
      {
        lineNumber: 13,
        title: 'Borrado con color RGB',
        electronicsAnalogy: 'LED RGB en mezcla (R=15, G=23, B=42)',
        explanation: 'Limpia el fotograma anterior antes de dibujar el nuevo; evita dejar estelas.',
      },
      {
        lineNumber: 15,
        title: 'Volcado a pantalla (Flip)',
        electronicsAnalogy: 'Latch / Registro de salida de video',
        explanation: 'Muestra de golpe todo lo dibujado en el buffer oculto para evitar parpadeo.',
      },
    ],
    presenterNotes: {
      talkingPoints: [
        'Haz clic en las líneas anotadas del código para mostrar cómo cada instrucción equivale a encender un periférico.',
        'Explica el truco del doble buffer en display.flip(): dibujas en la pizarra trasera y la giras 60 veces por segundo.',
      ],
      groupDynamicTip:
        'Pide a los equipos abrir su editor (VS Code o Thonny) y verificar que `import pygame` funcione sin errores antes del primer simulador.',
      commonPitfall:
        'Olvidar `pygame.display.flip()` hace que la pantalla quede totalmente negra aunque el código de dibujo esté bien.',
    },
  },
  {
    id: 'slide-4-sim-rgb',
    number: 4,
    blockLabel: 'Bloque 1 · Laboratorio Interactivo 1',
    timeRange: '08:45 – 09:05',
    title: 'Osciloscopio XY y Control PWM de Color RGB en Pygame',
    subtitle:
      'Manipula los tres canales de color (0–255), la posición (x, y) y la frecuencia del reloj. Observa cómo el código Python y el lienzo responden al instante.',
    kind: 'sim-rgb-coords',
    keyTakeaways: [
      'Cada color en Pygame es una tupla (R, G, B) de 8 bits por canal: exactamente como 3 señales PWM de 0 a 255.',
      'El eje X crece hacia la derecha, pero atención: el eje Y crece hacia abajo (barrido tipo osciloscopio/TV CRT).',
      'La función reloj.tick(FPS) regula la frecuencia del bucle para que el movimiento sea suave.',
    ],
    presenterNotes: {
      talkingPoints: [
        'Demuestra en vivo cómo (255, 255, 0) da amarillo, igual que encender los diodos Rojo y Verde de un LED RGB.',
        'Mueve el deslizador Y hacia 0 para mostrar que Y=0 es el borde superior, no el inferior como en plano cartesiano.',
      ],
      groupDynamicTip:
        'Pregunta rápida entre mesas: "¿Qué tupla RGB necesitan para obtener cian puro?" La primera mesa que responda (0, 255, 255) gana +25 XP.',
      commonPitfall:
        'Pasar valores mayores a 255 o negativos en RGB lanza un ValueError inmediato en Pygame.',
    },
  },
  {
    id: 'slide-5-challenge-1',
    number: 5,
    blockLabel: 'Bloque 1 · Reto Grupal 1',
    timeRange: '09:05 – 09:25',
    title: 'Desafío 1: Semáforo de Laboratorio por Pulsadores',
    subtitle:
      'Primer reto colaborativo cronometrado. En grupos de 3 o 4, modifiquen el código base para construir un indicador de estado eléctrico controlado por teclas.',
    kind: 'challenge',
    keyTakeaways: [
      'Aprenderán a leer eventos de teclado (pygame.KEYDOWN) como si fueran pulsadores físicos en pines digitales.',
      'Practicarán variables de estado que persisten entre ciclos del bucle while.',
    ],
    challenge: {
      id: 'reto-1',
      badgeText: 'Reto 1 · 20 minutos · +100 XP',
      title: 'Semáforo de Laboratorio Interactivo',
      durationMinutes: 20,
      xpReward: 100,
      objective:
        'Crear una ventana de 600×400 que muestre un círculo central simulando una baliza industrial. Al pulsar las teclas 1, 2 o 3, el color de la baliza y el fondo de advertencia deben cambiar entre Verde (Nominal), Ámbar (Precaución) y Rojo (Falla).',
      hardwareAnalogy:
        '3 pulsadores normalmente abiertos conectados a los pines D1, D2 y D3 que conmutan el estado de un LED RGB de potencia.',
      steps: [
        'Creen una variable `color_actual = (16, 185, 129)` antes del `while ejecutando:`.',
        'Dentro del `for evento in pygame.event.get():`, detecten `if evento.type == pygame.KEYDOWN:`.',
        'Usen `if evento.key == pygame.K_1:`, `elif evento.key == pygame.K_2:` y `elif evento.key == pygame.K_3:` para actualizar `color_actual`.',
        'Dibujen el círculo central usando `color_actual` y prueben cambiar de estado con las teclas.',
      ],
      bonusMission:
        'Misión Bonus (+50 XP): Agreguen un segundo círculo más pequeño que cambie de tamaño al presionar la barra espaciadora (pygame.K_SPACE) como si fuera una señal de pulso.',
      roles: [
        { role: 'Arquitecto de Pines', responsibility: 'Define los códigos RGB y las teclas de control.' },
        { role: 'Piloto de Código', responsibility: 'Escribe y ejecuta el archivo en Python.' },
        { role: 'Inspector QA', responsibility: 'Verifica sangrías, paréntesis y prueba los casos límite.' },
      ],
      starterCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\n# Estado inicial: Verde Nominal\ncolor_actual = (16, 185, 129)\nradio = 60\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n        # TODO: Detectar evento.type == pygame.KEYDOWN\n        # y cambiar color_actual con K_1, K_2 y K_3\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.circle(pantalla, color_actual, (300, 200), radio)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
      solutionCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\ncolor_actual = (16, 185, 129)\nradio = 60\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n        if evento.type == pygame.KEYDOWN:\n            if evento.key == pygame.K_1:\n                color_actual = (16, 185, 129)   # Verde Nominal\n            elif evento.key == pygame.K_2:\n                color_actual = (245, 158, 11)   # Ámbar Precaución\n            elif evento.key == pygame.K_3:\n                color_actual = (239, 68, 68)    # Rojo Falla\n            elif evento.key == pygame.K_SPACE:\n                radio = 90 if radio == 60 else 60\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.circle(pantalla, color_actual, (300, 200), radio)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
    },
    presenterNotes: {
      talkingPoints: [
        'Inicia el temporizador de 20 minutos en la barra superior de herramientas.',
        'Recorre las mesas respondiendo dudas sobre sangría (`if` dentro de `for` dentro de `while`).',
        'Cuando queden 3 minutos, pide que cada mesa muestre su pantalla funcionando y otorga +100 XP en el marcador.',
      ],
      groupDynamicTip:
        'Si una mesa termina rápido, anímalos a intentar la Misión Bonus o ayudar como "mentores técnicos" a la mesa de al lado (+25 XP extra de colaboración).',
      commonPitfall:
        'Escribir `color_actual = ...` dentro del `while` pero fuera del `if`, reiniciando el color en cada fotograma.',
    },
  },
  {
    id: 'slide-6-gameloop',
    number: 6,
    blockLabel: 'Bloque 2 · El Reloj a 60 Hz',
    timeRange: '09:25 – 09:40',
    title: 'Anatomía del Game Loop: Un Ciclo de Escaneo a 60 Hz',
    subtitle:
      'Todo videojuego ejecuta la misma secuencia de 3 etapas en cada pulso de reloj (16.67 milisegundos). Explora el flujo paso a paso o déjalo correr en tiempo real.',
    kind: 'clock-gameloop',
    keyTakeaways: [
      'Etapa 1 (Leer Entradas): Captura interrupciones del usuario y estado de botones.',
      'Etapa 2 (Actualizar Lógica): Calcula nuevas posiciones (x += vx), puntajes y colisiones.',
      'Etapa 3 (Renderizar): Limpia el lienzo, dibuja los componentes y ejecuta display.flip().',
    ],
    presenterNotes: {
      talkingPoints: [
        'Usa el botón "Paso a Paso" en el diagrama interactivo para congelar el reloj y mostrar qué pasa en un solo ciclo de 16.67 ms.',
        'Haz la analogía con un PLC o Arduino: leer entradas digitales, procesar lógica, escribir salidas.',
      ],
      groupDynamicTip:
        'Pide que identifiquen en qué etapa del diagrama iría la ecuación `x = x + velocidad`. (Respuesta: Etapa 2, Actualizar Lógica).',
      commonPitfall:
        'Dibujar cosas antes de `pantalla.fill(...)`: el borrado de fondo taparía todo lo dibujado previamente.',
    },
  },
  {
    id: 'slide-7-inputs',
    number: 7,
    blockLabel: 'Bloque 2 · Sensores de Entrada',
    timeRange: '09:40 – 10:00',
    title: 'Interrupción por Flanco (KEYDOWN) vs. Muestreo Continuo (get_pressed)',
    subtitle:
      'En electrónica distinguimos entre detectar un flanco de subida y leer si un botón sigue presionado. Pygame ofrece exactamente ambos mecanismos.',
    kind: 'sim-inputs',
    keyTakeaways: [
      'pygame.KEYDOWN dispara UNA sola vez al presionar la tecla: ideal para disparar, saltar o encender un interruptor.',
      'pygame.key.get_pressed() devuelve True en cada fotograma mientras mantengas la tecla: ideal para movimiento fluido.',
      'Usa max() y min() (clamping) como diodos limitadores para impedir que el jugador salga de la pantalla.',
    ],
    codeTitle: 'control_sonda.py — Movimiento continuo + límites de pantalla',
    code: `teclas = pygame.key.get_pressed()
velocidad = 5

if teclas[pygame.K_RIGHT]:
    sonda.x += velocidad
if teclas[pygame.K_LEFT]:
    sonda.x -= velocidad
if teclas[pygame.K_UP]:
    sonda.y -= velocidad
if teclas[pygame.K_DOWN]:
    sonda.y += velocidad

# Limitadores de voltaje (Clamping) en bordes
sonda.x = max(0, min(sonda.x, 600 - sonda.width))
sonda.y = max(0, min(sonda.y, 400 - sonda.height))`,
    presenterNotes: {
      talkingPoints: [
        'Conmuta el simulador entre "Flanco (KEYDOWN)" y "Muestreo (get_pressed)" para que vean la diferencia inmediata al mover la sonda.',
        'Después de este bloque toca la pausa de café de 10:00 a 10:15 AM.',
      ],
      groupDynamicTip:
        'Invita a dos docentes de distintas mesas a probar el simulador con WASD o flechas mientras el resto observa la telemetría de coordenadas.',
      commonPitfall:
        'Intentar mover un personaje fluido solo con `KEYDOWN` obliga al jugador a golpear la tecla 60 veces para avanzar.',
    },
  },
  {
    id: 'slide-8-challenge-2',
    number: 8,
    blockLabel: 'Bloque 2 · Reto Grupal 2 (Post-Pausa 10:15)',
    timeRange: '10:15 – 10:40',
    title: 'Desafío 2: Sonda de Pruebas con Turbo y Límites',
    subtitle:
      'De regreso de la pausa (10:15 AM), cada equipo construirá un controlador fluido con botón de sobrecarga (Turbo) y contención estricta dentro del tablero.',
    kind: 'challenge',
    keyTakeaways: [
      'Dominarás pygame.Rect(x, y, ancho, alto), la unidad estructural más útil de Pygame.',
      'Implementarás lógica condicional compuesta: si mantienes SHIFT o ESPACIO, duplicas la ganancia de velocidad.',
    ],
    challenge: {
      id: 'reto-2',
      badgeText: 'Reto 2 · 20 minutos · +150 XP',
      title: 'Piloto de Sonda con Overdrive',
      durationMinutes: 20,
      xpReward: 150,
      objective:
        'Mover un rectángulo azul (sonda) con las 4 flechas usando get_pressed(). Al mantener presionada la tecla ESPACIO, la velocidad debe pasar de 4 px/frame a 9 px/frame y el color debe cambiar a ámbar indicando modo Overdrive.',
      hardwareAnalogy:
        'Controlador de motor paso a paso en ejes XY con interruptor de doble velocidad (Normal / Turbo) y finales de carrera en los 4 extremos.',
      steps: [
        'Rote el rol de "Piloto de Código" respecto al Reto 1.',
        'Declaren `sonda = pygame.Rect(280, 180, 40, 40)` antes del `while`.',
        'Lean `teclas = pygame.key.get_pressed()` dentro del bucle y definan `vel = 9 if teclas[pygame.K_SPACE] else 4`.',
        'Apliquen los límites `sonda.clamp_ip(pantalla.get_rect())` o `max/min` para que nunca escape de los 600×400.',
      ],
      bonusMission:
        'Misión Bonus (+75 XP): Añadan una segunda sonda controlada con W, A, S, D para que dos integrantes de la mesa compitan en el mismo tablero.',
      roles: [
        { role: 'Piloto de Código', responsibility: 'Implementa pygame.Rect y la lectura continua.' },
        { role: 'Ingeniero de Límites', responsibility: 'Calcula los topes de pantalla y velocidad turbo.' },
        { role: 'Tester de Jugabilidad', responsibility: 'Prueba las diagonales y el modo 2 jugadores.' },
      ],
      starterCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\nsonda = pygame.Rect(280, 180, 40, 40)\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    teclas = pygame.key.get_pressed()\n    # TODO: Velocidad 9 si K_SPACE está presionado, si no 4\n    # TODO: Mover sonda.x y sonda.y con las flechas\n    # TODO: Evitar que salga de pantalla\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, (37, 99, 235), sonda)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
      solutionCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\nsonda = pygame.Rect(280, 180, 40, 40)\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    teclas = pygame.key.get_pressed()\n    turbo = teclas[pygame.K_SPACE]\n    vel = 9 if turbo else 4\n\n    if teclas[pygame.K_RIGHT]: sonda.x += vel\n    if teclas[pygame.K_LEFT]:  sonda.x -= vel\n    if teclas[pygame.K_DOWN]:  sonda.y += vel\n    if teclas[pygame.K_UP]:    sonda.y -= vel\n\n    # Truco profesional: clamp_ip mantiene el Rect dentro de la pantalla\n    sonda.clamp_ip(pantalla.get_rect())\n\n    color = (245, 158, 11) if turbo else (37, 99, 235)\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, color, sonda, border_radius=6)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
    },
    presenterNotes: {
      talkingPoints: [
        'Tip estrella para enseñarles: `sonda.clamp_ip(pantalla.get_rect())` hace todo el recorte de los 4 bordes en una sola línea legible.',
        'Celebra la rotación de roles: asegúrate de que quien estaba mirando ahora esté escribiendo.',
      ],
      groupDynamicTip:
        'Las mesas que logren el modo 2 jugadores pueden hacer una mini-carrera de 15 segundos entre sus dos integrantes.',
      commonPitfall:
        'Olvidar que `K_DOWN` suma en Y (`+=`) y `K_UP` resta en Y (`-=`). Es el error más natural al pensar en ejes cartesianos.',
    },
  },
  {
    id: 'slide-9-collisions',
    number: 9,
    blockLabel: 'Bloque 3 · Colisiones y FSM',
    timeRange: '10:40 – 11:05',
    title: 'Sensores de Barrera (colliderect) y Máquina de Estados (FSM)',
    subtitle:
      'Para convertir un movimiento en un verdadero videojuego solo faltan dos piezas que ustedes ya dominan: detección de contacto y una máquina de estados finitos.',
    kind: 'sim-collisions-fsm',
    keyTakeaways: [
      'jugador.colliderect(objeto) devuelve True cuando dos cajas Rect se superponen, igual que un optoacoplador o barrera infrarroja.',
      'Con listas de Rects gestionamos múltiples capacitores (premios) y chispas (peligros) sin duplicar código.',
      'Una Máquina de Estados ("INICIO" → "JUGANDO" → "SOBRECARGA") ordena cuándo mostrar menús, juego o reinicio.',
    ],
    codeTitle: 'colisiones_fsm.py — Sensor óptico + reubicación aleatoria',
    code: `if estado == "JUGANDO":
    if jugador.colliderect(capacitor):
        puntaje += 10
        capacitor.x = random.randint(20, 560)
        capacitor.y = random.randint(20, 360)

    for chispa in chispas:
        if jugador.colliderect(chispa):
            vidas -= 1
            if vidas <= 0:
                estado = "SOBRECARGA"`,
    presenterNotes: {
      talkingPoints: [
        'Activa "Mostrar Cajas Rect" en el simulador en vivo para que vean exactamente cómo Pygame calcula colisiones por intersección de rectángulos.',
        'Muestra la transición de la Máquina de Estados en tiempo real chocando deliberadamente con una chispa roja.',
      ],
      groupDynamicTip:
        'Desafía a la clase a ajustar los deslizadores de velocidad y tasa de aparición en el simulador hasta encontrar el "punto dulce" de dificultad.',
      commonPitfall:
        'Al detectar colisión con una chispa, si no la mueves o no das invulnerabilidad temporal, perderás todas las vidas en 3 frames (50 milisegundos).',
    },
  },
  {
    id: 'slide-10-challenge-3',
    number: 10,
    blockLabel: 'Bloque 3 · Reto Grupal 3',
    timeRange: '11:05 – 11:25',
    title: 'Desafío 3: Atrapa el Capacitor, Esquiva el Cortocircuito',
    subtitle:
      'Hora de ensamblar la mecánica principal del juego. Cada equipo implementará recolección de puntaje, reubicación aleatoria y protección de estado.',
    kind: 'challenge',
    keyTakeaways: [
      'Combinarán listas, random.randint(), colisiones colliderect() y una variable booleana de protección.',
      'Aprenderán a balancear parámetros de juego (velocidad vs tamaño del hitbox) como ingenieros.',
    ],
    challenge: {
      id: 'reto-3',
      badgeText: 'Reto 3 · 20 minutos · +200 XP',
      title: 'Sistema de Recolección y Escudo Dieléctrico',
      durationMinutes: 20,
      xpReward: 200,
      objective:
        'Usando la plantilla del simulador, logren que el jugador recoja un capacitor verde (+10 puntos) que reaparece en coordenadas aleatorias y esquive una chispa roja que rebota por la pantalla. Si la chispa toca al jugador, resta 1 vida (de 3) y reubica la chispa.',
      hardwareAnalogy:
        'Un brazo robótico recolector con sensor de proximidad capacitivo y fusible rearmable ante cortocircuitos.',
      steps: [
        'Importen `random` arriba del archivo (`import random`).',
        'Creen `capacitor = pygame.Rect(150, 150, 24, 24)` y `chispa = pygame.Rect(450, 100, 28, 28)` con `vx_chispa = 4, vy_chispa = 3`.',
        'En cada fotograma, muevan la chispa y reboten su velocidad (`vx_chispa *= -1`) al tocar los bordes.',
        'Detecten `jugador.colliderect(capacitor)` para sumar puntos y mover el capacitor al azar.',
      ],
      bonusMission:
        'Misión Bonus (+100 XP): Cada 50 puntos acumulados, aumenten la velocidad de la chispa en +1 px/frame o agreguen una segunda chispa a la lista.',
      roles: [
        { role: 'Arquitecto FSM', responsibility: 'Controla las variables de vidas, puntaje y estado.' },
        { role: 'Piloto de Código', responsibility: 'Codifica los rebotes y colisiones Rect.' },
        { role: 'Balanceador', responsibility: 'Ajusta tamaños y velocidades para que sea divertido.' },
      ],
      starterCode: `import pygame\nimport random\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\njugador = pygame.Rect(280, 180, 36, 36)\ncapacitor = pygame.Rect(120, 120, 24, 24)\nchispa = pygame.Rect(450, 200, 26, 26)\nvx, vy = 4, 3\npuntaje = 0\nvidas = 3\n\nejecutando = True\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    teclas = pygame.key.get_pressed()\n    if teclas[pygame.K_RIGHT]: jugador.x += 5\n    if teclas[pygame.K_LEFT]:  jugador.x -= 5\n    if teclas[pygame.K_DOWN]:  jugador.y += 5\n    if teclas[pygame.K_UP]:    jugador.y -= 5\n    jugador.clamp_ip(pantalla.get_rect())\n\n    # TODO: Mover chispa y rebotar en bordes\n    # TODO: Detectar colliderect con capacitor y chispa\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, (37, 99, 235), jugador)\n    pygame.draw.rect(pantalla, (16, 185, 129), capacitor)\n    pygame.draw.rect(pantalla, (239, 68, 68), chispa)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
      solutionCode: `import pygame\nimport random\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nfuente = pygame.font.SysFont("consolas", 22, bold=True)\nreloj = pygame.time.Clock()\n\njugador = pygame.Rect(280, 180, 36, 36)\ncapacitor = pygame.Rect(120, 120, 24, 24)\nchispa = pygame.Rect(450, 200, 26, 26)\nvx, vy = 4, 3\npuntaje = 0\nvidas = 3\n\nejecutando = True\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    if vidas > 0:\n        teclas = pygame.key.get_pressed()\n        if teclas[pygame.K_RIGHT]: jugador.x += 5\n        if teclas[pygame.K_LEFT]:  jugador.x -= 5\n        if teclas[pygame.K_DOWN]:  jugador.y += 5\n        if teclas[pygame.K_UP]:    jugador.y -= 5\n        jugador.clamp_ip(pantalla.get_rect())\n\n        chispa.x += vx\n        chispa.y += vy\n        if chispa.left <= 0 or chispa.right >= 600: vx *= -1\n        if chispa.top <= 0 or chispa.bottom >= 400: vy *= -1\n\n        if jugador.colliderect(capacitor):\n            puntaje += 10\n            capacitor.x = random.randint(20, 550)\n            capacitor.y = random.randint(20, 350)\n\n        if jugador.colliderect(chispa):\n            vidas -= 1\n            chispa.x, chispa.y = 40, 40\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, (37, 99, 235), jugador, border_radius=6)\n    pygame.draw.rect(pantalla, (16, 185, 129), capacitor, border_radius=4)\n    pygame.draw.rect(pantalla, (239, 68, 68), chispa, border_radius=13)\n    texto = fuente.render(f"Puntos: {puntaje}  Vidas: {vidas}", True, (248, 250, 252))\n    pantalla.blit(texto, (16, 12))\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
    },
    presenterNotes: {
      talkingPoints: [
        'Recuerda a los grupos que `chispa.left` y `chispa.right` son propiedades mágicas incluidas en `pygame.Rect` que evitan sumar anchos a mano.',
        'Quien logre llegar aquí ya construyó el 85% de un videojuego arcade completo.',
      ],
      groupDynamicTip:
        'Pide que cada mesa pruebe el juego de otra mesa durante 1 minuto para dar retroalimentación de dificultad ("¿es muy fácil o imposible?").',
      commonPitfall:
        'Olvidar poner `chispa.x, chispa.y = ...` tras chocar provoca que en los siguientes frames siga chocando y pierda todas las vidas de golpe.',
    },
  },
  {
    id: 'slide-11-fullgame',
    number: 11,
    blockLabel: 'Bloque 4 · Juego Final Funcional',
    timeRange: '11:25 – 11:45',
    title: 'Proyecto Completo: "Cazador de Electrones" en 70 Líneas',
    subtitle:
      'Aquí tienen el código completo, limpio y listo para copiar: HUD con fuentes, múltiples chispas dinámicas, combo de energía, reinicio con tecla R y retroalimentación sonora.',
    kind: 'full-game',
    keyTakeaways: [
      'Todo un juego completo y pulido cabe en menos de 75 líneas legibles.',
      'Agregar pygame.font.SysFont y una lista dinámica de obstáculos multiplica el impacto visual sin complicar la arquitectura.',
      'Prueben la versión en vivo a la derecha (con sonido sintetizado estilo 8-bit) antes de personalizar su propio mod.',
    ],
    codeTitle: 'cazador_de_electrones.py — Código completo listo para ejecutar',
    code: `import pygame
import random

pygame.init()
ANCHO, ALTO = 640, 420
pantalla = pygame.display.set_mode((ANCHO, ALTO))
pygame.display.set_caption("Cazador de Electrones")
fuente = pygame.font.SysFont("consolas", 20, bold=True)
reloj = pygame.time.Clock()

def nuevo_juego():
    return {
        "jugador": pygame.Rect(300, 190, 34, 34),
        "capacitor": pygame.Rect(120, 120, 22, 22),
        "chispas": [{"rect": pygame.Rect(80, 80, 24, 24), "vx": 4, "vy": 3}],
        "puntaje": 0,
        "vidas": 3,
        "estado": "JUGANDO"
    }

juego = nuevo_juego()
ejecutando = True

while ejecutando:
    for evento in pygame.event.get():
        if evento.type == pygame.QUIT:
            ejecutando = False
        if evento.type == pygame.KEYDOWN and evento.key == pygame.K_r:
            if juego["estado"] == "SOBRECARGA":
                juego = nuevo_juego()

    if juego["estado"] == "JUGANDO":
        teclas = pygame.key.get_pressed()
        j = juego["jugador"]
        vel = 8 if teclas[pygame.K_SPACE] else 5
        if teclas[pygame.K_RIGHT]: j.x += vel
        if teclas[pygame.K_LEFT]:  j.x -= vel
        if teclas[pygame.K_DOWN]:  j.y += vel
        if teclas[pygame.K_UP]:    j.y -= vel
        j.clamp_ip(pantalla.get_rect())

        if j.colliderect(juego["capacitor"]):
            juego["puntaje"] += 10
            juego["capacitor"].x = random.randint(24, ANCHO - 48)
            juego["capacitor"].y = random.randint(48, ALTO - 48)
            # Cada 40 puntos aparece otra chispa
            if juego["puntaje"] % 40 == 0 and len(juego["chispas"]) < 5:
                juego["chispas"].append({
                    "rect": pygame.Rect(random.randint(30, 580), 40, 24, 24),
                    "vx": random.choice([-4, 4]), "vy": random.choice([-3, 3])
                })

        for c in juego["chispas"]:
            r = c["rect"]
            r.x += c["vx"]
            r.y += c["vy"]
            if r.left <= 0 or r.right >= ANCHO: c["vx"] *= -1
            if r.top <= 40 or r.bottom >= ALTO: c["vy"] *= -1
            if j.colliderect(r):
                juego["vidas"] -= 1
                r.x, r.y = 30, 50
                if juego["vidas"] <= 0:
                    juego["estado"] = "SOBRECARGA"

    pantalla.fill((15, 23, 42))
    pygame.draw.rect(pantalla, (30, 41, 59), (0, 0, ANCHO, 40))
    pygame.draw.rect(pantalla, (37, 99, 235), juego["jugador"], border_radius=6)
    pygame.draw.rect(pantalla, (16, 185, 129), juego["capacitor"], border_radius=4)
    for c in juego["chispas"]:
        pygame.draw.rect(pantalla, (239, 68, 68), c["rect"], border_radius=12)

    hud = fuente.render(f"PTS: {juego['puntaje']}   VIDAS: {juego['vidas']}", True, (248, 250, 252))
    pantalla.blit(hud, (16, 10))
    if juego["estado"] == "SOBRECARGA":
        fin = fuente.render("SOBRECARGA - Pulsa R para reiniciar", True, (245, 158, 11))
        pantalla.blit(fin, (120, 200))

    pygame.display.flip()
    reloj.tick(60)

pygame.quit()`,
    presenterNotes: {
      talkingPoints: [
        'Muestra cómo `nuevo_juego()` encapsula el reinicio limpio del sistema (como pulsar el botón físico RESET de una placa).',
        'Haz clic en "Copiar código" y compártelo si algún grupo quiere partir de esta base para su modificación del torneo.',
      ],
      groupDynamicTip:
        'Da 15 minutos de "Modificación Libre" para que cada mesa cambie al menos 2 reglas (ej. tamaño del jugador, premio dorado doble o velocidad extrema).',
      commonPitfall:
        'Asegúrate de que usen una versión moderna de Python (3.10+) y tengan `pip install pygame` instalado si corren localmente.',
    },
  },
  {
    id: 'slide-12-bridge',
    number: 12,
    blockLabel: 'Bloque 4 · Torneo Express y Hardware Real',
    timeRange: '11:45 – 12:00',
    title: 'Torneo de Mesas y el Puente hacia Arduino, ESP32 y Raspberry Pi',
    subtitle:
      'Lo que aprendieron hoy no termina en el teclado. El lunes pueden conectar potenciómetros, ultrasonidos o pulsadores reales a este mismo juego usando pyserial.',
    kind: 'hardware-bridge',
    keyTakeaways: [
      'Con la librería pyserial (3 líneas), un Arduino leyendo un potenciómetro mueve la paleta de su juego en Pygame.',
      'En una Raspberry Pi, pueden sustituir pygame.key.get_pressed() por pines GPIO reales del taller.',
      '¡Felicidades! Acaban de unir el mundo físico de la electrónica con el diseño interactivo en Python.',
    ],
    codeTitle: 'puente_arduino.py — Leer un potenciómetro por puerto serie',
    code: `import serial  # pip install pyserial

puerto = serial.Serial("COM3", 9600, timeout=0.01)

# Dentro del bucle while de Pygame (60 Hz):
if puerto.in_waiting > 0:
    lectura = puerto.readline().decode().strip()
    if lectura.isdigit():
        # Mapea 0..1023 del ADC a 0..600 píxeles
        jugador.x = int((int(lectura) / 1023) * 560)`,
    presenterNotes: {
      talkingPoints: [
        'Cierra con un mini torneo de 1 minuto por equipo: el vocero de cada mesa explica su modificación y juega una ronda ante el grupo.',
        'Muestra el fragmento de `pyserial`: al ver cómo `(int(lectura) / 1023) * 560` convierte un ADC de 10 bits en píxeles, verán el potencial inmediato para sus clases.',
        'Asigna los últimos puntos XP en la pestaña "Retos y Equipos" para coronar a la mesa ganadora.',
      ],
      groupDynamicTip:
        'Pregunta final de cierre en plenario: "¿Qué práctica de su materia de electrónica podrían gamificar con Pygame el próximo semestre?"',
      commonPitfall:
        'Olvidar `timeout=0.01` en `serial.Serial` congelaría el Game Loop de Pygame esperando datos del puerto COM.',
    },
  },
];
