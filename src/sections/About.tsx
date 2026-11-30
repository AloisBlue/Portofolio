import { Download } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../content/profile";

export function About() {
  return (
    <div>
      <SectionHeading id="about">About me</SectionHeading>
      <div className="max-w-prose space-y-4 leading-relaxed text-ink/80 sm:text-lg">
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

      <p className="mt-6 text-sm text-ink/60">
        <span className="font-mono text-ink/40">Languages: </span>
        {profile.languages.join(" · ")}
        <span className="font-mono text-ink/40"> · Based in </span>
        {profile.location}
      </p>

      <a
        href={profile.cvUrl}
        download="Alois-Wangechi-CV.pdf"
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md border border-mustard bg-mustard/10 px-5 font-mono text-sm font-semibold text-mustard-bright shadow-[0_0_18px_-6px_rgb(232_178_58/0.45)] transition hover:-translate-y-px hover:bg-mustard/20"
      >
        <Download aria-hidden="true" className="size-4" /> Download CV
      </a>
    </div>
  );
}
