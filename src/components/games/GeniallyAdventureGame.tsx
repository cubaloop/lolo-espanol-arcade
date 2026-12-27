import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Volume2, Award, MapPin, RotateCcw } from 'lucide-react';
import { ESCAPE_STOPS } from '../../data/decks';
import { UiLang, LoloMood, EscapeStop } from '../../types';
import { LoloHost } from '../LoloHost';
import { playCorrect, playWrong, playFanfare, speakSpanish } from '../../utils/soundAndSpeech';

interface Props {
  uiLang: UiLang;
  keysCollected: string[];
  onCollectKey: (id: string) => void;
  onResetKeys: () => void;
  onExit: () => void;
  onEarn: (xp: number, gold: number, streak: number) => void;
}

export const GeniallyAdventureGame: React.FC<Props> = ({
  uiLang,
  keysCollected,
  onCollectKey,
  onResetKeys,
  onExit,
  onEarn
}) => {
  const [activeStop, setActiveStop] = useState<EscapeStop | null>(null);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [mood, setMood] = useState<LoloMood>('explorer');
  const [msg, setMsg] = useState(
    uiLang === 'es'
      ? '¡Viaja por 5 destinos y reúne las 5 Llaves Culturales!'
      : 'Explore 5 destinations and collect all 5 Cultural Keys!'
  );

  const allDone = keysCollected.length >= ESCAPE_STOPS.length;

  const openStop = (stop: EscapeStop) => {
    setActiveStop(stop);
    setPickedOpt(null);
    setMood('explorer');
    setMsg(uiLang === 'es' ? `Llegamos a ${stop.city}, ${stop.country}` : `Arrived in ${stop.city}, ${stop.country}`);
    speakSpanish(stop.storyEs);
  };

  const answerStop = (i: number) => {
    if (!activeStop || pickedOpt !== null) return;
    setPickedOpt(i);
    if (i === activeStop.correctIndex) {
      playCorrect();
      if (!keysCollected.includes(activeStop.id)) {
        onCollectKey(activeStop.id);
        onEarn(80, 160, 1);
      }
      setMood('celebrate');
      setMsg(uiLang === 'es' ? `¡Llave de ${activeStop.city} desbloqueada! 🔑` : `${activeStop.city} Key unlocked! 🔑`);
      speakSpanish(activeStop.sayEs);
      if (keysCollected.length + 1 >= ESCAPE_STOPS.length && !keysCollected.includes(activeStop.id)) {
        setTimeout(() => playFanfare(), 450);
      }
    } else {
      playWrong();
      setMood('encourage');
      setMsg(uiLang === 'es' ? '¡Ups! Vuelve a intentarlo, explora la pista cultural.' : 'Oops! Try again — read the cultural story carefully.');
    }
  };

  return (
    <div className="space-y-5 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onExit} className="inline-flex items-center gap-1.5 text-sm font-bold opacity-75 hover:opacity-100">
          <ArrowLeft className="w-4 h-4" /> {uiLang === 'es' ? 'Volver al Lobby' : 'Back to Lobby'}
        </button>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/25 text-xs sm:text-sm font-extrabold">
          <KeyRound className="w-4 h-4 text-lolo-sun" />
          <span>{keysCollected.length}/{ESCAPE_STOPS.length} {uiLang === 'es' ? 'Llaves' : 'Keys'}</span>
        </div>
      </div>

      <LoloHost mood={mood} message={msg} size="sm" speakText={activeStop?.sayEs || msg} />

      {/* Interactive Genially-style Map */}
      <div className="relative rounded-3xl overflow-hidden border border-ink/10 dark:border-gold/25 bg-gradient-to-br from-[#e7f4ee] via-[#f6f1e7] to-[#f8e7dc] dark:from-[#0f241c] dark:via-[#121d18] dark:to-[#241913] p-4 sm:p-6 shadow-md">
        <div className="relative w-full h-72 sm:h-96">
          {/* Dotted route SVG */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M20,34 Q31,48 42,62 T56,28 Q65,50 74,72 T86,36"
              fill="none"
              stroke="#7A5A1E"
              strokeWidth="0.9"
              strokeDasharray="2.5 2.5"
              opacity="0.65"
            />
          </svg>

          {ESCAPE_STOPS.map((stop) => {
            const unlocked = keysCollected.includes(stop.id);
            return (
              <button
                key={stop.id}
                onClick={() => openStop(stop)}
                style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center focus:outline-none"
              >
                <span
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-2xl shadow-lg border-2 transition-transform group-hover:scale-110 ${
                    unlocked
                      ? 'bg-lolo-emerald border-white text-white'
                      : 'bg-surface dark:bg-obsidianSurface border-lolo-terracotta animate-pulse-soft'
                  }`}
                >
                  {unlocked ? '🔑' : stop.emoji}
                </span>
                <span className="mt-1.5 px-2.5 py-0.5 rounded-full bg-surface/95 dark:bg-obsidian/90 border border-ink/10 dark:border-gold/30 text-[11px] font-extrabold shadow-sm whitespace-nowrap">
                  {stop.city}
                </span>
              </button>
            );
          })}
        </div>

        {/* All Keys Diploma Banner */}
        {allDone && (
          <div className="mt-4 rounded-2xl bg-lolo-emerald text-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg animate-pop-in">
            <div className="flex items-center gap-3">
              <Award className="w-10 h-10 text-lolo-sun shrink-0" />
              <div>
                <h4 className="font-display text-xl font-bold">
                  {uiLang === 'es' ? '¡Explorador Maestro del Español!' : 'Master Spanish Explorer!'}
                </h4>
                <p className="text-xs text-white/85">
                  {uiLang === 'es' ? 'Reuniste las 5 llaves culturales con Lolo y Carol Serra.' : 'You unlocked all 5 cultural keys with Lolo & Carol Serra.'}
                </p>
              </div>
            </div>
            <button
              onClick={onResetKeys}
              className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {uiLang === 'es' ? 'Reiniciar mapa' : 'Reset map'}
            </button>
          </div>
        )}
      </div>

      {/* Active Destination Challenge Card */}
      {activeStop && (
        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/25 p-5 sm:p-7 space-y-4 shadow-md animate-pop-in">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-lolo-terracotta" />
              <h3 className="font-display text-2xl font-bold">
                {activeStop.emoji} {activeStop.city}, {activeStop.country}
              </h3>
            </div>
            <button
              onClick={() => speakSpanish(activeStop.storyEs)}
              className="w-9 h-9 rounded-full bg-lolo-emerald/15 text-lolo-emerald dark:text-gold flex items-center justify-center"
              aria-label="Listen story"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm sm:text-base opacity-85">
            {uiLang === 'es' ? activeStop.storyEs : activeStop.storyEn}
          </p>

          <div className="rounded-2xl bg-alabaster dark:bg-obsidian p-4 space-y-3">
            <p className="font-bold text-sm sm:text-base">{activeStop.questionEs}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeStop.options.map((opt, i) => {
                let cls = 'bg-surface dark:bg-obsidianSurface border-ink/15 dark:border-gold/25 hover:border-lolo-emerald';
                if (pickedOpt !== null) {
                  if (i === activeStop.correctIndex) cls = 'bg-lolo-emerald text-white border-lolo-emerald';
                  else if (i === pickedOpt) cls = 'bg-lolo-terracotta text-white border-lolo-terracotta';
                }
                return (
                  <button
                    key={i}
                    onClick={() => answerStop(i)}
                    className={`rounded-xl border-2 px-4 py-3 text-left font-bold text-sm transition-all ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {pickedOpt === activeStop.correctIndex && (
            <div className="rounded-2xl bg-lolo-emerald/10 dark:bg-gold/10 p-3.5 text-xs sm:text-sm font-medium">
              💡 {uiLang === 'es' ? activeStop.culturalFactEs : activeStop.culturalFactEn}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
