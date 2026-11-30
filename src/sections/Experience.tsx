import { SectionHeading } from "../components/SectionHeading";
import { education, roles } from "../content/experience";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2022-06" -> "Jun 2022" */
function formatMonth(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS.at((m ?? 1) - 1)} ${y}`;
}

/** Length of a role, e.g. "4 yrs 5 mos". */
function duration(start: string, end: string | null): string {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = ((ey ?? 0) - (sy ?? 0)) * 12 + ((em ?? 0) - (sm ?? 0));
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  const parts = [];
  if (yrs) parts.push(`${yrs} yr${yrs > 1 ? "s" : ""}`);
  if (mos) parts.push(`${mos} mo${mos > 1 ? "s" : ""}`);
  return parts.join(" ") || "under a month";
}

export function Experience() {
  return (
    <div>
      <SectionHeading id="experience">Experience</SectionHeading>

      {/* Timeline: a thin line with a node per role; the current role's node is mustard */}
      <ol className="relative space-y-8 border-l border-trace pl-6">
        {roles.map((role) => {
          const current = role.end === null;
          return (
            <li key={`${role.title}-${role.start}`} className="relative">
              <span
                aria-hidden="true"
                className={[
                  "absolute top-1.5 -left-[31px] size-3 rounded-full border-2",
                  current
                    ? "border-mustard bg-mustard/30 shadow-[0_0_10px_rgb(232_178_58/0.6)]"
                    : "border-ink/40 bg-board-900",
                ].join(" ")}
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold text-ink">{role.title}</h3>
                {current && (
                  <span className="rounded border border-mustard/60 bg-mustard/10 px-1.5 py-px font-mono text-[10px] tracking-wide text-mustard-bright uppercase">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-ink/75">
                {role.company} <span className="text-ink/40">·</span> {role.location}
              </p>
              <p className="mt-1 font-mono text-xs text-ink/50">
                {formatMonth(role.start)} – {role.end ? formatMonth(role.end) : "Present"}
                <span className="text-ink/30"> · </span>
                {duration(role.start, role.end)}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink/75">
                {role.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] size-1 shrink-0 rounded-full bg-mustard/70"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <h3 className="mt-10 mb-3 font-mono text-sm tracking-widest text-ink/60 uppercase">
        Education & training
      </h3>
      <ul className="grid gap-3 lg:grid-cols-2">
        {education.map((e) => (
          <li key={e.title} className="rounded-lg border border-trace bg-board-900/60 p-4">
            <p className="font-semibold text-ink">{e.title}</p>
            <p className="mt-0.5 text-sm text-ink/75">{e.institution}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink/50">{e.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
