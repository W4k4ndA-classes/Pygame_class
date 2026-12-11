import { useCallback, useEffect, useState } from 'react';
import { AgendaView } from './components/AgendaView';
import { SimulatorsPlaygroundView } from './components/SimulatorsPlaygroundView';
import { SlideView } from './components/SlideView';
import { TeamGamificationView } from './components/TeamGamificationView';
import { TopBar } from './components/TopBar';
import { WorkshopToolbar } from './components/WorkshopToolbar';
import { DEFAULT_TEAMS, SLIDES } from './data/workshopData';
import { AppView, TeamScore } from './types/workshop';

const STORAGE_KEY = 'laboratorio_pygame_teams_v1';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('presentacion');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [teams, setTeams] = useState<TeamScore[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_TEAMS;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
    } catch {
      // Ignore storage errors
    }
  }, [teams]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevSlide = useCallback(() => {
    setCurrentSlideIndex((i) => Math.max(0, i - 1));
    scrollToTop();
  }, []);

  const handleNextSlide = useCallback(() => {
    setCurrentSlideIndex((i) => Math.min(SLIDES.length - 1, i + 1));
    scrollToTop();
  }, []);

  const handleSelectSlide = useCallback((idx: number) => {
    setCurrentSlideIndex(idx);
    scrollToTop();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeView !== 'presentacion') return;
      if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextSlide();
      } else if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevSlide();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, handleNextSlide, handlePrevSlide]);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setActiveView('presentacion');
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback if iframe blocks fullscreen API: switch directly to presentation mode
      setActiveView('presentacion');
    }
  };

  const handleAwardXp = (teamId: string, amount: number, challengeId?: string) => {
    setTeams((prev) =>
      prev.map((team) => {
        if (team.id !== teamId) return team;
        if (challengeId && team.completedChallenges.includes(challengeId)) return team;
        return {
          ...team,
          xp: team.xp + amount,
          completedChallenges: challengeId
            ? [...team.completedChallenges, challengeId]
            : team.completedChallenges,
        };
      })
    );
  };

  const handleRenameTeam = (teamId: string, newName: string) => {
    setTeams((prev) =>
      prev.map((t) => (t.id === teamId ? { ...t, name: newName } : t))
    );
  };

  const handleResetScores = () => {
    setTeams(DEFAULT_TEAMS);
  };

  const currentSlide = SLIDES[currentSlideIndex];
  const suggestedMinutes = currentSlide.challenge?.durationMinutes ?? 15;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="contents md:block md:sticky md:top-0 md:z-30">
        <TopBar
          activeView={activeView}
          onChangeView={setActiveView}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        />

        {activeView === 'presentacion' && (
          <WorkshopToolbar
            currentSlideIndex={currentSlideIndex}
            totalSlides={SLIDES.length}
            onPrevSlide={handlePrevSlide}
            onNextSlide={handleNextSlide}
            onSelectSlide={handleSelectSlide}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode((d) => !d)}
            suggestedMinutes={suggestedMinutes}
          />
        )}
      </div>

      <main className="flex-1">
        {activeView === 'presentacion' && (
          <SlideView
            slide={currentSlide}
            totalSlides={SLIDES.length}
            teams={teams}
            onAwardXp={handleAwardXp}
            onPrevSlide={handlePrevSlide}
            onNextSlide={handleNextSlide}
            onGoToTeams={() => setActiveView('equipos')}
          />
        )}

        {activeView === 'simuladores' && <SimulatorsPlaygroundView />}

        {activeView === 'equipos' && (
          <TeamGamificationView
            teams={teams}
            onAwardXp={handleAwardXp}
            onRenameTeam={handleRenameTeam}
            onResetScores={handleResetScores}
          />
        )}

        {activeView === 'agenda' && (
          <AgendaView
            onJumpToSlide={(idx) => {
              setCurrentSlideIndex(idx);
              setActiveView('presentacion');
            }}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4">
          <div>
            Laboratorio Pygame · Taller de Desarrollo de Videojuegos con Python
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveView('agenda')}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              Ver ruta del taller
            </button>
            <button
              type="button"
              onClick={() => setIsDarkMode((d) => !d)}
              className="hover:text-slate-900 dark:hover:text-slate-200"
            >
              {isDarkMode ? 'Tema claro' : 'Tema proyector oscuro'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
