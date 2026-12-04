import type { StaticImageData } from "next/image";
import tvPhoneAvailability from "@/assets/work/teamvory/phone-availability.webp";
import tvPhoneSchedule from "@/assets/work/teamvory/phone-schedule.webp";
import tvPhoneShifts from "@/assets/work/teamvory/phone-shifts.webp";
import tvPhoneWebsite from "@/assets/work/teamvory/phone-website.webp";
import tvReports from "@/assets/work/teamvory/reports.webp";
import tvSchedule from "@/assets/work/teamvory/schedule.webp";
import tvWebsite from "@/assets/work/teamvory/website.webp";
import type { Locale } from "@/i18n/config";

type Shot = { image: StaticImageData; alt: Record<Locale, string> };

type ProjectText = {
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  /** "What it does": short points. */
  features: string[];
};

type ProjectEntry = {
  slug: string;
  name: string;
  /**
   * "independent": built and run by the owner on their own. "client": made for a client.
   * "concept": a demonstration, always labeled so (technical plan, decision 8).
   */
  kind: "independent" | "client" | "concept";
  text: Record<Locale, ProjectText>;
  technologies: string[];
  cover: Shot;
  /** Laptop screenshots for the gallery. */
  screens: Shot[];
  /** Phone screenshots for the gallery. */
  phones: Shot[];
  liveUrl?: string;
  codeUrl?: string;
  /** Shown in "Featured work" on the home page. TeamVory stays on Our Work only (plan, section 3). */
  featured: boolean;
};

export type Project = Omit<ProjectEntry, "text" | "cover" | "screens" | "phones"> &
  ProjectText & {
    cover: { image: StaticImageData; alt: string };
    screens: { image: StaticImageData; alt: string }[];
    phones: { image: StaticImageData; alt: string }[];
  };

const entries: ProjectEntry[] = [
  {
    slug: "teamvory",
    name: "TeamVory",
    kind: "independent",
    text: {
      en: {
        category: "Web application",
        summary: "Employee scheduling for small businesses: the team sends availability from their phones, and the owner builds a fair week in one click.",
        challenge:
          "Small businesses often schedule with group chats, paper and spreadsheets. Collecting who can work, sharing hours fairly and handling last-minute changes takes hours every week.",
        solution:
          "A web app where employees send their availability, the schedule builds itself with fair hours, everyone gets it by email, and swaps and time off happen in the app. It works on any phone, with nothing to install.",
        features: [
          "Availability from every phone",
          "One-click fair schedules",
          "Shift swaps and open shifts",
          "Time off and events",
          "Automatic emails and reminders",
          "Hour reports and downloads",
        ],
      },
      es: {
        category: "Aplicación web",
        summary: "Horarios de personal para pequeños negocios: el equipo envía su disponibilidad desde el celular y el dueño arma una semana justa con un clic.",
        challenge:
          "Muchos pequeños negocios hacen los horarios con chats de grupo, papel y hojas de cálculo. Saber quién puede trabajar, repartir las horas de forma justa y resolver cambios de última hora toma horas cada semana.",
        solution:
          "Una aplicación web donde el personal envía su disponibilidad, el horario se arma solo con horas justas, todos lo reciben por correo, y los cambios de turno y días libres se resuelven en la app. Funciona en cualquier celular, sin instalar nada.",
        features: [
          "Disponibilidad desde cualquier celular",
          "Horarios justos con un clic",
          "Cambios de turno y turnos abiertos",
          "Días libres y eventos",
          "Correos y recordatorios automáticos",
          "Reportes de horas y descargas",
        ],
      },
    },
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Playwright"],
    cover: {
      image: tvWebsite,
      alt: {
        en: "TeamVory's website: the headline “Your team, perfectly organized.” next to a sample week of shifts.",
        es: "El sitio de TeamVory: el titular “Your team, perfectly organized.” junto a una semana de turnos de ejemplo.",
      },
    },
    screens: [
      {
        image: tvSchedule,
        alt: {
          en: "The Schedule page: a week of shifts with every spot filled and hours shared fairly.",
          es: "La página de horario: una semana de turnos completa, con horas repartidas de forma justa.",
        },
      },
      {
        image: tvReports,
        alt: {
          en: "The Reports page: hours per person and downloads as PDF, image, Word or Excel.",
          es: "La página de reportes: horas por persona y descargas en PDF, imagen, Word o Excel.",
        },
      },
    ],
    phones: [
      {
        image: tvPhoneWebsite,
        alt: { en: "TeamVory's website on a phone.", es: "El sitio de TeamVory en un celular." },
      },
      {
        image: tvPhoneSchedule,
        alt: { en: "An employee's shifts on a phone.", es: "Los turnos de un empleado en el celular." },
      },
      {
        image: tvPhoneAvailability,
        alt: { en: "Sending availability from a phone.", es: "Enviando la disponibilidad desde el celular." },
      },
      {
        image: tvPhoneShifts,
        alt: { en: "Open shifts and swap requests on a phone.", es: "Turnos abiertos y cambios de turno en el celular." },
      },
    ],
    liveUrl: "https://teamvory.vercel.app",
    codeUrl: "https://github.com/DebbieP20/teamvory",
    featured: false,
  },
];

function localize(e: ProjectEntry, locale: Locale): Project {
  const shot = (s: Shot) => ({ image: s.image, alt: s.alt[locale] });
  const { text, cover, screens, phones, ...rest } = e;
  return { ...rest, ...text[locale], cover: shot(cover), screens: screens.map(shot), phones: phones.map(shot) };
}

/** The projects in one language. */
export function getProjects(locale: Locale): Project[] {
  return entries.map((e) => localize(e, locale));
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
}
