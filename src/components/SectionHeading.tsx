import type { ReactNode } from "react";
import { getSection, type SectionId } from "../sections/registry";

interface SectionHeadingProps {
  id: SectionId;
  children: ReactNode;
}

/** Terminal-style label plus the section's heading. The heading can take focus after a switch. */
export function SectionHeading({ id, children }: SectionHeadingProps) {
  const { command } = getSection(id);
  return (
    <div className="mb-6">
      <p
        className="mb-3 inline-block rounded border border-mustard/80 bg-mustard/10 px-2 py-0.5 font-mono text-xs font-semibold text-mustard-bright"
        aria-hidden="true"
      >
        {`> ${command}`}
      </p>
      <h2
        id={`heading-${id}`}
        tabIndex={-1}
        className="text-3xl font-semibold tracking-tight text-ink outline-none sm:text-4xl"
      >
        {children}
      </h2>
    </div>
  );
}
