import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { githubProfileUrl, projects } from "../content/projects";

export function Projects() {
  return (
    <div>
      <SectionHeading id="projects">Projects</SectionHeading>
      <p className="mb-6 max-w-prose leading-relaxed text-ink/75">
        A selection of my public repositories on GitHub.
      </p>

      <ul className="grid gap-4 lg:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <a
              href={project.repoUrl ?? project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-lg border border-trace bg-board-900/60 p-4 transition hover:border-mustard/50"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-mono text-base font-semibold break-all text-ink">
                  {project.title}
                </h3>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-ink/40 transition group-hover:text-mustard-bright"
                />
              </div>
              {project.summary && (
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{project.summary}</p>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-signal/30 bg-signal/5 px-2 py-0.5 font-mono text-[11px] text-signal"
                  >
                    {tag}
                  </span>
                ))}
                <span className="font-mono text-[11px] text-ink/45">View on GitHub</span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <a
        href={githubProfileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-trace px-5 font-mono text-sm text-ink transition hover:border-mustard/60 hover:text-mustard"
      >
        All repositories on GitHub <ArrowUpRight aria-hidden="true" className="size-4" />
      </a>
    </div>
  );
}
