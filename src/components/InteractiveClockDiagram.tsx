import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';

interface StageInfo {
  id: number;
  title: string;
  hardwareEquivalent: string;
  pygameSnippet: string;
  description: string;
}

const STAGES: StageInfo[] = [
  {
    id: 0,
    title: '1. Leer Entradas',
    hardwareEquivalent: 'Escaneo de pines digitales / IRQ',
    pygameSnippet: 'for evento in pygame.event.get():\n    teclas = pygame.key.get_pressed()',
    description:
      'Captura si el jugador cerró la ventana, pulsó una tecla o mantuvo presionada una dirección.',
  },
  {
    id: 1,
    title: '2. Actualizar Lógica',
    hardwareEquivalent: 'ALU y registros de estado',
    pygameSnippet: 'jugador.x += velocidad\nif jugador.colliderect(premio): puntos += 10',
    description:
      'Calcula nuevas coordenadas, aplica gravedad o límites y verifica colisiones entre rectángulos.',
  },
  {
    id: 2,
    title: '3. Dibujar Pantalla',
    hardwareEquivalent: 'Volcado del Framebuffer / Latch',
    pygameSnippet: 'pantalla.fill((15, 23, 42))\npantalla.blit(...)\npygame.display.flip()',
    description:
      'Borra el cuadro previo, dibuja los componentes actualizados y publica el fotograma completo.',
  },
];

export const InteractiveClockDiagram: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [fps, setFps] = useState<number>(4); // Visual simulation speed (cycles/sec for clarity)
  const [targetClockHz, setTargetClockHz] = useState<number>(60);
  const [cycleCount, setCycleCount] = useState(1);

  useEffect(() => {
    if (!isRunning) return;
    const intervalMs = Math.round(1000 / (fps * 3));
    const timer = window.setInterval(() => {
      setActiveStage((prev) => {
        const next = (prev + 1) % 3;
        if (next === 0) {
          setCycleCount((c) => c + 1);
        }
        return next;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isRunning, fps]);

  const handleStep = () => {
    setIsRunning(false);
    setActiveStage((prev) => {
      const next = (prev + 1) % 3;
      if (next === 0) setCycleCount((c) => c + 1);
      return next;
    });
  };

  const handleReset = () => {
    setIsRunning(false);
    setActiveStage(0);
    setCycleCount(1);
  };

  const periodMs = (1000 / targetClockHz).toFixed(2);
  const currentInfo = STAGES[activeStage];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Simulador del Oscilador de Juego (reloj.tick)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Frecuencia objetivo: <span className="font-mono tabular-nums">{targetClockHz} Hz</span> · Período T ={' '}
            <span className="font-mono tabular-nums">{periodMs} ms</span> · Ciclo #{cycleCount}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {[15, 30, 60].map((hz) => (
              <button
                key={hz}
                type="button"
                onClick={() => {
                  setTargetClockHz(hz);
                  setFps(hz === 15 ? 1.5 : hz === 30 ? 3 : 5);
                }}
                className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  targetClockHz === hz
                    ? 'bg-white text-blue-700 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {hz} Hz
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
          >
            {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isRunning ? 'Pausar' : 'Reanudar'}</span>
          </button>

          <button
            type="button"
            onClick={handleStep}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            <SkipForward className="h-3.5 w-3.5" />
            <span>Paso</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reiniciar ciclo"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Signal Flow Diagram */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4 items-stretch">
        {/* Clock Oscillator Node */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Generador de Reloj
          </div>
          <div className="my-3">
            <svg viewBox="0 0 180 54" className="w-full h-12 overflow-visible" aria-hidden="true">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-blue-600 dark:text-blue-400"
                points="0,42 20,42 20,12 50,12 50,42 80,42 80,12 110,12 110,42 140,42 140,12 170,12 170,42"
              />
            </svg>
          </div>
          <div className="font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums">
            reloj.tick({targetClockHz})
          </div>
        </div>

        {/* 3 Game Loop Stages */}
        {STAGES.map((stage) => {
          const isActive = activeStage === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => {
                setIsRunning(false);
                setActiveStage(stage.id);
              }}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                isActive
                  ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20 dark:border-blue-500 dark:bg-blue-950/50 dark:ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-sm font-semibold ${
                    isActive
                      ? 'text-blue-800 dark:text-blue-300'
                      : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {stage.title}
                </span>
                <span
                  className={`font-mono text-[11px] font-medium ${
                    isActive
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {isActive ? 'ACTIVO' : 'ESPERA'}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {stage.hardwareEquivalent}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Inspector */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {currentInfo.title} · {currentInfo.hardwareEquivalent}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
          {currentInfo.description}
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          {currentInfo.pygameSnippet}
        </pre>
      </div>
    </div>
  );
};
