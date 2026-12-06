import type { StaticImageData } from "next/image";
import cnMenu from "@/assets/work/cafe-nogal/menu.webp";
import cnPhoneEs from "@/assets/work/cafe-nogal/phone-es.webp";
import cnPhoneHome from "@/assets/work/cafe-nogal/phone-home.webp";
import cnPhoneMenu from "@/assets/work/cafe-nogal/phone-menu.webp";
import cnPhoneVisit from "@/assets/work/cafe-nogal/phone-visit.webp";
import cnVisit from "@/assets/work/cafe-nogal/visit.webp";
import cnWebsite from "@/assets/work/cafe-nogal/website.webp";
import tvPhoneAvailability from "@/assets/work/teamvory/phone-availability.webp";
import tvPhoneSchedule from "@/assets/work/teamvory/phone-schedule.webp";
import tvPhoneShifts from "@/assets/work/teamvory/phone-shifts.webp";
import tvPhoneWebsite from "@/assets/work/teamvory/phone-website.webp";
import tvReports from "@/assets/work/teamvory/reports.webp";
import tvSchedule from "@/assets/work/teamvory/schedule.webp";
import tvWebsite from "@/assets/work/teamvory/website.webp";
import lhBooking from "@/assets/work/lirio/booking.webp";
import lhPhoneBooked from "@/assets/work/lirio/phone-booked.webp";
import lhPhoneEs from "@/assets/work/lirio/phone-es.webp";
import lhPhoneHome from "@/assets/work/lirio/phone-home.webp";
import lhPhoneServices from "@/assets/work/lirio/phone-services.webp";
import lhServices from "@/assets/work/lirio/services.webp";
import lhWebsite from "@/assets/work/lirio/website.webp";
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
    slug: "cafe-nogal",
    name: "Café Nogal",
    kind: "concept",
    text: {
      en: {
        category: "Café website",
        summary:
          "A warm, bilingual website for a neighborhood café: the menu with prices, hours and location, and one tap to call and order for pickup.",
        challenge:
          "Many coffee shops have websites that aren't customer-friendly: hard to read on a phone, with the menu hidden in a PDF or missing altogether. Customers can't quickly find what they're looking for.",
        solution:
          "A website made for customers: easy to read on any phone, with the menu one tap away and a warm, inviting look that presents the café at its best. Hours, location and ordering are always easy to find, in English and Spanish.",
        features: [
          "Menu with prices, easy to read on a phone",
          "One tap to call and order for pickup",
          "English and Spanish",
          "Hours and location at a glance",
          "Photos that show the food",
          "Fast and accessible",
        ],
      },
      es: {
        category: "Sitio web para café",
        summary:
          "Un sitio web cálido y bilingüe para un café de barrio: el menú con precios, el horario y la ubicación, y un toque para llamar y pedir para llevar.",
        challenge:
          "Muchas cafeterías tienen sitios web poco pensados para sus clientes: difíciles de leer en el celular, con el menú escondido en un PDF o sin menú. Los clientes no encuentran rápido lo que buscan.",
        solution:
          "Un sitio web pensado para los clientes: fácil de leer en cualquier celular, con el menú a un toque y una presentación cálida y atractiva que muestra lo mejor del café. El horario, la ubicación y los pedidos siempre están a la mano, en inglés y español.",
        features: [
          "Menú con precios, fácil de leer en el celular",
          "Un toque para llamar y pedir para llevar",
          "Inglés y español",
          "Horario y ubicación de un vistazo",
          "Fotos que muestran la comida",
          "Rápido y accesible",
        ],
      },
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Playwright"],
    cover: {
      image: cnWebsite,
      alt: {
        en: "Café Nogal's website: a latte being poured behind the headline “Good coffee. Homemade food. Every morning.”",
        es: "El sitio de Café Nogal: un latte siendo servido detrás del titular “Good coffee. Homemade food. Every morning.”",
      },
    },
    screens: [
      {
        image: cnMenu,
        alt: {
          en: "The menu: coffee, breakfast, lunch and pastries with prices.",
          es: "El menú: café, desayuno, almuerzo y pan dulce con precios.",
        },
      },
      {
        image: cnVisit,
        alt: {
          en: "Hours, address and a button to call and order for pickup.",
          es: "Horario, dirección y un botón para llamar y pedir para llevar.",
        },
      },
    ],
    phones: [
      { image: cnPhoneHome, alt: { en: "The home page on a phone.", es: "La página de inicio en un celular." } },
      { image: cnPhoneMenu, alt: { en: "The menu on a phone.", es: "El menú en un celular." } },
      { image: cnPhoneEs, alt: { en: "The Spanish version.", es: "La versión en español." } },
      { image: cnPhoneVisit, alt: { en: "Hours and ordering on a phone.", es: "Horario y pedidos en un celular." } },
    ],
    liveUrl: "https://cafe-nogal.vercel.app",
    featured: false,
  },
  {
    slug: "lirio-hair-studio",
    name: "Lirio Hair Studio",
    kind: "concept",
    text: {
      en: {
        category: "Salon website",
        summary:
          "An elegant, bilingual website for a hair salon: services with prices, the salon's work, and booking an appointment in a few taps.",
        challenge:
          "Many salons make booking harder than it should be: no prices online, a website that's hard to use on a phone, and appointments only by phone during busy hours.",
        solution:
          "A website made for clients: clear services with prices and times, an elegant look that matches the salon, and simple online booking in a few taps, in English and Spanish. Clients can also call or text in one tap.",
        features: [
          "Services with prices and times",
          "Online booking in a few taps (demo)",
          "Call or text in one tap",
          "English and Spanish",
          "A gallery of the salon's work",
          "Fast and accessible",
        ],
      },
      es: {
        category: "Sitio web para salón",
        summary:
          "Un sitio web elegante y bilingüe para un salón de belleza: servicios con precios, el trabajo del salón y reservar una cita en pocos toques.",
        challenge:
          "Muchos salones hacen que reservar sea más difícil de lo necesario: sin precios en línea, un sitio web difícil de usar en el celular y citas solo por teléfono en horas ocupadas.",
        solution:
          "Un sitio web pensado para los clientes: servicios claros con precios y tiempos, un estilo elegante que va con el salón y reservas en línea sencillas en pocos toques, en inglés y español. También pueden llamar o escribir con un toque.",
        features: [
          "Servicios con precios y tiempos",
          "Reservas en línea en pocos toques (demo)",
          "Llamar o escribir con un toque",
          "Inglés y español",
          "Galería del trabajo del salón",
          "Rápido y accesible",
        ],
      },
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Playwright"],
    cover: {
      image: lhWebsite,
      alt: {
        en: "Lirio Hair Studio's website: the headline “Hair that feels like you.” next to a bright salon.",
        es: "El sitio de Lirio Hair Studio: el titular “Hair that feels like you.” junto a un salón luminoso.",
      },
    },
    screens: [
      {
        image: lhServices,
        alt: { en: "Services and prices: cuts, color, styling and care.", es: "Servicios y precios: cortes, color, peinado y cuidado." },
      },
      {
        image: lhBooking,
        alt: {
          en: "The booking demo: choose a service, a day and a time.",
          es: "La demo de reservas: elige un servicio, un día y una hora.",
        },
      },
    ],
    phones: [
      { image: lhPhoneHome, alt: { en: "The home page on a phone.", es: "La página de inicio en un celular." } },
      { image: lhPhoneServices, alt: { en: "Services and prices on a phone.", es: "Servicios y precios en un celular." } },
      { image: lhPhoneBooked, alt: { en: "The booking step on a phone.", es: "El paso de reserva en un celular." } },
      { image: lhPhoneEs, alt: { en: "The Spanish version.", es: "La versión en español." } },
    ],
    liveUrl: "https://lirio-hair-studio.vercel.app",
    featured: false,
  },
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
