import type { Education, Role } from "./types";

// Source: CV. Highlights are condensed from the CV bullets, newest role first.
export const roles: Role[] = [
  {
    title: "Lead Front End Developer",
    company: "Touch Inspiration Limited",
    location: "Nairobi, Kenya",
    start: "2022-06",
    end: null,
    highlights: [
      "Turn client meetings into technical requirements and propose the right solutions.",
      "Manage development milestones from the first steps through to final delivery.",
      "Lead the team through code review, debugging and seamless continuous integration.",
      "Mentor and train junior developers, holding production standards for security and optimisation.",
      "Build databases and applications, and configure servers that support websites on the back end.",
      "Review existing systems to find improvements early and avoid technical debt.",
    ],
  },
  {
    title: "Front End Developer",
    company: "Touch Inspiration Limited",
    location: "Nairobi, Kenya",
    start: "2020-03",
    end: "2022-06",
    highlights: [
      "Delivered on schedule in an Agile team, owning design work from concept to completion.",
      "Translated UI/UX wireframes and mockups into responsive, interactive features.",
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
