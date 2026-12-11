import {
  AgendaBlock,
  CodePracticeActivity,
  HardwareMapping,
  QuizQuestion,
  SlideDefinition,
  TeamScore,
} from '../types/workshop';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_circuit_to_game_1795775347644.jpg';
export const WORKBENCH_IMAGE_PATH = '/src/assets/images/hardware_pygame_bridge_1795775347464.jpg';

export const HARDWARE_MAPPINGS: HardwareMapping[] = [
  {
    id: 'conditionals',
    electronicsConcept: 'Comparador de Voltaje / Compuerta Lógica',
    electronicsSymbol: 'Si V_in > 3.3V → Activar Relé',
    pythonConcept: 'Condicionales (if / elif / else) y Sangría',
    pythonCode: `energia = 65\n\nif energia > 80:\n    estado = "NOMINAL"\nelif energia > 20:\n    estado = "PRECAUCION"\nelse:\n    estado = "CORTOCIRCUITO"`,
    explanation:
      'Evalúa condiciones en cascada de arriba hacia abajo. En cuanto una condición resulta verdadera (True), ejecuta únicamente ese bloque y salta el resto.',
    whyItMatters:
      'La sangría (4 espacios a la derecha) le indica a Python exactamente qué líneas pertenecen dentro de cada rama. Sin sangría, el programa no sabe dónde termina la condición.',
    tryHint: 'Nunca olvides los dos puntos (:) al final de if, elif y else.',
  },
  {
    id: 'tuples',
    electronicsConcept: 'Cable Plano Fijo (Bus RGB de 3 hilos)',
    electronicsSymbol: 'PINES = (R, G, B) · Inmutable',
    pythonConcept: 'Tuplas (tuple) entre paréntesis ()',
    pythonCode: `VERDE_LED = (16, 185, 129)   # (Rojo, Verde, Azul)\nVENTANA = (600, 400)         # (Ancho, Alto)\ncanal_verde = VERDE_LED[1]   # Lee el índice 1 → 185`,
    explanation:
      'Una tupla agrupa varios valores ordenados en una sola unidad fija que no cambia accidentalmente de tamaño.',
    whyItMatters:
      'Pygame exige tuplas para definir tamaños de pantalla (ancho, alto), coordenadas (x, y) y colores (R, G, B). El primer elemento siempre está en el índice 0.',
    tryHint: 'Recuerda: índice [0] es Rojo, [1] es Verde y [2] es Azul.',
  },
  {
    id: 'lists',
    electronicsConcept: 'Bus de Datos Dinámico / Banco de Registros',
    electronicsSymbol: 'BUS = [D0, D1, D2, ...] · Expandible',
    pythonConcept: 'Listas (list) y Bucles for',
    pythonCode: `chispas_x = [120, 240, 360]\nchispas_x.append(480)  # Conecta un 4.º elemento al bus\n\nfor x in chispas_x:\n    pygame.draw.circle(pantalla, (239, 68, 68), (x, 200), 12)`,
    explanation:
      'A diferencia de una tupla, una lista entre corchetes [] sí permite agregar (.append) o quitar elementos mientras el juego está corriendo.',
    whyItMatters:
      'Si tu juego tiene 20 monedas o 5 chispas enemigas, no creas 20 variables distintas: las guardas en una lista y un bucle for dibuja todas con las mismas 2 líneas.',
    tryHint: 'El bucle for repite el bloque con sangría una vez por cada elemento de la lista.',
  },
  {
    id: 'loops',
    electronicsConcept: 'Oscilador de Reloj / void loop()',
    electronicsSymbol: 'f = 60 Hz · T = 16.67 ms',
    pythonConcept: 'Bucle While (while ejecutando:)',
    pythonCode: `ejecutando = True\nwhile ejecutando:\n    leer_botones()\n    actualizar_fisica()\n    dibujar_pantalla()\n    reloj.tick(60)  # Espera lo justo para mantener 60 Hz`,
    explanation:
      'Todo microcontrolador repite un ciclo infinito mientras tenga alimentación. En Python, while repite el bloque mientras la variable de control sea True.',
    whyItMatters:
      'Es el corazón de cualquier videojuego. Cuando el usuario presiona cerrar ventana, cambiamos ejecutando = False para apagar el bucle de forma limpia.',
    tryHint: 'Si dentro del while nunca cambias la condición ni usas reloj.tick(), el ciclo consumirá 100% de CPU.',
  },
  {
    id: 'functions',
    electronicsConcept: 'Circuito Integrado Modular (Subcircuito)',
    electronicsSymbol: 'IC 74HC595 (Entradas → Salida)',
    pythonConcept: 'Funciones (def)',
    pythonCode: `def voltaje_a_pixeles(lectura_adc, ancho_pantalla):\n    porcentaje = lectura_adc / 1023\n    return int(porcentaje * ancho_pantalla)\n\npos_x = voltaje_a_pixeles(512, 600)  # Devuelve 300`,
    explanation:
      'Una función def empaqueta una tarea específica bajo un nombre reutilizable, recibiendo parámetros de entrada y devolviendo un resultado con return.',
    whyItMatters:
      'Evita copiar y pegar la misma fórmula en diez sitios distintos y permite que cada integrante del equipo desarrolle un módulo independiente.',
    tryHint: 'Definir con def no ejecuta el código todavía; solo lo guarda hasta que lo llamas por su nombre.',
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
    title: 'Bloque 1 · Fundamentos de Python, Prototipado y Primer Ventana RGB',
    type: 'teoria',
    description:
      'Desde variables y comparadores hasta listas, bucles, mezcla PWM RGB y tu primer circuito visual en Pygame.',
    deliverable: 'Reto 1: Semáforo de laboratorio interactivo por teclado.',
    targetSlideIndex: 0,
  },
  {
    id: 'b2',
    title: 'Bloque 2 · El Reloj a 60 Hz, pygame.Rect y Sensores de Entrada',
    type: 'practica',
    description:
      'Arquitectura del Game Loop (Input → Update → Render), objeto Rect, interrupciones por flanco (KEYDOWN) vs muestreo continuo (get_pressed) y límites.',
    deliverable: 'Reto 2: Sonda móvil con botón de turbo y contención en bordes.',
    targetSlideIndex: 6,
  },
  {
    id: 'b3',
    title: 'Bloque 3 · Física, Colisiones Rect y Máquina de Estados',
    type: 'reto',
    description:
      'Detección AABB con colliderect(), generación dinámica aleatoria con random y control completo del flujo mediante máquina de estados finitos (FSM).',
    deliverable: 'Reto 3: Atrapa el capacitor y esquiva el cortocircuito.',
    targetSlideIndex: 9,
  },
  {
    id: 'b4',
    title: 'Bloque 4 · Juego Completo, Quizes de Código y Puente a Hardware',
    type: 'torneo',
    description:
      'Diccionarios y funciones en el proyecto "Cazador de Electrones", autoevaluación con quizes prácticos de código y conexión real con Arduino/Raspberry Pi.',
    deliverable: 'Videojuego funcional y dominio verificado de Python + Pygame.',
    targetSlideIndex: 11,
  },
];

