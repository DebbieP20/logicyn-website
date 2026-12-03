import type { StaticImageData } from "next/image";
export type Project = {
  slug: string;
  name: string;
  category: string;
  /**
   * "product": built and run by LOGICYN itself. "client": made for a client.
   * "concept": a demonstration, always labeled so (technical plan, decision 8).
   */
  kind: "product" | "client" | "concept";
  summary: string;
  challenge: string;
  solution: string;
  technologies: string[];
  cover: { image: StaticImageData; alt: string };
  phone?: { image: StaticImageData; alt: string };
  gallery: { image: StaticImageData; alt: string }[];
  liveUrl?: string;
  codeUrl?: string;
  featured: boolean;
};

export const kindLabel: Record<Project["kind"], string> = {
  product: "Our own product",
  client: "Client project",
  concept: "Concept",
};

// Projects shown on the site. Concept projects must be labeled "concept" (decision 8).
// While this list is empty, the home page hides its "Featured work" section.
export const projects: Project[] = [];
