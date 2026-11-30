import { SectionHeading } from "../components/SectionHeading";
import { projects } from "../content/projects";

// Tag filter and per-card images come in a later step.
export function Projects() {
  return (
    <div>
      <SectionHeading id="projects">Selected projects</SectionHeading>
      <ul className="grid gap-4 lg:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.id}
            className="rounded-lg border border-trace bg-board-900/60 p-4 transition hover:border-mustard/50"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-mono text-base font-semibold text-ink">{project.title}</h3>
              <span className="font-mono text-xs text-ink/50">{project.year}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{project.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded border border-signal/30 bg-signal/5 px-2 py-0.5 font-mono text-[11px] text-signal"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
