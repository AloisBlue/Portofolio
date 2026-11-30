import { ArrowRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../content/profile";
import type { SectionProps } from ".";

export function Home({ navigate }: SectionProps) {
  return (
    <div className="flex h-full flex-col justify-center">
      <SectionHeading id="home">Hi, I'm {profile.firstName}.</SectionHeading>
      <p className="cursor font-mono text-lg text-mustard sm:text-xl">{profile.role}</p>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink/80">{profile.tagline}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => navigate("projects", { focusContent: true })}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-mustard bg-mustard/10 px-5 font-mono text-sm font-semibold text-mustard-bright shadow-[0_0_18px_-6px_rgb(232_178_58/0.45)] transition hover:-translate-y-px hover:bg-mustard/20"
        >
          View projects <ArrowRight aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => navigate("contact", { focusContent: true })}
          className="inline-flex min-h-11 items-center rounded-md border border-trace px-5 font-mono text-sm text-ink transition hover:border-mustard/60 hover:text-mustard"
        >
          Contact me
        </button>
      </div>
    </div>
  );
}
