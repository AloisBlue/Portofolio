import type { Profile } from "./types";

// Text in [brackets] is placeholder copy to replace with real details.
export const profile: Profile = {
  firstName: "Alois",
  name: "Alois [Surname]",
  role: "Software Engineer",
  tagline: "I design and ship full-stack products with TypeScript, React, Node.js and the cloud.",
  bio: [
    "I'm a software engineer based in [Nairobi, Kenya] with [X] years of experience turning ideas into production software.",
    "I care about clean architecture, tests that catch real bugs, and interfaces people enjoy using. Lately I've been working on [area].",
  ],
  location: "[Nairobi, Kenya]",
  facts: [
    { value: "[X]+", label: "years building software" },
    { value: "[N]", label: "projects shipped" },
    { value: "[N]", label: "open-source repos" },
  ],
  cvUrl: "/cv/Alois-CV.pdf",
  email: "hello@example.com",
  socials: [
    { label: "GitHub", url: "https://github.com/[username]" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/[username]" },
  ],
};
