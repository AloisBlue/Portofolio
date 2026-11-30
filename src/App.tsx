import { useCallback, useState } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { TopNav } from "./components/TopNav";
import { ContentPanel } from "./components/ContentPanel";
import { CircuitBackground } from "./components/CircuitBackground";
import { BootIntro, shouldShowIntro } from "./components/BootIntro";
import { useHashSection } from "./hooks/useHashSection";
import { profile } from "./content/profile";

export default function App() {
  const { active, navigate, takeFocusRequest } = useHashSection();
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const endIntro = useCallback(() => setShowIntro(false), []);

  return (
    // LazyMotion loads only the animation features we use, keeping the bundle small.
    <LazyMotion features={domAnimation} strict>
      <CircuitBackground />

      {/* The skip link focuses <main> directly, so it never changes the section hash. */}
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="sr-only z-50 rounded-md bg-glow px-4 py-2 font-mono text-board-950 focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>

      <h1 className="sr-only">
        {profile.firstName}, {profile.role}
      </h1>

      {/* The nav is there from the start, together with the background. */}
      <TopNav active={active} navigate={navigate} />

      {/* Only the content panel waits for the intro: hidden and unreachable, then fades in. */}
      <div
        inert={showIntro}
        className={[
          "transition-opacity duration-700 ease-out",
          showIntro ? "opacity-0" : "opacity-100",
        ].join(" ")}
      >
        <ContentPanel active={active} navigate={navigate} takeFocusRequest={takeFocusRequest} />
      </div>

      {showIntro && <BootIntro onDone={endIntro} />}
    </LazyMotion>
  );
}
