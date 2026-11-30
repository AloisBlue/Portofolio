import { useEffect, useRef } from "react";

/*
 * Animated circuit-board background.
 *
 * 1. A circuit layout is generated from a fixed seed: thin traces that run only straight or at 45°,
 *    grouped into parallel "buses", ending in pads, vias, or a column of connector pads.
 * 2. The board is drawn once to an offscreen canvas. Each frame only redraws the moving pulses.
 * 3. Pulses spawn at random moments in varied patterns: a single pulse, two side by side on
 *    neighbouring lanes, one slightly ahead of the other, one following another on the same line,
 *    or a new one entering while another drains out at the far end.
 * 4. Each pulse is randomly one of two kinds: chalk white (a lighter shade of the traces) or
 *    mustard (the site's accent), which travels faster. Both have a soft glow and fading tail.
 *
 * Respects prefers-reduced-motion (static board, no pulses), pauses when the tab is hidden,
 * and regenerates on resize (debounced).
 */

interface Pt {
  x: number;
  y: number;
}

type EndKind = "pad" | "via" | "none";

interface Trace {
  pts: Pt[];
  cum: number[]; // cumulative arc length at each point
  len: number;
  bus: number;
  lane: number;
  bright: boolean;
  end: EndKind;
  flash: number; // 0..1 glow at the end point after a pulse arrives
  flashKind: PulseKind; // colour of that glow
}

type PulseKind = "chalk" | "mustard";

interface Pulse {
  kind: PulseKind;
  trace: number;
  s: number; // head position (arc length, px)
  speed: number; // px per second
  tail: number; // px
  delay: number; // seconds before it starts moving
  flashed: boolean;
}

const SEED = 20261130;

type RGB = readonly [number, number, number];

const COLORS = {
  trace: "rgba(196, 200, 208, 0.15)",
  traceBright: "rgba(222, 224, 228, 0.38)",
  pad: "rgba(232, 231, 226, 0.7)",
  via: "rgba(186, 190, 198, 0.55)",
  pulse: {
    chalk: { glow: [226, 226, 222], core: [250, 249, 245] },
    mustard: { glow: [232, 178, 58], core: [250, 212, 120] },
  } as Record<PulseKind, { glow: RGB; core: RGB }>,
};

/** Share of pulses that are mustard, and how fast each kind travels (px per second). */
const MUSTARD_SHARE = 0.32;
const SPEED: Record<PulseKind, [number, number]> = {
  chalk: [80, 200],
  mustard: [210, 340],
};

/* ---------- random + geometry helpers ---------- */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const between = (rand: () => number, min: number, max: number) => min + rand() * (max - min);

function dedupe(pts: Pt[]): Pt[] {
  const out: Pt[] = [];
  for (const p of pts) {
    const last = out.at(-1);
    if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 0.5) out.push(p);
  }
  return out;
}

function withLengths(pts: Pt[]) {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    cum.push(cum[i - 1]! + Math.hypot(b.x - a.x, b.y - a.y));
  }
  return { cum, len: cum.at(-1) ?? 0 };
}

function pointAt(t: Trace, s: number): Pt {
  const d = Math.max(0, Math.min(t.len, s));
  for (let i = 1; i < t.pts.length; i++) {
    if (t.cum[i]! >= d) {
      const a = t.pts[i - 1]!;
      const b = t.pts[i]!;
      const seg = t.cum[i]! - t.cum[i - 1]!;
      const k = seg === 0 ? 0 : (d - t.cum[i - 1]!) / seg;
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    }
  }
  return t.pts.at(-1)!;
}

/** Shifts a polyline sideways by d px, keeping 45° corners parallel (miter offset). */
function offsetPolyline(pts: Pt[], d: number): Pt[] {
  if (d === 0) return pts.map((p) => ({ ...p }));
  const normal = (a: Pt, b: Pt) => {
    const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    return { x: -(b.y - a.y) / l, y: (b.x - a.x) / l };
  };
  return pts.map((p, i) => {
    const prev = i > 0 ? normal(pts[i - 1]!, p) : null;
    const next = i < pts.length - 1 ? normal(p, pts[i + 1]!) : null;
    const n1 = prev ?? next!;
    const n2 = next ?? prev!;
    let mx = n1.x + n2.x;
    let my = n1.y + n2.y;
    const ml = Math.hypot(mx, my) || 1;
    mx /= ml;
    my /= ml;
    const k = d / Math.max(0.5, mx * n1.x + my * n1.y);
    return { x: p.x + mx * k, y: p.y + my * k };
  });
}

