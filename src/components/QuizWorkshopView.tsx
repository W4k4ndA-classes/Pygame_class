import React, { useState } from 'react';
import { Award } from 'lucide-react';
import { WORKSHOP_CODE_ACTIVITIES, WORKSHOP_QUIZZES } from '../data/workshopData';
import { CodePracticeCard, InlineQuizCard } from './QuizCard';

export const QuizWorkshopView: React.FC = () => {
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const markSolved = (id: string) => {
    setSolvedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const totalItems = WORKSHOP_QUIZZES.length + WORKSHOP_CODE_ACTIVITIES.length;
  const progressPct = Math.round((solvedIds.length / totalItems) * 100);

  return (
    <div className="space-y-6">
      {/* Progress Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Progreso de Verificación Práctica
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Resuelve los quizes de lectura de código y completa las líneas faltantes para comprobar tu dominio.
              </p>
            </div>
          </div>

          <div className="text-right font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
            {solvedIds.length} / {totalItems} dominados ({progressPct}%)
          </div>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-emerald-600 transition-all duration-200 dark:bg-emerald-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Section 1: Code Quizzes */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          Parte A · Lectura de Código y Diagnóstico de Errores
        </h3>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {WORKSHOP_QUIZZES.map((q) => (
            <InlineQuizCard key={q.id} question={q} onAnsweredCorrectly={markSolved} />
          ))}
        </div>
      </div>

      {/* Section 2: Interactive Code Completion */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          Parte B · Actividades Prácticas de Escritura de Código
        </h3>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {WORKSHOP_CODE_ACTIVITIES.map((act) => (
            <CodePracticeCard key={act.id} activity={act} onSolved={markSolved} />
          ))}
        </div>
      </div>
    </div>
  );
};
