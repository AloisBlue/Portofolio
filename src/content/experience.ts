import type { Education, Role } from "./types";

// Source: CV. Highlights are condensed from the CV bullets, newest role first.
// The 2022 role is presented as Software Engineer (the CV was updated to match).
export const roles: Role[] = [
  {
    title: "Software Engineer",
    company: "Touch Inspiration Limited",
    location: "Nairobi, Kenya",
    start: "2022-06",
    end: null,
    highlights: [
      "Translate client requirements into technical designs and recommend the right solutions.",
      "Plan and manage development milestones from the first sprint through to final delivery.",
      "Drive code review, debugging and continuous integration to keep releases smooth and reliable.",
      "Build applications and databases, and configure the servers and deployments behind them.",
      "Mentor junior developers and uphold production standards for security and performance.",
      "Review existing systems to spot improvements early and avoid technical debt.",
    ],
  },
  {
    title: "Front End Developer",
    company: "Touch Inspiration Limited",
    location: "Nairobi, Kenya",
    start: "2020-03",
    end: "2022-06",
    highlights: [
      "Delivered work on schedule in an Agile team, owning design tasks from concept to completion.",
      "Turned UI/UX wireframes and mockups into responsive, interactive features.",
      "Redesigned and optimised websites to improve navigation, speed and search rankings.",
      "Ran user-experience QA testing, and supported clients with training and real-time fixes.",
    ],
  },
];

export const education: Education[] = [
  {
    title: "BSc Mathematics & Computer Science",
    institution: "Taita Taveta University",
    detail: "Voi, Kenya · 2019",
  },
  {
    title: "The Critical Competencies Bootcamp",
    institution: "Talent Bridge",
    detail: "Design Thinking · Creativity for Innovation · Marketing · Project Management",
  },
];
