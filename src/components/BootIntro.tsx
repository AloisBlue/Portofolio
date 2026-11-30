import { useEffect, useRef, useState } from "react";
import { createTypingSound } from "../lib/typingSound";

const INTRO_KEY = "alois:intro-seen";
const WORD = "loading";
const BAR_STEPS = 10;

/** Skip the intro for visitors who prefer reduced motion, or who already saw it this session. */
export function shouldShowIntro(): boolean {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (reduce) return false;
  try {
    return sessionStorage.getItem(INTRO_KEY) !== "1";
  } catch {
    return true;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Storage can be blocked (private mode); the intro will simply show again.
  }
}

interface BootIntroProps {
  onDone: () => void;
}

/**
 * Hacker-movie style loader. The board and nav show on their own for a moment, then a small
 * terminal box pops in from nothing, types "loading" with key clicks, fills a progress bar,
 * beeps "ready" and shrinks away.
 * Any key, click or tap skips it.
 */
export function BootIntro({ onDone }: BootIntroProps) {
  const [typed, setTyped] = useState("");
  const [progress, setProgress] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    let finished = false;
    const timers: number[] = [];
    const sound = createTypingSound();
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => timers.push(window.setTimeout(resolve, ms)));

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(window.clearTimeout);
      sound.close();
      markIntroSeen();
      onDoneRef.current();
    };

    const run = async () => {
      sound.unlock();
      await sleep(250); // a brief glimpse of the board and nav on their own
      if (finished) return;
      setShown(true); // the box pops in from nothing
      await sleep(200);
      for (const ch of WORD) {
        await sleep(20 + Math.random() * 15);
        if (finished) return;
        setTyped((t) => t + ch);
        sound.click();
      }
      await sleep(60);
      for (let step = 0; step <= BAR_STEPS; step++) {
        if (finished) return;
        setProgress(step * 10);
        if (step > 0) sound.click();
        await sleep(28 + Math.random() * 14);
      }
      if (finished) return;
      setReady(true);
      sound.beep();
      await sleep(160);
      if (finished) return;
      setLeaving(true);
      await sleep(180);
      finish();
    };
    void run();

    const skip = () => finish();
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      finished = true;
      timers.forEach(window.clearTimeout);
      sound.close();
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  const filled = (progress ?? 0) / 10;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-24 z-50 flex flex-col items-center px-4">
      <div role="status" className="sr-only">
        {ready ? "Portfolio ready" : "Loading portfolio"}
      </div>

      {shown && (
        <div
          aria-hidden="true"
          className={[
            "boot-pop w-60 overflow-hidden rounded-md border border-glow/50 bg-board-950/90 font-mono text-xs",
            "shadow-[0_0_24px_rgb(236_234_228/0.25)] transition-[opacity,scale] duration-150",
            leaving ? "scale-90 opacity-0" : "scale-100 opacity-100",
          ].join(" ")}
        >
          <div className="flex items-center gap-1.5 border-b border-glow/20 px-3 py-1.5 text-[10px] text-ink/50">
            <span className="size-1.5 rounded-full bg-mustard" />
            <span className="size-1.5 rounded-full bg-amber" />
            <span className="ml-1">alois@portfolio:~</span>
          </div>
          <div className="space-y-1 px-3 py-2.5 text-glow">
            <p>
              <span className="text-mustard">&gt; </span>
              <span className={progress === null ? "cursor" : undefined}>{typed}</span>
            </p>
            {progress !== null && (
              <p className="text-ink/80">
                [<span className="text-mustard">{"■".repeat(filled)}</span>
                <span className="text-ink/30">{"□".repeat(BAR_STEPS - filled)}</span>]{" "}
                <span className="inline-block w-9 text-right">{progress}%</span>
              </p>
            )}
            {ready && (
              <p>
                <span className="text-mustard">&gt; </span>
                <span className="cursor">ready</span>
              </p>
            )}
          </div>
        </div>
      )}

      <p
        aria-hidden="true"
        className={[
          "mt-2 font-mono text-[10px] text-ink/40 transition-opacity duration-300",
          shown && !leaving ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        press any key to skip
      </p>
    </div>
  );
}
