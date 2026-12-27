import React, { useState, useMemo } from 'react';
import { ArrowLeft, Volume2, CheckCircle2, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Deck, UiLang, LoloMood } from '../../types';
import { LoloHost } from '../LoloHost';
import { playCorrect, playFanfare, speakSpanish } from '../../utils/soundAndSpeech';

interface Props {
  deck: Deck;
  uiLang: UiLang;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onExit: () => void;
  onEarn: (xp: number, gold: number, streak: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export const QuizletGame: React.FC<Props> = ({
  deck,
  uiLang,
  masteredIds,
  onToggleMastered,
  onExit,
  onEarn
}) => {
  const [view, setView] = useState<'cards' | 'race'>('cards');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mood, setMood] = useState<LoloMood>('welcome');
  const [msg, setMsg] = useState(
    uiLang === 'es' ? 'Toca la tarjeta para girarla o escucha la pronunciación.' : 'Tap the card to flip it or listen to Spanish audio.'
  );

  // Timed Match Race (Quizlet Match)
  const raceItems = useMemo(() => deck.items.slice(0, 6), [deck]);
  const [tiles, setTiles] = useState<{ key: string; id: string; text: string; side: 'es' | 'en' }[]>(() =>
    shuffle(
      raceItems.flatMap((it) => [
        { key: `${it.id}-es`, id: it.id, text: `${it.emoji} ${it.es}`, side: 'es' as const },
        { key: `${it.id}-en`, id: it.id, text: it.en, side: 'en' as const }
      ])
    )
  );
  const [selTile, setSelTile] = useState<string | null>(null);
  const [clearedIds, setClearedIds] = useState<string[]>([]);
  const [startTs, setStartTs] = useState<number>(Date.now());
  const [elapsed, setElapsed] = useState<number | null>(null);

  const card = deck.items[idx % deck.items.length];
  const isMastered = masteredIds.includes(card.id);
  const masteredCount = deck.items.filter((i) => masteredIds.includes(i.id)).length;

  const markKnow = () => {
    playCorrect();
    if (!isMastered) onToggleMastered(card.id);
    setMood('celebrate');
    setMsg(uiLang === 'es' ? '¡Dominada! Sigamos con la próxima.' : 'Mastered! Let’s keep rolling.');
    onEarn(20, 30, 1);
    setFlipped(false);
    setIdx((i) => (i + 1) % deck.items.length);
  };

  const startRace = () => {
    setView('race');
    setTiles(
      shuffle(
        raceItems.flatMap((it) => [
          { key: `${it.id}-es`, id: it.id, text: `${it.emoji} ${it.es}`, side: 'es' as const },
          { key: `${it.id}-en`, id: it.id, text: it.en, side: 'en' as const }
        ])
      )
    );
    setSelTile(null);
    setClearedIds([]);
    setStartTs(Date.now());
    setElapsed(null);
    setMood('thinking');
    setMsg(uiLang === 'es' ? '¡Empareja todo lo más rápido posible!' : 'Clear the board as fast as you can!');
  };

  const tapRaceTile = (tileKey: string) => {
    const t = tiles.find((x) => x.key === tileKey);
    if (!t || clearedIds.includes(t.id)) return;
    if (t.side === 'es') speakSpanish(t.text.replace(/^[^\w¿¡]+/, ''));
    if (!selTile) {
      setSelTile(tileKey);
      return;
    }
    if (selTile === tileKey) {
      setSelTile(null);
      return;
    }
    const prev = tiles.find((x) => x.key === selTile);
    if (prev && prev.id === t.id && prev.side !== t.side) {
      playCorrect();
      const nextCleared = [...clearedIds, t.id];
      setClearedIds(nextCleared);
      setSelTile(null);
      if (nextCleared.length === raceItems.length) {
        const secs = Math.max(1, Math.round((Date.now() - startTs) / 1000));
        setElapsed(secs);
        playFanfare();
        setMood('celebrate');
        setMsg(uiLang === 'es' ? `¡Récord completado en ${secs}s!` : `Board cleared in ${secs}s!`);
        onEarn(70, 130, 3);
      }
    } else {
      setSelTile(tileKey);
    }
  };

  return (
    <div className="space-y-5 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onExit} className="inline-flex items-center gap-1.5 text-sm font-bold opacity-75 hover:opacity-100">
          <ArrowLeft className="w-4 h-4" /> {uiLang === 'es' ? 'Volver al Lobby' : 'Back to Lobby'}
        </button>

        <div className="inline-flex p-1 rounded-full bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 gap-1">
          <button
            onClick={() => setView('cards')}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold ${view === 'cards' ? 'bg-lolo-turquoise text-white shadow' : 'opacity-70'}`}
          >
            {uiLang === 'es' ? '📇 Flashcards' : '📇 Flashcards'}
          </button>
          <button
            onClick={startRace}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold ${view === 'race' ? 'bg-lolo-terracotta text-white shadow' : 'opacity-70'}`}
          >
            {uiLang === 'es' ? '⚡ Carrera Match' : '⚡ Match Race'}
          </button>
        </div>
      </div>

      <LoloHost mood={mood} message={msg} size="sm" speakText={card.es} />

      {view === 'cards' ? (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-bold opacity-75">
            <span>{idx + 1} / {deck.items.length}</span>
            <span>{uiLang === 'es' ? 'Dominadas' : 'Mastered'}: {masteredCount}/{deck.items.length}</span>
          </div>

          <div
            onClick={() => {
              setFlipped((f) => !f);
              if (!flipped) speakSpanish(card.es);
            }}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative w-full h-72 sm:h-80 transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden rounded-3xl bg-surface dark:bg-obsidianSurface border-2 border-lolo-emerald/30 dark:border-gold/30 shadow-lg p-6 flex flex-col items-center justify-center text-center space-y-3">
                <div className="text-6xl">{card.emoji}</div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold">{card.es}</h2>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakSpanish(card.es);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-lolo-emerald/15 text-lolo-emerald dark:text-gold text-xs font-bold"
                >
                  <Volume2 className="w-4 h-4" /> {uiLang === 'es' ? 'Escuchar' : 'Pronounce'}
                </button>
                <span className="text-[11px] opacity-45 pt-2">{uiLang === 'es' ? 'Toca para ver traducción' : 'Tap to flip'}</span>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-lolo-emerald to-lolo-turquoise text-white shadow-lg p-6 flex flex-col items-center justify-center text-center space-y-3">
                <div className="text-xs uppercase tracking-widest opacity-80 font-extrabold">{card.en}</div>
                <p className="font-display text-xl sm:text-2xl font-semibold">“{card.exampleEs}”</p>
                <p className="text-xs bg-black/15 px-3 py-1.5 rounded-full">{card.hint}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakSpanish(card.exampleEs);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-xs font-bold"
                >
                  <Volume2 className="w-4 h-4" /> {uiLang === 'es' ? 'Escuchar ejemplo' : 'Hear example'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => { setFlipped(false); setIdx((i) => (i - 1 + deck.items.length) % deck.items.length); }}
              className="w-11 h-11 rounded-full bg-surface dark:bg-obsidianSurface border border-ink/15 dark:border-gold/25 flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={markKnow}
              className="flex-1 py-3 rounded-full bg-lolo-emerald hover:bg-[#12734d] text-white font-bold shadow-md inline-flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" /> {uiLang === 'es' ? '¡Me la sé!' : 'I know this!'}
            </button>

            <button
              onClick={() => { setFlipped(false); setIdx((i) => (i + 1) % deck.items.length); }}
              className="w-11 h-11 rounded-full bg-surface dark:bg-obsidianSurface border border-ink/15 dark:border-gold/25 flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-5 sm:p-6 space-y-4">
          {elapsed !== null ? (
            <div className="text-center py-8 space-y-4">
              <div className="font-display text-4xl font-bold text-lolo-emerald dark:text-gold">⏱ {elapsed}s</div>
              <p className="text-sm opacity-75">{uiLang === 'es' ? '¡Completaste la Carrera Match!' : 'You finished the Match Race!'}</p>
              <button onClick={startRace} className="px-6 py-3 rounded-full bg-lolo-terracotta text-white font-bold inline-flex items-center gap-2">
                <RotateCcw className="w-4 h-4" /> {uiLang === 'es' ? 'Superar récord' : 'Beat my time'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {tiles.map((t) => {
                const cleared = clearedIds.includes(t.id);
                const selected = selTile === t.key;
                return (
                  <button
                    key={t.key}
                    disabled={cleared}
                    onClick={() => tapRaceTile(t.key)}
                    className={`rounded-2xl p-4 min-h-[82px] text-sm font-bold border-2 transition-all ${
                      cleared
                        ? 'opacity-0 pointer-events-none scale-75'
                        : selected
                        ? 'bg-lolo-turquoise text-white border-lolo-turquoise shadow-md scale-105'
                        : 'bg-alabaster dark:bg-obsidian border-ink/10 dark:border-gold/25 hover:border-lolo-emerald'
                    }`}
                  >
                    {t.text}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
