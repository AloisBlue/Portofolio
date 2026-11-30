import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { MotionGlobalConfig } from "motion/react";
import { afterEach, beforeEach } from "vitest";

// Finish animations instantly so section switches are synchronous in tests.
MotionGlobalConfig.skipAnimations = true;

// jsdom has no canvas; the background simply skips drawing.
HTMLCanvasElement.prototype.getContext = (() =>
  null) as typeof HTMLCanvasElement.prototype.getContext;

// Most tests start after the boot intro; BootIntro.test.tsx clears this to test it.
beforeEach(() => {
  sessionStorage.setItem("alois:intro-seen", "1");
});

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});
