import type { LucideIcon } from "lucide-react";
import { Code2Icon, LifeBuoyIcon, RefreshCwIcon, ShoppingBagIcon, WorkflowIcon, LayoutTemplateIcon } from "lucide-react";

export type Service = {
  slug: string;
  /** Full name, for the service's own page and search engines. */
  title: string;
  /** Short name for cards, menus and the footer. */
  shortTitle: string;
  /** A few words for the home page cards. */
  summary: string;
  icon: LucideIcon;
};

// The six starting services (technical plan, section 3). Full pages arrive in M3.
export const services: Service[] = [
  {
    slug: "custom-websites",
    title: "Custom Website Development",
    shortTitle: "Custom Websites",
    summary: "A website made for your business.",
    icon: LayoutTemplateIcon,
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    shortTitle: "Website Redesign",
    summary: "Give an outdated site a fresh start.",
    icon: RefreshCwIcon,
  },
  {
    slug: "e-commerce",
    title: "E-commerce Development",
    shortTitle: "Online Stores",
    summary: "Sell your products online, simply.",
    icon: ShoppingBagIcon,
  },
  {
    slug: "web-applications",
    title: "Custom Web Applications",
    shortTitle: "Web Applications",
    summary: "Tools built for the way you work.",
    icon: Code2Icon,
  },
  {
    slug: "automation-integrations",
    title: "Business Automation and Integrations",
    shortTitle: "Automation",
    summary: "Connect your tools and save time.",
    icon: WorkflowIcon,
  },
  {
    slug: "maintenance-support",
    title: "Website Maintenance and Support",
    shortTitle: "Maintenance & Support",
    summary: "Updates, fixes and help when you need it.",
    icon: LifeBuoyIcon,
  },
];
