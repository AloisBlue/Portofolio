import { Cpu, FolderGit2, House, Mail, User, type LucideIcon } from "lucide-react";

/** Every section the top nav can switch to, in display order. */
export const SECTION_IDS = ["home", "about", "projects", "skills", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const DEFAULT_SECTION: SectionId = "home";

export interface SectionMeta {
  id: SectionId;
  /** Text on the nav tab */
  label: string;
  /** Terminal-style label shown above the section heading, e.g. "> whoami" */
  command: string;
  /** Icon shown on the tab on small screens */
  icon: LucideIcon;
  /** Image in the left 40% of the content panel. Leave src empty to show a placeholder. */
  image: { src?: string; alt: string };
}

export const SECTIONS: readonly SectionMeta[] = [
  {
    id: "home",
    label: "Home",
    command: "whoami",
    icon: House,
    image: { alt: "Portrait of Alois, software engineer" },
  },
  {
    id: "about",
    label: "About",
    command: "cat about.md",
    icon: User,
    image: { alt: "Alois working at a desk with code on screen" },
  },
  {
    id: "projects",
    label: "Projects",
    command: "ls projects/",
    icon: FolderGit2,
    image: { alt: "Screenshot of the featured project" },
  },
  {
    id: "skills",
    label: "Skills",
    command: "skills --list",
    icon: Cpu,
    image: { alt: "Illustration of a processor chip on a circuit board" },
  },
  {
    id: "contact",
    label: "Contact",
    command: "./contact.sh",
    icon: Mail,
    image: { alt: "Map pin over Nairobi, Kenya" },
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
