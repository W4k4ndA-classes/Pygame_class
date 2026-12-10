import React, { useState } from 'react';
import { InteractiveClockDiagram } from './InteractiveClockDiagram';
import {
  SimulatorCollisionFSM,
  SimulatorFullGame,
  SimulatorInputModes,
  SimulatorRGBAndCoords,
} from './Simulators';

type SimTab = 'rgb' | 'clock' | 'inputs' | 'collisions' | 'fullgame';

const SIM_TABS: { id: SimTab; label: string; subtitle: string }[] = [
  { id: 'rgb', label: '1. LED RGB y Ejes XY', subtitle: 'Bloque 1 · Coordenadas y tuplas de color' },
  { id: 'clock', label: '2. Reloj 60 Hz', subtitle: 'Bloque 2 · Ciclo Input → Lógica → Render' },
  { id: 'inputs', label: '3. Flanco vs Muestreo', subtitle: 'Bloque 2 · KEYDOWN vs get_pressed()' },
  { id: 'collisions', label: '4. Colisiones y FSM', subtitle: 'Bloque 3 · colliderect() y estados' },
  { id: 'fullgame', label: '5. Juego Final Completo', subtitle: 'Bloque 4 · Cazador de Electrones' },
];

export const SimulatorsPlaygroundView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SimTab>('rgb');
  const activeInfo = SIM_TABS.find((t) => t.id === activeTab)!;

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-6 py-8">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Laboratorio Interactivo Sin Instalación
        </div>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Simuladores de Pygame en Vivo
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Acceso directo a los 5 entornos interactivos de la clase para experimentar con parámetros en tiempo real desde cualquier dispositivo.
        </p>

        {/* Interactive Segmented Tab Selector */}
        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-slate-900">
          {SIM_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-blue-700 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {activeInfo.subtitle}
      </div>

      {activeTab === 'rgb' && <SimulatorRGBAndCoords />}
      {activeTab === 'clock' && <InteractiveClockDiagram />}
      {activeTab === 'inputs' && <SimulatorInputModes />}
      {activeTab === 'collisions' && <SimulatorCollisionFSM />}
      {activeTab === 'fullgame' && <SimulatorFullGame />}
    </div>
  );
};
