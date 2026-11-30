import { useRef, type KeyboardEvent } from "react";
import { SECTIONS, type SectionId } from "../sections/registry";
import type { Navigate } from "../hooks/useHashSection";
import { profile } from "../content/profile";

interface TopNavProps {
  active: SectionId;
  navigate: Navigate;
}

/**
 * Full-width top navigation. Follows the WAI-ARIA tabs pattern:
 * - only the active tab is in the Tab order
 * - Left / Right arrows move between tabs (wrapping), Home / End jump to the ends
 * - switching never loads a new page; it updates state and the URL hash
 */
export function TopNav({ active, navigate }: TopNavProps) {
  const tabRefs = useRef<Partial<Record<SectionId, HTMLButtonElement | null>>>({});

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = SECTIONS.length;
    const index = SECTIONS.findIndex((s) => s.id === active);
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % count;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + count) % count;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = count - 1;
        break;
    }
    if (nextIndex === null) return;

    event.preventDefault();
    const next = SECTIONS[nextIndex];
    if (!next) return;
    navigate(next.id);
    tabRefs.current[next.id]?.focus();
  };

  const renderTab = (section: (typeof SECTIONS)[number]) => {
    const selected = section.id === active;
    const Icon = section.icon;
    return (
      <button
        key={section.id}
        ref={(el) => {
          tabRefs.current[section.id] = el;
        }}
        id={`tab-${section.id}`}
        type="button"
        role="tab"
        aria-selected={selected}
        aria-controls={selected ? `panel-${section.id}` : undefined}
        tabIndex={selected ? 0 : -1}
        onClick={() => navigate(section.id)}
        className={[
          "relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-md px-1 py-1.5 sm:px-2",
          "font-mono text-[10.5px] tracking-wide transition-colors sm:flex-row sm:gap-2 sm:text-sm",
          // Active tab: no box, just a brighter glowing colour on the default background.
          selected
            ? "font-semibold text-mustard [text-shadow:0_0_12px_rgb(232_178_58/0.35)]"
            : "text-ink/60 hover:text-ink",
        ].join(" ")}
      >
        <Icon aria-hidden="true" className="relative size-4 sm:hidden" />
        <span className="relative sm:hidden">{section.shortLabel ?? section.label}</span>
        <span className="relative hidden sm:inline">{section.label}</span>
      </button>
    );
  };

  return (
    <header className="sticky top-0 z-20 border-b border-trace/70 bg-board-950/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center gap-6 px-3 py-2 sm:px-6 md:py-3 lg:px-8"
      >
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            navigate("home");
          }}
          className="hidden shrink-0 rounded-md px-1 font-mono text-lg font-semibold text-ink transition-colors hover:text-glow sm:block"
        >
          <span className="text-mustard">&lt;</span>
          {profile.firstName}
          <span className="text-mustard"> /&gt;</span>
        </a>

        {/*
          Six even columns, like before, so Home keeps its original spot. On wider screens a small
          extra gap separates Home from the other five, which sit together as one group.
          On phones the group wrapper uses `display: contents`, so all six tabs share one grid.
        */}
        <div
          role="tablist"
          aria-label="Portfolio sections"
          onKeyDown={handleKeyDown}
          className="grid flex-1 grid-cols-6 gap-0.5 sm:grid-cols-[1fr_5fr] sm:gap-3 md:gap-6 lg:gap-10"
        >
          {renderTab(SECTIONS[0]!)}
          <div role="presentation" className="contents sm:grid sm:grid-cols-5 sm:gap-1 md:gap-2">
            {SECTIONS.slice(1).map(renderTab)}
          </div>
        </div>
      </nav>
    </header>
  );
}
