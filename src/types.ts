export type TrackId = 'kids' | 'adults' | 'dele';
export type GameMode = 'lobby' | 'kahoot' | 'wordwall' | 'quizlet' | 'genially' | 'studio';
export type LoloMood = 'welcome' | 'celebrate' | 'thinking' | 'encourage' | 'explorer';
export type UiLang = 'es' | 'en';

export interface VocabItem {
  id: string;
  es: string;
  en: string;
  emoji: string;
  exampleEs: string;
  hint: string;
  distractors?: string[];
}

export interface Deck {
  id: string;
  titleEs: string;
  titleEn: string;
  track: TrackId;
  level: string;
  emoji: string;
  accent: string;
  descriptionEs: string;
  descriptionEn: string;
  items: VocabItem[];
  isCustom?: boolean;
}

export interface EscapeStop {
  id: string;
  city: string;
  country: string;
  emoji: string;
  x: number; // % on map
  y: number; // % on map
  storyEs: string;
  storyEn: string;
  questionEs: string;
  options: string[];
  correctIndex: number;
  culturalFactEs: string;
  culturalFactEn: string;
  sayEs: string;
}

export interface PlayerStats {
  xp: number;
  gold: number;
  bestStreak: number;
  gamesPlayed: number;
  keysCollected: string[];
  masteredIds: string[];
}
