/**
 * Audio Service for FETRA Audio-Based Assessments
 * Uses Web Speech API (speechSynthesis) with a deterministic fallback timer
 * so single-listen audio questions work reliably across all browsers.
 */

export interface AudioPlayCallbacks {
  onStart?: () => void;
  onProgress?: (progress0to1: number) => void;
  onEnd?: () => void;
}

let activeTimer: number | null = null;

export function stopQuestionAudio(): void {
  if (activeTimer !== null) {
    window.clearInterval(activeTimer);
    activeTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function playQuestionAudio(
  script: string,
  durationSec: number,
  callbacks: AudioPlayCallbacks
): void {
  stopQuestionAudio();
  callbacks.onStart?.();

  const totalMs = Math.max(durationSec * 1000, 3500);
  const startTime = Date.now();
  let ended = false;

  const finish = () => {
    if (ended) return;
    ended = true;
    if (activeTimer !== null) {
      window.clearInterval(activeTimer);
      activeTimer = null;
    }
    callbacks.onProgress?.(1);
    callbacks.onEnd?.();
  };

  activeTimer = window.setInterval(() => {
    const elapsed = Date.now() - startTime;
    const ratio = Math.min(elapsed / totalMs, 1);
    callbacks.onProgress?.(ratio);
    if (ratio >= 1) {
      finish();
    }
  }, 80);

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const utterance = new SpeechSynthesisUtterance(script);
      utterance.rate = 0.94;
      utterance.pitch = 1.05;
      utterance.lang = 'en-US';
      utterance.onend = () => finish();
      utterance.onerror = () => {
        // Keep timer running as graceful fallback
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback timer already running
    }
  }
}

export function playSoftChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.14); // E5
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Ignore audio context restrictions
  }
}
