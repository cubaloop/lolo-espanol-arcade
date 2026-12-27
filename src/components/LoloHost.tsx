import React from 'react';
import { Volume2 } from 'lucide-react';
import { LoloMood } from '../types';
import { speakSpanish } from '../utils/soundAndSpeech';

const MASCOT_SRC: Record<LoloMood, string> = {
  welcome: './mascot/lolo_welcome.jpg',
  celebrate: './mascot/lolo_celebrate.jpg',
  thinking: './mascot/lolo_thinking.jpg',
  encourage: './mascot/lolo_encourage.jpg',
  explorer: './mascot/lolo_explorer.jpg'
};

interface LoloHostProps {
  mood: LoloMood;
  message: string;
  subMessage?: string;
  size?: 'sm' | 'md' | 'lg';
  speakText?: string;
}

export const LoloHost: React.FC<LoloHostProps> = ({
  mood,
  message,
  subMessage,
  size = 'md',
  speakText
}) => {
  const dim =
    size === 'sm'
      ? 'w-16 h-16 sm:w-20 sm:h-20'
      : size === 'lg'
      ? 'w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44'
      : 'w-20 h-20 sm:w-24 sm:h-24';

  const animClass =
    mood === 'celebrate' ? 'animate-hop' : 'animate-float-slow';

  return (
    <div className="flex items-center gap-3.5 sm:gap-5">
      <button
        type="button"
        onClick={() => speakSpanish(speakText || message)}
        aria-label="Listen to Lolo"
        className={`relative ${dim} shrink-0 rounded-full bg-[#FFFDF8] border-2 border-lolo-emerald/30 dark:border-gold/50 shadow-lg shadow-lolo-emerald/10 overflow-hidden p-1 transition-transform active:scale-95 hover:scale-105 ${animClass}`}
      >
        <img
          src={MASCOT_SRC[mood]}
          alt={`Lolo ${mood}`}
          className="w-full h-full object-contain rounded-full"
        />
      </button>

      <div className="relative bg-surface dark:bg-obsidianSurface border border-ink/10 dark:border-gold/20 rounded-3xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-sm max-w-xl animate-pop-in">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-lolo-emerald dark:text-gold mb-0.5">
              Lolo
            </p>
            <p className="text-sm sm:text-base font-bold text-ink dark:text-ivory leading-snug">
              {message}
            </p>
            {subMessage && (
              <p className="text-xs text-ink/65 dark:text-ivory/65 mt-1 leading-snug">
                {subMessage}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => speakSpanish(speakText || message)}
            aria-label="Play Spanish voice"
            className="shrink-0 w-8 h-8 rounded-full bg-lolo-emerald/10 dark:bg-gold/15 text-lolo-emerald dark:text-gold hover:bg-lolo-emerald hover:text-white flex items-center justify-center transition-colors"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
