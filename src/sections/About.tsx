import { Download } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../content/profile";

export function About() {
  return (
    <div>
      <SectionHeading id="about">About me</SectionHeading>
      <div className="max-w-prose space-y-4 text-lg leading-relaxed text-ink/80">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <dl className="mt-8 grid grid-cols-3 gap-3">
        {profile.facts.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col rounded-lg border border-trace bg-board-900/60 p-3 sm:p-4"
          >
            <dt className="text-xs text-ink/60 sm:text-sm">{fact.label}</dt>
            <dd className="order-first font-mono text-2xl text-glow">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <a
        href={profile.cvUrl}
        download
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md border border-glow/70 px-5 font-mono text-sm text-glow transition hover:bg-glow/10"
      >
        <Download aria-hidden="true" className="size-4" /> Download CV
      </a>
    </div>
  );
}
