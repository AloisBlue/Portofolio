import type { Profile } from "./types";

// Source: Alois Wangechi, Lead Front End Developer CV.
export const profile: Profile = {
  firstName: "Alois",
  name: "Alois Wangechi",
  role: "Lead Front End Developer",
  tagline:
    "I lead front-end teams and build fast, secure web products with React, TypeScript and Node.js.",
  bio: [
    "I'm a Lead Front End Developer at Touch Inspiration Limited in Nairobi, with more than six years of building for the web, first as a front-end developer and, since 2022, leading the team.",
    "I turn client conversations into clear technical requirements, steer delivery from first milestone to production, and keep standards high through code review, continuous integration and mentoring.",
    "I care about data protection, stable and secure infrastructure, and a user experience that feels effortless. I value clear communication and choosing proven solutions that serve the bigger vision.",
  ],
  location: "Mukurwe-ini, Kenya",
  facts: [
    { value: "6+", label: "years building for the web" },
    { value: "2022", label: "leading the front-end team since" },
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