export const WORKSHOP_QUIZZES: QuizQuestion[] = [
  {
    id: 'wq-1',
    category: 'Registros y Comparación',
    prompt: '¿Qué valor imprimirá este fragmento de Python y por qué?',
    codeSnippet: `voltaje = 5\nsi_alerta = (voltaje == 3)\nvoltaje = voltaje + 2\nprint(voltaje, si_alerta)`,
    options: [
      { id: 'a', text: '7 False — porque primero compara 5 == 3 y luego suma 2' },
      { id: 'b', text: '3 True — porque == asigna el valor 3 a voltaje' },
      { id: 'c', text: '5 False — porque voltaje no se reasigna sin "let"' },
      { id: 'd', text: 'Error de sintaxis en la línea 2' },
    ],
    correctOptionId: 'a',
    explanation:
      'El operador = guarda un valor (5 en voltaje). El operador == pregunta si son iguales (5 == 3 es False). Luego voltaje = voltaje + 2 actualiza el registro a 7.',
  },
  {
    id: 'wq-2',
    category: 'Orden de Renderizado en Pygame',
    prompt:
      'Un equipo ejecutó este código esperando ver un círculo azul, pero la ventana aparece completamente oscura. ¿Cuál es el error?',
    codeSnippet: `pygame.draw.circle(pantalla, (37, 99, 235), (300, 200), 40)\npantalla.fill((15, 23, 42))\npygame.display.flip()`,
    options: [
      { id: 'a', text: 'El radio 40 es demasiado pequeño para verse' },
      { id: 'b', text: 'pantalla.fill() se ejecuta después y borra el círculo recién dibujado' },
      { id: 'c', text: 'Falta llamar a pygame.quit() dentro del bucle' },
      { id: 'd', text: 'La tupla (37, 99, 235) no es un color válido' },
    ],
    correctOptionId: 'b',
    explanation:
      'En Pygame se dibuja por capas de atrás hacia adelante: primero limpias todo el lienzo con fill(), luego dibujas los elementos encima y al final llamas display.flip().',
  },
  {
    id: 'wq-3',
    category: 'Sistema de Coordenadas XY',
    prompt:
      'Si la sonda está en y = 200 y queremos que SUBA hacia el borde superior de la pantalla, ¿qué instrucción debemos usar?',
    codeSnippet: `if teclas[pygame.K_UP]:\n    # ¿Qué operación hace que suba en la pantalla?`,
    options: [
      { id: 'a', text: 'sonda.y += 5  (sumar hacia arriba)' },
      { id: 'b', text: 'sonda.x -= 5  (restar en X)' },
      { id: 'c', text: 'sonda.y -= 5  (restar para acercarse a Y = 0)' },
      { id: 'd', text: 'sonda.top = 400' },
    ],
    correctOptionId: 'c',
    explanation:
      'En pantallas digitales el origen (0, 0) está en la esquina superior izquierda. Subir significa acercarse a Y = 0, por lo tanto debemos restar (sonda.y -= 5).',
  },
  {
    id: 'wq-4',
    category: 'Flanco vs. Muestreo',
    prompt:
      'Quieres programar un botón de disparo láser: cada vez que el jugador pulse ESPACIO debe salir UN solo disparo (no 60 disparos por segundo si deja el dedo apoyado). ¿Qué mecanismo usas?',
    options: [
      { id: 'a', text: 'pygame.key.get_pressed()[pygame.K_SPACE] dentro del while' },
      { id: 'b', text: 'evento.type == pygame.KEYDOWN y evento.key == pygame.K_SPACE' },
      { id: 'c', text: 'reloj.tick(1) para que solo dispare 1 vez por segundo' },
      { id: 'd', text: 'sonda.clamp_ip(pantalla.get_rect())' },
    ],
    correctOptionId: 'b',
    explanation:
      'KEYDOWN es una interrupción por flanco: se dispara exactamente una vez cuando la tecla pasa de reposo a presionada, evitando ráfagas involuntarias.',
  },
  {
    id: 'wq-5',
    category: 'Depuración de Colisiones',
    prompt:
      'Al tocar la chispa roja con 3 vidas, el jugador pierde las 3 vidas instantáneamente en menos de un parpadeo. ¿Por qué ocurre este fallo clásico?',
    codeSnippet: `if jugador.colliderect(chispa):\n    vidas -= 1\n    if vidas <= 0:\n        estado = "SOBRECARGA"`,
    options: [
      { id: 'a', text: 'Porque colliderect siempre devuelve True' },
      { id: 'b', text: 'Porque siguen superpuestos durante varios frames seguidos a 60 Hz' },
      { id: 'c', text: 'Porque vidas debería empezar en 300' },
      { id: 'd', text: 'Porque falta importar el módulo math' },
    ],
    correctOptionId: 'b',
    explanation:
      'A 60 cuadros por segundo, mientras los rectángulos se tocan durante solo 0.05 segundos ocurren 3 iteraciones del bucle, restando 1 vida en cada una. Solución: reubicar la chispa o dar inmunidad temporal.',
  },
  {
    id: 'wq-6',
    category: 'Puente Hardware ADC → Píxeles',
    prompt:
      'Un Arduino envía el valor 512 desde un potenciómetro (ADC de 10 bits: rango 0 a 1023). Si tu ventana mide 600 px de ancho, ¿en qué posición X aproximada quedará el jugador?',
    codeSnippet: `lectura = 512\njugador_x = int((lectura / 1023) * 600)`,
    options: [
      { id: 'a', text: 'Cerca de 0 px (extremo izquierdo)' },
      { id: 'b', text: 'Cerca de 300 px (justo al centro)' },
      { id: 'c', text: 'Cerca de 600 px (extremo derecho)' },
      { id: 'd', text: '1023 px (fuera de pantalla)' },
    ],
    correctOptionId: 'b',
    explanation:
      'Dividir 512 entre 1023 normaliza la lectura a ~0.50 (50% del recorrido). Multiplicado por 600 px coloca el bloque exactamente en el centro de la ventana.',
  },
];

