export interface Profile {
  firstName: string;
  name: string;
  role: string; // max 60 chars
  tagline: string; // max 140 chars
  bio: string[]; // short paragraphs
  location: string;
  facts: { value: string; label: string }[];
  languages: string[];
  cvUrl: string;
  email: string;
  phone: { display: string; href: string };
  socials: { label: "GitHub" | "LinkedIn" | "X"; handle: string; url: string }[];
}

export interface Role {
  title: string;
  company: string;
  location: string;
  start: string; // "YYYY-MM"
  end: string | null; // null = present
  highlights: string[];
}

export interface Education {
  title: string;
  institution: string;
  detail: string;
}

export interface Project {
  id: string; // kebab-case, unique
  title: string; // max 60 chars
  summary?: string; // max 160 chars; leave out rather than guess
  tags: string[]; // 0-6 items (primary language, stack)
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  /** Highlighted group (mustard chips), e.g. AI-assisted development */
  featured?: boolean;
  skills: { name: string; level?: "advanced" | "intermediate" }[];
}
