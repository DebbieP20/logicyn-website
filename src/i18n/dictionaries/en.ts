// All English text on the site except services and projects (those are in src/content/).
// Spanish (es.ts) must have exactly the same keys; a unit test checks it.

const en = {
  meta: {
    siteName: "LOGICYN Digital Solutions",
    tagline: "Digital Solutions. Moving Business Forward.",
    description:
      "Custom websites and digital solutions that help businesses build their online presence, work smarter, and grow.",
  },
  nav: {
    home: "Home",
    services: "Services",
    work: "Our Work",
    about: "About",
    contact: "Contact",
    cta: "Start a Project",
    main: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeLink: "LOGICYN home",
    skip: "Skip to content",
    language: "Language",
  },
  footer: {
    company: "Company",
    services: "Services",
    contact: "Get in touch",
    serviceArea: "Serving businesses across the United States",
    privacy: "Privacy Policy",
    terms: "Terms",
  },
  cta: {
    title: "Ready to get started?",
    text: "Free consultation. No obligation.",
  },
  home: {
    title: "A Smarter Way to Grow Your Business.",
    subtitle: "Custom websites and technology solutions designed to make a difference.",
    explore: "Explore Services",
    illustration: { phone: "Phone-friendly", fast: "Fast loading", secure: "Secure" },
    servicesEyebrow: "What we do",
    servicesTitle: "How we can help",
    seeAll: "See all services",
    workEyebrow: "Featured work",
    workTitle: "Built from scratch, live and in use",
    whyEyebrow: "Why LOGICYN",
    whyTitle: "Why work with us",
    why: [
      { title: "Built around you", text: "No templates. Made for your business." },
      { title: "Easy to talk to", text: "Plain language and one direct contact." },
      { title: "Works on every phone", text: "Fast, modern and secure." },
      { title: "Here after launch", text: "Updates and support when you need them." },
    ],
    stepsEyebrow: "How it works",
    stepsTitle: "Four simple steps",
    steps: [
      { title: "Talk", text: "Tell us what you need." },
      { title: "Plan", text: "A clear quote. No surprises." },
      { title: "Build", text: "See progress as we go." },
      { title: "Launch", text: "Go live, with support after." },
    ],
    testimonialsEyebrow: "Testimonials",
    testimonialsTitle: "What our clients say",
  },
  services: {
    eyebrow: "Services",
    title: "How we can help",
    intro: "Websites and digital tools, built around your business.",
    description:
      "Custom websites, website redesign, online stores, web applications, automation, and website maintenance and support for small businesses.",
    learnMore: "Learn more",
    whatYouGet: "What you get",
    greatFor: "Great for",
    others: "Other services",
    interested: "Interested in {service}?",
    notSureTitle: "Not sure what you need?",
    notSureText: "Tell us about your business. We'll suggest the best place to start.",
  },
  work: {
    eyebrow: "Our Work",
    title: "Our Work",
    intro: "Projects we've designed and built, and the problems they solve.",
    kinds: { independent: "Independent project", client: "Client project", concept: "Concept" },
    readStory: "View project",
    visitLive: "Visit the live site",
    viewCode: "View the code",
    newTab: "(opens in a new tab)",
    technologies: "Built with",
    challenge: "The challenge",
    solution: "The solution",
    features: "What it does",
    gallery: "A closer look",
    back: "All projects",
    ctaTitle: "Have a project like this in mind?",
    ctaText: "Tell us about it. We'll help you plan it.",
  },
  about: {
    title: "About",
    intro: "Who we are, how we work, and what you can expect from us.",
  },
  contact: {
    title: "Start a Project",
    intro: "Tell us about your business and what you need. We'll get back to you with ideas and next steps.",
  },
  privacy: {
    title: "Privacy Policy",
    intro: "What information this website collects and how it is used.",
  },
  terms: {
    title: "Terms",
    intro: "The terms for using this website.",
  },
  notFound: {
    eyebrow: "Page not found",
    title: "We couldn't find that page.",
    text: "It may have moved, or the address may be mistyped.",
    home: "Go to the home page",
    contact: "Contact us",
  },
};

export default en;
export type Dictionary = typeof en;