export const WORKSHOP_CODE_ACTIVITIES: CodePracticeActivity[] = [
  {
    id: 'act-1',
    title: '1. Publicar el fotograma',
    instruction: 'Escribe la instrucción de Pygame necesaria al final del dibujo para mostrar el buffer oculto en pantalla:',
    codeBefore: `pantalla.fill((15, 23, 42))\npygame.draw.circle(pantalla, (16, 185, 129), (300, 200), 30)`,
    placeholder: 'pygame.display....()',
    codeAfter: `reloj.tick(60)`,
    acceptedAnswers: ['pygame.display.flip()', 'pygame.display.update()'],
    hint: 'Es el "latch" de salida que voltea el lienzo oculto (flip).',
    explanation:
      'pygame.display.flip() vuelca el fotograma completo a la pantalla física evitando parpadeos.',
  },
  {
    id: 'act-2',
    title: '2. Contener al jugador en bordes',
    instruction: 'Completa la llamada que mantiene el Rect "sonda" dentro del rectángulo de la pantalla:',
    codeBefore: `if teclas[pygame.K_RIGHT]:\n    sonda.x += 5`,
    placeholder: 'sonda.______(pantalla.get_rect())',
    codeAfter: `pantalla.fill((15, 23, 42))`,
    acceptedAnswers: ['sonda.clamp_ip(pantalla.get_rect())'],
    hint: 'El método se llama clamp_ip (clamp in-place) sobre sonda.',
    explanation:
      'clamp_ip() recorta automáticamente las coordenadas X e Y de sonda para que ninguno de sus 4 lados salga del área de la pantalla.',
  },
  {
    id: 'act-3',
    title: '3. Rebotar contra paredes verticales',
    instruction: 'Invierte el sentido de la velocidad horizontal vx cuando la chispa toca el borde izquierdo o derecho:',
    codeBefore: `chispa.x += vx\nif chispa.left <= 0 or chispa.right >= 600:`,
    placeholder: '    vx ...',
    codeAfter: `chispa.y += vy`,
    acceptedAnswers: ['vx *= -1', 'vx = -vx', 'vx = vx * -1'],
    hint: 'Multiplicar por -1 invierte el signo de la velocidad (de +4 pasa a -4).',
    explanation:
      'Multiplicar vx por -1 invierte la dirección física en el eje X manteniendo exactamente la misma rapidez.',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 'slide-1-hero',
    number: 1,
    blockLabel: 'Bloque 1 · Bienvenida y Mapa Mental',
    title: 'Del Protoboard al Videojuego con Python y Pygame',
    subtitle:
      'Ya dominan circuitos, señales y lógica secuencial. Hoy convertirán esa intuición en un videojuego funcional paso a paso, usando Python como un protoboard digital.',
    kind: 'hero',
    keyTakeaways: [
      'Todo circuito y todo videojuego comparten la misma arquitectura: Entradas → Procesamiento Lógico → Salidas.',
      'Python es al software lo que la protoboard es a la electrónica: pruebas ideas al instante sin soldar ni compilar.',
      'Avanzaremos de forma progresiva: primero los registros y decisiones en Python, luego la ventana y el movimiento, y finalmente un juego completo.',
    ],
  },
  {
    id: 'slide-2-python-foundations',
    number: 2,
    blockLabel: 'Bloque 1 · Paso 1: Fundamentos de Python',
    title: 'Registros de Memoria, Tipos de Datos y Operadores (= vs ==)',
    subtitle:
      'Antes de dibujar un solo píxel, necesitamos entender cómo Python guarda información en memoria y cómo toma decisiones básicas. Es la base sobre la que se apoya todo Pygame.',
    kind: 'python-foundations',
    theoryPoints: [
      {
        heading: '1. Variables: registros etiquetados',
        body: 'Una variable es un nombre que apunta a un dato en memoria. A diferencia de C/Arduino, no declaras int o float por adelantado: Python deduce el tipo automáticamente al asignarlo.',
        hardwareParallel: 'Equivale a asignar un nombre a un registro de memoria o a la lectura de un multímetro.',
      },
      {
        heading: '2. Los 4 tipos que usarás hoy',
        body: 'int (enteros para píxeles y vidas), float (decimales para voltajes o física suave), bool (True/False para interruptores lógicos) y str (texto entre comillas para puntajes y mensajes).',
        hardwareParallel: 'Como distinguir entre señal digital de 1 bit (HIGH/LOW), contador de pulsos y lectura analógica.',
      },
      {
        heading: '3. Asignación (=) vs Comparación (==)',
        body: 'Un solo igual (=) GUARDA el valor de la derecha dentro de la variable de la izquierda. Dos iguales (==) PREGUNTAN si ambos lados son idénticos y devuelven True o False.',
        hardwareParallel: 'Un = es escribir en un registro; == es un comparador lógico XOR negado.',
      },
    ],
    keyTakeaways: [
      'Con f"Texto {variable}" (f-strings) insertamos valores en vivo dentro de un mensaje en pantalla.',
      'Los comentarios con # documentan el código para el equipo; Python los ignora al ejecutar.',
    ],
    codeTitle: 'paso1_registros_y_tipos.py — Tu primer archivo Python comentado',
    code: `voltaje = 4.8            # float: número con decimales
vidas = 3                # int: contador entero
sistema_activo = True    # bool: estado lógico HIGH (True) o LOW (False)
etiqueta = "Sonda A"     # str: cadena de texto

vidas = vidas - 1        # Lee el valor actual (3), resta 1 y guarda 2
esta_sin_vidas = (vidas == 0)  # Compara sin modificar 'vidas' → False

print(f"{etiqueta} · V={voltaje}V · Vidas={vidas}")`,
    annotations: [
      {
        lineNumber: 1,
        title: 'Registro decimal (float)',
        electronicsAnalogy: 'Lectura analógica de un conversor ADC',
        explanation: 'Crea la variable voltaje y almacena el número decimal 4.8.',
        whyHere:
          'Al usar un punto decimal, Python guarda el dato como float automáticamente para conservar precisión en cálculos físicos o de sensores.',
        ifRemoved: 'Si escribiéramos "4.8" con comillas sería texto (str) y no podríamos hacer sumas matemáticas con él.',
      },
      {
        lineNumber: 3,
        title: 'Bandera booleana (bool)',
        electronicsAnalogy: 'Pin digital en estado HIGH (1) o LOW (0)',
        explanation: 'Almacena únicamente True o False (siempre con la primera letra en mayúscula).',
        whyHere:
          'En Pygame usaremos una bandera así (ejecutando = True) para mantener encendido el bucle principal del juego hasta que el usuario decida salir.',
        ifRemoved: 'Escribir true en minúscula provoca un NameError porque Python distingue mayúsculas de minúsculas.',
      },
      {
        lineNumber: 6,
        title: 'Actualización de un registro',
        electronicsAnalogy: 'Contador descendente en cada flanco de reloj',
        explanation: 'Primero evalúa el lado derecho (3 - 1 = 2) y luego sobrescribe la variable vidas con el nuevo resultado.',
        whyHere:
          'Así es exactamente como restaremos vidas o sumaremos puntos y coordenadas (x = x + 5) en cada fotograma del videojuego.',
        ifRemoved: 'Si solo escribiéramos `vidas - 1` sin `vidas =`, Python haría la resta pero olvidaría el resultado.',
      },
      {
        lineNumber: 7,
        title: 'Comparación lógica (==)',
        electronicsAnalogy: 'Compuerta comparadora de igualdad',
        explanation: 'Compara si vidas es igual a 0 sin alterar el valor guardado en vidas.',
        whyHere:
          'Es fundamental no confundir = con == al verificar si el jugador ganó, chocó o presionó una tecla específica.',
        ifRemoved: 'Escribir `vidas = 0` dentro de una pregunta destruiría el valor real de vidas.',
      },
      {
        lineNumber: 9,
        title: 'Salida formateada (f-string)',
        electronicsAnalogy: 'Monitor Serial de laboratorio',
        explanation: 'Imprime en consola texto combinado con los valores actuales entre llaves {}.',
        whyHere:
          'Sirve para depurar y comprobar qué está ocurriendo en memoria antes de dibujarlo en la ventana gráfica.',
        ifRemoved: 'Sin la letra f antes de las comillas, Python imprimiría literalmente "{etiqueta}" en lugar de "Sonda A".',
      },
    ],
    quiz: {
      id: 'q-slide-2',
      category: 'Variables y Operadores',
      prompt: '¿Qué valor queda guardado en `energia` después de ejecutar estas 3 líneas?',
      codeSnippet: `energia = 10\nenergia = energia + 5\nenergia == 100`,
      options: [
        { id: 'a', text: '100 — porque la línea 3 le asigna 100' },
        { id: 'b', text: '15 — porque == solo compara y no modifica la variable' },
        { id: 'c', text: '10 — porque energia es constante' },
        { id: 'd', text: 'True — porque se convierte en booleano' },
      ],
      correctOptionId: 'b',
      explanation:
        'La línea 2 actualiza energia a 15. La línea 3 usa == (comparación), que evalúa 15 == 100 (False) pero no lo guarda en ninguna variable.',
    },
  },
  {
    id: 'slide-3-translator',
    number: 3,
    blockLabel: 'Bloque 1 · Paso 2: Control de Flujo y Colecciones',
    title: 'Decisiones (if/elif), Sangría, Tuplas, Listas y Bucles',
    subtitle:
      'Ahora que sabes guardar valores en variables, veamos cómo controlar qué código se ejecuta, cómo agrupar múltiples datos (tuplas y listas) y cómo repetir tareas sin duplicar líneas.',
    kind: 'hardware-translator',
    theoryPoints: [
      {
        heading: 'Sangría: el cableado visual de Python',
        body: 'En lugar de llaves { }, Python usa 4 espacios al inicio de la línea para saber qué instrucciones están dentro de un if, un for o un while.',
        hardwareParallel: 'Es como encerrar un subcircuito dentro de un bloque funcional en un diagrama esquemático.',
      },
      {
        heading: 'Tuplas () vs Listas []',
        body: 'Las tuplas (600, 400) son parejas o tríos fijos (ideales para coordenadas y colores RGB). Las listas [10, 20, 30] pueden crecer o encogerse dinámicamente durante el juego.',
        hardwareParallel: 'Tupla = conector fijo de 3 pines RGB; Lista = bus de datos donde puedes conectar más nodos.',
      },
    ],
    keyTakeaways: [
      'if / elif / else actúa como un comparador en cascada que elige exactamente un camino.',
      'for recorre todos los elementos de una lista uno por uno; while repite mientras una condición siga siendo True.',
    ],
    practiceActivity: {
      id: 'act-slide-3',
      title: 'Practica la sintaxis de decisión',
      instruction:
        'Completa la línea para verificar si el puntaje llegó exactamente a 100 puntos (recuerda los dos puntos al final):',
      codeBefore: `puntaje = 100`,
      placeholder: 'if puntaje ...',
      codeAfter: `    print("Nivel superado")`,
      acceptedAnswers: ['if puntaje == 100:', 'if puntaje == 100 :'],
      hint: 'Usa `if`, el comparador `==` y termina la línea con `:`.',
      explanation:
        '`if puntaje == 100:` compara sin reasignar, y los dos puntos `:` abren el bloque con sangría de 4 espacios.',
    },
  },
  {
    id: 'slide-4-prototyping',
    number: 4,
    blockLabel: 'Bloque 1 · Paso 3: Primer Programa en Pygame',
    title: 'Prototipado Rápido y Anatomía Línea por Línea de Pygame',
    subtitle:
      'Pygame toma lo que acabas de aprender (variables, tuplas, if, for y while) y lo conecta con tu pantalla y teclado en solo 18 líneas. Haz clic en cada línea marcada para entender exactamente por qué está ahí.',
    kind: 'rapid-prototyping',
    theoryPoints: [
      {
        heading: '¿Por qué Python + Pygame para prototipar?',
        body: 'No hay tiempos de compilación ni editores pesados de gigabytes: cambias un número, ejecutas en medio segundo y pruebas si la mecánica se siente bien.',
        hardwareParallel: 'Es la diferencia entre probar un circuito en protoboard en 5 minutos vs mandar fabricar una PCB industrial.',
      },
      {
        heading: 'El truco del Doble Buffer (display.flip)',
        body: 'Si dibujaras cada forma directo sobre el monitor, verías parpadeos molestos. Pygame dibuja primero en una pizarra oculta (backbuffer) y con flip() la muestra completa de una sola vez.',
        hardwareParallel: 'Igual que cargar datos en un registro de desplazamiento y activar el pin LATCH para actualizar todos los LEDs juntos.',
      },
    ],
    keyTakeaways: [
      'Cero compilación pesada: guardas el archivo .py, ejecutas y ves el resultado en menos de 1 segundo.',
      'Cada instrucción de `hola_pygame.py` cumple un rol indispensable: inicializar, abrir lienzo, vaciar eventos, limpiar, dibujar, voltear y esperar reloj.',
    ],
    codeTitle: 'hola_pygame.py — Cada línea explicada en contexto',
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
        lineNumber: 1,
        title: 'Importar la biblioteca',
        electronicsAnalogy: 'Conectar un módulo externo al protoboard',
        explanation: 'Carga el conjunto de herramientas de Pygame en memoria para poder usar sus funciones gráficas, de eventos y tiempo.',
        whyHere:
          'Va siempre arriba del todo porque Python lee el archivo de arriba hacia abajo; no puedes usar pygame.init() antes de importarlo.',
        ifRemoved: 'Python lanzará `NameError: name "pygame" is not defined`.',
      },
      {
        lineNumber: 3,
        title: 'Encendido de periféricos (init)',
        electronicsAnalogy: 'Secuencia de Power-On Reset (POR)',
        explanation: 'Inicializa los subsistemas internos de video, fuentes, teclado y audio de Pygame.',
        whyHere:
          'Debe ejecutarse una sola vez antes de crear ventanas o reproducir sonidos para preparar los drivers del sistema operativo.',
        ifRemoved: 'Al intentar usar fuentes o audio más adelante, Pygame fallará indicando que no fue inicializado.',
      },
      {
        lineNumber: 4,
        title: 'Crear el lienzo de 600 × 400 px',
        electronicsAnalogy: 'Conectar una pantalla OLED/TFT de resolución fija',
        explanation: 'Abre una ventana gráfica de 600 px de ancho por 400 px de alto y guarda su referencia en la variable `pantalla`.',
        whyHere:
          'Fíjate en los dobles paréntesis `((600, 400))`: el paréntesis exterior llama a `set_mode()` y el interior forma una tupla `(ancho, alto)`. Guardamos el resultado en `pantalla` para saber dónde dibujar después.',
        ifRemoved: 'No habrá ventana visible donde dibujar el juego.',
      },
      {
        lineNumber: 5,
        title: 'Instanciar el reloj maestro',
        electronicsAnalogy: 'Conectar un oscilador de cristal al microcontrolador',
        explanation: 'Crea un objeto cronómetro (`Clock`) capaz de regular cuántas veces por segundo corre el bucle.',
        whyHere:
          'Se crea una sola vez fuera del `while` para que conserve la marca de tiempo entre un fotograma y el siguiente.',
        ifRemoved: 'Sin reloj, el bucle correría a miles de vueltas por segundo en una PC rápida y distinto en una lenta.',
      },
      {
        lineNumber: 8,
        title: 'Bucle principal del juego',
        electronicsAnalogy: 'Ciclo infinito void loop() mientras haya energía',
        explanation: 'Mantiene vivo el programa repitiendo lectura de entradas, dibujo y actualización mientras `ejecutando` sea `True`.',
        whyHere:
          'Sin un `while`, Python dibujaría un solo fotograma en 1 milisegundo y cerraría la ventana de inmediato.',
        ifRemoved: 'La ventana aparecería y desaparecería en un parpadeo.',
      },
      {
        lineNumber: 9,
        title: 'Vaciar la cola de eventos del sistema',
        electronicsAnalogy: 'Leer el buffer de interrupciones pendientes',
        explanation: 'Recorre uno a uno todos los eventos ocurridos desde el último fotograma (teclas, clics de ratón, botón cerrar).',
        whyHere:
          'Además de leer la X de cerrar, llamar a `event.get()` le demuestra a Windows/macOS/Linux que nuestra ventana sigue respondiendo.',
        ifRemoved: 'El sistema operativo marcará la ventana como "No responde" y la congelará.',
      },
      {
        lineNumber: 13,
        title: 'Borrar el cuadro anterior con RGB',
        electronicsAnalogy: 'Resetear los píxeles del display a un color base',
        explanation: 'Pinta toda la superficie de `pantalla` con el color azul pizarra oscuro `(15, 23, 42)`.',
        whyHere:
          'Se coloca ANTES de dibujar los objetos para borrar la posición anterior del círculo; si no, los objetos en movimiento dejarían una estela infinita.',
        ifRemoved: 'Los objetos en movimiento pintarían un rastro sólido por toda la pantalla.',
      },
      {
        lineNumber: 14,
        title: 'Dibujar el círculo en memoria',
        electronicsAnalogy: 'Trazar una señal en el buffer de video',
        explanation: 'Dibuja un círculo azul `(29, 78, 216)` centrado en `(300, 200)` con radio `40` sobre `pantalla`.',
        whyHere:
          'Le pasamos 4 datos en orden: dónde dibujar (`pantalla`), qué color (`tupla RGB`), dónde centrarlo (`tupla XY`) y su radio (`40`).',
        ifRemoved: 'Solo verías el fondo oscuro vacío.',
      },
      {
        lineNumber: 15,
        title: 'Volcado a pantalla (flip)',
        electronicsAnalogy: 'Pulso LATCH del registro de salida',
        explanation: 'Intercambia el lienzo oculto donde estuvimos dibujando con la pantalla visible al usuario.',
        whyHere:
          'Debe ir DESPUÉS de todos los `draw` y `blit` de ese fotograma para presentar la escena completa de golpe, sin parpadeos.',
        ifRemoved: 'La ventana permanecerá completamente negra aunque el código de dibujo esté perfecto.',
      },
      {
        lineNumber: 16,
        title: 'Sincronizar a 60 Hz',
        electronicsAnalogy: 'Temporizador fijo T = 16.67 ms por ciclo',
        explanation: 'Calcula cuánto tardó este fotograma y duerme los milisegundos restantes hasta completar 1/60 de segundo.',
        whyHere:
          'Garantiza que la velocidad de movimiento sea idéntica en cualquier computadora y ahorra energía del procesador.',
        ifRemoved: 'Un objeto que avance 5 px por ciclo recorrería miles de píxeles en 1 segundo.',
      },
    ],
  },
  {
    id: 'slide-5-sim-rgb',
    number: 5,
    blockLabel: 'Bloque 1 · Laboratorio Interactivo 1',
    title: 'Color PWM RGB y Coordenadas de Pantalla (X, Y)',
    subtitle:
      'Manipula los tres canales de color (0–255) y las coordenadas (x, y). Observa cómo la tupla RGB y el eje Y invertido funcionan en vivo.',
    kind: 'sim-rgb-coords',
    theoryPoints: [
      {
        heading: 'Tuplas RGB = 3 canales PWM de 8 bits',
        body: 'Cada componente va de 0 (apagado) a 255 (máxima intensidad). Sumar Rojo + Verde produce Amarillo; los tres en 255 producen Blanco; los tres en 0 producen Negro.',
        hardwareParallel: 'Exactamente igual a controlar un LED RGB de cátodo común con `analogWrite(pin, 0..255)`.',
      },
      {
        heading: 'Origen (0, 0) arriba a la izquierda',
        body: 'A diferencia del plano cartesiano escolar, el eje Y crece hacia ABAJO (como el barrido línea por línea de un monitor CRT u osciloscopio rasterizado).',
        hardwareParallel: 'En pantallas OLED/TFT (SSD1306 o ILI9341) la esquina superior izquierda siempre es (0, 0).',
      },
    ],
    keyTakeaways: [
      'Cada color en Pygame es una tupla (R, G, B) entre 0 y 255.',
      'El centro de una ventana de 600 × 400 px está en (300, 200).',
    ],
    quiz: {
      id: 'q-slide-5',
      category: 'Coordenadas y Color RGB',
      prompt:
        'En una pantalla de 600 × 400 px, ¿qué valores de RGB y coordenadas dibujan un punto AMARILLO en la esquina INFERIOR DERECHA?',
      options: [
        { id: 'a', text: 'Color (255, 255, 0) en (580, 380)' },
        { id: 'b', text: 'Color (0, 255, 255) en (580, 20)' },
        { id: 'c', text: 'Color (255, 0, 255) en (20, 380)' },
        { id: 'd', text: 'Color (255, 255, 0) en (20, 20)' },
      ],
      correctOptionId: 'a',
      explanation:
        'Rojo (255) + Verde (255) + Azul (0) da amarillo. Como X crece hacia la derecha y Y crece hacia abajo, la esquina inferior derecha está cerca de (600, 400).',
    },
  },
  {
    id: 'slide-6-challenge-1',
    number: 6,
    blockLabel: 'Bloque 1 · Reto Grupal 1',
    title: 'Desafío 1: Semáforo de Laboratorio por Pulsadores',
    subtitle:
      'Apliquemos todo el Bloque 1. En grupos de 3 o 4, modifiquen el código base para construir una baliza de estado eléctrico controlada por teclas.',
    kind: 'challenge',
    keyTakeaways: [
      'Leerán eventos de teclado (pygame.KEYDOWN) como si fueran pulsadores físicos en pines digitales.',
      'Usarán una variable `color_actual` antes del `while` para que el estado elegido persista entre fotogramas.',
    ],
    challenge: {
      id: 'reto-1',
      badgeText: 'Reto 1 · Desafío Grupal · +100 XP',
      title: 'Semáforo de Laboratorio Interactivo',
      durationMinutes: 20,
      xpReward: 100,
      objective:
        'Crear una ventana de 600×400 que muestre un círculo central simulando una baliza industrial. Al pulsar las teclas 1, 2 o 3, el color de la baliza debe cambiar entre Verde (Nominal), Ámbar (Precaución) y Rojo (Falla).',
      hardwareAnalogy:
        '3 pulsadores normalmente abiertos conectados a los pines D1, D2 y D3 que conmutan el estado de un LED RGB de potencia.',
      steps: [
        'Creen una variable `color_actual = (16, 185, 129)` ANTES del `while ejecutando:` (si la ponen dentro, se reiniciará 60 veces por segundo).',
        'Dentro del `for evento in pygame.event.get():`, detecten `if evento.type == pygame.KEYDOWN:`.',
        'Con la sangría adecuada debajo, usen `if evento.key == pygame.K_1:`, `elif evento.key == pygame.K_2:` y `elif evento.key == pygame.K_3:` para actualizar `color_actual`.',
        'Dibujen el círculo central usando `color_actual` y prueben cambiar de estado con las teclas.',
      ],
      bonusMission:
        'Misión Bonus (+50 XP): Agreguen un pulso de alerta cambiando el tamaño de `radio` (entre 60 y 90 px) cada vez que se presione `pygame.K_SPACE`.',
      roles: [
        { role: 'Arquitecto de Pines', responsibility: 'Define los códigos RGB y las teclas de control.' },
        { role: 'Piloto de Código', responsibility: 'Escribe y ejecuta el archivo en Python.' },
        { role: 'Inspector QA', responsibility: 'Verifica sangrías, paréntesis y prueba los casos límite.' },
      ],
      starterCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\n# Estado inicial: Verde Nominal\ncolor_actual = (16, 185, 129)\nradio = 60\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n        # TODO: Detectar evento.type == pygame.KEYDOWN\n        # y cambiar color_actual con K_1, K_2 y K_3\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.circle(pantalla, color_actual, (300, 200), radio)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
      solutionCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\ncolor_actual = (16, 185, 129)\nradio = 60\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n        if evento.type == pygame.KEYDOWN:\n            if evento.key == pygame.K_1:\n                color_actual = (16, 185, 129)   # Verde Nominal\n            elif evento.key == pygame.K_2:\n                color_actual = (245, 158, 11)   # Ámbar Precaución\n            elif evento.key == pygame.K_3:\n                color_actual = (239, 68, 68)    # Rojo Falla\n            elif evento.key == pygame.K_SPACE:\n                radio = 90 if radio == 60 else 60\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.circle(pantalla, color_actual, (300, 200), radio)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
    },
  },
  {
    id: 'slide-7-gameloop',
    number: 7,
    blockLabel: 'Bloque 2 · El Reloj a 60 Hz',
    title: 'Anatomía del Game Loop: Un Ciclo de Escaneo a 60 Hz',
    subtitle:
      'Para que un objeto se mueva suavemente no basta con dibujarlo: necesitamos actualizar su posición en cada ciclo del reloj siguiendo estrictamente 3 etapas ordenadas.',
    kind: 'clock-gameloop',
    theoryPoints: [
      {
        heading: '¿Cómo nace la ilusión de movimiento?',
        body: 'El objeto nunca se "desliza" solo. En el cuadro 1 lo dibujamos en x=100; borramos toda la pantalla; en el cuadro 2 lo dibujamos en x=105. Al repetirlo 60 veces por segundo el ojo ve movimiento continuo.',
        hardwareParallel: 'Igual que el cine o el refresco de un osciloscopio a 60 Hz (cada cuadro dura T = 16.67 ms).',
      },
      {
        heading: 'Por qué el orden Input → Update → Render es sagrado',
        body: 'Primero lees qué botones están pulsados, luego calculas las nuevas posiciones y choques (Update), y por último limpias y dibujas la fotografía resultante (Render).',
        hardwareParallel: 'Idéntico al ciclo de escaneo de un PLC industrial: Leer Entradas → Procesar Lógica → Escribir Salidas.',
      },
    ],
    keyTakeaways: [
      'Etapa 1 (Leer Entradas): Captura interrupciones del usuario y estado de botones.',
      'Etapa 2 (Actualizar Lógica): Calcula nuevas posiciones (x += vx), puntajes y colisiones.',
      'Etapa 3 (Renderizar): Limpia el lienzo, dibuja los componentes y ejecuta display.flip().',
    ],
    quiz: {
      id: 'q-slide-7',
      category: 'Ciclo del Game Loop',
      prompt:
        'Si un objeto avanza 4 píxeles por fotograma y cambias `reloj.tick(60)` por `reloj.tick(30)`, ¿qué pasa con la velocidad real en pantalla?',
      options: [
        { id: 'a', text: 'Se mueve al doble de velocidad (480 px/seg)' },
        { id: 'b', text: 'Se mueve a la mitad de velocidad (120 px/seg en vez de 240 px/seg)' },
        { id: 'c', text: 'No cambia, sigue recorriendo 240 px/seg' },
        { id: 'd', text: 'Pygame ajusta automáticamente los píxeles a 8 por ciclo' },
      ],
      correctOptionId: 'b',
      explanation:
        'A 60 Hz recorre 60 × 4 = 240 px por segundo. A 30 Hz el bucle solo da 30 vueltas por segundo, recorriendo 30 × 4 = 120 px/seg.',
    },
  },
  {
    id: 'slide-8-inputs',
    number: 8,
    blockLabel: 'Bloque 2 · pygame.Rect y Sensores de Entrada',
    title: 'Geometría pygame.Rect, Flanco (KEYDOWN) y Muestreo (get_pressed)',
    subtitle:
      'Para mover objetos de forma limpia necesitamos agrupar su posición y tamaño en un `pygame.Rect`, y elegir entre detectar pulsaciones únicas o teclas mantenidas.',
    kind: 'sim-inputs',
    theoryPoints: [
      {
        heading: '¿Por qué usar pygame.Rect(x, y, ancho, alto)?',
        body: 'En lugar de manejar 4 variables sueltas (x, y, w, h), Rect las empaqueta juntas y te regala propiedades automáticas (.left, .right, .top, .bottom) y métodos como .clamp_ip() o .colliderect().',
        hardwareParallel: 'Como pasar de cables sueltos a un conector estandarizado que ya trae pines de límite incluidos.',
      },
      {
        heading: 'Flanco (KEYDOWN) vs Muestreo (get_pressed)',
        body: 'KEYDOWN se activa 1 sola vez al bajar la tecla (ideal para saltar o disparar). get_pressed() consulta en cada fotograma si la tecla sigue abajo (ideal para conducir o caminar).',
        hardwareParallel: 'Detección por flanco de subida (IRQ) frente a lectura continua digitalRead() en cada ciclo de escaneo.',
      },
    ],
    keyTakeaways: [
      'pygame.key.get_pressed() devuelve un mapa booleano de todas las teclas presionadas en ese instante.',
      'sonda.clamp_ip(pantalla.get_rect()) actúa como 4 topes físicos invisibles que impiden salir del tablero.',
    ],
    codeTitle: 'control_sonda.py — Movimiento fluido con Rect y clamping',
    code: `sonda = pygame.Rect(280, 180, 40, 40)
teclas = pygame.key.get_pressed()
velocidad = 9 if teclas[pygame.K_SPACE] else 4

if teclas[pygame.K_RIGHT]:
    sonda.x += velocidad
if teclas[pygame.K_LEFT]:
    sonda.x -= velocidad
if teclas[pygame.K_UP]:
    sonda.y -= velocidad
if teclas[pygame.K_DOWN]:
    sonda.y += velocidad

sonda.clamp_ip(pantalla.get_rect())`,
    annotations: [
      {
        lineNumber: 1,
        title: 'Crear un objeto Rect',
        electronicsAnalogy: 'Definir la huella física (footprint) de un componente',
        explanation: 'Crea un rectángulo en (x=280, y=180) de 40 px de ancho y 40 px de alto.',
        whyHere:
          'Permite modificar `sonda.x` y `sonda.y` directamente y usar la misma variable tanto para dibujar como para detectar choques.',
        ifRemoved: 'Tendrías que llevar 4 variables separadas y sumar el ancho a mano al comprobar bordes.',
      },
      {
        lineNumber: 2,
        title: 'Muestreo instantáneo del teclado',
        electronicsAnalogy: 'Lectura paralela de un puerto de entrada completo',
        explanation: 'Captura una instantánea de todas las teclas que están mantenidas hacia abajo en ese fotograma.',
        whyHere:
          'A diferencia de `KEYDOWN` (que solo avisa una vez al pulsar), permite movimiento continuo mientras el dedo sigue presionando.',
        ifRemoved: 'Tendrías que golpear la flecha 60 veces por segundo para avanzar.',
      },
      {
        lineNumber: 3,
        title: 'Expresión condicional en una línea',
        electronicsAnalogy: 'Multiplexor 2:1 controlado por el pin ESPACIO',
        explanation: 'Asigna 9 a `velocidad` si `K_SPACE` es True; en caso contrario asigna 4.',
        whyHere:
          'Implementa un modo Turbo/Overdrive limpio y legible sin repetir bloques `if/else` de 4 líneas.',
        ifRemoved: 'La sonda siempre viajaría a velocidad fija de 4 px/frame.',
      },
      {
        lineNumber: 9,
        title: 'Subir restando en Y',
        electronicsAnalogy: 'Desplazar el haz hacia la línea superior 0',
        explanation: 'Resta `velocidad` a la coordenada vertical `sonda.y` cuando se presiona la flecha arriba.',
        whyHere:
          'Recuerda que `y = 0` es el techo de la ventana, por eso subir siempre implica restar (`-=`).',
        ifRemoved: 'Si usas `+=` por error, pulsar arriba hará que la sonda baje.',
      },
      {
        lineNumber: 14,
        title: 'Limitador automático de bordes',
        electronicsAnalogy: 'Diodos de recorte (clamping) + finales de carrera',
        explanation: 'Fuerza a que `sonda` quede completamente contenida dentro del rectángulo de `pantalla` (`0..600` y `0..400`).',
        whyHere:
          'Se ejecuta justo después de sumar/restar las coordenadas para corregir cualquier exceso en los 4 bordes con una sola línea.',
        ifRemoved: 'La sonda podría caminar fuera de la ventana y desaparecer para siempre.',
      },
    ],
  },
  {
    id: 'slide-9-challenge-2',
    number: 9,
    blockLabel: 'Bloque 2 · Reto Grupal 2',
    title: 'Desafío 2: Sonda de Pruebas con Turbo y Límites',
    subtitle:
      'Hora de poner en práctica el Game Loop, pygame.Rect y el muestreo continuo. Cada mesa construirá una sonda ágil con botón de sobrecarga.',
    kind: 'challenge',
    keyTakeaways: [
      'Consolidarán el uso de `pygame.Rect`, lectura continua `get_pressed()` y límites automáticos.',
      'Notarán la diferencia entre usar `if / if / if` independientes (permite moverse en diagonal) frente a `if / elif` (bloquea diagonales).',
    ],
    challenge: {
      id: 'reto-2',
      badgeText: 'Reto 2 · Desafío Grupal · +150 XP',
      title: 'Piloto de Sonda con Overdrive',
      durationMinutes: 20,
      xpReward: 150,
      objective:
        'Mover un rectángulo azul (sonda) con las 4 flechas usando get_pressed(). Al mantener presionada la tecla ESPACIO, la velocidad debe pasar de 4 px/frame a 9 px/frame y el color debe cambiar a ámbar indicando modo Overdrive.',
      hardwareAnalogy:
        'Controlador de motor paso a paso en ejes XY con interruptor de doble velocidad (Normal / Turbo) y finales de carrera en los 4 extremos.',
      steps: [
        'Roten el rol de "Piloto de Código" respecto al Reto 1.',
        'Declaren `sonda = pygame.Rect(280, 180, 40, 40)` antes del `while`.',
        'Lean `teclas = pygame.key.get_pressed()` dentro del bucle y definan `vel = 9 if teclas[pygame.K_SPACE] else 4`.',
        'Usen 4 `if` separados (no `elif`) para permitir movimientos diagonales y terminen con `sonda.clamp_ip(pantalla.get_rect())`.',
      ],
      bonusMission:
        'Misión Bonus (+75 XP): Añadan una segunda sonda controlada con W, A, S, D para que dos integrantes de la mesa compitan en el mismo tablero.',
      roles: [
        { role: 'Piloto de Código', responsibility: 'Implementa pygame.Rect y la lectura continua.' },
        { role: 'Ingeniero de Límites', responsibility: 'Verifica los topes de pantalla y la velocidad turbo.' },
        { role: 'Tester de Jugabilidad', responsibility: 'Prueba las diagonales y el modo 2 jugadores.' },
      ],
      starterCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\nsonda = pygame.Rect(280, 180, 40, 40)\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    teclas = pygame.key.get_pressed()\n    # TODO: Velocidad 9 si K_SPACE está presionado, si no 4\n    # TODO: Mover sonda.x y sonda.y con las flechas\n    # TODO: Evitar que salga de pantalla\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, (37, 99, 235), sonda)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
      solutionCode: `import pygame\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\nsonda = pygame.Rect(280, 180, 40, 40)\nejecutando = True\n\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    teclas = pygame.key.get_pressed()\n    turbo = teclas[pygame.K_SPACE]\n    vel = 9 if turbo else 4\n\n    if teclas[pygame.K_RIGHT]: sonda.x += vel\n    if teclas[pygame.K_LEFT]:  sonda.x -= vel\n    if teclas[pygame.K_DOWN]:  sonda.y += vel\n    if teclas[pygame.K_UP]:    sonda.y -= vel\n\n    # Truco profesional: clamp_ip mantiene el Rect dentro de la pantalla\n    sonda.clamp_ip(pantalla.get_rect())\n\n    color = (245, 158, 11) if turbo else (37, 99, 235)\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, color, sonda, border_radius=6)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
    },
  },
  {
    id: 'slide-10-collisions',
    number: 10,
    blockLabel: 'Bloque 3 · Colisiones, Aleatoriedad y Máquina de Estados',
    title: 'Sensores de Barrera (colliderect), random y Máquina de Estados (FSM)',
    subtitle:
      'Para convertir un movimiento libre en un juego con reglas solo faltan dos mecanismos: detectar cuando dos cajas se tocan y organizar el flujo en estados finitos.',
    kind: 'sim-collisions-fsm',
    theoryPoints: [
      {
        heading: 'Cómo funciona colliderect() por debajo',
        body: 'Verifica matemáticamente si los bordes de dos rectángulos (A y B) se superponen en X y en Y a la vez. Si es así devuelve True en menos de una millonésima de segundo.',
        hardwareParallel: 'Funciona como una barrera fotoeléctrica u optoacoplador: señal binaria de contacto.',
      },
      {
        heading: 'Aleatoriedad (random) y Máquinas de Estados (FSM)',
        body: 'random.randint(min, max) genera coordenadas impredecibles para el premio. La variable `estado` ("ESPERA", "JUGANDO", "SOBRECARGA") decide qué lógica se ejecuta en cada etapa.',
        hardwareParallel: 'Una FSM clásica en VHDL/microcontroladores: cada estado habilita distintas salidas y transiciones.',
      },
    ],
    keyTakeaways: [
      'Al detectar un choque con una chispa debemos reubicarla de inmediato para no perder todas las vidas en 3 frames.',
      'Activa "Visibles" en las cajas Rect del simulador para visualizar el área exacta de colisión (hitbox).',
    ],
    codeTitle: 'colisiones_fsm.py — Lógica de sensores y estados explicada',
    code: `if estado == "JUGANDO":
    if jugador.colliderect(capacitor):
        puntaje += 10
        capacitor.x = random.randint(20, 560)
        capacitor.y = random.randint(20, 360)

    for chispa in chispas:
        if jugador.colliderect(chispa):
            vidas -= 1
            chispa.x, chispa.y = 40, 40
            if vidas <= 0:
                estado = "SOBRECARGA"`,
    annotations: [
      {
        lineNumber: 1,
        title: 'Compuerta de estado FSM',
        electronicsAnalogy: 'Selector de modo en una Máquina de Estados Finitos',
        explanation: 'Solo permite recolectar puntos y perder vidas mientras el juego esté activamente en el estado `"JUGANDO"`.',
        whyHere:
          'Evita que las chispas sigan restando vidas en segundo plano cuando ya estás viendo la pantalla de "SOBRECARGA".',
        ifRemoved: 'El juego seguiría procesando choques aun después de haber perdido la partida.',
      },
      {
        lineNumber: 2,
        title: 'Detección de intersección Rect',
        electronicsAnalogy: 'Sensor óptico / barrera infrarroja',
        explanation: 'Devuelve `True` en el instante en que la caja del jugador toca cualquier píxel de la caja del capacitor.',
        whyHere:
          'Es la forma estándar y más rápida en Pygame de detectar recolección de objetos o colisiones.',
        ifRemoved: 'El jugador atravesaría el capacitor sin poder recogerlo ni sumar puntos.',
      },
      {
        lineNumber: 4,
        title: 'Reubicación aleatoria acotada',
        electronicsAnalogy: 'Generador pseudoaleatorio acotado al área útil',
        explanation: 'Elige una nueva posición X entre 20 y 560 px usando el módulo `random`.',
        whyHere:
          'Usamos `560` en lugar de `600` (el ancho total) para dejar margen y asegurar que el capacitor completo quede dentro de la pantalla visible.',
        ifRemoved: 'El capacitor quedaría fijo en el mismo sitio y podrías sumar puntos infinitos sin moverte.',
      },
      {
        lineNumber: 7,
        title: 'Iterar sobre múltiples peligros',
        electronicsAnalogy: 'Escanear una matriz de sensores de falla',
        explanation: 'Recorre cada elemento de la lista `chispas` para probar colisiones contra todos sin duplicar código.',
        whyHere:
          'Gracias a este `for`, el juego funciona igual si hay 1 chispa al inicio o 5 chispas en niveles avanzados.',
        ifRemoved: 'Solo podrías detectar choques con una única chispa fija.',
      },
      {
        lineNumber: 10,
        title: 'Separación tras colisión',
        electronicsAnalogy: 'Rearme del sensor / tiempo muerto (debounce)',
        explanation: 'Mueve la chispa a `(40, 40)` inmediatamente después de restar 1 vida.',
        whyHere:
          'Si no la apartamos al instante, en los siguientes 3 frames (50 ms) seguirían tocándose y el jugador perdería las 3 vidas de golpe.',
        ifRemoved: 'Un solo roce con una chispa acabaría instantáneamente con todas las vidas.',
      },
    ],
  },
  {
    id: 'slide-11-challenge-3',
    number: 11,
    blockLabel: 'Bloque 3 · Reto Grupal 3',
    title: 'Desafío 3: Atrapa el Capacitor, Esquiva el Cortocircuito',
    subtitle:
      'Hora de ensamblar la mecánica central del juego. Cada equipo implementará rebotes automáticos, recolección con random y pérdida de vidas.',
    kind: 'challenge',
    keyTakeaways: [
      'Combinarán listas, random.randint(), colisiones colliderect() y rebotes físicos (`vx *= -1`).',
      'Comprobarán cómo el ajuste de velocidades y tamaños (balanceo) define si un juego es entretenido.',
    ],
    challenge: {
      id: 'reto-3',
      badgeText: 'Reto 3 · Desafío Grupal · +200 XP',
      title: 'Sistema de Recolección y Escudo Dieléctrico',
      durationMinutes: 20,
      xpReward: 200,
      objective:
        'Usando la plantilla inicial, logren que el jugador recoja un capacitor verde (+10 puntos) que reaparece en coordenadas aleatorias y esquive una chispa roja que rebota por la pantalla. Si la chispa toca al jugador, resta 1 vida (de 3) y reubica la chispa.',
      hardwareAnalogy:
        'Un brazo robótico recolector con sensor de proximidad capacitivo y fusible rearmable ante cortocircuitos.',
      steps: [
        'Importen `random` arriba del archivo (`import random`).',
        'En cada fotograma, sumen `vx` y `vy` a la chispa y reboten su signo (`vx *= -1`) cuando `chispa.left <= 0 or chispa.right >= 600` (y lo mismo con `.top`/`.bottom` para `vy`).',
        'Detecten `jugador.colliderect(capacitor)` para sumar +10 a `puntaje` y mover el capacitor con `random.randint()`.',
        'Detecten `jugador.colliderect(chispa)` para restar 1 vida y mover la chispa a `(40, 40)`.',
      ],
      bonusMission:
        'Misión Bonus (+100 XP): Cada 50 puntos acumulados, aumenten la velocidad de la chispa en +1 px/frame o agreguen una segunda chispa.',
      roles: [
        { role: 'Arquitecto FSM', responsibility: 'Controla las variables de vidas, puntaje y estado.' },
        { role: 'Piloto de Código', responsibility: 'Codifica los rebotes y colisiones Rect.' },
        { role: 'Balanceador', responsibility: 'Ajusta tamaños y velocidades para que sea divertido.' },
      ],
      starterCode: `import pygame\nimport random\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nreloj = pygame.time.Clock()\n\njugador = pygame.Rect(280, 180, 36, 36)\ncapacitor = pygame.Rect(120, 120, 24, 24)\nchispa = pygame.Rect(450, 200, 26, 26)\nvx, vy = 4, 3\npuntaje = 0\nvidas = 3\n\nejecutando = True\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    teclas = pygame.key.get_pressed()\n    if teclas[pygame.K_RIGHT]: jugador.x += 5\n    if teclas[pygame.K_LEFT]:  jugador.x -= 5\n    if teclas[pygame.K_DOWN]:  jugador.y += 5\n    if teclas[pygame.K_UP]:    jugador.y -= 5\n    jugador.clamp_ip(pantalla.get_rect())\n\n    # TODO: Mover chispa y rebotar en bordes\n    # TODO: Detectar colliderect con capacitor y chispa\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, (37, 99, 235), jugador)\n    pygame.draw.rect(pantalla, (16, 185, 129), capacitor)\n    pygame.draw.rect(pantalla, (239, 68, 68), chispa)\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
      solutionCode: `import pygame\nimport random\n\npygame.init()\npantalla = pygame.display.set_mode((600, 400))\nfuente = pygame.font.SysFont("consolas", 22, bold=True)\nreloj = pygame.time.Clock()\n\njugador = pygame.Rect(280, 180, 36, 36)\ncapacitor = pygame.Rect(120, 120, 24, 24)\nchispa = pygame.Rect(450, 200, 26, 26)\nvx, vy = 4, 3\npuntaje = 0\nvidas = 3\n\nejecutando = True\nwhile ejecutando:\n    for evento in pygame.event.get():\n        if evento.type == pygame.QUIT:\n            ejecutando = False\n\n    if vidas > 0:\n        teclas = pygame.key.get_pressed()\n        if teclas[pygame.K_RIGHT]: jugador.x += 5\n        if teclas[pygame.K_LEFT]:  jugador.x -= 5\n        if teclas[pygame.K_DOWN]:  jugador.y += 5\n        if teclas[pygame.K_UP]:    jugador.y -= 5\n        jugador.clamp_ip(pantalla.get_rect())\n\n        chispa.x += vx\n        chispa.y += vy\n        if chispa.left <= 0 or chispa.right >= 600: vx *= -1\n        if chispa.top <= 0 or chispa.bottom >= 400: vy *= -1\n\n        if jugador.colliderect(capacitor):\n            puntaje += 10\n            capacitor.x = random.randint(20, 550)\n            capacitor.y = random.randint(20, 350)\n\n        if jugador.colliderect(chispa):\n            vidas -= 1\n            chispa.x, chispa.y = 40, 40\n\n    pantalla.fill((15, 23, 42))\n    pygame.draw.rect(pantalla, (37, 99, 235), jugador, border_radius=6)\n    pygame.draw.rect(pantalla, (16, 185, 129), capacitor, border_radius=4)\n    pygame.draw.rect(pantalla, (239, 68, 68), chispa, border_radius=13)\n    texto = fuente.render(f"Puntos: {puntaje}  Vidas: {vidas}", True, (248, 250, 252))\n    pantalla.blit(texto, (16, 12))\n    pygame.display.flip()\n    reloj.tick(60)\n\npygame.quit()`,
    },
  },
  {
    id: 'slide-12-fullgame',
    number: 12,
    blockLabel: 'Bloque 4 · Diccionarios, Funciones y Juego Completo',
    title: 'Proyecto Completo: "Cazador de Electrones" en 70 Líneas',
    subtitle:
      'Para mantener ordenado un juego real sin llenar el archivo de variables sueltas, combinamos diccionarios ({clave: valor}) y funciones (def). Haz clic en las líneas clave para ver cómo trabajan juntas.',
    kind: 'full-game',
    theoryPoints: [
      {
        heading: 'Diccionarios { "clave": valor }',
        body: 'Agrupan datos relacionados bajo nombres claros: juego["puntaje"] o c["vx"]. Son perfectos para guardar todo el estado de una partida o las propiedades de cada chispa.',
        hardwareParallel: 'Equivale a una hoja de especificaciones (datasheet) donde cada parámetro tiene su etiqueta.',
      },
      {
        heading: 'Función de reinicio def nuevo_juego():',
        body: 'Encapsular el estado inicial en una función permite reiniciar la partida completa con una sola línea (`juego = nuevo_juego()`) al pulsar R.',
        hardwareParallel: 'Exactamente el botón físico RESET que devuelve todos los registros del sistema a sus valores de arranque.',
      },
    ],
    keyTakeaways: [
      'Un juego completo con marcador HUD, dificultad progresiva y reinicio cabe en ~75 líneas legibles.',
      'Prueben la versión interactiva a la derecha (con audio sintetizado 8-bit) antes de personalizar su propio mod.',
    ],
    codeTitle: 'cazador_de_electrones.py — Código completo anotado',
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
    annotations: [
      {
        lineNumber: 8,
        title: 'Cargar tipografía para el marcador',
        electronicsAnalogy: 'Inicializar generador de caracteres en display LCD',
        explanation: 'Busca la fuente monoespaciada "consolas" en tamaño 20 en negrita para poder renderizar texto.',
        whyHere:
          'Se crea una sola vez fuera del bucle porque cargar fuentes del sistema dentro del `while` ralentizaría el juego.',
        ifRemoved: 'No podrías llamar a `fuente.render(...)` para mostrar puntaje y vidas.',
      },
      {
        lineNumber: 11,
        title: 'Función de estado inicial (Reset)',
        electronicsAnalogy: 'Subrutina de Reset del microcontrolador',
        explanation: 'Devuelve un diccionario nuevo con el jugador centrado, 0 puntos, 3 vidas y 1 chispa.',
        whyHere:
          'Nos evita duplicar todas las variables al iniciar el programa (línea 21) y al reiniciar con la tecla R (línea 30).',
        ifRemoved: 'Tendrías que reiniciar manualmente las 6 variables una por una.',
      },
      {
        lineNumber: 46,
        title: 'Dificultad progresiva con módulo (%)',
        electronicsAnalogy: 'Divisor de frecuencia que dispara cada 4 pulsos',
        explanation: 'El operador `%` calcula el residuo de la división. Cuando `puntaje % 40 == 0`, significa que es múltiplo de 40 (40, 80, 120...).',
        whyHere:
          'Añade automáticamente una nueva chispa a la lista cada 4 capacitores atrapados, hasta un tope de 5 para mantenerlo jugable.',
        ifRemoved: 'La dificultad permanecería siempre igual con una sola chispa.',
      },
      {
        lineNumber: 57,
        title: 'Límite superior bajo la barra HUD',
        electronicsAnalogy: 'Reservar las primeras 40 líneas de pantalla para telemetría',
        explanation: 'Rebota las chispas al tocar `r.top <= 40` en lugar de `0`.',
        whyHere:
          'Como dibujamos la barra superior de puntaje de Y=0 a Y=40, así evitamos que las chispas tapen los números de PTS y VIDAS.',
        ifRemoved: 'Las chispas rebotarían encima del marcador de puntaje.',
      },
      {
        lineNumber: 72,
        title: 'Pegar texto sobre la pantalla (blit)',
        electronicsAnalogy: 'Estampar caracteres en el framebuffer',
        explanation: '`fuente.render()` fabrica una pequeña imagen con el texto y `pantalla.blit()` la pega en `(16, 10)`.',
        whyHere:
          'En Pygame el texto primero se convierte a imagen superficial y luego se copia sobre el lienzo antes del `flip()`.',
        ifRemoved: 'El texto existiría en memoria pero nunca aparecería sobre la ventana.',
      },
    ],
  },
  {
    id: 'slide-13-quiz-workshop',
    number: 13,
    blockLabel: 'Bloque 4 · Autoevaluación Práctica',
    title: 'Banco de Práctica: Quizes de Código y Depuración en Vivo',
    subtitle:
      'Verifica paso a paso que dominas las variables, el orden del Game Loop, el eje Y invertido, las interrupciones, las colisiones y el mapeo de sensores. Resuelve los retos directamente aquí.',
    kind: 'quiz-workshop',
    keyTakeaways: [
      'Leer código existente y predecir qué hará es la habilidad más rápida para aprender a programar.',
      'Completa las 6 preguntas de diagnóstico y las 3 actividades prácticas de escritura.',
    ],
  },
  {
    id: 'slide-14-bridge',
    number: 14,
    blockLabel: 'Bloque 4 · Torneo Amistoso y Hardware Real',
    title: 'Torneo de Mesas y el Puente hacia Arduino, ESP32 y Raspberry Pi',
    subtitle:
      'Lo que aprendieron hoy no termina en el teclado. Pueden conectar potenciómetros, ultrasonidos o pulsadores reales a este mismo juego usando pyserial.',
    kind: 'hardware-bridge',
    theoryPoints: [
      {
        heading: 'Normalización matemática de un ADC a píxeles',
        body: 'Dividir la lectura bruta (0..1023) entre su máximo (1023) la convierte en un porcentaje entre 0.0 y 1.0. Multiplicarla por el ancho útil (560 px) la traduce directo a coordenadas.',
        hardwareParallel: 'Es exactamente la función map() de Arduino expresada en una fórmula universal.',
      },
    ],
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
        # Mapea 0..1023 del ADC a 0..560 píxeles
        jugador.x = int((int(lectura) / 1023) * 560)`,
    annotations: [
      {
        lineNumber: 3,
        title: 'Apertura no bloqueante del puerto serie',
        electronicsAnalogy: 'Configurar UART a 9600 baudios con timeout corto',
        explanation: 'Abre el puerto COM3 a 9600 baudios esperando como máximo 10 milisegundos si no hay datos.',
        whyHere:
          'El parámetro `timeout=0.01` es vital dentro de un juego a 60 Hz (16.67 ms por cuadro) para no congelar el Game Loop esperando bytes.',
        ifRemoved: 'Sin timeout, el juego se trabaría por completo cada vez que el Arduino tarde en enviar.',
      },
      {
        lineNumber: 6,
        title: 'Comprobar buffer antes de leer',
        electronicsAnalogy: 'Consultar bandera RXNE (Receive Buffer Not Empty)',
        explanation: 'Verifica si llegaron bytes desde el microcontrolador antes de intentar leer.',
        whyHere:
          'Evita perder tiempo leyendo cadenas vacías en los cuadros donde no hubo transmisión nueva.',
        ifRemoved: 'Llamarías a `readline()` en todos los cuadros aunque no hubiera datos disponibles.',
      },
      {
        lineNumber: 7,
        title: 'Decodificar y limpiar saltos de línea',
        electronicsAnalogy: 'Convertir trama ASCII UART en texto limpio',
        explanation: 'Convierte los bytes recibidos a texto (`.decode()`) y quita espacios y saltos de línea `\\r\\n` (`.strip()`).',
        whyHere:
          '`Serial.println()` en Arduino envía caracteres invisibles al final; `.strip()` deja solo los dígitos puros.',
        ifRemoved: 'La comprobación `.isdigit()` daría False por culpa del salto de línea oculto.',
      },
      {
        lineNumber: 10,
        title: 'Escalar 10 bits a píxeles',
        electronicsAnalogy: 'Regla de tres lineal (map ADC → Pantalla)',
        explanation: 'Convierte el texto a entero (`int`), normaliza dividiendo por 1023 y multiplica por el ancho libre (560 px).',
        whyHere:
          'Usamos `560` en lugar de `600` si el jugador mide 40 px de ancho, garantizando que nunca se salga por la derecha.',
        ifRemoved: 'Conectar directamente `jugador.x = int(lectura)` haría que el bloque desaparezca cuando el ADC pase de 600.',
      },
    ],
  },
];
