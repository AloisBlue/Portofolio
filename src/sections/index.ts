import type { ComponentType } from "react";
import type { Navigate } from "../hooks/useHashSection";
import type { SectionId } from "./registry";
import { Home } from "./Home";
import { About } from "./About";
import { Experience } from "./Experience";
import { Projects } from "./Projects";
import { Skills } from "./Skills";
import { Contact } from "./Contact";

export interface SectionProps {
  navigate: Navigate;
}

/** Maps each nav state to the component that renders its text (the right 60% of the panel). */
export const SECTION_COMPONENTS: Record<SectionId, ComponentType<SectionProps>> = {
  home: Home,
  about: About,
  experience: Experience,
  projects: Projects,
  skills: Skills,
  contact: Contact,
};
