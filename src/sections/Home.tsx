import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../content/profile";
import type { SectionProps } from ".";

export function Home({ navigate }: SectionProps) {
  return (
    <div className="flex h-full flex-col justify-center">
      <SectionHeading id="home">Hi, I'm {profile.firstName}.</SectionHeading>
      <p className="cursor font-mono text-lg text-glow sm:text-xl">{profile.role}</p>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/80">{profile.tagline}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigate("projects", { focusContent: true })}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-glow bg-glow/15 px-5 font-mono text-sm text-glow shadow-[0_0_16px_rgb(111_183_217/0.25)] transition hover:bg-glow/25"
        >
          View projects <ArrowRight aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => navigate("contact", { focusContent: true })}
          className="inline-flex min-h-11 items-center rounded-md border border-trace px-5 font-mono text-sm text-ink transition hover:border-glow/60 hover:text-glow"
        >
          Contact me
        </button>
      </div>
    </div>
  );
}
