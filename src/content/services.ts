import type { LucideIcon } from "lucide-react";
import { Code2Icon, LayoutTemplateIcon, LifeBuoyIcon, RefreshCwIcon, ShoppingBagIcon, WorkflowIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { serviceSlugs } from "@/content/slugs";

type ServiceText = {
  /** Full name, for the service's own page and search engines. */
  title: string;
  /** Short name for cards, menus and the footer. */
  shortTitle: string;
  /** A few words for the cards. */
  summary: string;
  /** One sentence at the top of the service's page. */
  intro: string;
  /** "What you get": four short points. */
  benefits: string[];
  /** "Great for": four short examples. */
  goodFor: string[];
};

export type Service = ServiceText & { slug: (typeof serviceSlugs)[number]; icon: LucideIcon };

type ServiceEntry = { slug: Service["slug"]; icon: LucideIcon; text: Record<Locale, ServiceText> };

// The six starting services (technical plan, section 3), in English and Spanish.
// Each has its own page at /services/[slug] (/es/servicios/… in Spanish, see src/i18n/routes.ts).
const entries: ServiceEntry[] = [
  {
    slug: "custom-websites",
    icon: LayoutTemplateIcon,
    text: {
      en: {
        title: "Custom Website Development",
        shortTitle: "Custom Websites",
        summary: "A website made for your business.",
        intro: "A professional website designed around your business, your customers and your goals.",
        benefits: [
          "A unique design that fits your brand",
          "Looks great on every phone",
          "Set up so customers can find you on Google",
          "Contact forms that reach your inbox",
        ],
        goodFor: ["New businesses", "Restaurants and cafés", "Salons and local services", "Contractors and professionals"],
      },
      es: {
        title: "Desarrollo de sitios web a medida",
        shortTitle: "Sitios web a medida",
        summary: "Un sitio web hecho para tu negocio.",
        intro: "Un sitio web profesional, diseñado en torno a tu negocio, tus clientes y tus metas.",
        benefits: [
          "Un diseño único que va con tu marca",
          "Se ve muy bien en cualquier celular",
          "Preparado para que tus clientes te encuentren en Google",
          "Formularios de contacto que llegan a tu correo",
        ],
        goodFor: ["Negocios nuevos", "Restaurantes y cafeterías", "Salones y servicios locales", "Contratistas y profesionales"],
      },
    },
  },
  {
    slug: "website-redesign",
    icon: RefreshCwIcon,
    text: {
      en: {
        title: "Website Redesign",
        shortTitle: "Website Redesign",
        summary: "Give an outdated site a fresh start.",
        intro: "Turn an outdated or hard-to-use website into one that looks modern and brings in customers.",
        benefits: ["A fresh, modern look", "Works well on phones", "Faster pages", "A clear way for customers to contact you"],
        goodFor: [
          "Sites that look out of date",
          "Sites that are hard to use on a phone",
          "Slow or broken websites",
          "Businesses that have changed or grown",
        ],
      },
      es: {
        title: "Rediseño de sitios web",
        shortTitle: "Rediseño web",
        summary: "Dale una nueva vida a un sitio anticuado.",
        intro: "Convierte un sitio anticuado o difícil de usar en uno moderno que atraiga clientes.",
        benefits: [
          "Un diseño nuevo y moderno",
          "Funciona bien en celulares",
          "Páginas más rápidas",
          "Una forma clara de que tus clientes te contacten",
        ],
        goodFor: [
          "Sitios que se ven anticuados",
          "Sitios difíciles de usar en el celular",
          "Sitios lentos o con fallas",
          "Negocios que han cambiado o crecido",
        ],
      },
    },
  },
  {
    slug: "e-commerce",
    icon: ShoppingBagIcon,
    text: {
      en: {
        title: "E-commerce Development",
        shortTitle: "Online Stores",
        summary: "Sell your products online, simply.",
        intro: "An online store that makes it simple for customers to browse, order and pay.",
        benefits: ["Easy product browsing", "Secure online payments", "Simple order management", "Works on every device"],
        goodFor: [
          "Selling online for the first time",
          "Local shops adding pickup or delivery",
          "Makers and small brands",
          "Selling gift cards or services",
        ],
      },
      es: {
        title: "Desarrollo de tiendas en línea",
        shortTitle: "Tiendas en línea",
        summary: "Vende tus productos en línea, fácilmente.",
        intro: "Una tienda en línea que hace fácil que tus clientes busquen, pidan y paguen.",
        benefits: [
          "Productos fáciles de explorar",
          "Pagos en línea seguros",
          "Pedidos fáciles de administrar",
          "Funciona en cualquier dispositivo",
        ],
        goodFor: [
          "Vender en línea por primera vez",
          "Tiendas locales con recogida o entrega",
          "Artesanos y marcas pequeñas",
          "Vender tarjetas de regalo o servicios",
        ],
      },
    },
  },
  {
    slug: "web-applications",
    icon: Code2Icon,
    text: {
      en: {
        title: "Custom Web Applications",
        shortTitle: "Web Applications",
        summary: "Tools built for the way you work.",
        intro: "Custom online tools built for the way your business works, so your team saves time every day.",
        benefits: [
          "Made for your exact process",
          "Works in any browser, nothing to install",
          "Secure logins for your team",
          "Grows with your business",
        ],
        goodFor: ["Scheduling and bookings", "Customer or client portals", "Internal dashboards", "Replacing spreadsheets and paperwork"],
      },
      es: {
        title: "Aplicaciones web a medida",
        shortTitle: "Aplicaciones web",
        summary: "Herramientas hechas a tu manera de trabajar.",
        intro: "Herramientas en línea hechas a la medida de tu negocio, para que tu equipo ahorre tiempo cada día.",
        benefits: [
          "Hecha para tu proceso exacto",
          "Funciona en cualquier navegador, sin instalar nada",
          "Acceso seguro para tu equipo",
          "Crece junto con tu negocio",
        ],
        goodFor: ["Horarios y reservas", "Portales para clientes", "Paneles internos", "Reemplazar hojas de cálculo y papeleo"],
      },
    },
  },
  {
    slug: "automation-integrations",
    icon: WorkflowIcon,
    text: {
      en: {
        title: "Business Automation and Integrations",
        shortTitle: "Automation",
        summary: "Connect your tools and save time.",
        intro: "Connect the tools you already use and let repetitive tasks run on their own.",
        benefits: ["Less manual data entry", "Fewer mistakes", "Instant emails and notifications", "More time for your customers"],
        goodFor: [
          "Sending form submissions to the right place",
          "Automatic emails and reminders",
          "Keeping orders, contacts or calendars in sync",
          "Simple automatic reports",
        ],
      },
      es: {
        title: "Automatización e integraciones",
        shortTitle: "Automatización",
        summary: "Conecta tus herramientas y ahorra tiempo.",
        intro: "Conecta las herramientas que ya usas y deja que las tareas repetitivas se hagan solas.",
        benefits: [
          "Menos captura manual de datos",
          "Menos errores",
          "Correos y avisos al instante",
          "Más tiempo para tus clientes",
        ],
        goodFor: [
          "Enviar formularios al lugar correcto",
          "Correos y recordatorios automáticos",
          "Pedidos, contactos o calendarios siempre al día",
          "Reportes automáticos sencillos",
        ],
      },
    },
  },
  {
    slug: "maintenance-support",
    icon: LifeBuoyIcon,
    text: {
      en: {
        title: "Website Maintenance and Support",
        shortTitle: "Maintenance & Support",
        summary: "Updates, fixes and help when you need it.",
        intro: "We keep your website updated, secure and working, so you can focus on running your business.",
        benefits: ["Regular updates and security checks", "Backups", "Quick fixes when something breaks", "Small content changes"],
        goodFor: [
          "Businesses without a tech team",
          "Keeping hours, prices and menus current",
          "Websites that need regular care",
          "Peace of mind",
        ],
      },
      es: {
        title: "Mantenimiento y soporte web",
        shortTitle: "Mantenimiento y soporte",
        summary: "Actualizaciones, arreglos y ayuda cuando la necesites.",
        intro: "Mantenemos tu sitio actualizado, seguro y funcionando, para que te enfoques en tu negocio.",
        benefits: [
          "Actualizaciones y revisiones de seguridad",
          "Copias de seguridad",
          "Arreglos rápidos si algo falla",
          "Cambios pequeños de contenido",
        ],
        goodFor: [
          "Negocios sin equipo de tecnología",
          "Mantener horarios, precios y menús al día",
          "Sitios que necesitan cuidado constante",
          "Tranquilidad",
        ],
      },
    },
  },
];

/** The services in one language. */
export function getServices(locale: Locale): Service[] {
  return entries.map(({ slug, icon, text }) => ({ slug, icon, ...text[locale] }));
}

export function getService(locale: Locale, slug: string): Service | undefined {
  return getServices(locale).find((s) => s.slug === slug);
}
