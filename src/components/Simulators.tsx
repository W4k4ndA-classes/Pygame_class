import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Eye,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { CodeBlock } from './CodeBlock';

// Helper for crisp 8-bit synthesized Web Audio sound effects (simulating pygame.mixer)
function playTone(freq: number, durationSec: number, type: OscillatorType = 'square', muted = false) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationSec);
  } catch {
    // Ignore audio context restrictions before user gesture
  }
}

/* ============================================================================
 * SIMULADOR 1: Osciloscopio XY y Control PWM de Color RGB
 * ============================================================================ */
export const SimulatorRGBAndCoords: React.FC = () => {
  const [red, setRed] = useState(29);
  const [green, setGreen] = useState(78);
  const [blue, setBlue] = useState(216);
  const [posX, setPosX] = useState(300);
  const [posY, setPosY] = useState(200);
  const [radius, setRadius] = useState(42);
  const [showGrid, setShowGrid] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background slate-900
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 600, 400);

    // Optional XY Oscilloscope coordinate grid
    if (showGrid) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= 600; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 400);
        ctx.stroke();
      }
      for (let y = 0; y <= 400; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(600, y);
        ctx.stroke();
      }

      // Crosshair at target (posX, posY)
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(posX, 0);
      ctx.lineTo(posX, 400);
      ctx.moveTo(0, posY);
      ctx.lineTo(600, posY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Origin marker (0, 0)
      ctx.fillStyle = '#94A3B8';
      ctx.font = '12px JetBrains Mono, monospace';
      ctx.fillText('(0, 0)', 8, 18);
      ctx.fillText(`X=${posX}  Y=${posY}`, Math.min(posX + 10, 470), Math.max(posY - 12, 24));
    }

    // Main pygame.draw.circle equivalent
    ctx.fillStyle = `rgb(${red}, ${green}, ${blue})`;
    ctx.beginPath();
    ctx.arc(posX, posY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle crisp outline so black (0,0,0) remains visible
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [red, green, blue, posX, posY, radius, showGrid]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = 600 / rect.width;
    const scaleY = 400 / rect.height;
    setPosX(Math.round(Math.max(0, Math.min(600, (e.clientX - rect.left) * scaleX))));
    setPosY(Math.round(Math.max(0, Math.min(400, (e.clientY - rect.top) * scaleY))));
  };

  const liveCode = `color_led = (${red}, ${green}, ${blue})
posicion = (${posX}, ${posY})
radio = ${radius}

pantalla.fill((15, 23, 42))
pygame.draw.circle(pantalla, color_led, posicion, radio)
pygame.display.flip()`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            Lienzo Pygame <span className="font-mono tabular-nums">600×400 px</span> · Haz clic en el lienzo para mover la coordenada
          </div>
          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
          >
            {showGrid ? 'Ocultar rejilla XY' : 'Mostrar rejilla XY'}
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          onClick={handleCanvasClick}
          className="w-full cursor-crosshair rounded-lg border border-slate-800 bg-slate-900"
        />

        <div className="mt-4">
          <CodeBlock title="salida_en_vivo.py" code={liveCode} maxHeightClass="max-h-48" />
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Canales PWM del LED RGB (0–255)
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Cada canal equivale a un ciclo de trabajo de 8 bits.
            </p>
          </div>

          <div className="space-y-3.5">
            <label className="block">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className="text-red-700 dark:text-red-400">Canal Rojo (R)</span>
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{red} / 255</span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={red}
                onChange={(e) => setRed(Number(e.target.value))}
                className="w-full accent-red-600"
              />
            </label>

            <label className="block">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className="text-emerald-700 dark:text-emerald-400">Canal Verde (G)</span>
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{green} / 255</span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={green}
                onChange={(e) => setGreen(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </label>

            <label className="block">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className="text-blue-700 dark:text-blue-400">Canal Azul (B)</span>
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{blue} / 255</span>
              </div>
              <input
                type="range"
                min={0}
                max={255}
                value={blue}
                onChange={(e) => setBlue(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </label>
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800 space-y-3.5">
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Coordenadas de Pantalla y Geometría
            </h4>

            <label className="block">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className="text-slate-700 dark:text-slate-300">Eje X (Horizontal)</span>
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{posX} px</span>
              </div>
              <input
                type="range"
                min={0}
                max={600}
                value={posX}
                onChange={(e) => setPosX(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </label>

            <label className="block">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className="text-slate-700 dark:text-slate-300">Eje Y (Vertical invertido)</span>
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{posY} px</span>
              </div>
              <input
                type="range"
                min={0}
                max={400}
                value={posY}
                onChange={(e) => setPosY(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </label>

            <label className="block">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <span className="text-slate-700 dark:text-slate-300">Radio del componente</span>
                <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">{radius} px</span>
              </div>
              <input
                type="range"
                min={10}
                max={120}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </label>
          </div>
        </div>

        {/* Preset color buttons */}
        <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            Mezclas rápidas de laboratorio:
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Verde Nominal', r: 16, g: 185, b: 129 },
              { label: 'Ámbar Alerta', r: 245, g: 158, b: 11 },
              { label: 'Cian Osciloscopio', r: 0, g: 255, b: 255 },
              { label: 'Rojo Falla', r: 239, g: 68, b: 68 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setRed(preset.r);
                  setGreen(preset.g);
                  setBlue(preset.b);
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SIMULADOR 2: Entradas (KEYDOWN vs get_pressed) y Límites Clamping
 * ============================================================================ */
export const SimulatorInputModes: React.FC = () => {
  const [mode, setMode] = useState<'continuous' | 'edge'>('continuous');
  const [clampEnabled, setClampEnabled] = useState(true);
  const [turbo, setTurbo] = useState(false);
  const [probe, setProbe] = useState({ x: 280, y: 180 });
  const [eventLog, setEventLog] = useState<string>('Esperando señal de entrada...');
  const keysPressedRef = useRef<Set<string>>(new Set());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const moveProbe = useCallback(
    (dx: number, dy: number, isTurbo: boolean) => {
      const speed = isTurbo ? 9 : 4.5;
      setProbe((prev) => {
        let nx = prev.x + dx * speed;
        let ny = prev.y + dy * speed;
        if (clampEnabled) {
          nx = Math.max(0, Math.min(600 - 40, nx));
          ny = Math.max(0, Math.min(400 - 40, ny));
        }
        return { x: nx, y: ny };
      });
    },
    [clampEnabled]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        // Only intercept if user isn't typing in an input/select
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
        e.preventDefault();
      }
      if (e.key === ' ') setTurbo(true);
      if (mode === 'edge' && !e.repeat) {
        let dx = 0;
        let dy = 0;
        if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') dx = 3;
        if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') dx = -3;
        if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') dy = 3;
        if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') dy = -3;
        if (dx !== 0 || dy !== 0) {
          moveProbe(dx, dy, turbo);
          setEventLog(`Flanco KEYDOWN detectado: ${e.key}`);
        }
      }
      keysPressedRef.current.add(e.key.toLowerCase());
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') setTurbo(false);
      keysPressedRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [mode, moveProbe, turbo]);

  useEffect(() => {
    if (mode !== 'continuous') return;
    let rafId = 0;
    const loop = () => {
      const keys = keysPressedRef.current;
      let dx = 0;
      let dy = 0;
      if (keys.has('arrowright') || keys.has('d')) dx += 1;
      if (keys.has('arrowleft') || keys.has('a')) dx -= 1;
      if (keys.has('arrowdown') || keys.has('s')) dy += 1;
      if (keys.has('arrowup') || keys.has('w')) dy -= 1;
      if (dx !== 0 || dy !== 0) {
        const isTurbo = keys.has(' ') || turbo;
        moveProbe(dx, dy, isTurbo);
        setEventLog(
          `get_pressed() activo → dx=${dx}, dy=${dy} (${isTurbo ? 'OVERDRIVE 9px' : 'NORMAL 4.5px'})`
        );
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [mode, moveProbe, turbo]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 600, 400);

    // PCB trace background decoration
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
    ctx.lineWidth = 1;
    for (let x = 40; x < 600; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 400);
      ctx.stroke();
    }

    // Clamping rail warning highlight
    if (clampEnabled) {
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 3;
      ctx.strokeRect(2, 2, 596, 396);
    }

    // Draw probe
    ctx.fillStyle = turbo ? '#F59E0B' : '#2563EB';
    ctx.beginPath();
    ctx.roundRect(probe.x, probe.y, 40, 40, 6);
    ctx.fill();

    // Probe inner LED
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.arc(probe.x + 20, probe.y + 20, 5, 0, Math.PI * 2);
    ctx.fill();

    // Telemetry HUD
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillText(
      `sonda.x=${Math.round(probe.x)}  sonda.y=${Math.round(probe.y)}  modo=${
        mode === 'continuous' ? 'get_pressed()' : 'KEYDOWN'
      }`,
      14,
      24
    );
  }, [probe, turbo, clampEnabled, mode]);

  const holdVirtualKey = (key: string, down: boolean) => {
    if (down) {
      if (mode === 'edge') {
        let dx = 0;
        let dy = 0;
        if (key === 'd') dx = 3;
        if (key === 'a') dx = -3;
        if (key === 's') dy = 3;
        if (key === 'w') dy = -3;
        moveProbe(dx, dy, turbo);
        setEventLog(`Flanco KEYDOWN virtual: ${key.toUpperCase()}`);
      }
      keysPressedRef.current.add(key);
    } else {
      keysPressedRef.current.delete(key);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-600 dark:text-slate-400">
            Usa las flechas / WASD del teclado o los pulsadores táctiles
          </span>
          <span className="font-mono text-slate-700 dark:text-slate-300">{eventLog}</span>
        </div>
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className="w-full rounded-lg border border-slate-800 bg-slate-900"
        />
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Selector de Modo de Lectura
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setMode('continuous')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  mode === 'continuous'
                    ? 'bg-white text-blue-700 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Muestreo (get_pressed)
              </button>
              <button
                type="button"
                onClick={() => setMode('edge')}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  mode === 'edge'
                    ? 'bg-white text-blue-700 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Flanco (KEYDOWN)
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              {mode === 'continuous'
                ? 'Mantener presionada la tecla mueve la sonda de forma continua a 60 Hz.'
                : 'Solo avanza un paso por cada pulsación nueva. Prueba mantener presionada la flecha: no avanzará hasta soltar y volver a pulsar.'}
            </p>
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Limitadores de borde (clamp_ip)
              </span>
              <button
                type="button"
                onClick={() => setClampEnabled((c) => !c)}
                className={`rounded-md px-3 py-1 text-xs font-semibold ${
                  clampEnabled
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {clampEnabled ? 'ACTIVO' : 'DESACTIVADO'}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Turbo Overdrive (Barra Espaciadora)
              </span>
              <button
                type="button"
                onClick={() => setTurbo((t) => !t)}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1 text-xs font-semibold ${
                  turbo
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                <span>{turbo ? '9 px/frame' : '4.5 px/frame'}</span>
              </button>
            </div>
          </div>

          {/* Virtual Tactile D-Pad for touchscreens or mouse demos */}
          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Pulsadores físicos virtuales
              </span>
              <button
                type="button"
                onClick={() => setProbe({ x: 280, y: 180 })}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Centrar sonda</span>
              </button>
            </div>
            <div className="mx-auto grid w-40 grid-cols-3 gap-1.5">
              <div />
              <button
                type="button"
                aria-label="Mover arriba"
                onPointerDown={() => holdVirtualKey('w', true)}
                onPointerUp={() => holdVirtualKey('w', false)}
                onPointerLeave={() => holdVirtualKey('w', false)}
                className="flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 active:bg-blue-600 active:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <div />
              <button
                type="button"
                aria-label="Mover izquierda"
                onPointerDown={() => holdVirtualKey('a', true)}
                onPointerUp={() => holdVirtualKey('a', false)}
                onPointerLeave={() => holdVirtualKey('a', false)}
                className="flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 active:bg-blue-600 active:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Mover abajo"
                onPointerDown={() => holdVirtualKey('s', true)}
                onPointerUp={() => holdVirtualKey('s', false)}
                onPointerLeave={() => holdVirtualKey('s', false)}
                className="flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 active:bg-blue-600 active:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Mover derecha"
                onPointerDown={() => holdVirtualKey('d', true)}
                onPointerUp={() => holdVirtualKey('d', false)}
                onPointerLeave={() => holdVirtualKey('d', false)}
                className="flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 active:bg-blue-600 active:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SIMULADOR 3: Colisiones Rect (colliderect) y Máquina de Estados (FSM)
 * ============================================================================ */
export const SimulatorCollisionFSM: React.FC = () => {
  const [fsmState, setFsmState] = useState<'ESPERA' | 'JUGANDO' | 'SOBRECARGA'>('JUGANDO');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [sparkSpeed, setSparkSpeed] = useState(3.5);
  const [showHitboxes, setShowHitboxes] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const gameRef = useRef({
    player: { x: 280, y: 180, w: 36, h: 36 },
    capacitor: { x: 120, y: 120, w: 24, h: 24 },
    spark: { x: 460, y: 90, w: 26, h: 26, vx: 3.5, vy: 2.8 },
    score: 0,
    lives: 3,
    state: 'JUGANDO' as 'ESPERA' | 'JUGANDO' | 'SOBRECARGA',
    lastCollisionLabel: 'Ninguna',
  });

  const resetSim = () => {
    gameRef.current = {
      player: { x: 280, y: 180, w: 36, h: 36 },
      capacitor: { x: 120, y: 120, w: 24, h: 24 },
      spark: { x: 460, y: 90, w: 26, h: 26, vx: sparkSpeed, vy: sparkSpeed * 0.8 },
      score: 0,
      lives: 3,
      state: 'JUGANDO',
      lastCollisionLabel: 'Reinicio del sistema',
    };
    setScore(0);
    setLives(3);
    setFsmState('JUGANDO');
  };

  useEffect(() => {
    const s = gameRef.current.spark;
    s.vx = Math.sign(s.vx || 1) * sparkSpeed;
    s.vy = Math.sign(s.vy || 1) * (sparkSpeed * 0.8);
  }, [sparkSpeed]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      keysRef.current.add(e.key.toLowerCase());
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const rectsOverlap = (
      a: { x: number; y: number; w: number; h: number },
      b: { x: number; y: number; w: number; h: number }
    ) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

    const tick = () => {
      const g = gameRef.current;
      const keys = keysRef.current;

      if (g.state === 'JUGANDO') {
        if (keys.has('arrowright') || keys.has('d')) g.player.x += 5;
        if (keys.has('arrowleft') || keys.has('a')) g.player.x -= 5;
        if (keys.has('arrowdown') || keys.has('s')) g.player.y += 5;
        if (keys.has('arrowup') || keys.has('w')) g.player.y -= 5;

        g.player.x = Math.max(0, Math.min(600 - g.player.w, g.player.x));
        g.player.y = Math.max(0, Math.min(400 - g.player.h, g.player.y));

        g.spark.x += g.spark.vx;
        g.spark.y += g.spark.vy;
        if (g.spark.x <= 0 || g.spark.x + g.spark.w >= 600) g.spark.vx *= -1;
        if (g.spark.y <= 0 || g.spark.y + g.spark.h >= 400) g.spark.vy *= -1;

        if (rectsOverlap(g.player, g.capacitor)) {
          g.score += 10;
          g.capacitor.x = 30 + Math.random() * 520;
          g.capacitor.y = 30 + Math.random() * 320;
          g.lastCollisionLabel = 'colliderect(capacitor) == True (+10 pts)';
          setScore(g.score);
        }

        if (rectsOverlap(g.player, g.spark)) {
          g.lives -= 1;
          g.spark.x = 40;
          g.spark.y = 40;
          g.lastCollisionLabel = 'colliderect(chispa) == True (-1 vida)';
          setLives(g.lives);
          if (g.lives <= 0) {
            g.state = 'SOBRECARGA';
            setFsmState('SOBRECARGA');
          }
        }
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(0, 0, 600, 400);

          // Draw player
          ctx.fillStyle = '#2563EB';
          ctx.beginPath();
          ctx.roundRect(g.player.x, g.player.y, g.player.w, g.player.h, 6);
          ctx.fill();

          // Draw capacitor
          ctx.fillStyle = '#10B981';
          ctx.beginPath();
          ctx.roundRect(g.capacitor.x, g.capacitor.y, g.capacitor.w, g.capacitor.h, 4);
          ctx.fill();

          // Draw spark
          ctx.fillStyle = '#EF4444';
          ctx.beginPath();
          ctx.arc(
            g.spark.x + g.spark.w / 2,
            g.spark.y + g.spark.h / 2,
            g.spark.w / 2,
            0,
            Math.PI * 2
          );
          ctx.fill();

          // Debug Rect Bounding Boxes
          if (showHitboxes) {
            ctx.strokeStyle = '#FACC15';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 3]);
            ctx.strokeRect(g.player.x, g.player.y, g.player.w, g.player.h);
            ctx.strokeRect(g.capacitor.x, g.capacitor.y, g.capacitor.w, g.capacitor.h);
            ctx.strokeRect(g.spark.x, g.spark.y, g.spark.w, g.spark.h);
            ctx.setLineDash([]);
          }

          if (g.state === 'SOBRECARGA') {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
            ctx.fillRect(0, 0, 600, 400);
            ctx.fillStyle = '#F59E0B';
            ctx.font = 'bold 24px Outfit, sans-serif';
            ctx.fillText('ESTADO: SOBRECARGA (0 VIDAS)', 115, 190);
            ctx.fillStyle = '#E2E8F0';
            ctx.font = '14px Plus Jakarta Sans, sans-serif';
            ctx.fillText('Pulsa "Reiniciar Simulación" para volver al estado JUGANDO', 105, 224);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [showHitboxes]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
            Puntaje: <strong>{score}</strong> · Vidas: <strong>{lives}</strong> · Estado FSM:{' '}
            <strong
              className={
                fsmState === 'JUGANDO'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-red-600 dark:text-red-400'
              }
            >
              {fsmState}
            </strong>
          </div>
          <button
            type="button"
            onClick={resetSim}
            className="inline-flex items-center gap-1 rounded-md bg-blue-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>

        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className="w-full rounded-lg border border-slate-800 bg-slate-900"
        />
      </div>

      <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-5">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Inspector de Colisiones y Estados
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Mueve el bloque azul con las flechas o WASD para recoger el capacitor verde y esquivar la chispa roja.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Último evento de sensor óptico
            </div>
            <div className="mt-1 font-mono text-xs text-slate-900 dark:text-slate-100">
              {gameRef.current.lastCollisionLabel}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Mostrar cajas pygame.Rect (Hitboxes)
            </span>
            <button
              type="button"
              onClick={() => setShowHitboxes((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold ${
                showHitboxes
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{showHitboxes ? 'Visibles' : 'Ocultas'}</span>
            </button>
          </div>

          <label className="block">
            <div className="mb-1 flex justify-between text-xs font-medium">
              <span className="text-slate-700 dark:text-slate-300">Velocidad de chispa</span>
              <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                {sparkSpeed.toFixed(1)} px/frame
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              step={0.5}
              value={sparkSpeed}
              onChange={(e) => setSparkSpeed(Number(e.target.value))}
              className="w-full accent-red-600"
            />
          </label>

          {/* FSM Diagram */}
          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="mb-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              Máquina de Estados Finitos (FSM)
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {(['ESPERA', 'JUGANDO', 'SOBRECARGA'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    if (st === 'JUGANDO' && gameRef.current.lives <= 0) {
                      resetSim();
                    } else {
                      gameRef.current.state = st;
                      setFsmState(st);
                    }
                  }}
                  className={`rounded-lg border px-2 py-2 font-mono text-[11px] font-semibold transition-colors ${
                    fsmState === st
                      ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * SIMULADOR 4: Juego Completo "Cazador de Electrones" (con Audio Sintetizado)
 * ============================================================================ */
export const SimulatorFullGame: React.FC = () => {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [sparkCount, setSparkCount] = useState(1);
  const [gameState, setGameState] = useState<'INICIO' | 'JUGANDO' | 'SOBRECARGA'>('INICIO');
  const [muted, setMuted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const stateRef = useRef({
    player: { x: 300, y: 190, w: 34, h: 34 },
    capacitor: { x: 140, y: 140, w: 22, h: 22 },
    sparks: [{ x: 80, y: 80, w: 24, h: 24, vx: 4, vy: 3 }],
    score: 0,
    lives: 3,
    mode: 'INICIO' as 'INICIO' | 'JUGANDO' | 'SOBRECARGA',
  });

  const startOrRestart = useCallback(() => {
    stateRef.current = {
      player: { x: 300, y: 190, w: 34, h: 34 },
      capacitor: { x: 140, y: 140, w: 22, h: 22 },
      sparks: [{ x: 80, y: 80, w: 24, h: 24, vx: 4, vy: 3 }],
      score: 0,
      lives: 3,
      mode: 'JUGANDO',
    };
    setScore(0);
    setLives(3);
    setSparkCount(1);
    setGameState('JUGANDO');
    playTone(523.25, 0.12, 'square', muted);
  }, [muted]);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key.toLowerCase() === 'r' && stateRef.current.mode === 'SOBRECARGA') {
        startOrRestart();
      }
      keysRef.current.add(e.key.toLowerCase());
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [startOrRestart]);

  useEffect(() => {
    let rafId = 0;
    const overlap = (
      a: { x: number; y: number; w: number; h: number },
      b: { x: number; y: number; w: number; h: number }
    ) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

    const frame = () => {
      const g = stateRef.current;
      const keys = keysRef.current;

      if (g.mode === 'JUGANDO') {
        const vel = keys.has(' ') ? 8 : 5;
        if (keys.has('arrowright') || keys.has('d')) g.player.x += vel;
        if (keys.has('arrowleft') || keys.has('a')) g.player.x -= vel;
        if (keys.has('arrowdown') || keys.has('s')) g.player.y += vel;
        if (keys.has('arrowup') || keys.has('w')) g.player.y -= vel;
        g.player.x = Math.max(0, Math.min(640 - g.player.w, g.player.x));
        g.player.y = Math.max(40, Math.min(420 - g.player.h, g.player.y));

        if (overlap(g.player, g.capacitor)) {
          g.score += 10;
          setScore(g.score);
          setHighScore((hs) => Math.max(hs, g.score));
          playTone(880, 0.08, 'square', muted);
          g.capacitor.x = 24 + Math.random() * (640 - 72);
          g.capacitor.y = 52 + Math.random() * (420 - 96);
          if (g.score % 40 === 0 && g.sparks.length < 5) {
            g.sparks.push({
              x: 30 + Math.random() * 560,
              y: 50,
              w: 24,
              h: 24,
              vx: Math.random() > 0.5 ? 4 : -4,
              vy: Math.random() > 0.5 ? 3 : -3,
            });
            setSparkCount(g.sparks.length);
          }
        }

        for (const s of g.sparks) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x <= 0 || s.x + s.w >= 640) s.vx *= -1;
          if (s.y <= 40 || s.y + s.h >= 420) s.vy *= -1;

          if (overlap(g.player, s)) {
            g.lives -= 1;
            setLives(g.lives);
            playTone(160, 0.18, 'sawtooth', muted);
            s.x = 30;
            s.y = 52;
            if (g.lives <= 0) {
              g.mode = 'SOBRECARGA';
              setGameState('SOBRECARGA');
            }
          }
        }
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(0, 0, 640, 420);

          // HUD bar
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(0, 0, 640, 40);
          ctx.fillStyle = '#F8FAFC';
          ctx.font = 'bold 14px JetBrains Mono, monospace';
          ctx.fillText(
            `PTS: ${g.score}   VIDAS: ${g.lives}   CHISPAS: ${g.sparks.length}`,
            16,
            25
          );

          // Player
          ctx.fillStyle = keys.has(' ') ? '#F59E0B' : '#2563EB';
          ctx.beginPath();
          ctx.roundRect(g.player.x, g.player.y, g.player.w, g.player.h, 6);
          ctx.fill();

          // Capacitor
          ctx.fillStyle = '#10B981';
          ctx.beginPath();
          ctx.roundRect(g.capacitor.x, g.capacitor.y, g.capacitor.w, g.capacitor.h, 4);
          ctx.fill();

          // Sparks
          for (const s of g.sparks) {
            ctx.fillStyle = '#EF4444';
            ctx.beginPath();
            ctx.roundRect(s.x, s.y, s.w, s.h, 12);
            ctx.fill();
          }

          if (g.mode === 'INICIO') {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.fillRect(0, 40, 640, 380);
            ctx.fillStyle = '#F8FAFC';
            ctx.font = 'bold 26px Outfit, sans-serif';
            ctx.fillText('CAZADOR DE ELECTRONES', 165, 195);
            ctx.fillStyle = '#94A3B8';
            ctx.font = '14px Plus Jakarta Sans, sans-serif';
            ctx.fillText('Pulsa "Iniciar Partida" y muévete con Flechas / WASD + Espacio (Turbo)', 92, 230);
          } else if (g.mode === 'SOBRECARGA') {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
            ctx.fillRect(0, 40, 640, 380);
            ctx.fillStyle = '#F59E0B';
            ctx.font = 'bold 24px Outfit, sans-serif';
            ctx.fillText('SOBRECARGA · FIN DE PARTIDA', 140, 195);
            ctx.fillStyle = '#F8FAFC';
            ctx.font = '14px Plus Jakarta Sans, sans-serif';
            ctx.fillText(`Puntaje final: ${g.score} pts · Pulsa R o "Jugar de nuevo"`, 160, 230);
          }
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [muted]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
          Récord de clase: <strong>{highScore} pts</strong> · Chispas activas: <strong>{sparkCount}</strong> · Estado:{' '}
          <strong>{gameState}</strong> · Vidas: <strong>{lives}</strong> · Puntos: <strong>{score}</strong>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            <span>{muted ? 'Silenciado' : 'Audio 8-bit'}</span>
          </button>

          <button
            type="button"
            onClick={startOrRestart}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{gameState === 'INICIO' ? 'Iniciar Partida' : 'Jugar de nuevo'}</span>
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={640}
        height={420}
        className="w-full rounded-lg border border-slate-800 bg-slate-900"
      />
    </div>
  );
};
