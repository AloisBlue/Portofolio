import type { SkillGroup } from "./types";

// Source: CV skills section. Levels are shown only where the CV states them.
export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "JavaScript", level: "advanced" },
      { name: "TypeScript", level: "advanced" },
      { name: "React", level: "advanced" },
    ],
  },
  {
    category: "AI-assisted development",
    featured: true,
    skills: [
      { name: "Claude" },
      { name: "Agentic coding" },
      { name: "Writing specs and prompts" },
      { name: "Reviewing AI-generated code" },
      { name: "Testing AI output" },
    ],
  },
  {
    category: "Backend & data",
    skills: [
      { name: "PostgreSQL", level: "advanced" },
      { name: "Node.js", level: "intermediate" },
      { name: "Python", level: "intermediate" },
      { name: "Bash" },
    ],
  },
  {
    category: "Infrastructure",
    skills: [
      { name: "Linux", level: "advanced" },
      { name: "Docker" },
      { name: "Jenkins" },
      { name: "Git" },
      { name: "DigitalOcean" },
    ],
  },
  {
    category: "Ways of working",
    skills: [
      { name: "Agile" },
      { name: "Scrum" },
      { name: "DevOps" },
      { name: "CI/CD" },
      { name: "Test-driven development" },
    ],
  },
  {
    category: "Leadership",
    skills: [
      { name: "Team leadership" },
      { name: "Requirements gathering" },
      { name: "Technical documentation" },
      { name: "Performance optimisation" },
      { name: "Critical thinking" },
    ],
  },
  {
    category: "Tools",
    skills: [{ name: "ClickUp" }, { name: "Slack" }],
  },
];
