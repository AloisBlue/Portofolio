/**
 * Tiny synthesised "hacker terminal" sounds made with the Web Audio API (no audio files).
 *
 * Browsers block sound until the visitor has interacted with the site, so on a first visit
 * the clicks may be silent. Everything here fails quietly when audio is unavailable.
 */
export interface TypingSound {
  /** Asks the browser to allow sound. Works once the visitor has interacted with the page. */
  unlock: () => void;
  /** A short mechanical key click. */
  click: () => void;
  /** A soft two-tone confirmation beep. */
  beep: () => void;
  close: () => void;
}

export function createTypingSound(): TypingSound {
  let ctx: AudioContext | null = null;
  try {
    ctx = typeof AudioContext !== "undefined" ? new AudioContext() : null;
  } catch {
    ctx = null;
  }

  const ready = () => ctx !== null && ctx.state === "running";

  const tone = (
    freq: number,
    start: number,
    length: number,
    volume: number,
    type: OscillatorType,
  ) => {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.02);
  };

  return {
    unlock: () => {
      void ctx?.resume().catch(() => undefined);
    },
    click: () => {
      if (!ready() || !ctx) return;
      const t = ctx.currentTime;
      tone(1500 + Math.random() * 600, t, 0.035, 0.04, "square");
      tone(180 + Math.random() * 60, t, 0.025, 0.03, "triangle");
    },
    beep: () => {
      if (!ready() || !ctx) return;
      const t = ctx.currentTime;
      tone(880, t, 0.09, 0.05, "sine");
      tone(1320, t + 0.1, 0.12, 0.05, "sine");
    },
    close: () => {
      if (ctx && ctx.state !== "closed") void ctx.close().catch(() => undefined);
      ctx = null;
    },
  };
}
