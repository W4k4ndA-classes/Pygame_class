import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareText,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { SLIDES } from '../data/workshopData';

interface WorkshopToolbarProps {
  currentSlideIndex: number;
  totalSlides: number;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onSelectSlide: (index: number) => void;
  showNotes: boolean;
  onToggleNotes: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  suggestedMinutes?: number;
}

export const WorkshopToolbar: React.FC<WorkshopToolbarProps> = ({
  currentSlideIndex,
  totalSlides,
  onPrevSlide,
  onNextSlide,
  onSelectSlide,
  showNotes,
  onToggleNotes,
  isDarkMode,
  onToggleDarkMode,
  suggestedMinutes = 20,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(suggestedMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setTimerRunning(false);
    setSecondsLeft(suggestedMinutes * 60);
  }, [currentSlideIndex, suggestedMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="border-b border-slate-200 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-6 py-2.5">
        {/* Slide Navigation */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevSlide}
            disabled={currentSlideIndex === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Anterior</span>
          </button>

          <select
            aria-label="Seleccionar diapositiva"
            value={currentSlideIndex}
            onChange={(e) => onSelectSlide(Number(e.target.value))}
            className="max-w-[230px] sm:max-w-[300px] truncate rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {SLIDES.map((s, idx) => (
              <option key={s.id} value={idx}>
                {s.number}/{totalSlides} · {s.timeRange} · {s.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onNextSlide}
            disabled={currentSlideIndex === totalSlides - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            <span>Siguiente</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Classroom Challenge Timer + Facilitator Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Temporizador
            </span>
            <span
              className={`font-mono text-xs font-semibold tabular-nums ${
                secondsLeft === 0
                  ? 'text-red-600 dark:text-red-400'
                  : secondsLeft < 120
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {mins}:{secs}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pausar temporizador' : 'Iniciar temporizador'}
              className="rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(suggestedMinutes * 60);
              }}
              aria-label="Reiniciar temporizador"
              className="rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleNotes}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              showNotes
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            <span>Guía Docente</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo proyector oscuro'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            {isDarkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
