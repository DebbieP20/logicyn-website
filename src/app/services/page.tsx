import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "Services", description: "Websites, online stores, web applications and automation, built around how your business works." };

// Filled in by milestone M3 (docs/technical-plan.md, section 7).
export default function Page() {
  return (
    <>
      <PageHeader title="Services" intro="Websites, online stores, web applications and automation, built around how your business works." />
      <CtaBand />
    </>
  );
}
