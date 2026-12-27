let audioCtx: AudioContext | null = null;
let soundEnabled = true;
let voiceEnabled = true;

export function setSoundEnabled(v: boolean) {
  soundEnabled = v;
}
export function setVoiceEnabled(v: boolean) {
  voiceEnabled = v;
  if (!v && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function getCtx(): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function beep(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.14, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

export function playCorrect() {
  beep(523.25, 0.12, 'triangle', 0.16, 0);
  beep(659.25, 0.12, 'triangle', 0.16, 0.08);
  beep(783.99, 0.24, 'triangle', 0.18, 0.16);
}

export function playWrong() {
  beep(240, 0.18, 'sawtooth', 0.08, 0);
  beep(190, 0.26, 'sawtooth', 0.08, 0.12);
}

export function playTick() {
  beep(880, 0.04, 'sine', 0.05, 0);
}

export function playChest() {
  beep(587.33, 0.1, 'triangle', 0.15, 0);
  beep(783.99, 0.1, 'triangle', 0.15, 0.08);
  beep(987.77, 0.14, 'triangle', 0.16, 0.16);
  beep(1174.66, 0.35, 'triangle', 0.18, 0.26);
}

export function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => beep(n, i === notes.length - 1 ? 0.45 : 0.14, 'triangle', 0.16, i * 0.11));
}

export function speakSpanish(text: string, rate = 0.94) {
  if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = rate;
    utter.pitch = 1.05;
    const voices = window.speechSynthesis.getVoices();
    const esVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('es-es')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es-mx')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es'));
    if (esVoice) utter.voice = esVoice;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech errors on restricted devices
  }
}
