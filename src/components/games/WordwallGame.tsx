import React, { useState, useMemo } from 'react';
import { ArrowLeft, Volume2, RotateCcw, Sparkles, CheckCircle2, Trash2 } from 'lucide-react';
import { Deck, UiLang, LoloMood, VocabItem } from '../../types';
import { LoloHost } from '../LoloHost';
import { playCorrect, playWrong, playTick, playFanfare, speakSpanish } from '../../utils/soundAndSpeech';

interface Props {
  deck: Deck;
  uiLang: UiLang;
  onExit: () => void;
  onEarn: (xp: number, gold: number, streak: number) => void;
}

type SubMode = 'wheel' | 'match' | 'unjumble';

const WHEEL_COLORS = ['#168A5C', '#D94E34', '#1AA6A0', '#D99B26', '#7A5A1E', '#3A6B88', '#B85A4A', '#2D7D5B'];

function shuffle<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export const WordwallGame: React.FC<Props> = ({ deck, uiLang, onExit, onEarn }) => {
  const [subMode, setSubMode] = useState<SubMode>('wheel');
  const [mood, setMood] = useState<LoloMood>('welcome');
  const [msg, setMsg] = useState(
    uiLang === 'es' ? 'Elige Ruleta, Empareja u Ordena la Frase.' : 'Pick Spin the Wheel, Match-Up, or Unjumble!'
  );

  // ---- WHEEL STATE ----
  const [wheelItems, setWheelItems] = useState<VocabItem[]>(deck.items);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landed, setLanded] = useState<VocabItem | null>(null);
  const [revealAnswer, setRevealAnswer] = useState(false);

  // ---- MATCH STATE ----
  const matchPool = useMemo(() => deck.items.slice(0, 6), [deck]);
  const [leftOrder, setLeftOrder] = useState<VocabItem[]>(() => shuffle(matchPool));
  const [rightOrder, setRightOrder] = useState<VocabItem[]>(() => shuffle(matchPool));
  const [selEs, setSelEs] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchErrors, setMatchErrors] = useState(0);

  // ---- UNJUMBLE STATE ----
  const [uIdx, setUIdx] = useState(0);
  const currentSentenceItem = deck.items[uIdx % deck.items.length];
  const targetWords = useMemo(
    () => currentSentenceItem.exampleEs.replace(/[.!?¡¿]/g, '').split(/\s+/).filter(Boolean),
    [currentSentenceItem]
  );
  const [bank, setBank] = useState<{ id: number; word: string }[]>(() =>
    shuffle(targetWords.map((word, id) => ({ id, word })))
  );
  const [picked, setPicked] = useState<{ id: number; word: string }[]>([]);
  const [uSolved, setUSolved] = useState(false);

  const resetUnjumbleFor = (newIdx: number) => {
    const it = deck.items[newIdx % deck.items.length];
    const words = it.exampleEs.replace(/[.!?¡¿]/g, '').split(/\s+/).filter(Boolean);
    setUIdx(newIdx);
    setBank(shuffle(words.map((word, id) => ({ id, word }))));
    setPicked([]);
    setUSolved(false);
  };

  // SPIN HANDLER
  const spinWheel = () => {
    if (spinning || wheelItems.length === 0) return;
    setSpinning(true);
    setLanded(null);
    setRevealAnswer(false);
    setMood('thinking');
    setMsg(uiLang === 'es' ? '¡Girando la ruleta mágica!' : 'Spinning the magic wheel!');
    const n = wheelItems.length;
    const winIdx = Math.floor(Math.random() * n);
    const sliceDeg = 360 / n;
    const targetDeg = 360 - (winIdx * sliceDeg + sliceDeg / 2);
    const nextRot = rotation + 1440 + ((targetDeg - (rotation % 360) + 360) % 360);
    setRotation(nextRot);
    playTick();
    setTimeout(() => playTick(), 500);
    setTimeout(() => playTick(), 1000);
    setTimeout(() => {
      setSpinning(false);
      const item = wheelItems[winIdx];
      setLanded(item);
      setMood('celebrate');
      setMsg(uiLang === 'es' ? `¡Te tocó: ${item.es}!` : `You landed on: ${item.es}!`);
      speakSpanish(item.es);
      playCorrect();
      onEarn(15, 25, 1);
    }, 2600);
  };

  // MATCH HANDLER
  const handleMatchRight = (enId: string) => {
    if (!selEs || matchedIds.includes(enId)) return;
    if (selEs === enId) {
      playCorrect();
      const it = matchPool.find((x) => x.id === enId);
      if (it) speakSpanish(it.es);
      const nextMatched = [...matchedIds, enId];
      setMatchedIds(nextMatched);
      setSelEs(null);
      if (nextMatched.length === matchPool.length) {
        playFanfare();
        setMood('celebrate');
        setMsg(uiLang === 'es' ? '¡Todas las parejas completas!' : 'All pairs matched!');
        onEarn(60, 120, matchPool.length);
      } else {
        setMood('celebrate');
        setMsg(uiLang === 'es' ? '¡Pareja perfecta!' : 'Perfect match!');
      }
    } else {
      playWrong();
      setMatchErrors((e) => e + 1);
      setMood('encourage');
      setMsg(uiLang === 'es' ? 'Intenta otra pareja, ¡tú puedes!' : 'Try another pair, you got this!');
      setSelEs(null);
    }
  };

  const resetMatch = () => {
    setLeftOrder(shuffle(matchPool));
    setRightOrder(shuffle(matchPool));
    setMatchedIds([]);
    setSelEs(null);
    setMatchErrors(0);
    setMood('welcome');
  };

  // UNJUMBLE HANDLER
  const pickWord = (chip: { id: number; word: string }) => {
    if (uSolved) return;
    const nextPicked = [...picked, chip];
    setPicked(nextPicked);
    setBank(bank.filter((x) => x.id !== chip.id));
    if (nextPicked.length === targetWords.length) {
      const built = nextPicked.map((x) => x.word).join(' ').toLowerCase();
      const target = targetWords.join(' ').toLowerCase();
      if (built === target) {
        playFanfare();
        setUSolved(true);
        setMood('celebrate');
        setMsg(uiLang === 'es' ? '¡Frase ordenada perfectamente!' : 'Sentence built perfectly!');
        speakSpanish(currentSentenceItem.exampleEs);
        onEarn(45, 90, 1);
      } else {
        playWrong();
        setMood('encourage');
        setMsg(uiLang === 'es' ? 'Casi — toca una palabra para moverla.' : 'Almost — tap a word to reorder it.');
      }
    }
  };

  const returnWord = (chip: { id: number; word: string }) => {
    if (uSolved) return;
    setPicked(picked.filter((x) => x.id !== chip.id));
    setBank([...bank, chip]);
  };

  // SVG wheel slices
  const sliceCount = Math.max(1, wheelItems.length);
  const sliceAngle = 360 / sliceCount;

  const renderWheelSlices = () =>
    wheelItems.map((item, i) => {
      const startDeg = i * sliceAngle - 90;
      const endDeg = (i + 1) * sliceAngle - 90;
      const rad = (d: number) => (d * Math.PI) / 180;
      const x1 = 150 + 140 * Math.cos(rad(startDeg));
      const y1 = 150 + 140 * Math.sin(rad(startDeg));
      const x2 = 150 + 140 * Math.cos(rad(endDeg));
      const y2 = 150 + 140 * Math.sin(rad(endDeg));
      const largeArc = sliceAngle > 180 ? 1 : 0;
      const midDeg = startDeg + sliceAngle / 2;
      const tx = 150 + 92 * Math.cos(rad(midDeg));
      const ty = 150 + 92 * Math.sin(rad(midDeg));
      return (
        <g key={item.id}>
          <path
            d={`M150,150 L${x1},${y1} A140,140 0 ${largeArc} 1 ${x2},${y2} Z`}
            fill={WHEEL_COLORS[i % WHEEL_COLORS.length]}
            stroke="#FFFDF8"
            strokeWidth="2.5"
          />
          <text
            x={tx}
            y={ty}
            fill="#ffffff"
            fontSize="11"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(${midDeg}, ${tx}, ${ty})`}
          >
            {item.emoji} {item.es.slice(0, 12)}
          </text>
        </g>
      );
    });

  return (
    <div className="space-y-5 animate-pop-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onExit} className="inline-flex items-center gap-1.5 text-sm font-bold opacity-75 hover:opacity-100">
          <ArrowLeft className="w-4 h-4" /> {uiLang === 'es' ? 'Volver al Lobby' : 'Back to Lobby'}
        </button>

        <div className="inline-flex p-1 rounded-full bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 gap-1">
          {([
            ['wheel', uiLang === 'es' ? '🎡 Ruleta' : '🎡 Wheel'],
            ['match', uiLang === 'es' ? '🧩 Empareja' : '🧩 Match-Up'],
            ['unjumble', uiLang === 'es' ? '🔀 Ordena' : '🔀 Unjumble']
          ] as [SubMode, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setSubMode(id)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                subMode === id
                  ? 'bg-lolo-emerald text-white shadow'
                  : 'text-ink/70 dark:text-ivory/70 hover:text-ink dark:hover:text-ivory'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <LoloHost mood={mood} message={msg} size="sm" speakText={landed?.es || currentSentenceItem.exampleEs} />

      {/* ===== SUBMODE 1: SPIN THE WHEEL ===== */}
      {subMode === 'wheel' && (
        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-5 sm:p-8 flex flex-col lg:flex-row items-center gap-8">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 shrink-0">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 text-3xl drop-shadow">🔻</div>
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full drop-shadow-lg"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: spinning ? 'transform 2.5s cubic-bezier(0.18, 0.89, 0.22, 1)' : 'none'
              }}
            >
              {wheelItems.length > 0 ? renderWheelSlices() : <circle cx="150" cy="150" r="140" fill="#168A5C" />}
              <circle cx="150" cy="150" r="24" fill="#FFFDF8" stroke="#14201B" strokeWidth="3" />
              <text x="150" y="155" textAnchor="middle" fontSize="18">🦜</text>
            </svg>
          </div>

          <div className="flex-1 w-full text-center lg:text-left space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold">{deck.titleEs}</h3>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
              <button
                onClick={spinWheel}
                disabled={spinning || wheelItems.length === 0}
                className="px-7 py-3 rounded-full bg-lolo-terracotta hover:bg-[#c03e27] disabled:opacity-50 text-white font-bold shadow-md transition-transform active:scale-95"
              >
                <Sparkles className="w-4 h-4 inline mr-1.5" />
                {uiLang === 'es' ? '¡Girar Ruleta!' : 'Spin the Wheel!'}
              </button>
              {wheelItems.length < deck.items.length && (
                <button
                  onClick={() => { setWheelItems(deck.items); setLanded(null); }}
                  className="px-4 py-3 rounded-full border border-ink/20 dark:border-gold/30 text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" /> {uiLang === 'es' ? 'Restaurar' : 'Reset'}
                </button>
              )}
            </div>

            {landed && (
              <div className="rounded-2xl bg-alabaster dark:bg-obsidian border border-ink/10 dark:border-gold/20 p-5 space-y-3 animate-pop-in">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-2xl font-display font-bold">
                    {landed.emoji} {landed.es}
                  </div>
                  <button
                    onClick={() => speakSpanish(landed.es)}
                    className="w-9 h-9 rounded-full bg-lolo-emerald text-white flex items-center justify-center shrink-0"
                    aria-label="Listen"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm italic opacity-80">“{landed.exampleEs}”</p>
                {revealAnswer ? (
                  <p className="text-base font-bold text-lolo-emerald dark:text-gold">
                    {landed.en} · <span className="font-normal text-xs opacity-80">{landed.hint}</span>
                  </p>
                ) : (
                  <button
                    onClick={() => setRevealAnswer(true)}
                    className="px-4 py-2 rounded-full bg-ink dark:bg-gold text-white dark:text-ink text-xs font-bold"
                  >
                    {uiLang === 'es' ? 'Ver Traducción y Pista' : 'Reveal Translation & Hint'}
                  </button>
                )}
                {wheelItems.length > 1 && (
                  <button
                    onClick={() => {
                      setWheelItems((prev) => prev.filter((x) => x.id !== landed.id));
                      setLanded(null);
                    }}
                    className="ml-2 px-3 py-2 rounded-full text-xs font-bold text-lolo-terracotta hover:bg-lolo-terracotta/10 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> {uiLang === 'es' ? 'Eliminar usada' : 'Eliminate'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== SUBMODE 2: MATCH-UP ===== */}
      {subMode === 'match' && (
        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
            <span>{matchedIds.length}/{matchPool.length} {uiLang === 'es' ? 'parejas' : 'matched'} · {uiLang === 'es' ? 'Errores' : 'Errors'}: {matchErrors}</span>
            <button onClick={resetMatch} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-ink/20 dark:border-gold/30 hover:bg-alabaster dark:hover:bg-obsidian">
              <RotateCcw className="w-3.5 h-3.5" /> {uiLang === 'es' ? 'Reiniciar' : 'Restart'}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <div className="space-y-2.5">
              {leftOrder.map((it) => {
                const done = matchedIds.includes(it.id);
                const active = selEs === it.id;
                return (
                  <button
                    key={it.id}
                    disabled={done}
                    onClick={() => { setSelEs(it.id); speakSpanish(it.es); }}
                    className={`w-full rounded-2xl px-3.5 py-3.5 text-left font-bold text-sm sm:text-base border-2 transition-all ${
                      done
                        ? 'bg-emerald-500/15 border-emerald-500/40 opacity-60 line-through'
                        : active
                        ? 'bg-lolo-emerald text-white border-lolo-emerald shadow-md scale-[1.02]'
                        : 'bg-alabaster dark:bg-obsidian border-ink/10 dark:border-gold/20 hover:border-lolo-emerald'
                    }`}
                  >
                    {it.emoji} {it.es}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2.5">
              {rightOrder.map((it) => {
                const done = matchedIds.includes(it.id);
                return (
                  <button
                    key={it.id}
                    disabled={done || !selEs}
                    onClick={() => handleMatchRight(it.id)}
                    className={`w-full rounded-2xl px-3.5 py-3.5 text-left font-semibold text-sm sm:text-base border-2 transition-all ${
                      done
                        ? 'bg-emerald-500/15 border-emerald-500/40 opacity-60'
                        : selEs
                        ? 'bg-alabaster dark:bg-obsidian border-lolo-terracotta/40 hover:border-lolo-terracotta hover:bg-lolo-terracotta/10'
                        : 'bg-alabaster/60 dark:bg-obsidian/60 border-ink/10 dark:border-gold/15 opacity-75'
                    }`}
                  >
                    {done && <CheckCircle2 className="w-4 h-4 inline mr-1 text-emerald-600" />}
                    {it.en}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===== SUBMODE 3: UNJUMBLE ===== */}
      {subMode === 'unjumble' && (
        <div className="rounded-3xl bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-lolo-emerald dark:text-gold">
                {uiLang === 'es' ? 'Ordena la frase en español' : 'Build the Spanish sentence'}
              </p>
              <p className="text-base sm:text-lg font-bold mt-0.5">
                {currentSentenceItem.emoji} {currentSentenceItem.en}
              </p>
            </div>
            <button
              onClick={() => speakSpanish(currentSentenceItem.exampleEs)}
              className="w-10 h-10 rounded-full bg-lolo-emerald/15 text-lolo-emerald dark:text-gold flex items-center justify-center shrink-0"
              aria-label="Hear hint"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* Answer Tray */}
          <div className="min-h-[76px] rounded-2xl bg-alabaster dark:bg-obsidian border-2 border-dashed border-lolo-emerald/40 p-3 flex flex-wrap gap-2 items-center">
            {picked.length === 0 && (
              <span className="text-xs opacity-50">{uiLang === 'es' ? 'Toca las palabras abajo...' : 'Tap words below...'}</span>
            )}
            {picked.map((chip) => (
              <button
                key={chip.id}
                onClick={() => returnWord(chip)}
                className="px-3.5 py-2 rounded-xl bg-lolo-emerald text-white font-bold text-sm shadow-sm active:scale-95"
              >
                {chip.word}
              </button>
            ))}
          </div>

          {/* Word Bank */}
          <div className="flex flex-wrap gap-2">
            {bank.map((chip) => (
              <button
                key={chip.id}
                onClick={() => pickWord(chip)}
                className="px-3.5 py-2 rounded-xl bg-surface dark:bg-obsidianSurface border-2 border-ink/15 dark:border-gold/30 font-bold text-sm hover:border-lolo-terracotta active:scale-95 transition-all"
              >
                {chip.word}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-ink/10 dark:border-gold/15">
            <span className="text-xs opacity-70">{currentSentenceItem.hint}</span>
            <button
              onClick={() => resetUnjumbleFor(uIdx + 1)}
              className="px-5 py-2.5 rounded-full bg-ink dark:bg-gold text-white dark:text-ink font-bold text-sm"
            >
              {uSolved ? (uiLang === 'es' ? 'Siguiente Frase →' : 'Next Sentence →') : (uiLang === 'es' ? 'Saltar →' : 'Skip →')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
