import React from 'react';
import { ArrowRight, CheckSquare, Terminal } from 'lucide-react';
import { AGENDA_BLOCKS } from '../data/workshopData';
import { CodeBlock } from './CodeBlock';

interface AgendaViewProps {
  onJumpToSlide: (slideIndex: number) => void;
}

const TYPE_LABELS: Record<string, string> = {
  teoria: 'Fundamentos + Demo',
  practica: 'Laboratorio Activo',
  pausa: 'Descanso',
  reto: 'Reto Colaborativo',
  torneo: 'Torneo y Cierre',
};

export const AgendaView: React.FC<AgendaViewProps> = ({ onJumpToSlide }) => {
  return (
    <div className="mx-auto max-w-[1360px] space-y-8 px-6 py-8">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Cronograma de 4 Horas · 08:00 AM a 12:00 PM
        </div>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Ruta Pedagógica del Taller
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Estructura diseñada para docentes de electrónica sin experiencia previa en software: bloques cortos de analogía física seguidos de experimentación inmediata en grupo.
        </p>
      </div>

      {/* Setup Checklist for Classroom */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-4">
          {AGENDA_BLOCKS.map((block) => (
            <div
              key={block.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-blue-400">
                    {block.time}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{block.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{TYPE_LABELS[block.type]}</span>
                </div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {block.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">{block.description}</p>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Entregable: {block.deliverable}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onJumpToSlide(block.targetSlideIndex)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-blue-50 hover:text-blue-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
              >
                <span>Ir al bloque</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-blue-700 dark:text-blue-400" />
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Preparación de Equipos (Antes de las 08:00 AM)
              </h2>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Python 3.10 o superior instalado en al menos 1 laptop por mesa (idealmente 2).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Editor recomendado para principiantes: Thonny IDE o VS Code.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Instalar Pygame ejecutando el comando de verificación inferior.</span>
              </li>
            </ul>

            <div className="mt-4">
              <CodeBlock
                title="terminal_verificacion.sh"
                code={`# 1. Instalar Pygame (una sola vez)\npip install pygame\n\n# 2. Verificar que funciona\npython -m pygame.examples.aliens`}
                maxHeightClass="max-h-44"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Atajos de teclado para el presentador
            </h3>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <dt className="text-slate-600 dark:text-slate-400">Avanzar / Retroceder diapositiva</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">Alt + ← / →</dd>
              </div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <dt className="text-slate-600 dark:text-slate-400">Mover sonda en simuladores</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">Flechas o WASD</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600 dark:text-slate-400">Activar Turbo / Overdrive</dt>
                <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">Espacio</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};