/** Cuts a polyline to the first `length` px of its arc. */
function truncate(pts: Pt[], length: number): Pt[] {
  const out: Pt[] = [pts[0]!];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    const seg = Math.hypot(b.x - a.x, b.y - a.y);
    if (acc + seg >= length) {
      const k = (length - acc) / seg;
      out.push({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
      return out;
    }
    acc += seg;
    out.push(b);
  }
  return out;
}

/**
 * Walks east from `start` with horizontal runs and 45° jogs, drifting toward targetY,
 * and finishes with a horizontal run that ends exactly at (endX, targetY).
 */
function walkEast(start: Pt, targetY: number, endX: number, rand: () => number): Pt[] {
  const pts: Pt[] = [{ ...start }];
  let p = { ...start };
  const roomFor = () => endX - Math.abs(targetY - p.y) - 24;

  let guard = 0;
  while (p.x < roomFor() && guard++ < 40) {
    const run = Math.min(between(rand, 30, 170), roomFor() - p.x);
    if (run > 0) {
      p = { x: p.x + run, y: p.y };
      pts.push(p);
    }
    if (p.x >= roomFor()) break;

    const dy = targetY - p.y;
    const toward = Math.sign(dy) || (rand() < 0.5 ? 1 : -1);
    const dir = rand() < 0.78 ? toward : -toward; // mostly drift toward the target
    const jog = Math.min(between(rand, 12, 90), dir === toward && dy !== 0 ? Math.abs(dy) : 90);
    if (p.x + jog < roomFor() - 10) {
      p = { x: p.x + jog, y: p.y + dir * jog };
      pts.push(p);
    }
  }

  const dy = targetY - p.y;
  if (Math.abs(dy) > 0.5) {
    p = { x: p.x + Math.abs(dy), y: targetY };
    pts.push(p);
  }
  if (p.x < endX) pts.push({ x: endX, y: targetY });
  return dedupe(pts);
}

/* ---------- board generation ---------- */

function generateBoard(W: number, H: number): Trace[] {
  const rand = mulberry32(SEED);
  const traces: Trace[] = [];
  const mobile = W < 768;
  const spacing = mobile ? 7 : 9;
  let bus = 0;

  const add = (pts: Pt[], laneIndex: number, end: EndKind, bright: boolean) => {
    const clean = dedupe(pts);
    if (clean.length < 2) return;
    const { cum, len } = withLengths(clean);
    if (len < 30) return;
    traces.push({
      pts: clean,
      cum,
      len,
      bus,
      lane: laneIndex,
      bright,
      end,
      flash: 0,
      flashKind: "chalk",
    });
  };

  // 1. Connector bus: lines from the left edge converging on a column of pads.
  const connectorX = Math.round(W * (mobile ? 0.88 : 0.67));
  const padCount = mobile ? 5 : 7;
  const padGap = Math.max(mobile ? 22 : 30, H * 0.046);
  const padTop = H * 0.52 - ((padCount - 1) * padGap) / 2;
  for (let i = 0; i < padCount; i++) {
    const targetY = padTop + i * padGap;
    const startY = Math.min(H * 0.95, Math.max(H * 0.05, targetY + between(rand, -0.3, 0.3) * H));
    add(walkEast({ x: -20, y: startY }, targetY, connectorX, rand), 0, "pad", rand() < 0.45);
    bus++;
  }

  // 2. General buses of 1-5 parallel lanes entering from the left, top or bottom edge.
  const busCount = Math.round(Math.min(46, Math.max(14, (W * H) / (mobile ? 30000 : 42000))));
  for (let b = 0; b < busCount; b++) {
    const lanes = 1 + Math.floor(rand() * rand() * 5);
    const from = rand();
    const endX = W * between(rand, 0.18, mobile ? 0.8 : 0.62);
    let lead: Pt[];

    if (from < 0.55) {
      const y = between(rand, 0.03, 0.97) * H;
      const targetY = Math.min(H * 0.97, Math.max(H * 0.03, y + between(rand, -0.25, 0.25) * H));
      lead = walkEast({ x: -20, y }, targetY, endX, rand);
    } else {
      const fromTop = from < 0.8;
      const x0 = between(rand, -0.05, 0.5) * W;
      const y0 = fromTop ? -20 : H + 20;
      const diag = between(rand, 60, H * 0.45);
      const corner = { x: x0 + diag, y: y0 + (fromTop ? diag : -diag) };
      const targetY = Math.min(H * 0.97, Math.max(H * 0.03, corner.y + between(rand, -90, 90)));
      const rest = walkEast(corner, targetY, Math.max(endX, corner.x + 60), rand);
      lead = dedupe([{ x: x0, y: y0 }, ...rest]);
    }

    const leadLen = withLengths(lead).len;
    for (let l = 0; l < lanes; l++) {
      const offset = (l - (lanes - 1) / 2) * spacing;
      let pts = offsetPolyline(lead, offset);
      // Lanes end at different points, like branches leaving a bus.
      if (l !== Math.floor(lanes / 2)) pts = truncate(pts, leadLen * between(rand, 0.5, 0.97));
      const r = rand();
      add(pts, l, r < 0.4 ? "pad" : r < 0.8 ? "via" : "none", rand() < 0.12);
    }
    bus++;
  }

  return traces;
}

/* ---------- drawing ---------- */

function paintBoard(ctx: CanvasRenderingContext2D, W: number, H: number, traces: Trace[]) {
  // Deep navy on the left, brightening to a blue glow on the right.
  const base = ctx.createLinearGradient(0, 0, W, 0);
  base.addColorStop(0, "#0b0d11");
  base.addColorStop(0.55, "#111419");
  base.addColorStop(1, "#1a1d23");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W, H * 0.55, 0, W, H * 0.55, Math.max(W, H) * 0.55);
  glow.addColorStop(0, "rgba(255, 255, 255, 0.05)");
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  for (const t of traces) {
    ctx.beginPath();
    t.pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = t.bright ? COLORS.traceBright : COLORS.trace;
    ctx.lineWidth = t.bright ? 1.5 : 1;
    ctx.stroke();
  }

  // A few thick highlighted segments, as on real boards.
  const rand = mulberry32(SEED + 1);
  for (let i = 0; i < Math.min(5, traces.length); i++) {
    const t = traces[Math.floor(rand() * traces.length)]!;
    const k = Math.floor(rand() * (t.pts.length - 1));
    const a = t.pts[k]!;
    const b = t.pts[k + 1]!;
    const segLen = Math.hypot(b.x - a.x, b.y - a.y);
    if (segLen < 40) continue;
    const from = 0.2 + rand() * 0.3;
    const to = Math.min(0.95, from + 60 / segLen + rand() * 0.3);
    ctx.beginPath();
    ctx.moveTo(a.x + (b.x - a.x) * from, a.y + (b.y - a.y) * from);
    ctx.lineTo(a.x + (b.x - a.x) * to, a.y + (b.y - a.y) * to);
    ctx.strokeStyle = COLORS.traceBright;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  for (const t of traces) {
    const p = t.pts.at(-1)!;
    if (t.end === "none") continue;
    ctx.beginPath();
    ctx.arc(p.x, p.y, t.end === "pad" ? 4 : 1.8, 0, Math.PI * 2);
    ctx.fillStyle = t.end === "pad" ? COLORS.pad : COLORS.via;
    ctx.fill();
  }
}

const rgba = (c: RGB, a: number) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

function drawPulse(ctx: CanvasRenderingContext2D, t: Trace, p: Pulse) {
  const head = Math.min(p.s, t.len);
  const tailStart = Math.max(0, p.s - p.tail);
  if (head - tailStart < 1) return;

  // The tail follows the trace through its corners.
  const path: Pt[] = [pointAt(t, tailStart)];
  for (let i = 1; i < t.pts.length; i++) {
    if (t.cum[i]! > tailStart && t.cum[i]! < head) path.push(t.pts[i]!);
  }
  const h = pointAt(t, head);
  path.push(h);

  // Brightest at the head, fading to nothing at the tail. A draining pulse dims as it leaves.
  const headAlpha = Math.max(0, 1 - (p.s - head) / p.tail);
  const tail = path[0]!;
  const stroke = (color: readonly [number, number, number], alpha: number, width: number) => {
    const g = ctx.createLinearGradient(tail.x, tail.y, h.x, h.y);
    g.addColorStop(0, rgba(color, 0));
    g.addColorStop(1, rgba(color, alpha * headAlpha));
    ctx.beginPath();
    path.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.strokeStyle = g;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  const { glow, core } = COLORS.pulse[p.kind];
  // Mustard is a deeper colour than chalk, so it gets a touch more strength to read equally well.
  const boost = p.kind === "mustard" ? 1.25 : 1;
  stroke(glow, 0.2 * boost, 5);
  stroke(core, Math.min(1, 0.7 * boost), 1.5);

  if (p.s <= t.len) {
    ctx.beginPath();
    ctx.arc(h.x, h.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = rgba(glow, 0.16 * boost);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(h.x, h.y, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = rgba(core, Math.min(1, 0.8 * boost));
    ctx.fill();
  }
}

/* ---------- component ---------- */

export function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const rand = Math.random;

    let W = 0;
    let H = 0;
    let traces: Trace[] = [];
    let busLanes = new Map<number, number[]>();
    let pulses: Pulse[] = [];
    let maxPulses = 40;
    let meanGap = 0.3;
    let untilSpawn = 0;
    const board = document.createElement("canvas");
    const boardCtx = board.getContext("2d");

    const build = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [canvas, board]) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      boardCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      traces = generateBoard(W, H);
      busLanes = new Map();
      traces.forEach((t, i) => busLanes.set(t.bus, [...(busLanes.get(t.bus) ?? []), i]));
      pulses = [];
      const mobile = W < 768;
      maxPulses = mobile ? 15 : 40;
      meanGap = mobile ? 0.55 : 0.28;

      if (boardCtx) paintBoard(boardCtx, W, H, traces);
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(board, 0, 0, W, H);
    };

    const longTraces = () => traces.map((t, i) => (t.len > 140 ? i : -1)).filter((i) => i >= 0);

    const randomKind = (): PulseKind => (rand() < MUSTARD_SHARE ? "mustard" : "chalk");

    const newPulse = (trace: number, extra: Partial<Pulse> = {}): Pulse => {
      const kind = extra.kind ?? randomKind();
      const [min, max] = SPEED[kind];
      return {
        kind,
        trace,
        s: 0,
        speed: between(rand, min, max),
        tail: between(rand, 45, 95) * (kind === "mustard" ? 1.2 : 1), // faster = longer streak
        delay: 0,
        flashed: false,
        ...extra,
      };
    };

    /** Spawns one random pattern of pulses. */
    const spawn = () => {
      const pool = longTraces();
      if (pool.length === 0 || pulses.length >= maxPulses) return;
      const pick = () => pool[Math.floor(rand() * pool.length)]!;
      const r = rand();

      if (r < 0.45) {
        // A single pulse.
        pulses.push(newPulse(pick()));
      } else if (r < 0.7) {
        // Two on neighbouring lanes: side by side, or one slightly ahead.
        const multi = [...busLanes.values()].filter((lanes) => lanes.length >= 2);
        const lanes = multi[Math.floor(rand() * multi.length)];
        if (!lanes) return void pulses.push(newPulse(pick()));
        const i = Math.floor(rand() * (lanes.length - 1));
        const first = newPulse(lanes[i]!);
        const ahead = rand() < 0.5 ? between(rand, 25, 80) : between(rand, 0, 6);
        // The partner is randomly the same kind (they travel together) or the other kind
        // (the mustard one pulls ahead).
        const kind = randomKind();
        pulses.push(
          first,
          kind === first.kind
            ? newPulse(lanes[i + 1]!, { kind, speed: first.speed, tail: first.tail, s: ahead })
            : newPulse(lanes[i + 1]!, { kind, s: ahead }),
        );
      } else if (r < 0.88) {
        // One following another along the same line.
        const trace = pick();
        const lead = newPulse(trace);
        pulses.push(
          lead,
          newPulse(trace, { kind: lead.kind, speed: lead.speed, delay: between(rand, 0.15, 0.55) }),
        );
      } else {
        // Handoff: a new pulse enters while another is draining out at the end of its line.
        const draining = pulses.find((p) => p.s > traces[p.trace]!.len * 0.7);
        pulses.push(newPulse(draining ? draining.trace : pick()));
      }
    };

    let raf = 0;
    let last = 0;
    let slowTime = 0;

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;

      // Halve the load if the device can't keep up (under ~30 fps for 2 s).
      slowTime = dt > 0.034 ? slowTime + dt : Math.max(0, slowTime - dt);
      if (slowTime > 2 && maxPulses > 6) {
        maxPulses = Math.floor(maxPulses / 2);
        slowTime = 0;
      }

      untilSpawn -= dt;
      while (untilSpawn <= 0) {
        spawn();
        untilSpawn += -Math.log(1 - rand()) * meanGap; // random, uneven gaps
      }

      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(board, 0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      pulses = pulses.filter((p) => {
        const t = traces[p.trace]!;
        if (p.delay > 0) {
          p.delay -= dt;
          return true;
        }
        p.s += p.speed * dt;
        if (!p.flashed && p.s >= t.len) {
          p.flashed = true;
          t.flash = 1;
          t.flashKind = p.kind;
        }
        drawPulse(ctx, t, p);
        return p.s - p.tail < t.len;
      });

      for (const t of traces) {
        if (t.flash <= 0) continue;
        if (t.end !== "none") {
          const e = t.pts.at(-1)!;
          ctx.beginPath();
          ctx.arc(e.x, e.y, 4 + 8 * t.flash, 0, Math.PI * 2);
          ctx.fillStyle = rgba(COLORS.pulse[t.flashKind].glow, 0.35 * t.flash);
          ctx.fill();
        }
        t.flash = Math.max(0, t.flash - dt * 2.5);
      }

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduceMotion || raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    build();
    start();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        // Ignore small height changes from mobile browser toolbars showing and hiding.
        if (window.innerWidth === W && Math.abs(window.innerHeight - H) < 120) return;
        build();
      }, 200);
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
