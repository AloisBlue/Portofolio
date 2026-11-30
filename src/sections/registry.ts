import { Briefcase, Cpu, FolderGit2, House, Mail, User, type LucideIcon } from "lucide-react";

/** Every section the top nav can switch to, in display order. */
export const SECTION_IDS = [
  "home",
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const DEFAULT_SECTION: SectionId = "home";

/** What fills the left 40% of the panel: the portrait, or a themed info card. */
export type SectionVisual =
  | { type: "photo"; src: string; alt: string; style?: "photo" | "code" }
  | { type: "card"; icon: LucideIcon; stat: string; caption: string };

export interface SectionMeta {
  id: SectionId;
  /** Text on the nav tab */
  label: string;
  /** Shorter tab text for small screens, if the label is long */
  shortLabel?: string;
  /** Terminal-style badge shown above the section heading, e.g. "> whoami" */
  command: string;
  /** Icon shown on the tab on small screens */
  icon: LucideIcon;
  visual: SectionVisual;
}

const portrait: SectionVisual = {
  type: "photo",
  src: "/images/alois-portrait.webp",
  alt: "Portrait of Alois Wangechi",
};

export const SECTIONS: readonly SectionMeta[] = [
  { id: "home", label: "Home", command: "whoami", icon: House, visual: portrait },
  {
    id: "about",
    label: "About",
    command: "cat about.md",
    icon: User,
    visual: {
      type: "photo",
      style: "code",
      src: "/images/alois-code-portrait.webp",
      alt: "Portrait of Alois Wangechi drawn in code characters",
    },
  },
  {
    id: "experience",
    label: "Experience",
    shortLabel: "Work",
    command: "git log --author=alois",
    icon: Briefcase,
    visual: {
      type: "card",
      icon: Briefcase,
      stat: "6+ years",
      caption: "Software engineer at Touch Inspiration since 2022, front-end developer before that",
    },
  },
  {
    id: "projects",
    label: "Projects",
    command: "ls projects/",
    icon: FolderGit2,
    visual: {
      type: "card",
      icon: FolderGit2,
      stat: "@AloisBlue",
      caption: "Public repositories on GitHub",
    },
  },
  {
    id: "skills",
    label: "Skills",
    command: "skills --list",
    icon: Cpu,
    visual: {
      type: "card",
      icon: Cpu,
      stat: "React · TypeScript",
      caption:
        "Advanced in JavaScript, React, TypeScript, PostgreSQL and Linux, with AI-assisted development in Claude",
    },
  },
  {
    id: "contact",
    label: "Contact",
    command: "./contact.sh",
    icon: Mail,
    visual: {
      type: "card",
      icon: Mail,
      stat: "Kenya · UTC+3",
      caption: "Open to full-time roles, contract work and collaborations",
    },
  },
];

export function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

export function getSection(id: SectionId): SectionMeta {
  const meta = SECTIONS.find((s) => s.id === id);
  if (!meta) throw new Error(`Unknown section: ${id}`);
  return meta;
}
