import type { Profile } from "./types";

// Source: Alois Wangechi CV.
export const profile: Profile = {
  firstName: "Alois",
  name: "Alois Wangechi",
  role: "Software Engineer",
  tagline:
    "I build fast, secure web products with React, TypeScript and Node.js, using AI-assisted development to ship faster without cutting corners.",
  bio: [
    "I'm a software engineer at Touch Inspiration Limited in Nairobi, with more than six years of experience building for the web. I started as a front-end developer and have worked as a software engineer since 2022, owning features across the full stack.",
    "I turn client conversations into clear technical requirements, steer delivery from the first milestone to production, and keep standards high through code review, continuous integration and mentoring.",
    "I work AI-first. I use Claude to plan, write, test and refactor code, while I own the architecture, review every change and hold the line on security and quality. The same approach carries over to other AI coding assistants, so I can work with whichever tools a team prefers.",
    "I care about data protection, stable and secure infrastructure, and a user experience that feels effortless. I value clear communication and proven solutions that serve the bigger vision.",
  ],
  location: "Nyeri, Kenya",
  facts: [
    { value: "6+", label: "years building for the web" },
    { value: "2022", label: "software engineer since" },
    { value: "BSc", label: "Mathematics & Computer Science" },
  ],
  languages: ["English", "Swahili"],
  cvUrl: "/cv/Alois-Wangechi-CV.pdf",
  email: "aloismburu@gmail.com",
  phone: { display: "+254 740 346 008", href: "tel:+254740346008" },
  socials: [
    { label: "LinkedIn", handle: "in/aloisblue", url: "https://www.linkedin.com/in/aloisblue/" },
    { label: "GitHub", handle: "@AloisBlue", url: "https://github.com/AloisBlue" },
  ],
};
