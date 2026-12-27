import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Volume2, Trophy, Shield, Flame, Sparkles, Users, RotateCcw } from 'lucide-react';
import { Deck, UiLang, LoloMood } from '../../types';
import { LoloHost } from '../LoloHost';
import { playCorrect, playWrong, playChest, playFanfare, playTick, speakSpanish } from '../../utils/soundAndSpeech';

interface Props {
  deck: Deck;
  uiLang: UiLang;
  onExit: () => void;
  onEarn: (xp: number, gold: number, streak: number) => void;
}

const TILE_STYLES = [
  'bg-[#D94E34] hover:bg-[#c14129] text-white border-[#a83621]',
  'bg-[#1AA6A0] hover:bg-[#148a85] text-white border-[#0e6b67]',
  'bg-[#D99B26] hover:bg-[#bf871c] text-white border-[#996b12]',
  'bg-[#168A5C] hover:bg-[#11704a] text-white border-[#0c5437]'
];
const TILE_SHAPES = ['▲', '◆', '●', '■'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const KahootBlooketGame: React.FC<Props> = ({ deck, uiLang, onExit, onEarn }) => {
  const [teamMode, setTeamMode] = useState(false);
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selected, setSelected] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [gold, setGold] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [hasShield, setHasShield] = useState(false);
  const [teamScores, setTeamScores] = useState<[number, number]>([0, 0]);
  const [chestOpen, setChestOpen] = useState(false);
  const [chestReward, setChestReward] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [mood, setMood] = useState<LoloMood>('welcome');
  const [loloMsg, setLoloMsg] = useState(
    uiLang === 'es' ? '¡Prepárate para el reto rápido con cofres de oro!' : 'Get ready for the fast quiz blitz & golden chests!'
  );

  const questions = useMemo(() => {
    const items = shuffle(deck.items);
    return items.map((item) => {
      const others = shuffle(deck.items.filter((x) => x.id !== item.id))
        .slice(0, 3)
        .map((x) => x.en);
      const opts = shuffle([item.en, ...others]);
      return { item, options: opts, correctIdx: opts.indexOf(item.en) };
    });
  }, [deck]);

  const current = questions[idx];
  const activeTeam = idx % 2;

  useEffect(() => {
    if (!started || finished || selected !== null || chestOpen) return;
    if (timeLeft <= 0) {
      handleSelect(-1);
      return;
    }
    const t = setTimeout(() => {
      if (timeLeft <= 4) playTick();
      setTimeLeft((s) => s - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [started, finished, selected, chestOpen, timeLeft]);

  const startGame = (withTeams: boolean) => {
    setTeamMode(withTeams);
    setStarted(true);
    setIdx(0);
    setTimeLeft(15);
    setSelected(null);
    setStreak(0);
    setBestStreak(0);
    setScore(0);
    setGold(0);
    setMultiplier(1);
    setHasShield(false);
    setTeamScores([0, 0]);
    setChestOpen(false);
    setChestReward(null);
    setFinished(false);
    setMood('thinking');
    setLoloMsg(uiLang === 'es' ? '¡Escucha y elige rápido!' : 'Listen and pick fast!');
    if (questions[0]) speakSpanish(questions[0].item.es);
  };

  const handleSelect = (optIdx: number) => {
    if (selected !== null || !current) return;
    setSelected(optIdx);
    const isRight = optIdx === current.correctIdx;

    if (isRight) {
      playCorrect();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      const gainedPts = (100 + timeLeft * 10) * multiplier;
      const gainedGold = (60 + nextStreak * 15) * multiplier;
      setScore((s) => s + gainedPts);
      setGold((g) => g + gainedGold);
      if (teamMode) {
        setTeamScores((prev) =>
          activeTeam === 0 ? [prev[0] + gainedPts, prev[1]] : [prev[0], prev[1] + gainedPts]
        );
      }
      setMood('celebrate');
      setLoloMsg(
        uiLang === 'es'
          ? `¡Brillante! +${gainedGold} oro · Racha x${nextStreak}`
          : `Brilliant! +${gainedGold} gold · Streak x${nextStreak}`
      );
      speakSpanish(current.item.es);
    } else {
      playWrong();
      if (hasShield) {
        setHasShield(false);
        setMood('encourage');
        setLoloMsg(
          uiLang === 'es'
            ? `¡Tu Escudo Lolo salvó tu racha! Era: ${current.item.en}`
            : `Your Lolo Shield saved your streak! It was: ${current.item.en}`
        );
      } else {
        setStreak(0);
        setMultiplier(1);
        setMood('encourage');
        setLoloMsg(
          uiLang === 'es'
            ? `¡Casi! Respuesta correcta: ${current.item.en}`
            : `Almost! Correct answer: ${current.item.en}`
        );
      }
    }
  };

  const openChestPick = () => {
    playChest();
    const roll = Math.random();
    if (roll < 0.35) {
      setGold((g) => g + 250);
      setChestReward(uiLang === 'es' ? '+250 Oro del Tesoro 🪙' : '+250 Treasure Gold 🪙');
    } else if (roll < 0.7) {
      setMultiplier(2);
      setChestReward(uiLang === 'es' ? '¡Multiplicador x2 Activado! ⚡' : 'x2 Multiplier Activated! ⚡');
    } else {
      setHasShield(true);
      setGold((g) => g + 100);
      setChestReward(uiLang === 'es' ? '¡Escudo de Racha + 100 Oro! 🛡️' : 'Streak Shield + 100 Gold! 🛡️');
    }
    setMood('celebrate');
    setLoloMsg(uiLang === 'es' ? '¡Cofre desbloqueado!' : 'Chest unlocked!');
  };

  const goNext = () => {
    // Every 3 correct answers, show Blooket-style Treasure Chest
    if (selected === current.correctIdx && streak > 0 && streak % 3 === 0 && !chestOpen && idx + 1 < questions.length) {
      setChestOpen(true);
      setChestReward(null);
      return;
    }
    proceedQuestion();
  };

  const proceedQuestion = () => {
    setChestOpen(false);
    setChestReward(null);
    if (idx + 1 >= questions.length) {
      setFinished(true);
      playFanfare();
      setMood('celebrate');
      setLoloMsg(uiLang === 'es' ? '¡Victoria total! ¡Eres imparable!' : 'Total victory! You are unstoppable!');
      onEarn(Math.max(50, Math.round(score / 8)), gold, bestStreak);
      return;
    }
    const nextIdx = idx + 1;
    setIdx(nextIdx);
    setSelected(null);
    setTimeLeft(15);
    setMood('thinking');
    setLoloMsg(
      teamMode
        ? nextIdx % 2 === 0
          ? uiLang === 'es' ? 'Turno de Equipo Sol ☀️' : 'Team Sun turn ☀️'
          : uiLang === 'es' ? 'Turno de Equipo Luna 🌙' : 'Team Moon turn 🌙'
        : uiLang === 'es' ? '¿Cuál es el significado correcto?' : 'What is the right meaning?'
    );
    speakSpanish(questions[nextIdx].item.es);
  };

  if (!started) {
    return (
      <div className="space-y-6 animate-pop-in">
        <button onClick={onExit} className="inline-flex items-center gap-2 text-sm font-bold text-ink/70 dark:text-ivory/70 hover:text-ink dark:hover:text-ivory">
          <ArrowLeft className="w-4 h-4" /> {uiLang === 'es' ? 'Volver al Lobby' : 'Back to Lobby'}
        </button>

        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-6 sm:p-8 shadow-sm space-y-6">
          <LoloHost
            mood="welcome"
            size="lg"
            message={uiLang === 'es' ? `Lolo Blitz & Gold Quest: ${deck.titleEs}` : `Lolo Blitz & Gold Quest: ${deck.titleEn}`}
            subMessage={uiLang === 'es' ? 'Estilo Kahoot! + cofres misteriosos estilo Blooket' : 'Kahoot!-style speed quiz + Blooket mystery chests'}
            speakText={`¡Vamos a jugar ${deck.titleEs}!`}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button
              onClick={() => startGame(false)}
              className="rounded-2xl bg-lolo-emerald hover:bg-[#12734d] text-white p-5 text-left shadow-md transition-transform active:scale-95"
            >
              <Sparkles className="w-6 h-6 mb-2" />
              <div className="font-display text-xl font-bold">{uiLang === 'es' ? 'Modo Individual' : 'Solo Quest'}</div>
              <p className="text-xs text-white/85 mt-1">{uiLang === 'es' ? 'Racha, oro y cofres sorpresa.' : 'Streaks, gold & surprise chests.'}</p>
            </button>

            <button
              onClick={() => startGame(true)}
              className="rounded-2xl bg-lolo-terracotta hover:bg-[#bf4029] text-white p-5 text-left shadow-md transition-transform active:scale-95"
            >
              <Users className="w-6 h-6 mb-2" />
              <div className="font-display text-xl font-bold">{uiLang === 'es' ? 'Batalla 2 Equipos' : '2-Team Battle'}</div>
              <p className="text-xs text-white/85 mt-1">{uiLang === 'es' ? 'Equipo Sol vs Equipo Luna (ideal en clase).' : 'Team Sun vs Team Moon (great in class).'}</p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-6 sm:p-10 text-center space-y-6 animate-pop-in">
        <div className="flex justify-center">
          <LoloHost mood="celebrate" size="lg" message={loloMsg} speakText="¡Felicidades! Eres un campeón del español." />
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
          <div className="rounded-2xl bg-alabaster dark:bg-obsidian p-4">
            <Trophy className="w-5 h-5 mx-auto text-lolo-sun mb-1" />
            <div className="font-display text-2xl font-bold">{score}</div>
            <div className="text-[11px] uppercase tracking-wider opacity-65">PTS</div>
          </div>
          <div className="rounded-2xl bg-alabaster dark:bg-obsidian p-4">
            <div className="text-lg mb-0.5">🪙</div>
            <div className="font-display text-2xl font-bold">{gold}</div>
            <div className="text-[11px] uppercase tracking-wider opacity-65">{uiLang === 'es' ? 'Oro' : 'Gold'}</div>
          </div>
          <div className="rounded-2xl bg-alabaster dark:bg-obsidian p-4">
            <Flame className="w-5 h-5 mx-auto text-lolo-terracotta mb-1" />
            <div className="font-display text-2xl font-bold">{bestStreak}</div>
            <div className="text-[11px] uppercase tracking-wider opacity-65">{uiLang === 'es' ? 'Racha' : 'Streak'}</div>
          </div>
        </div>

        {teamMode && (
          <div className="max-w-sm mx-auto rounded-2xl bg-alabaster dark:bg-obsidian p-4 flex items-center justify-around font-bold">
            <span>☀️ Sol: {teamScores[0]}</span>
            <span>🌙 Luna: {teamScores[1]}</span>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => startGame(teamMode)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-lolo-emerald text-white font-bold shadow-md hover:scale-105 transition-transform"
          >
            <RotateCcw className="w-4 h-4" /> {uiLang === 'es' ? 'Jugar Otra Vez' : 'Play Again'}
          </button>
          <button
            onClick={onExit}
            className="px-6 py-3 rounded-full border border-ink/20 dark:border-gold/30 font-bold hover:bg-alabaster dark:hover:bg-obsidian"
          >
            {uiLang === 'es' ? 'Volver al Lobby' : 'Back to Lobby'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-5 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button onClick={onExit} className="inline-flex items-center gap-1.5 text-sm font-bold opacity-75 hover:opacity-100">
          <ArrowLeft className="w-4 h-4" /> {uiLang === 'es' ? 'Salir' : 'Exit'}
        </button>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
          <span className="px-3 py-1 rounded-full bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20">
            {idx + 1}/{questions.length}
          </span>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
            🪙 {gold}
          </span>
          {multiplier > 1 && (
            <span className="px-2.5 py-1 rounded-full bg-lolo-terracotta text-white">x{multiplier}</span>
          )}
          {hasShield && (
            <span className="px-2.5 py-1 rounded-full bg-lolo-turquoise text-white inline-flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-lolo-emerald/15 text-lolo-emerald dark:text-gold inline-flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" /> {streak}
          </span>
        </div>
      </div>

      {teamMode && (
        <div className="flex items-center justify-center gap-3 text-xs sm:text-sm font-bold">
          <span className={`px-4 py-1.5 rounded-full transition-all ${activeTeam === 0 ? 'bg-amber-400 text-ink scale-105 shadow' : 'bg-surface dark:bg-obsidianSurface opacity-60'}`}>
            ☀️ Sol: {teamScores[0]}
          </span>
          <span className={`px-4 py-1.5 rounded-full transition-all ${activeTeam === 1 ? 'bg-indigo-600 text-white scale-105 shadow' : 'bg-surface dark:bg-obsidianSurface opacity-60'}`}>
            🌙 Luna: {teamScores[1]}
          </span>
        </div>
      )}

      <LoloHost mood={mood} message={loloMsg} size="sm" speakText={current.item.es} />

      {chestOpen ? (
        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border-2 border-lolo-sun p-6 sm:p-8 text-center space-y-5 shadow-lg animate-pop-in">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-brass dark:text-gold">
            {uiLang === 'es' ? '¡Cofre del Tesoro de Lolo!' : 'Lolo Treasure Chest!'}
          </h3>
          {!chestReward ? (
            <>
              <p className="text-sm opacity-75">{uiLang === 'es' ? 'Elige un cofre secreto por tu racha de 3:' : 'Pick a mystery chest for your 3-streak:'}</p>
              <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-md mx-auto">
                {[0, 1, 2].map((c) => (
                  <button
                    key={c}
                    onClick={openChestPick}
                    className="rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 border-2 border-amber-700/30 py-6 sm:py-8 text-4xl sm:text-5xl shadow-lg hover:-translate-y-1 transition-transform active:scale-95"
                  >
                    🎁
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="text-3xl sm:text-4xl font-display font-bold text-lolo-emerald dark:text-gold">{chestReward}</div>
              <button
                onClick={proceedQuestion}
                className="px-7 py-3 rounded-full bg-lolo-emerald text-white font-bold shadow-md hover:scale-105 transition-transform"
              >
                {uiLang === 'es' ? 'Seguir Jugando →' : 'Continue Playing →'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-5 sm:p-7 shadow-sm space-y-5">
          {/* Timer bar */}
          <div className="w-full h-2.5 rounded-full bg-ink/10 dark:bg-ivory/10 overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 linear ${timeLeft <= 4 ? 'bg-lolo-terracotta' : 'bg-lolo-emerald'}`}
              style={{ width: `${(timeLeft / 15) * 100}%` }}
            />
          </div>

          <div className="text-center space-y-2 py-2">
            <div className="text-5xl sm:text-6xl">{current.item.emoji}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink dark:text-ivory">
              {current.item.es}
            </h2>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => speakSpanish(current.item.es)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lolo-emerald/10 text-lolo-emerald dark:text-gold text-xs font-bold hover:bg-lolo-emerald hover:text-white transition-colors"
              >
                <Volume2 className="w-3.5 h-3.5" /> {uiLang === 'es' ? 'Escuchar' : 'Listen'}
              </button>
              <span className="text-xs font-bold opacity-55">⏱ {timeLeft}s</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options.map((opt, i) => {
              let cls = TILE_STYLES[i];
              if (selected !== null) {
                if (i === current.correctIdx) {
                  cls = 'bg-emerald-600 text-white border-emerald-800 ring-4 ring-emerald-300/60';
                } else if (i === selected) {
                  cls = 'bg-rose-700 text-white border-rose-900 opacity-90';
                } else {
                  cls = 'bg-ink/10 dark:bg-ivory/10 text-ink/40 dark:text-ivory/40 border-transparent';
                }
              }
              return (
                <button
                  key={i}
                  disabled={selected !== null}
                  onClick={() => handleSelect(i)}
                  className={`rounded-2xl border-b-4 px-5 py-4 sm:py-5 text-left font-bold text-base sm:text-lg flex items-center gap-3 transition-all active:translate-y-0.5 ${cls}`}
                >
                  <span className="w-8 h-8 rounded-xl bg-black/15 flex items-center justify-center text-sm shrink-0">
                    {TILE_SHAPES[i]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-ink/10 dark:border-gold/15">
              <p className="text-xs sm:text-sm opacity-80 italic">
                “{current.item.exampleEs}”
              </p>
              <button
                onClick={goNext}
                className="shrink-0 px-6 py-2.5 rounded-full bg-ink dark:bg-gold text-white dark:text-ink font-bold text-sm hover:scale-105 transition-transform"
              >
                {idx + 1 >= questions.length
                  ? uiLang === 'es' ? 'Ver Resultados 🏆' : 'See Results 🏆'
                  : uiLang === 'es' ? 'Siguiente →' : 'Next →'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
