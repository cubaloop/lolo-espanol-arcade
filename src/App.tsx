import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu, X, Sun, Moon, Volume2, VolumeX, Mic, MicOff,
  Trophy, Flame, KeyRound, Sparkles, Gamepad2, ChevronDown,
  Globe, ExternalLink, Wand2, BookOpen, Compass, Zap
} from 'lucide-react';
import { Deck, GameMode, PlayerStats, TrackId, UiLang } from './types';
import { BUILTIN_DECKS } from './data/decks';
import { LoloHost } from './components/LoloHost';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { KahootBlooketGame } from './components/games/KahootBlooketGame';
import { WordwallGame } from './components/games/WordwallGame';
import { QuizletGame } from './components/games/QuizletGame';
import { GeniallyAdventureGame } from './components/games/GeniallyAdventureGame';
import { TeacherStudio } from './components/studio/TeacherStudio';
import { setSoundEnabled, setVoiceEnabled, speakSpanish } from './utils/soundAndSpeech';

const STATS_KEY = 'lolo_arcade_stats_v1';
const CUSTOM_KEY = 'lolo_arcade_custom_decks_v1';
const BE_INT_URL = 'https://cubaloop.github.io/be-international-languages/';

const DEFAULT_STATS: PlayerStats = {
  xp: 0,
  gold: 100,
  bestStreak: 0,
  gamesPlayed: 0,
  keysCollected: [],
  masteredIds: []
};

