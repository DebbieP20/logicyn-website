import type { StaticImageData } from "next/image";
import teamvoryAvailability from "@/assets/work/teamvory/availability.webp";
import teamvoryDashboard from "@/assets/work/teamvory/dashboard.webp";
import teamvoryPhoneSchedule from "@/assets/work/teamvory/phone-schedule.webp";
import teamvorySchedule from "@/assets/work/teamvory/schedule.webp";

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

export const projects: Project[] = [
  {
    slug: "teamvory",
    name: "TeamVory",
    category: "Custom Web Application",
    kind: "product",
    summary:
      "An employee scheduling app for small businesses: the team sends availability from their phones, and the owner builds a fair week in one click.",
    challenge:
      "Small businesses often schedule with group chats, paper and spreadsheets. Collecting who can work, sharing hours fairly and handling last-minute changes takes the owner hours every week.",
    solution:
      "A web app where employees send their availability, the schedule builds itself with fair hours, everyone gets it by email, and shift swaps and time off are handled in the app. It works on any phone, with nothing to install.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Playwright"],
    cover: {
      image: teamvorySchedule,
      alt: "TeamVory's Schedule page: a week of shifts with every spot filled and hours shared between the team.",
    },
    phone: {
      image: teamvoryPhoneSchedule,
      alt: "TeamVory on a phone: an employee's shifts for this week and next.",
    },
    gallery: [
      { image: teamvoryDashboard, alt: "TeamVory's dashboard: both weeks published and the requests that need the owner." },
      { image: teamvoryAvailability, alt: "TeamVory's availability page: each person's week at a glance." },
    ],
    liveUrl: "https://teamvory.vercel.app",
    codeUrl: "https://github.com/DebbieP20/teamvory",
    featured: true,
  },
];
