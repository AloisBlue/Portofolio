import type { SectionMeta } from "../sections/registry";

interface SectionImageProps {
  image: SectionMeta["image"];
  command: string;
}

/** The left-hand image of the content panel, in a glowing circuit frame. */
export function SectionImage({ image, command }: SectionImageProps) {
  return (
    <figure className="circuit-frame relative aspect-[16/10] max-h-[35vh] w-full overflow-hidden rounded-xl bg-board-900/70 md:aspect-[4/5] md:max-h-none">
      {image.src ? (
        <img src={image.src} alt={image.alt} className="size-full object-cover" decoding="async" />
      ) : (
        <div
          role="img"
          aria-label={image.alt}
          className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center"
        >
          <span className="font-mono text-sm text-glow">{`> ${command}`}</span>
          <span className="max-w-[24ch] text-sm text-ink/70">{image.alt}</span>
          <span className="font-mono text-xs text-ink/40">[ image placeholder ]</span>
        </div>
      )}
    </figure>
  );
}
