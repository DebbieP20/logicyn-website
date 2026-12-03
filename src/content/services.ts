import type { LucideIcon } from "lucide-react";
import { Code2Icon, LifeBuoyIcon, RefreshCwIcon, ShoppingBagIcon, WorkflowIcon, LayoutTemplateIcon } from "lucide-react";

export type Service = {
  slug: string;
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
  icon: LucideIcon;
};

// The six starting services (technical plan, section 3). Each has its own page at /services/[slug].
export const services: Service[] = [
  {
    slug: "custom-websites",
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
    goodFor: [
      "New businesses",
      "Restaurants and cafés",
      "Salons and local services",
      "Contractors and professionals",
    ],
    icon: LayoutTemplateIcon,
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    shortTitle: "Website Redesign",
    summary: "Give an outdated site a fresh start.",
    intro: "Turn an outdated or hard-to-use website into one that looks modern and brings in customers.",
    benefits: [
      "A fresh, modern look",
      "Works well on phones",
      "Faster pages",
      "A clear way for customers to contact you",
    ],
    goodFor: [
      "Sites that look out of date",
      "Sites that are hard to use on a phone",
      "Slow or broken websites",
      "Businesses that have changed or grown",
    ],
    icon: RefreshCwIcon,
  },
  {
    slug: "e-commerce",
    title: "E-commerce Development",
    shortTitle: "Online Stores",
    summary: "Sell your products online, simply.",
    intro: "An online store that makes it simple for customers to browse, order and pay.",
    benefits: [
      "Easy product browsing",
      "Secure online payments",
      "Simple order management",
      "Works on every device",
    ],
    goodFor: [
      "Selling online for the first time",
      "Local shops adding pickup or delivery",
      "Makers and small brands",
      "Selling gift cards or services",
    ],
    icon: ShoppingBagIcon,
  },
  {
    slug: "web-applications",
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
    goodFor: [
      "Scheduling and bookings",
      "Customer or client portals",
      "Internal dashboards",
      "Replacing spreadsheets and paperwork",
    ],
    icon: Code2Icon,
  },
  {
    slug: "automation-integrations",
    title: "Business Automation and Integrations",
    shortTitle: "Automation",
    summary: "Connect your tools and save time.",
    intro: "Connect the tools you already use and let repetitive tasks run on their own.",
    benefits: [
      "Less manual data entry",
      "Fewer mistakes",
      "Instant emails and notifications",
      "More time for your customers",
    ],
    goodFor: [
      "Sending form submissions to the right place",
      "Automatic emails and reminders",
      "Keeping orders, contacts or calendars in sync",
      "Simple automatic reports",
    ],
    icon: WorkflowIcon,
  },
  {
    slug: "maintenance-support",
    title: "Website Maintenance and Support",
    shortTitle: "Maintenance & Support",
    summary: "Updates, fixes and help when you need it.",
    intro: "We keep your website updated, secure and working, so you can focus on running your business.",
    benefits: [
      "Regular updates and security checks",
      "Backups",
      "Quick fixes when something breaks",
      "Small content changes",
    ],
    goodFor: [
      "Businesses without a tech team",
      "Keeping hours, prices and menus current",
      "Websites that need regular care",
      "Peace of mind",
    ],
    icon: LifeBuoyIcon,
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
