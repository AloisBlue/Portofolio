export interface Profile {
  firstName: string;
  name: string;
  role: string; // max 60 chars
  tagline: string; // max 140 chars
  bio: string[]; // paragraphs, 150-250 words in total
  location: string;
  facts: { value: string; label: string }[];
  cvUrl: string;
  email: string;
  socials: { label: "GitHub" | "LinkedIn" | "X"; url: string }[];
}

export interface Project {
  id: string; // kebab-case, unique
  title: string; // max 60 chars
  summary: string; // max 160 chars
  tags: string[]; // 1-6 items
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  year: number;
}

export interface SkillGroup {
  category: "Frontend" | "Backend" | "Tools" | "Other";
  skills: string[];
}
