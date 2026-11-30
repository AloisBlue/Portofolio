import { useEffect, useRef } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { getSection, type SectionId } from "../sections/registry";
import { SECTION_COMPONENTS } from "../sections";
import type { Navigate } from "../hooks/useHashSection";
import { SectionImage } from "./SectionImage";

interface ContentPanelProps {
  active: SectionId;
  navigate: Navigate;
  takeFocusRequest: () => boolean;
}

/**
 * One panel below the nav. The section's image fills the left 40% and its text the right 60%;
 * both swap together when the active section changes. On mobile the image stacks above the text.
 */
export function ContentPanel({ active, navigate, takeFocusRequest }: ContentPanelProps) {
  const reduceMotion = useReducedMotion();
  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const meta = getSection(active);
  const Section = SECTION_COMPONENTS[active];

  const focusHeadingIfRequested = () => {
    if (!takeFocusRequest()) return;
    requestAnimationFrame(() => {
      document.getElementById(`heading-${activeRef.current}`)?.focus({ preventScroll: false });
    });
  };

  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto max-w-7xl px-3 py-4 outline-none sm:px-6 md:py-10 lg:px-8"
    >
      <div className="float-panel rounded-2xl bg-board-900/75 p-4 backdrop-blur-md sm:p-6 lg:p-8">
        <AnimatePresence mode="wait" initial={false} onExitComplete={focusHeadingIfRequested}>
          <m.div
            key={active}
            id={`panel-${active}`}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.25 } }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -8,
              transition: { duration: reduceMotion ? 0 : 0.2 },
            }}
            className="grid gap-6 md:grid-cols-[2fr_3fr] md:gap-8 lg:gap-12"
          >
            <div className="md:sticky md:top-24 md:self-start">
              <SectionImage image={meta.image} command={meta.command} />
            </div>
            <div className="min-w-0">
              <Section navigate={navigate} />
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
