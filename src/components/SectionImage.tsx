import type { SectionVisual } from "../sections/registry";

interface SectionImageProps {
  visual: SectionVisual;
}

/**
 * The left 40% of the content panel.
 * - photo: the cut-out portrait, frameless, fading into the panel at the bottom with a faint
 *   mustard rim light. Shown on every screen size.
 * - card: a themed info card (icon, headline stat, caption). Hidden on phones, where the
 *   text matters more than decoration.
 */
export function SectionImage({ visual }: SectionImageProps) {
  if (visual.type === "photo") {
    return (
      <figure className="relative mx-auto aspect-[4/5] max-h-[38vh] w-auto md:max-h-none md:w-full">
        {/* Soft warm glow behind the head so the cut-out sits in light, not on a flat void */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[12%] top-[8%] bottom-[30%] rounded-full bg-mustard/10 blur-3xl"
        />
        <img
          src={visual.src}
          alt={visual.alt}
          width={960}
          height={1200}
          decoding="async"
          fetchPriority="high"
          className={`${visual.style === "code" ? "portrait-code" : "portrait"} relative size-full object-contain object-bottom`}
        />
      </figure>
    );
  }

  const Icon = visual.icon;
  return (
    <figure className="circuit-frame relative hidden aspect-[4/5] w-full overflow-hidden rounded-xl bg-board-900/70 md:block">
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 size-56 rounded-full bg-mustard/10 blur-3xl"
      />
      <div className="relative flex size-full flex-col justify-between p-8">
        <span aria-hidden="true" />
        <Icon aria-hidden="true" strokeWidth={1} className="size-28 self-center text-ink/25" />
        <figcaption>
          <p className="font-mono text-2xl font-semibold text-ink">{visual.stat}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink/60">{visual.caption}</p>
        </figcaption>
      </div>
    </figure>
  );
}
