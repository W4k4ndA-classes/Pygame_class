import React, { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { CodeAnnotation } from '../types/workshop';

interface CodeBlockProps {
  title?: string;
  code: string;
  annotations?: CodeAnnotation[];
  maxHeightClass?: string;
}

const KEYWORDS = new Set([
  'import',
  'from',
  'def',
  'return',
  'if',
  'elif',
  'else',
  'for',
  'in',
  'while',
  'True',
  'False',
  'None',
  'and',
  'or',
  'not',
]);

function highlightPythonLine(line: string): React.ReactNode {
  const commentIndex = line.indexOf('#');
  const codePart = commentIndex >= 0 ? line.slice(0, commentIndex) : line;
  const commentPart = commentIndex >= 0 ? line.slice(commentIndex) : '';

  const tokens = codePart.split(/("[^"]*"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (
          (token.startsWith('"') && token.endsWith('"')) ||
          (token.startsWith("'") && token.endsWith("'"))
        ) {
          return (
            <span key={idx} className="text-emerald-700 dark:text-emerald-300">
              {token}
            </span>
          );
        }
        if (KEYWORDS.has(token)) {
          return (
            <span key={idx} className="font-semibold text-blue-700 dark:text-blue-400">
              {token}
            </span>
          );
        }
        if (/^\d+(?:\.\d+)?$/.test(token)) {
          return (
            <span key={idx} className="text-amber-700 dark:text-amber-300">
              {token}
            </span>
          );
        }
        if (token === 'pygame' || token === 'random' || token === 'serial') {
          return (
            <span key={idx} className="text-sky-700 dark:text-sky-300">
              {token}
            </span>
          );
        }
        return <span key={idx}>{token}</span>;
      })}
      {commentPart && (
        <span className="italic text-slate-500 dark:text-slate-400">{commentPart}</span>
      )}
    </>
  );
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  title,
  code,
  annotations = [],
  maxHeightClass = 'max-h-[420px]',
}) => {
  const [copied, setCopied] = useState(false);
  const [selectedLine, setSelectedLine] = useState<number | null>(
    annotations.length > 0 ? annotations[0].lineNumber : null
  );

  useEffect(() => {
    setSelectedLine(annotations.length > 0 ? annotations[0].lineNumber : null);
  }, [code, annotations]);

  const lines = code.split('\n');
  const annotationMap = new Map(annotations.map((a) => [a.lineNumber, a]));
  const activeAnnotationIndex = selectedLine
    ? annotations.findIndex((a) => a.lineNumber === selectedLine)
    : -1;
  const activeAnnotation =
    activeAnnotationIndex >= 0 ? annotations[activeAnnotationIndex] : undefined;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
  };

  const handleStepAnnotation = (delta: number) => {
    if (annotations.length === 0) return;
    const currentIdx = activeAnnotationIndex >= 0 ? activeAnnotationIndex : 0;
    const nextIdx = (currentIdx + delta + annotations.length) % annotations.length;
    setSelectedLine(annotations[nextIdx].lineNumber);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/80">
        <span className="truncate font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
          {title || 'codigo_python.py'}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {annotations.length > 0 && (
            <span className="hidden sm:inline text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {annotations.length} líneas explicadas
            </span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar código</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className={`overflow-auto ${maxHeightClass} p-3 font-mono text-[13px] leading-6`}>
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              const hasAnnotation = annotationMap.has(lineNum);
              const isSelected = selectedLine === lineNum;
              return (
                <tr
                  key={lineNum}
                  onClick={() => hasAnnotation && setSelectedLine(lineNum)}
                  className={`${
                    hasAnnotation ? 'cursor-pointer hover:bg-blue-50/80 dark:hover:bg-blue-950/40' : ''
                  } ${isSelected ? 'bg-blue-50 dark:bg-blue-950/60' : ''}`}
                >
                  <td className="w-10 select-none pr-3 text-right text-xs text-slate-400 tabular-nums dark:text-slate-500">
                    {lineNum}
                  </td>
                  <td className="whitespace-pre pr-4 text-slate-800 dark:text-slate-200">
                    {line ? highlightPythonLine(line) : ' '}
                  </td>
                  {annotations.length > 0 && (
                    <td className="w-24 pr-2 text-right">
                      {hasAnnotation && (
                        <span
                          className={`text-[11px] font-sans font-semibold ${
                            isSelected
                              ? 'text-blue-800 dark:text-blue-300 underline underline-offset-2'
                              : 'text-blue-700 dark:text-blue-400'
                          }`}
                        >
                          {isSelected ? 'Explicando' : 'Explicar'}
                        </span>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {activeAnnotation && (
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                Línea {activeAnnotation.lineNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {activeAnnotation.title}
              </span>
              <span aria-hidden="true">·</span>
              <span>Analogía: {activeAnnotation.electronicsAnalogy}</span>
            </div>

            {annotations.length > 1 && (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStepAnnotation(-1)}
                  aria-label="Explicación anterior"
                  className="inline-flex items-center justify-center rounded border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <span className="px-1.5 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  {activeAnnotationIndex + 1}/{annotations.length}
                </span>
                <button
                  type="button"
                  onClick={() => handleStepAnnotation(1)}
                  aria-label="Siguiente explicación"
                  className="inline-flex items-center justify-center rounded border border-slate-200 bg-white p-1 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                Qué hace:
              </strong>{' '}
              {activeAnnotation.explanation}
            </p>
            <p>
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                Por qué se usa en este contexto:
              </strong>{' '}
              {activeAnnotation.whyHere}
            </p>
            {activeAnnotation.ifRemoved && (
              <p className="text-amber-800 dark:text-amber-300">
                <strong className="font-semibold">Si falta o cambia:</strong>{' '}
                {activeAnnotation.ifRemoved}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
