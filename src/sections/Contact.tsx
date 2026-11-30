import { SectionHeading } from "../components/SectionHeading";
import { profile } from "../content/profile";

// The contact form (name, email, phone, message + /api/contact) is built in a later step.
export function Contact() {
  return (
    <div>
      <SectionHeading id="contact">Let's build something</SectionHeading>
      <p className="max-w-prose text-lg leading-relaxed text-ink/80">
        I'm open to full-time roles, contract work and interesting side projects.
      </p>

      <div className="mt-6 rounded-lg border border-dashed border-trace p-6 font-mono text-sm text-ink/60">
        [ contact form goes here ]
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
        <li>
          <a
            className="text-glow underline-offset-4 hover:underline"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
        </li>
        {profile.socials.map((social) => (
          <li key={social.label}>
            <a
              className="text-ink/80 underline-offset-4 hover:text-glow hover:underline"
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
