import type { Dictionary } from "./en";

// Spanish text. Same keys as en.ts. Uses "tú".

const es: Dictionary = {
  meta: {
    siteName: "LOGICYN Digital Solutions",
    tagline: "Soluciones digitales que impulsan tu negocio.",
    description:
      "Sitios web a medida y soluciones digitales que ayudan a los negocios a crecer en línea, trabajar mejor y seguir creciendo.",
  },
  nav: {
    home: "Inicio",
    services: "Servicios",
    work: "Nuestro trabajo",
    about: "Nosotros",
    contact: "Contacto",
    cta: "Empieza tu proyecto",
    main: "Principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    homeLink: "Inicio de LOGICYN",
    skip: "Ir al contenido",
    language: "Idioma",
  },
  footer: {
    company: "Empresa",
    services: "Servicios",
    contact: "Contáctanos",
    serviceArea: "Atendemos negocios en todo Estados Unidos",
    privacy: "Política de privacidad",
    terms: "Términos",
  },
  cta: {
    title: "¿Listo para empezar?",
    text: "Consulta gratis. Sin compromiso.",
  },
  home: {
    title: "Una forma más inteligente de hacer crecer tu negocio.",
    subtitle: "Sitios web y soluciones tecnológicas a medida, diseñados para marcar la diferencia.",
    explore: "Ver servicios",
    illustration: { phone: "Para celulares", fast: "Carga rápida", secure: "Seguro" },
    servicesEyebrow: "Lo que hacemos",
    servicesTitle: "Cómo podemos ayudarte",
    seeAll: "Ver todos los servicios",
    workEyebrow: "Proyectos destacados",
    workTitle: "Creados desde cero, en línea y en uso",
    whyEyebrow: "Por qué LOGICYN",
    whyTitle: "Por qué trabajar con nosotros",
    why: [
      { title: "Hecho para ti", text: "Sin plantillas. Pensado para tu negocio." },
      { title: "Fácil de hablar", text: "Lenguaje claro y un contacto directo." },
      { title: "Funciona en cualquier celular", text: "Rápido, moderno y seguro." },
      { title: "Contigo después del lanzamiento", text: "Actualizaciones y soporte cuando los necesites." },
    ],
    stepsEyebrow: "Cómo funciona",
    stepsTitle: "Cuatro pasos sencillos",
    steps: [
      { title: "Hablamos", text: "Cuéntanos qué necesitas." },
      { title: "Planeamos", text: "Una cotización clara. Sin sorpresas." },
      { title: "Construimos", text: "Ves el avance en todo momento." },
      { title: "Lanzamos", text: "Tu sitio en línea, con soporte después." },
    ],
    testimonialsEyebrow: "Testimonios",
    testimonialsTitle: "Lo que dicen nuestros clientes",
  },
  services: {
    eyebrow: "Servicios",
    title: "Cómo podemos ayudarte",
    intro: "Sitios web y herramientas digitales, hechos a la medida de tu negocio.",
    description:
      "Sitios web a medida, rediseño web, tiendas en línea, aplicaciones web, automatización, y mantenimiento y soporte para pequeños negocios.",
    learnMore: "Ver más",
    whatYouGet: "Lo que obtienes",
    greatFor: "Ideal para",
    others: "Otros servicios",
    // "¿Hablamos de tu proyecto de rediseño web?" reads well for every service, with no article to agree.
    interested: "¿Hablamos de tu proyecto de {service}?",
    notSureTitle: "¿No sabes qué necesitas?",
    notSureText: "Cuéntanos sobre tu negocio. Te sugerimos por dónde empezar.",
  },
  work: {
    eyebrow: "Nuestro trabajo",
    title: "Nuestro trabajo",
    intro: "Proyectos que hemos diseñado y desarrollado, y los problemas que resuelven.",
    kinds: { independent: "Proyecto independiente", client: "Proyecto para cliente", concept: "Concepto" },
    readStory: "Ver proyecto",
    visitLive: "Visitar el sitio",
    viewCode: "Ver el código",
    newTab: "(se abre en una pestaña nueva)",
    technologies: "Hecho con",
    challenge: "El reto",
    solution: "La solución",
    features: "Qué hace",
    gallery: "En detalle",
    back: "Todos los proyectos",
    ctaTitle: "¿Tienes un proyecto así en mente?",
    ctaText: "Cuéntanos. Te ayudamos a planearlo.",
  },
  about: {
    title: "Nosotros",
    intro: "Quiénes somos, cómo trabajamos y qué puedes esperar de nosotros.",
  },
  contact: {
    title: "Empieza tu proyecto",
    intro: "Cuéntanos sobre tu negocio y lo que necesitas. Te responderemos con ideas y próximos pasos.",
  },
  privacy: {
    title: "Política de privacidad",
    intro: "Qué información recopila este sitio web y cómo se usa.",
  },
  terms: {
    title: "Términos",
    intro: "Los términos de uso de este sitio web.",
  },
  notFound: {
    eyebrow: "Página no encontrada",
    title: "No encontramos esa página.",
    text: "Puede que se haya movido o que la dirección esté mal escrita.",
    home: "Ir al inicio",
    contact: "Contáctanos",
  },
};

export default es;
