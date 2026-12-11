import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { CodePracticeActivity, QuizQuestion } from '../types/workshop';

interface InlineQuizCardProps {
  question: QuizQuestion;
  onAnsweredCorrectly?: (questionId: string) => void;
}

export const InlineQuizCard: React.FC<InlineQuizCardProps> = ({
  question,
  onAnsweredCorrectly,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId(null);
  }, [question.id]);

  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === question.correctOptionId;

  const handleSelect = (optionId: string) => {
    setSelectedId(optionId);
    if (optionId === question.correctOptionId && onAnsweredCorrectly) {
      onAnsweredCorrectly(question.id);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-semibold text-blue-700 dark:text-blue-400">
          Comprobación Rápida · {question.category}
        </span>
        {isAnswered && (
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reintentar</span>
          </button>
        )}
      </div>

      <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
        {question.prompt}
      </p>

      {question.codeSnippet && (
        <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-5 text-slate-800 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">
          {question.codeSnippet}
        </pre>
      )}

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {question.options.map((opt) => {
          const isThisSelected = selectedId === opt.id;
          const isThisCorrect = opt.id === question.correctOptionId;

          let cardClass =
            'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-200 dark:hover:border-blue-600';

          if (isAnswered) {
            if (isThisCorrect) {
              cardClass =
                'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200';
            } else if (isThisSelected) {
              cardClass =
                'border-red-500 bg-red-50 text-red-900 dark:border-red-600 dark:bg-red-950/40 dark:text-red-200';
            } else {
              cardClass =
                'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className={`flex items-start gap-2.5 rounded-lg border p-3 text-left text-xs font-medium transition-colors ${cardClass}`}
            >
              <span className="font-mono font-bold uppercase shrink-0">{opt.id}.</span>
              <span className="flex-1 leading-relaxed">{opt.text}</span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
              : 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
          }`}
        >
          <strong className="font-semibold">
            {isCorrect ? 'Correcto:' : 'Revisa este detalle:'}
          </strong>{' '}
          {question.explanation}
        </div>
      )}
    </div>
  );
};

interface CodePracticeCardProps {
  activity: CodePracticeActivity;
  onSolved?: (activityId: string) => void;
}

export const CodePracticeCard: React.FC<CodePracticeCardProps> = ({ activity, onSolved }) => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setInput('');
    setStatus('idle');
    setShowHint(false);
  }, [activity.id]);

  const normalize = (str: string) => str.replace(/\s+/g, ' ').trim();

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalize(input);
    const matched = activity.acceptedAnswers.some((ans) => normalize(ans) === cleaned);
    if (matched) {
      setStatus('correct');
      if (onSolved) onSolved(activity.id);
    } else {
      setStatus('incorrect');
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
          Actividad Práctica · Completar Código
        </span>
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{showHint ? 'Ocultar pista' : 'Ver pista'}</span>
        </button>
      </div>

      <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
        {activity.title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {activity.instruction}
      </p>

      <form onSubmit={handleCheck} className="mt-3 space-y-3">
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-6 text-slate-800 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200">
          {activity.codeBefore && <pre className="whitespace-pre">{activity.codeBefore}</pre>}
          <div className="my-1 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder={activity.placeholder}
              aria-label={activity.title}
              className="w-full max-w-md rounded border border-blue-400 bg-white px-2.5 py-1 font-mono text-xs text-slate-900 focus:outline-2 focus:outline-blue-600 dark:border-blue-600 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          {activity.codeAfter && <pre className="whitespace-pre">{activity.codeAfter}</pre>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Comprobar código
          </button>
          <button
            type="button"
            onClick={() => {
              setInput(activity.acceptedAnswers[0]);
              setStatus('correct');
              if (onSolved) onSolved(activity.id);
            }}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Mostrar respuesta
          </button>
        </div>
      </form>

      {showHint && (
        <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
          <strong className="font-semibold">Pista:</strong> {activity.hint}
        </p>
      )}

      {status === 'correct' && (
        <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
          <strong className="font-semibold">Excelente:</strong> {activity.explanation}
        </div>
      )}

      {status === 'incorrect' && (
        <div className="mt-3 rounded-lg border border-red-200 bg-red-50/70 p-3 text-xs leading-relaxed text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
          Todavía no coincide exactamente. Revisa mayúsculas, paréntesis o solicita una pista arriba.
        </div>
      )}
    </div>
  );
};
