import { SectionHeading } from "../components/SectionHeading";
import { skillGroups } from "../content/skills";

export function Skills() {
  return (
    <div>
      <SectionHeading id="skills">Skills and tools</SectionHeading>
      <div className="space-y-6">
        {skillGroups.map((group) => (
          <section key={group.category} aria-labelledby={`skills-${group.category}`}>
            <h3
              id={`skills-${group.category}`}
              className="mb-3 font-mono text-sm uppercase tracking-widest text-ink/60"
            >
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-glow/30 bg-board-900/70 px-3 py-1.5 font-mono text-sm text-ink shadow-[inset_0_0_12px_rgb(111_183_217/0.06)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
