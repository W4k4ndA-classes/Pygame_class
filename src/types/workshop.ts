export type AppView = 'presentacion' | 'simuladores' | 'equipos' | 'agenda';

export type SlideKind =
  | 'hero'
  | 'python-foundations'
  | 'hardware-translator'
  | 'rapid-prototyping'
  | 'sim-rgb-coords'
  | 'challenge'
  | 'clock-gameloop'
  | 'sim-inputs'
  | 'sim-collisions-fsm'
  | 'full-game'
  | 'quiz-workshop'
  | 'hardware-bridge';

export interface CodeAnnotation {
  lineNumber: number;
  title: string;
  electronicsAnalogy: string;
  explanation: string;
  whyHere: string;
  ifRemoved?: string;
}

export interface TheoryPoint {
  heading: string;
  body: string;
  hardwareParallel: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  prompt: string;
  codeSnippet?: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
}

export interface CodePracticeActivity {
  id: string;
  title: string;
  instruction: string;
  codeBefore: string;
  placeholder: string;
  codeAfter: string;
  acceptedAnswers: string[];
  hint: string;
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
  title: string;
  subtitle: string;
  kind: SlideKind;
  keyTakeaways: string[];
  theoryPoints?: TheoryPoint[];
  codeTitle?: string;
  code?: string;
  annotations?: CodeAnnotation[];
  quiz?: QuizQuestion;
  practiceActivity?: CodePracticeActivity;
  challenge?: GroupChallenge;
}

export interface HardwareMapping {
  id: string;
  electronicsConcept: string;
  electronicsSymbol: string;
  pythonConcept: string;
  pythonCode: string;
  explanation: string;
  whyItMatters: string;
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
  title: string;
  type: 'teoria' | 'practica' | 'reto' | 'torneo';
  description: string;
  deliverable: string;
  targetSlideIndex: number;
}
