import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Eye,
  EyeOff,
  Users,
} from 'lucide-react';
import {
  HARDWARE_MAPPINGS,
  HERO_IMAGE_PATH,
  WORKBENCH_IMAGE_PATH,
} from '../data/workshopData';
import { SlideDefinition, TeamScore, TheoryPoint } from '../types/workshop';
import { CodeBlock } from './CodeBlock';
import { InteractiveClockDiagram } from './InteractiveClockDiagram';
import { CodePracticeCard, InlineQuizCard } from './QuizCard';
import { QuizWorkshopView } from './QuizWorkshopView';
import {
  SimulatorCollisionFSM,
  SimulatorFullGame,
  SimulatorInputModes,
  SimulatorRGBAndCoords,
} from './Simulators';

interface SlideViewProps {
  slide: SlideDefinition;
  totalSlides: number;
  teams: TeamScore[];
  onAwardXp: (teamId: string, amount: number, challengeId?: string) => void;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onGoToTeams: () => void;
}

const TheoryStrip: React.FC<{ points?: TheoryPoint[] }> = ({ points }) => {
  if (!points || points.length === 0) return null;

  const colsClass =
    points.length === 1
      ? 'grid-cols-1'
      : points.length === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-3';

  return (
    <section aria-label="Base teórica" className={`grid gap-4 ${colsClass}`}>
      {points.map((pt) => (
        <div
          key={pt.heading}
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span>Concepto clave</span>
            </div>
            <h2 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              {pt.heading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {pt.body}
            </p>
          </div>
          <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <strong className="font-medium text-slate-700 dark:text-slate-200">
              En electrónica:
            </strong>{' '}
            {pt.hardwareParallel}
          </p>
        </div>
      ))}
    </section>
  );
};

export const SlideView: React.FC<SlideViewProps> = ({
  slide,
  totalSlides,
  teams,
  onAwardXp,
  onPrevSlide,
  onNextSlide,
  onGoToTeams,
}) => {
  const [selectedMappingId, setSelectedMappingId] = useState(HARDWARE_MAPPINGS[0].id);
  const [showSolution, setShowSolution] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [benchImgFailed, setBenchImgFailed] = useState(false);

  useEffect(() => {
    setShowSolution(false);
  }, [slide.id]);

  const activeMapping =
    HARDWARE_MAPPINGS.find((m) => m.id === selectedMappingId) ?? HARDWARE_MAPPINGS[0];

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-6 py-7">
      {/* Slide Header — Clean zero-pill metadata */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-blue-700 dark:text-blue-400">
            {slide.blockLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Diapositiva {slide.number} de {totalSlides}
          </span>
        </div>

        <h1 className="mt-2 max-w-4xl text-balance font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-slate-50">
          {slide.title}
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {slide.subtitle}
        </p>
      </div>

      {/* ==================================================================
       * SLIDE CONTENT BY KIND
       * ================================================================== */}

      {slide.kind === 'hero' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  De los circuitos a la programación visual
                </h2>
                <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {slide.keyTakeaways.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onNextSlide}
                  className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  Comenzar Bloque 1
                </button>
                <button
                  type="button"
                  onClick={onGoToTeams}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  Configurar mesas (4 equipos)
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-800">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Ilustración técnica de una protoboard con LED RGB y pulsadores conectándose a una pantalla de videojuego 2D en Pygame"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-slate-900 p-8 text-center text-slate-200">
                  <Cpu className="h-12 w-12 text-blue-400" />
                  <p className="mt-3 font-display text-lg font-semibold">
                    Del Protoboard al Videojuego
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Hardware de laboratorio + Python & Pygame
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { metric: 'Python + Pygame', label: 'Prototipado rápido con código abierto y ligero' },
              { metric: '0 experiencia', label: 'Aprendizaje gradual desde variables hasta el juego' },
              { metric: '3 Retos + Quizes', label: 'Prácticas en vivo y comprobación inmediata' },
              { metric: '1 Juego Real', label: 'Prototipo funcional ejecutable en cualquier PC' },
            ].map((kpi) => (
              <div
                key={kpi.metric}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="font-display text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {kpi.metric}
                </div>
                <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {slide.kind === 'python-foundations' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              {slide.code && (
                <CodeBlock
                  title={slide.codeTitle}
                  code={slide.code}
                  annotations={slide.annotations}
                  maxHeightClass="max-h-[460px]"
                />
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              {slide.quiz && <InlineQuizCard question={slide.quiz} />}

              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Para recordar antes del siguiente paso
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {slide.keyTakeaways.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {slide.kind === 'hardware-translator' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 space-y-2.5">
              {HARDWARE_MAPPINGS.map((item) => {
                const isSelected = item.id === activeMapping.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedMappingId(item.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/50'
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Electrónica · {item.electronicsSymbol}
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                      {item.electronicsConcept}
                    </div>
                    <div className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-400">
                      En Python: {item.pythonConcept}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Equivalencia directa
                    </div>
                    <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                      {activeMapping.pythonConcept}
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {activeMapping.electronicsSymbol}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    Cómo funciona:
                  </strong>{' '}
                  {activeMapping.explanation}
                </p>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    Por qué importa en Pygame:
                  </strong>{' '}
                  {activeMapping.whyItMatters}
                </p>

                <CodeBlock
                  title={`ejemplo_${activeMapping.id}.py`}
                  code={activeMapping.pythonCode}
                />

                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                  <strong className="font-semibold">Regla práctica:</strong>{' '}
                  {activeMapping.tryHint}
                </div>
              </div>
            </div>
          </div>

          {slide.practiceActivity && <CodePracticeCard activity={slide.practiceActivity} />}
        </div>
      )}

      {slide.kind === 'rapid-prototyping' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-4">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Comparativa de Prototipado
                </h2>
                <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 dark:bg-slate-950/60 dark:text-slate-400">
                      <tr>
                        <th className="px-3 py-2.5 font-semibold">Criterio</th>
                        <th className="px-3 py-2.5 font-semibold text-blue-700 dark:text-blue-400">
                          Python + Pygame
                        </th>
                        <th className="px-3 py-2.5 font-semibold">Motores C++ / Unity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr>
                        <td className="px-3 py-2.5 font-medium">Analogía</td>
                        <td className="px-3 py-2.5">Protoboard sin soldar</td>
                        <td className="px-3 py-2.5">PCB multicapa</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-medium">Primer círculo en pantalla</td>
                        <td className="px-3 py-2.5 font-mono tabular-nums">18 líneas</td>
                        <td className="px-3 py-2.5 font-mono tabular-nums">Proyecto 2 GB + Setup</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-medium">Tiempo de prueba</td>
                        <td className="px-3 py-2.5">Instantáneo (F5)</td>
                        <td className="px-3 py-2.5">Compilación + Build</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2.5 font-medium">Ideal para aprender</td>
                        <td className="px-3 py-2.5">Lógica pura visible</td>
                        <td className="px-3 py-2.5">Producción comercial 3D</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <ul className="space-y-2.5 pt-2 text-sm text-slate-700 dark:text-slate-300">
                  {slide.keyTakeaways.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              {slide.code && (
                <CodeBlock
                  title={slide.codeTitle}
                  code={slide.code}
                  annotations={slide.annotations}
                  maxHeightClass="max-h-[480px]"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {slide.kind === 'sim-rgb-coords' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />
          <SimulatorRGBAndCoords />
          {slide.quiz && <InlineQuizCard question={slide.quiz} />}
        </div>
      )}

      {slide.kind === 'clock-gameloop' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />
          <InteractiveClockDiagram />
          {slide.quiz && <InlineQuizCard question={slide.quiz} />}
        </div>
      )}

      {slide.kind === 'sim-inputs' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />
          <SimulatorInputModes />
          {slide.code && (
            <CodeBlock
              title={slide.codeTitle}
              code={slide.code}
              annotations={slide.annotations}
              maxHeightClass="max-h-96"
            />
          )}
        </div>
      )}

      {slide.kind === 'sim-collisions-fsm' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />
          <SimulatorCollisionFSM />
          {slide.code && (
            <CodeBlock
              title={slide.codeTitle}
              code={slide.code}
              annotations={slide.annotations}
              maxHeightClass="max-h-96"
            />
          )}
        </div>
      )}

      {slide.kind === 'challenge' && slide.challenge && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  {slide.challenge.badgeText}
                </span>
                <span>Trabajo en mesas colaborativas</span>
              </div>

              <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {slide.challenge.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {slide.challenge.objective}
              </p>

              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  Analogía de Hardware:
                </strong>{' '}
                {slide.challenge.hardwareAnalogy}
              </div>

              <h3 className="mt-5 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                Pasos recomendados
              </h3>
              <ol className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {slide.challenge.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400 mt-0.5 tabular-nums">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong className="font-semibold">Extra colaborativo:</strong>{' '}
                {slide.challenge.bonusMission}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-700 dark:text-blue-400" />
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Distribución de roles en este reto
                </h3>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {slide.challenge.roles.map((r) => (
                  <div
                    key={r.role}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {r.role}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      {r.responsibility}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">
                    Otorgar +{slide.challenge.xpReward} XP al completar:
                  </span>
                  <button
                    type="button"
                    onClick={onGoToTeams}
                    className="font-medium text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Ver tabla completa
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {teams.map((t) => {
                    const done = t.completedChallenges.includes(slide.challenge!.id);
                    return (
                      <button
                        key={t.id}
                        type="button"
                        disabled={done}
                        onClick={() =>
                          onAwardXp(t.id, slide.challenge!.xpReward, slide.challenge!.id)
                        }
                        className={`flex items-center justify-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          done
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        <Award className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{t.name.replace('Equipo ', '')}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                <Code2 className="h-4 w-4" />
                <span>
                  {showSolution ? 'Solución de referencia' : 'Plantilla inicial del grupo'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {showSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showSolution ? 'Ocultar solución' : 'Revelar solución'}</span>
              </button>
            </div>

            <CodeBlock
              title={showSolution ? `${slide.challenge.id}_solucion.py` : `${slide.challenge.id}_plantilla.py`}
              code={showSolution ? slide.challenge.solutionCode : slide.challenge.starterCode}
              maxHeightClass="max-h-[540px]"
            />
          </div>
        </div>
      )}

      {slide.kind === 'full-game' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              {slide.code && (
                <CodeBlock
                  title={slide.codeTitle}
                  code={slide.code}
                  annotations={slide.annotations}
                  maxHeightClass="max-h-[520px]"
                />
              )}
            </div>

            <div className="lg:col-span-6 space-y-4">
              <SimulatorFullGame />
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Ideas de Modificación Libre por Equipo
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <li>1. Cambiar el tamaño y color del jugador o aumentar la velocidad del Turbo a 11.</li>
                  <li>2. Hacer que cada 30 puntos aparezca un capacitor dorado que valga +30 puntos.</li>
                  <li>3. Invertir los controles por 5 segundos si chocas con una chispa especial.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {slide.kind === 'quiz-workshop' && <QuizWorkshopView />}

      {slide.kind === 'hardware-bridge' && (
        <div className="space-y-6">
          <TheoryStrip points={slide.theoryPoints} />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-800">
              {!benchImgFailed ? (
                <img
                  src={WORKBENCH_IMAGE_PATH}
                  alt="Mesa de trabajo de electrónica con osciloscopio digital mostrando traza XY junto a laptop corriendo un prototipo de videojuego en Python Pygame"
                  referrerPolicy="no-referrer"
                  onError={() => setBenchImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center text-slate-200">
                  <Cpu className="h-12 w-12 text-blue-400" />
                  <p className="mt-3 font-display text-lg font-semibold">
                    Puente Hardware + Pygame
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
              {slide.code && (
                <CodeBlock
                  title={slide.codeTitle}
                  code={slide.code}
                  annotations={slide.annotations}
                  maxHeightClass="max-h-72"
                />
              )}

              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  Próximos pasos para sus clases de Electrónica
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                  {slide.keyTakeaways.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={onGoToTeams}
                    className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                  >
                    Ir al Podio Final y Puntajes XP
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Slide Pager */}
      <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
        <button
          type="button"
          onClick={onPrevSlide}
          disabled={slide.number === 1}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Diapositiva anterior</span>
        </button>

        <span className="text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
          {slide.number} / {totalSlides}
        </span>

        <button
          type="button"
          onClick={onNextSlide}
          disabled={slide.number === totalSlides}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-40 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
        >
          <span>Siguiente diapositiva</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
