import type { Locale } from "@/i18n/config";

// Privacy Policy and Terms, in both languages. They describe what this website really
// does: an inquiry form that emails the business, and visit statistics without cookies.
// Have someone who knows the rules where the business operates review them before
// launch, and add the legal business name once it's registered (technical plan, section 8).

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** Ends the section with a link to the contact page. */
  contactLink?: string;
};

export type LegalDoc = { title: string; description: string; updated: string; intro: string; sections: LegalSection[] };

const privacy: Record<Locale, LegalDoc> = {
  en: {
    title: "Privacy Policy",
    description: "What information the LOGICYN Digital Solutions website collects, why, and the choices you have.",
    updated: "Last updated: December 2026",
    intro:
      "This policy explains what information the LOGICYN Digital Solutions website collects, why, and the choices you have. We only collect what we need to answer your inquiries.",
    sections: [
      {
        heading: "What we collect",
        list: [
          "When you send the project form: your name, email, the service you're interested in and your project description, plus anything optional you choose to share (business name, current website, budget and timeline).",
          "Visit statistics: anonymous counts of the pages viewed, the country, the type of device and the site that brought you here. They use no cookies and don't identify you.",
          "Technical records: our hosting provider keeps short-lived server logs (for example, errors) to keep the site running and secure.",
          "To stop spam, a one-way scrambled code made from your IP address is kept for a short time, never the address itself.",
        ],
      },
      {
        heading: "How we use it",
        list: [
          "To reply to your inquiry and talk about your project.",
          "To prepare a proposal if you ask for one.",
          "To keep the website secure and stop spam.",
          "To understand, anonymously, which pages are useful.",
        ],
        paragraphs: ["We don't sell personal information, and we don't use it for advertising."],
      },
      {
        heading: "Cookies",
        paragraphs: ["This website doesn't use advertising or tracking cookies, so there's no cookie banner."],
      },
      {
        heading: "Who we share it with",
        paragraphs: [
          "Only trusted service providers that help run the website, and only as needed: Vercel (hosting and visit statistics) and Google (email). Your inquiry arrives in our business email inbox.",
          "We may also share information if the law requires it.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "Inquiry emails are kept as long as needed to reply, work with you and keep normal business records. Ask us at any time and we'll delete them, unless the law requires us to keep them.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can ask what information we have about you, or ask us to correct or delete it. If you live in a state with its own privacy law, such as California, you can use the rights it gives you, and we'll answer within the time it requires.",
        ],
        contactLink: "Contact us",
      },
      {
        heading: "Children",
        paragraphs: ["This website is meant for businesses and isn't directed at children under 13."],
      },
      {
        heading: "Changes",
        paragraphs: ["If we change this policy, we'll update the date at the top of this page."],
      },
    ],
  },
  es: {
    title: "Política de privacidad",
    description: "Qué información recopila el sitio web de LOGICYN Digital Solutions, para qué y qué opciones tienes.",
    updated: "Última actualización: diciembre de 2026",
    intro:
      "Esta política explica qué información recopila el sitio web de LOGICYN Digital Solutions, para qué la usamos y qué opciones tienes. Solo recopilamos lo necesario para responder a tus consultas.",
    sections: [
      {
        heading: "Qué recopilamos",
        list: [
          "Cuando envías el formulario de proyecto: tu nombre, tu correo, el servicio que te interesa y la descripción de tu proyecto, además de lo opcional que decidas compartir (nombre del negocio, sitio web actual, presupuesto y plazo).",
          "Estadísticas de visitas: conteos anónimos de las páginas vistas, el país, el tipo de dispositivo y el sitio que te trajo aquí. No usan cookies y no te identifican.",
          "Registros técnicos: nuestro proveedor de hosting guarda por poco tiempo registros del servidor (por ejemplo, errores) para mantener el sitio funcionando y seguro.",
          "Para frenar el spam, se guarda por poco tiempo un código cifrado de una sola vía hecho a partir de tu dirección IP, nunca la dirección en sí.",
        ],
      },
      {
        heading: "Para qué la usamos",
        list: [
          "Para responder a tu consulta y hablar de tu proyecto.",
          "Para preparar una propuesta si nos la pides.",
          "Para mantener el sitio seguro y frenar el spam.",
          "Para saber, de forma anónima, qué páginas son útiles.",
        ],
        paragraphs: ["No vendemos información personal ni la usamos para publicidad."],
      },
      {
        heading: "Cookies",
        paragraphs: ["Este sitio no usa cookies de publicidad ni de seguimiento, por eso no hay aviso de cookies."],
      },
      {
        heading: "Con quién la compartimos",
        paragraphs: [
          "Solo con proveedores de confianza que ayudan a operar el sitio, y solo lo necesario: Vercel (hosting y estadísticas de visitas) y Google (correo). Tu consulta llega a nuestro correo de negocio.",
          "También podemos compartir información si la ley lo exige.",
        ],
      },
      {
        heading: "Cuánto tiempo la guardamos",
        paragraphs: [
          "Los correos de consulta se guardan el tiempo necesario para responderte, trabajar contigo y llevar registros normales del negocio. Pídenos en cualquier momento que los borremos y lo haremos, salvo que la ley nos obligue a conservarlos.",
        ],
      },
      {
        heading: "Tus opciones",
        paragraphs: [
          "Puedes preguntarnos qué información tenemos sobre ti, o pedirnos que la corrijamos o la borremos. Si vives en un estado con su propia ley de privacidad, como California, puedes ejercer los derechos que te da, y te responderemos en el plazo que exige.",
        ],
        contactLink: "Contáctanos",
      },
      {
        heading: "Menores",
        paragraphs: ["Este sitio está pensado para negocios y no está dirigido a menores de 13 años."],
      },
      {
        heading: "Cambios",
        paragraphs: ["Si cambiamos esta política, actualizaremos la fecha al inicio de esta página."],
      },
    ],
  },
};

