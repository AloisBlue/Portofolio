import { Download, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import type { ComponentType, SVGProps } from "react";
import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../content/profile";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

// A full contact form (name, email, phone, message + /api/contact, see the PRD) can replace the
// "Email me" button later.
export function Contact() {
  const links: {
    icon: IconType;
    label: string;
    value: string;
    href?: string;
    external?: boolean;
  }[] = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone.display, href: profile.phone.href },
    ...profile.socials.map((s) => ({
      icon: (s.label === "GitHub" ? GithubIcon : LinkedinIcon) as IconType,
      label: s.label,
      value: s.handle,
      href: s.url,
      external: true,
    })),
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <div>
      <SectionHeading id="contact">Let's build something</SectionHeading>
      <p className="max-w-prose leading-relaxed text-ink/80 sm:text-lg">
        I'm open to full-time roles, contract work and collaborations. Send a message and I'll get
        back to you.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-mustard bg-mustard/10 px-5 font-mono text-sm font-semibold text-mustard-bright shadow-[0_0_18px_-6px_rgb(232_178_58/0.45)] transition hover:-translate-y-px hover:bg-mustard/20"
        >
          <Mail aria-hidden="true" className="size-4" /> Email me
        </a>
        <a
          href={profile.cvUrl}
          download="Alois-Wangechi-CV.pdf"
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-trace px-5 font-mono text-sm text-ink transition hover:border-mustard/60 hover:text-mustard"
        >
          <Download aria-hidden="true" className="size-4" /> Download CV
        </a>
      </div>

      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {links.map(({ icon: Icon, label, value, href, external }) => {
          const body = (
            <>
              <Icon aria-hidden="true" className="size-4 shrink-0 text-mustard-bright/80" />
              <span className="sr-only">{label}: </span>
              <span className="truncate">{value}</span>
            </>
          );
          const cls =
            "flex min-h-11 items-center gap-3 rounded-md border border-trace bg-board-900/50 px-3 font-mono text-sm";
          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${cls} text-ink transition hover:border-mustard/50 hover:text-mustard-bright`}
                >
                  {body}
                </a>
              ) : (
                <p className={`${cls} text-ink/70`}>{body}</p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
