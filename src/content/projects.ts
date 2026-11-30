import type { Project } from "./types";

// Public repositories from github.com/AloisBlue. The repos have no descriptions yet,
// so summaries are left out rather than guessed. Add a one-line summary to each when ready.
const repo = (name: string) => `https://github.com/AloisBlue/${name}`;

export const projects: Project[] = [
  { id: "politico", title: "Politico", tags: ["HTML"], repoUrl: repo("Politico") },
  {
    id: "politico-backend",
    title: "Politico_Backend",
    tags: ["Python"],
    repoUrl: repo("Politico_Backend"),
  },
  { id: "react-food", title: "react-food", tags: [], repoUrl: repo("react-food") }, // language not shown on GitHub
  { id: "node-social", title: "node_social", tags: ["JavaScript"], repoUrl: repo("node_social") },
  { id: "music-app", title: "Music-App", tags: ["HTML"], repoUrl: repo("Music-App") },
];

export const githubProfileUrl = "https://github.com/AloisBlue";