const terms: Record<Locale, LegalDoc> = {
  en: {
    title: "Terms",
    description: "The terms for using the LOGICYN Digital Solutions website.",
    updated: "Last updated: December 2026",
    intro: "These terms apply to your use of the LOGICYN Digital Solutions website. By using it, you agree to them.",
    sections: [
      {
        heading: "About this website",
        paragraphs: [
          "This website describes our services and lets you contact us. Its information is general and may change. It isn't an offer or a quote.",
        ],
      },
      {
        heading: "Projects and quotes",
        paragraphs: [
          "Any work we do for you is agreed in a separate written proposal or contract, with its own scope, price and timeline. That document, not this website, governs the work.",
        ],
      },
      {
        heading: "Our content",
        paragraphs: [
          "The text, design, logo and images on this website belong to LOGICYN Digital Solutions or are used with permission. Please don't copy them without asking. Projects shown belong to their owners.",
        ],
      },
      {
        heading: "Using the website",
        paragraphs: ["Please don't:"],
        list: [
          "use the website for anything unlawful;",
          "send spam or harmful content through the contact form;",
          "try to get around its security or overload it on purpose.",
        ],
      },
      {
        heading: "Links to other websites",
        paragraphs: ["We may link to other websites, such as live projects. We aren't responsible for their content."],
      },
      {
        heading: "No guarantees",
        paragraphs: [
          "We work to keep this website accurate and available, but it's provided “as is”. To the extent the law allows, we aren't liable for losses caused by using it or being unable to use it.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: ["If we change these terms, we'll update the date at the top of this page."],
      },
      {
        heading: "Questions",
        paragraphs: ["Questions about these terms?"],
        contactLink: "Contact us",
      },
    ],
  },
  es: {
    title: "Términos",
    description: "Los términos de uso del sitio web de LOGICYN Digital Solutions.",
    updated: "Última actualización: diciembre de 2026",
    intro: "Estos términos se aplican a tu uso del sitio web de LOGICYN Digital Solutions. Al usarlo, los aceptas.",
    sections: [
      {
        heading: "Sobre este sitio",
        paragraphs: [
          "Este sitio describe nuestros servicios y te permite contactarnos. Su información es general y puede cambiar. No es una oferta ni una cotización.",
        ],
      },
      {
        heading: "Proyectos y cotizaciones",
        paragraphs: [
          "Cualquier trabajo que hagamos para ti se acuerda en una propuesta o un contrato escrito aparte, con su propio alcance, precio y plazo. Ese documento, y no este sitio, rige el trabajo.",
        ],
      },
      {
        heading: "Nuestro contenido",
        paragraphs: [
          "Los textos, el diseño, el logo y las imágenes de este sitio pertenecen a LOGICYN Digital Solutions o se usan con permiso. Por favor, no los copies sin preguntar. Los proyectos que se muestran pertenecen a sus dueños.",
        ],
      },
      {
        heading: "Uso del sitio",
        paragraphs: ["Por favor, no:"],
        list: [
          "uses el sitio para nada ilegal;",
          "envíes spam ni contenido dañino por el formulario de contacto;",
          "intentes saltarte su seguridad ni sobrecargarlo a propósito.",
        ],
      },
      {
        heading: "Enlaces a otros sitios",
        paragraphs: ["Podemos enlazar a otros sitios, como proyectos en línea. No somos responsables de su contenido."],
      },
      {
        heading: "Sin garantías",
        paragraphs: [
          "Trabajamos para que este sitio sea correcto y esté disponible, pero se ofrece “tal cual”. En la medida que la ley lo permita, no somos responsables de pérdidas causadas por usarlo o no poder usarlo.",
        ],
      },
      {
        heading: "Cambios",
        paragraphs: ["Si cambiamos estos términos, actualizaremos la fecha al inicio de esta página."],
      },
      {
        heading: "Preguntas",
        paragraphs: ["¿Tienes preguntas sobre estos términos?"],
        contactLink: "Contáctanos",
      },
    ],
  },
};

export function getLegal(kind: "privacy" | "terms", locale: Locale): LegalDoc {
  return (kind === "privacy" ? privacy : terms)[locale];
}
