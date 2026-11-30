import { SectionHeading } from "../components/SectionHeading";
import { skillGroups } from "../content/skills";

export function Skills() {
  return (
    <div>
      <SectionHeading id="skills">Skills and tools</SectionHeading>
      <div className="grid gap-x-8 gap-y-6 xl:grid-cols-2">
        {skillGroups.map((group) => {
          const groupId = `skills-${group.category.toLowerCase().replace(/[^a-z]+/g, "-")}`;
          return (
            <section key={group.category} aria-labelledby={groupId}>
              <h3
                id={groupId}
                className="mb-3 font-mono text-sm tracking-widest text-ink/60 uppercase"
              >
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={[
                      "rounded-md border px-3 py-1.5 font-mono text-sm",
                      skill.level === "advanced" || group.featured
                        ? "border-mustard/50 bg-mustard/5 text-ink"
                        : "border-glow/25 bg-board-900/70 text-ink/90",
                    ].join(" ")}
                  >
                    {skill.name}
                    {skill.level && (
                      <span
                        className={[
                          "ml-1.5 text-[10px] tracking-wide uppercase",
                          skill.level === "advanced" ? "text-mustard-bright/80" : "text-ink/45",
                        ].join(" ")}
                      >
                        {skill.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
