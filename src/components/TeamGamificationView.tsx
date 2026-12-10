import React, { useState } from 'react';
import { Award, CheckCircle2, Plus, RotateCcw, Users } from 'lucide-react';
import { TeamScore } from '../types/workshop';

interface TeamGamificationViewProps {
  teams: TeamScore[];
  onAwardXp: (teamId: string, amount: number, challengeId?: string) => void;
  onRenameTeam: (teamId: string, newName: string) => void;
  onResetScores: () => void;
}

const ROTATING_ROLES = [
  {
    name: 'Piloto de Código',
    summary: 'Opera el teclado y ejecuta el archivo .py en Thonny o VS Code.',
    rule: 'Rota en cada nuevo bloque horario.',
  },
  {
    name: 'Arquitecto de Pines / Lógica',
    summary: 'Traduce los requisitos del reto a variables, estados y condiciones.',
    rule: 'Responsable del diseño antes de teclear.',
  },
  {
    name: 'Inspector QA y Depuración',
    summary: 'Verifica sangrías, paréntesis y prueba casos extremos (bordes, colisiones).',
    rule: 'Evita errores de sintaxis antes de ejecutar.',
  },
  {
    name: 'Vocero de Mesa',
    summary: 'Presenta el prototipo en la demo de 2 minutos y explica qué modificaron.',
    rule: 'Comparte descubrimientos con el resto de profesores.',
  },
];

const CHALLENGE_MILESTONES = [
  { id: 'reto-1', label: 'Reto 1 · Semáforo RGB (09:05)', xp: 100 },
  { id: 'reto-2', label: 'Reto 2 · Sonda Turbo (10:15)', xp: 150 },
  { id: 'reto-3', label: 'Reto 3 · Colisiones Rect (11:05)', xp: 200 },
  { id: 'torneo', label: 'Torneo Final · Mod Propio (11:45)', xp: 250 },
];

export const TeamGamificationView: React.FC<TeamGamificationViewProps> = ({
  teams,
  onAwardXp,
  onRenameTeam,
  onResetScores,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');

  const sortedTeams = [...teams].sort((a, b) => b.xp - a.xp);
  const topXp = Math.max(...teams.map((t) => t.xp), 100);

  return (
    <div className="mx-auto max-w-[1360px] space-y-8 px-6 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div>
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Dinámica Colaborativa · Puntuación en Vivo
          </div>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Marcador de Mesas y Roles de Colaboración
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Cada equipo suma puntos XP al completar retos cronometrados, ayudar a otra mesa con un error de sintaxis o lograr misiones bonus.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetScores}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reiniciar marcador</span>
        </button>
      </div>

      {/* Leaderboard Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {sortedTeams.map((team, rank) => {
          const progressPct = Math.min(100, Math.round((team.xp / Math.max(topXp, 500)) * 100));
          const isEditing = editingId === team.id;

          return (
            <div
              key={team.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-blue-700 dark:text-blue-400">
                      Puesto #{rank + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{team.station}</span>
                  </div>

                  {isEditing ? (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (draftName.trim()) {
                          onRenameTeam(team.id, draftName.trim());
                        }
                        setEditingId(null);
                      }}
                      className="mt-1 flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        autoFocus
                        className="rounded-md border border-blue-500 bg-white px-2 py-1 text-base font-semibold text-slate-900 dark:bg-slate-950 dark:text-slate-100"
                      />
                      <button
                        type="submit"
                        className="rounded-md bg-blue-700 px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        Guardar
                      </button>
                    </form>
                  ) : (
                    <div className="mt-1 flex items-center gap-3">
                      <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                        {team.name}
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(team.id);
                          setDraftName(team.name);
                        }}
                        className="text-xs font-medium text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
                      >
                        Editar
                      </button>
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <div className="font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                    {team.xp} XP
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {team.completedChallenges.length} retos superados
                  </div>
                </div>
              </div>

              {/* XP Bar */}
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full bg-blue-700 transition-all duration-200 dark:bg-blue-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* Challenge Completion Checkpoints */}
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CHALLENGE_MILESTONES.map((m) => {
                  const done = team.completedChallenges.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={done}
                      onClick={() => onAwardXp(team.id, m.xp, m.id)}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300 dark:hover:border-blue-600'
                      }`}
                    >
                      <span className="truncate pr-2 font-medium">{m.label}</span>
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 shrink-0">
                          +{m.xp}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Quick Bonus Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Bonificaciones rápidas:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: '+25 Ayuda entre mesas', pts: 25 },
                    { label: '+50 Bonus creativo', pts: 50 },
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => onAwardXp(team.id, b.pts)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <Plus className="h-3 w-3" />
                      <span>{b.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rotating Team Roles Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <Users className="h-5 w-5 text-blue-700 dark:text-blue-400" />
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Protocolo de Colaboración Activa (Roles Rotativos)
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Para evitar que una sola persona programe todo el taller, cada integrante asume un rol distinto y rota al iniciar cada nuevo reto.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROTATING_ROLES.map((role, idx) => (
            <div
              key={role.name}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Rol 0{idx + 1}</span>
                <Award className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                {role.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {role.summary}
              </p>
              <p className="mt-2 text-[11px] font-medium text-blue-700 dark:text-blue-400">
                {role.rule}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