export function App() {
  const [dark, setDark] = useState(false); // Light-First default!
  const [uiLang, setUiLang] = useState<UiLang>('es');
  const [soundOn, setSoundOn] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [track, setTrack] = useState<TrackId>('kids');
  const [mode, setMode] = useState<GameMode>('lobby');
  const [customDecks, setCustomDecks] = useState<Deck[]>(() => {
    try {
      const s = localStorage.getItem(CUSTOM_KEY);
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });
  const [stats, setStats] = useState<PlayerStats>(() => {
    try {
      const s = localStorage.getItem(STATS_KEY);
      return s ? { ...DEFAULT_STATS, ...JSON.parse(s) } : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  });

  const allDecks = useMemo(() => [...customDecks, ...BUILTIN_DECKS], [customDecks]);
  const trackDecks = useMemo(() => allDecks.filter((d) => d.track === track), [allDecks, track]);
  const [selectedDeckId, setSelectedDeckId] = useState<string>(BUILTIN_DECKS[0].id);
  const selectedDeck = useMemo(
    () => allDecks.find((d) => d.id === selectedDeckId) || trackDecks[0] || BUILTIN_DECKS[0],
    [allDecks, selectedDeckId, trackDecks]
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  useEffect(() => {
    setVoiceEnabled(voiceOn);
  }, [voiceOn]);

  useEffect(() => {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch {
      // ignore storage quota
    }
  }, [stats]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customDecks));
    } catch {
      // ignore storage quota
    }
  }, [customDecks]);

  useEffect(() => {
    if (!trackDecks.some((d) => d.id === selectedDeckId) && trackDecks[0]) {
      setSelectedDeckId(trackDecks[0].id);
    }
  }, [track, trackDecks, selectedDeckId]);

  const handleEarn = (xp: number, gold: number, streak: number) => {
    setStats((prev) => ({
      ...prev,
      xp: prev.xp + xp,
      gold: prev.gold + gold,
      bestStreak: Math.max(prev.bestStreak, streak),
      gamesPlayed: prev.gamesPlayed + 1
    }));
  };

  const handleCollectKey = (id: string) => {
    setStats((prev) => ({
      ...prev,
      keysCollected: prev.keysCollected.includes(id) ? prev.keysCollected : [...prev.keysCollected, id]
    }));
  };

  const handleToggleMastered = (id: string) => {
    setStats((prev) => ({
      ...prev,
      masteredIds: prev.masteredIds.includes(id) ? prev.masteredIds : [...prev.masteredIds, id]
    }));
  };

  const goMode = (m: GameMode) => {
    setMode(m);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const levelNum = Math.floor(stats.xp / 200) + 1;

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink dark:bg-obsidian dark:text-ivory transition-colors duration-200">
      {/* Minimalist Universal Header: Brand | Icon-Only WhatsApp | Hamburger ☰ */}
      <header className="sticky top-0 z-40 h-16 sm:h-20 bg-surface/90 dark:bg-obsidianSurface/90 backdrop-blur-md border-b border-ink/10 dark:border-gold/15">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goMode('lobby')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FFFDF8] border border-lolo-emerald/40 dark:border-gold/50 overflow-hidden p-0.5 shadow-sm group-hover:scale-105 transition-transform">
              <img
                src="./mascot/lolo_welcome.jpg"
                alt="Lolo Español"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="text-left leading-tight">
              <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight block">
                Lolo Español
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-lolo-emerald dark:text-gold block">
                Arcade ELE
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2.5">
            <WhatsAppIcon />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="w-10 h-10 rounded-full bg-alabaster dark:bg-obsidian border border-ink/15 dark:border-gold/30 flex items-center justify-center hover:border-lolo-emerald transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <aside className="relative w-80 max-w-[88vw] h-full bg-surface dark:bg-obsidianSurface border-l border-ink/10 dark:border-gold/20 p-5 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold">Lolo Español</span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-alabaster dark:bg-obsidian flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-50 px-2">
                  {uiLang === 'es' ? 'Modos de Juego' : 'Game Modes'}
                </p>
                {[
                  ['lobby', uiLang === 'es' ? 'Inicio / Lobby' : 'Home Lobby', Gamepad2],
                  ['kahoot', 'Lolo Blitz & Gold Quest', Zap],
                  ['wordwall', 'Wordwall Lab (Ruleta)', Sparkles],
                  ['quizlet', 'Quizlet Voice Studio', BookOpen],
                  ['genially', uiLang === 'es' ? 'Mapa Escape Hispano' : 'Hispanic Escape Map', Compass],
                  ['studio', uiLang === 'es' ? 'Creador de Carol' : "Carol's Creator Studio", Wand2]
                ].map(([id, label, IconComp]) => {
                  const Icon = IconComp as React.FC<{ className?: string }>;
                  return (
                    <button
                      key={id as string}
                      onClick={() => goMode(id as GameMode)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                        mode === id
                          ? 'bg-lolo-emerald text-white'
                          : 'hover:bg-alabaster dark:hover:bg-obsidian'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{label as string}</span>
                    </button>
                  );
                })}
              </div>

              {/* Track Selection */}
              <div className="space-y-2">
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-50 px-2">
                  {uiLang === 'es' ? 'Nivel / Edad' : 'Track / Age'}
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {([
                    ['kids', uiLang === 'es' ? 'Niños' : 'Kids'],
                    ['adults', uiLang === 'es' ? 'Adultos' : 'Adults'],
                    ['dele', 'DELE']
                  ] as [TrackId, string][]).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => { setTrack(id); goMode('lobby'); }}
                      className={`py-2 rounded-xl text-xs font-extrabold border ${
                        track === id
                          ? 'bg-lolo-terracotta text-white border-lolo-terracotta'
                          : 'border-ink/15 dark:border-gold/25'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferences */}
              <div className="space-y-2 pt-2 border-t border-ink/10 dark:border-gold/15">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setDark((d) => !d)}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-alabaster dark:bg-obsidian text-xs font-bold border border-ink/10 dark:border-gold/20"
                  >
                    {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                    <span>{dark ? 'Light' : 'Dark'}</span>
                  </button>
                  <button
                    onClick={() => setUiLang((l) => (l === 'es' ? 'en' : 'es'))}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-alabaster dark:bg-obsidian text-xs font-bold border border-ink/10 dark:border-gold/20"
                  >
                    <Globe className="w-4 h-4 text-lolo-emerald" />
                    <span>{uiLang === 'es' ? 'ES → EN' : 'EN → ES'}</span>
                  </button>
                  <button
                    onClick={() => setSoundOn((s) => !s)}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-alabaster dark:bg-obsidian text-xs font-bold border border-ink/10 dark:border-gold/20"
                  >
                    {soundOn ? <Volume2 className="w-4 h-4 text-lolo-emerald" /> : <VolumeX className="w-4 h-4 opacity-50" />}
                    <span>SFX</span>
                  </button>
                  <button
                    onClick={() => setVoiceOn((v) => !v)}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-alabaster dark:bg-obsidian text-xs font-bold border border-ink/10 dark:border-gold/20"
                  >
                    {voiceOn ? <Mic className="w-4 h-4 text-lolo-turquoise" /> : <MicOff className="w-4 h-4 opacity-50" />}
                    <span>{uiLang === 'es' ? 'Voz ES' : 'ES Voice'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-ink/10 dark:border-gold/15 space-y-3">
              <a
                href={BE_INT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-ink dark:bg-gold text-white dark:text-ink font-bold text-xs flex items-center justify-center gap-2"
              >
                <span>{uiLang === 'es' ? 'Clases con Carol Serra' : 'Book with Carol Serra'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {mode === 'lobby' && (
          <div className="space-y-7 sm:space-y-8 animate-pop-in">
            {/* Hero Banner with Living Mascot Lolo */}
            <section className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/25 p-5 sm:p-8 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-4 text-center lg:text-left max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lolo-emerald/10 dark:bg-gold/15 text-lolo-emerald dark:text-gold text-xs font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{uiLang === 'es' ? 'Por Carol Serra · Examinadora DELE' : 'By Carol Serra · DELE Examiner'}</span>
                </div>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                  {uiLang === 'es' ? 'Aprende español jugando con Lolo' : 'Play & Master Spanish with Lolo'}
                </h1>
                <p className="text-sm sm:text-base text-ink/70 dark:text-ivory/75">
                  {uiLang === 'es'
                    ? 'Ruleta, batallas con cofres de oro, flashcards con voz y mapa interactivo para niños, adultos y DELE.'
                    : 'Spin wheels, gold-quest battles, voice flashcards & escape maps for kids, adults, and DELE prep.'}
                </p>

                {/* Track Pills */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
                  {([
                    ['kids', uiLang === 'es' ? '🧒 Niños (5–11)' : '🧒 Kids (5–11)'],
                    ['adults', uiLang === 'es' ? '🌍 Jóvenes & Adultos' : '🌍 Teens & Adults'],
                    ['dele', '🏅 Prep DELE']
                  ] as [TrackId, string][]).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => setTrack(id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 transition-all ${
                        track === id
                          ? 'bg-ink text-white border-ink dark:bg-gold dark:text-ink dark:border-gold shadow-sm'
                          : 'bg-alabaster dark:bg-obsidian border-ink/10 dark:border-gold/25 hover:border-lolo-emerald'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <LoloHost
                  mood="welcome"
                  size="lg"
                  message={uiLang === 'es' ? '¡Hola! ¿Listo para jugar?' : 'Hi! Ready to play Spanish?'}
                  subMessage={uiLang === 'es' ? 'Tócame para escuchar mi voz en español.' : 'Tap me to hear native Spanish voice.'}
                  speakText="¡Hola! Soy Lolo. Elige un juego y vamos a practicar español juntos."
                />
              </div>
            </section>

            {/* Player Progress Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-3.5 flex items-center gap-3">
                <Trophy className="w-6 h-6 text-lolo-sun shrink-0" />
                <div>
                  <div className="font-display text-xl font-bold leading-none">Nv. {levelNum}</div>
                  <div className="text-[11px] opacity-60 font-semibold">{stats.xp} XP</div>
                </div>
              </div>
              <div className="rounded-2xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-3.5 flex items-center gap-3">
                <span className="text-2xl leading-none">🪙</span>
                <div>
                  <div className="font-display text-xl font-bold leading-none">{stats.gold}</div>
                  <div className="text-[11px] opacity-60 font-semibold">{uiLang === 'es' ? 'Oro' : 'Gold'}</div>
                </div>
              </div>
              <div className="rounded-2xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-3.5 flex items-center gap-3">
                <Flame className="w-6 h-6 text-lolo-terracotta shrink-0" />
                <div>
                  <div className="font-display text-xl font-bold leading-none">{stats.bestStreak}</div>
                  <div className="text-[11px] opacity-60 font-semibold">{uiLang === 'es' ? 'Mejor Racha' : 'Best Streak'}</div>
                </div>
              </div>
              <div className="rounded-2xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-3.5 flex items-center gap-3">
                <KeyRound className="w-6 h-6 text-lolo-emerald dark:text-gold shrink-0" />
                <div>
                  <div className="font-display text-xl font-bold leading-none">{stats.keysCollected.length}/5</div>
                  <div className="text-[11px] opacity-60 font-semibold">{uiLang === 'es' ? 'Llaves Mapa' : 'Map Keys'}</div>
                </div>
              </div>
            </div>

            {/* Active Deck Selector */}
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  {uiLang === 'es' ? '1. Elige tu Mazo' : '1. Choose Your Deck'}
                </h2>
                <button
                  onClick={() => goMode('studio')}
                  className="px-3.5 py-1.5 rounded-full bg-brass/10 dark:bg-gold/15 text-brass dark:text-gold text-xs font-extrabold inline-flex items-center gap-1.5 hover:opacity-80"
                >
                  <Wand2 className="w-3.5 h-3.5" /> {uiLang === 'es' ? 'Crear Mazo' : 'Create Deck'}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {trackDecks.map((d) => {
                  const active = selectedDeck.id === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => { setSelectedDeckId(d.id); speakSpanish(d.titleEs); }}
                      className={`rounded-3xl p-4 sm:p-5 text-left border-2 transition-all ${
                        active
                          ? 'bg-surface dark:bg-obsidianSurface border-lolo-emerald dark:border-gold shadow-md scale-[1.01]'
                          : 'bg-surface/70 dark:bg-obsidianSurface/70 border-ink/10 dark:border-gold/15 hover:border-lolo-emerald/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-3xl">{d.emoji}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-alabaster dark:bg-obsidian border border-ink/10 dark:border-gold/20">
                          {d.level} · {d.items.length}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold">
                        {uiLang === 'es' ? d.titleEs : d.titleEn}
                      </h3>
                      <details className="mt-1.5 group" onClick={(e) => e.stopPropagation()}>
                        <summary className="text-[11px] font-bold opacity-60 inline-flex items-center gap-1 cursor-pointer">
                          <span>{uiLang === 'es' ? 'Ver detalle' : 'Details'}</span>
                          <ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="text-xs opacity-75 mt-1">
                          {uiLang === 'es' ? d.descriptionEs : d.descriptionEn}
                        </p>
                      </details>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Bento Grid Game Modes (collapsible details per standard) */}
            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                {uiLang === 'es' ? '2. Elige el Modo de Juego' : '2. Pick a Game Mode'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    id: 'kahoot' as GameMode,
                    badge: 'Kahoot! + Blooket',
                    title: uiLang === 'es' ? 'Lolo Blitz & Gold Quest' : 'Lolo Blitz & Gold Quest',
                    emoji: '⚡',
                    gradient: 'from-[#D94E34] to-[#B83227]',
                    descEs: 'Quiz rápido con temporizador, batalla en 2 equipos (Sol vs Luna) y cofres de oro secretos cada 3 aciertos.',
                    descEn: 'Fast timed quiz, 2-team classroom battle (Sun vs Moon), and mystery gold chests every 3 streak.'
                  },
                  {
                    id: 'wordwall' as GameMode,
                    badge: 'Wordwall Lab',
                    title: uiLang === 'es' ? 'Ruleta, Empareja & Ordena' : 'Wheel, Match-Up & Unjumble',
                    emoji: '🎡',
                    gradient: 'from-[#168A5C] to-[#0F6140]',
                    descEs: 'Gira la ruleta mágica con audio, une parejas español-inglés y ordena frases reales de clase.',
                    descEn: 'Spin the magic wheel with voice, match Spanish-English pairs, and unjumble real sentences.'
                  },
                  {
                    id: 'quizlet' as GameMode,
                    badge: 'Quizlet Studio',
                    title: uiLang === 'es' ? 'Flashcards 3D & Carrera' : '3D Flashcards & Match Race',
                    emoji: '📇',
                    gradient: 'from-[#1AA6A0] to-[#11736E]',
                    descEs: 'Tarjetas interactivas con voz nativa, progreso de dominio y tablero contra el reloj.',
                    descEn: 'Flip flashcards with native voice, mastery tracking, and a timed Match Race board.'
                  },
                  {
                    id: 'genially' as GameMode,
                    badge: 'Genially Escape',
                    title: uiLang === 'es' ? 'Aventura Hispana (5 Llaves)' : 'Hispanic Adventure (5 Keys)',
                    emoji: '🗺️',
                    gradient: 'from-[#7A5A1E] to-[#4E3911]',
                    descEs: 'Viaja con Lolo Explorador por Madrid, México, La Habana, Buenos Aires y Machu Picchu.',
                    descEn: 'Journey with Explorer Lolo across Madrid, Mexico City, Havana, Buenos Aires & Machu Picchu.'
                  }
                ].map((card) => (
                  <div
                    key={card.id}
                    className={`rounded-3xl bg-gradient-to-br ${card.gradient} text-white p-6 shadow-md flex flex-col justify-between gap-4`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wider">
                          {card.badge}
                        </span>
                        <span className="text-3xl">{card.emoji}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold">{card.title}</h3>
                      <details className="group">
                        <summary className="text-xs font-bold text-white/80 inline-flex items-center gap-1 cursor-pointer">
                          <span>{uiLang === 'es' ? '¿Cómo se juega?' : 'How to play?'}</span>
                          <ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
                        </summary>
                        <p className="text-xs text-white/90 mt-1.5 leading-relaxed">
                          {uiLang === 'es' ? card.descEs : card.descEn}
                        </p>
                      </details>
                    </div>

                    <button
                      onClick={() => goMode(card.id)}
                      className="self-start px-6 py-2.5 rounded-full bg-[#FFFDF8] text-ink font-extrabold text-sm hover:scale-105 transition-transform shadow"
                    >
                      {uiLang === 'es' ? 'Jugar Ahora →' : 'Play Now →'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {mode === 'kahoot' && (
          <KahootBlooketGame deck={selectedDeck} uiLang={uiLang} onExit={() => goMode('lobby')} onEarn={handleEarn} />
        )}
        {mode === 'wordwall' && (
          <WordwallGame deck={selectedDeck} uiLang={uiLang} onExit={() => goMode('lobby')} onEarn={handleEarn} />
        )}
        {mode === 'quizlet' && (
          <QuizletGame
            deck={selectedDeck}
            uiLang={uiLang}
            masteredIds={stats.masteredIds}
            onToggleMastered={handleToggleMastered}
            onExit={() => goMode('lobby')}
            onEarn={handleEarn}
          />
        )}
        {mode === 'genially' && (
          <GeniallyAdventureGame
            uiLang={uiLang}
            keysCollected={stats.keysCollected}
            onCollectKey={handleCollectKey}
            onResetKeys={() => setStats((p) => ({ ...p, keysCollected: [] }))}
            onExit={() => goMode('lobby')}
            onEarn={handleEarn}
          />
        )}
        {mode === 'studio' && (
          <TeacherStudio
            customDecks={customDecks}
            uiLang={uiLang}
            onSaveDeck={(d) => {
              setCustomDecks((p) => [d, ...p]);
              setTrack(d.track);
              setSelectedDeckId(d.id);
            }}
            onDeleteDeck={(id) => setCustomDecks((p) => p.filter((x) => x.id !== id))}
            onImportDecks={(decks) => setCustomDecks(decks)}
            onExit={() => goMode('lobby')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-ink/10 dark:border-gold/15 bg-surface/60 dark:bg-obsidianSurface/60 py-6 px-4 sm:px-6 mt-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink/70 dark:text-ivory/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-bold text-ink dark:text-ivory">Lolo Español Arcade</span>
            <span>·</span>
            <a
              href={BE_INT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-lolo-emerald dark:hover:text-gold font-semibold underline-offset-2 hover:underline"
            >
              Be International Language School
            </a>
          </div>
          <div className="flex items-center gap-4">
            <WhatsAppIcon sizeClass="w-9 h-9" />
            <span className="font-medium">
              Developed by <strong className="text-brass dark:text-gold">Tecnoemprende</strong>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
