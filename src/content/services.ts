import type { LucideIcon } from "lucide-react";
import { Code2Icon, LifeBuoyIcon, RefreshCwIcon, ShoppingBagIcon, WorkflowIcon, LayoutTemplateIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  /** One sentence for cards and the footer. */
  summary: string;
  icon: LucideIcon;
};

// The six starting services (technical plan, section 3). Full pages arrive in M3.
export const services: Service[] = [
  {
    slug: "custom-websites",
    title: "Custom Website Development",
    summary: "A website designed around your business, built to be fast, clear and easy to find.",
    icon: LayoutTemplateIcon,
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    summary: "Turn an outdated or hard-to-use site into one that works on every phone and brings in customers.",
    icon: RefreshCwIcon,
  },
  {
    slug: "e-commerce",
    title: "E-commerce Development",
    summary: "An online store that makes it simple for customers to browse, order and pay.",
    icon: ShoppingBagIcon,
  },
  {
    slug: "web-applications",
    title: "Custom Web Applications",
    summary: "Tools built for the way you work, like scheduling, booking or customer portals.",
    icon: Code2Icon,
  },
  {
    slug: "automation-integrations",
    title: "Business Automation and Integrations",
    summary: "Connect the tools you already use and let repetitive tasks run on their own.",
    icon: WorkflowIcon,
  },
  {
    slug: "maintenance-support",
    title: "Website Maintenance and Support",
    summary: "Updates, backups, fixes and small changes, so your site keeps working while you run your business.",
    icon: LifeBuoyIcon,
  },
];
