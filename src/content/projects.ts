import type { Project } from "./types";

// Example projects to replace with real work.
export const projects: Project[] = [
  {
    id: "devpulse",
    title: "[DevPulse]",
    summary: "Real-time CI/CD dashboard that streams build and deploy status for every repository.",
    tags: ["React", "TypeScript", "WebSockets", "PostgreSQL"],
    featured: true,
    year: 2026,
  },
  {
    id: "paybridge",
    title: "[PayBridge]",
    summary:
      "M-Pesa Daraja payments integration with retries, idempotency keys and webhook verification.",
    tags: ["Node.js", "Redis", "Docker"],
    featured: true,
    year: 2025,
  },
  {
    id: "taskflow-api",
    title: "[TaskFlow API]",
    summary: "GraphQL task service with role-based access control and audit logging.",
    tags: ["NestJS", "GraphQL", "PostgreSQL"],
    featured: false,
    year: 2025,
  },
  {
    id: "dotenv-guard",
    title: "[dotenv-guard]",
    summary:
      "Open-source CLI that checks environment files for missing or leaked values before deploys.",
    tags: ["Go", "CLI", "Open source"],
    featured: false,
    year: 2024,
  },
];
