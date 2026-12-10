export type AppView = 'presentacion' | 'simuladores' | 'equipos' | 'agenda';

export type SlideKind =
  | 'hero'
  | 'hardware-translator'
  | 'rapid-prototyping'
  | 'sim-rgb-coords'
  | 'challenge'
  | 'clock-gameloop'
  | 'sim-inputs'
  | 'sim-collisions-fsm'
  | 'full-game'
  | 'hardware-bridge';

export interface CodeAnnotation {
  lineNumber: number;
  title: string;
  electronicsAnalogy: string;
  explanation: string;
}

export interface GroupChallenge {
  id: string;
  badgeText: string;
  title: string;
  durationMinutes: number;
  xpReward: number;
  objective: string;
  hardwareAnalogy: string;
  steps: string[];
  bonusMission: string;
  roles: {
    role: string;
    responsibility: string;
  }[];
  starterCode: string;
  solutionCode: string;
}

export interface SlideDefinition {
  id: string;
  number: number;
  blockLabel: string;
  timeRange: string;
  title: string;
  subtitle: string;
  kind: SlideKind;
  keyTakeaways: string[];
  presenterNotes: {
    talkingPoints: string[];
    groupDynamicTip: string;
    commonPitfall: string;
  };
  codeTitle?: string;
  code?: string;
  annotations?: CodeAnnotation[];
  challenge?: GroupChallenge;
}

export interface HardwareMapping {
  id: string;
  electronicsConcept: string;
  electronicsSymbol: string;
  pythonConcept: string;
  pythonCode: string;
  explanation: string;
  tryHint: string;
}

export interface TeamScore {
  id: string;
  name: string;
  station: string;
  xp: number;
  completedChallenges: string[];
}

export interface AgendaBlock {
  id: string;
  time: string;
  duration: string;
  title: string;
  type: 'teoria' | 'practica' | 'reto' | 'pausa' | 'torneo';
  description: string;
  deliverable: string;
  targetSlideIndex: number;
}
