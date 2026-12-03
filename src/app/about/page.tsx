import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "About", description: "Who we are, how we work, and what you can expect from us." };

// Filled in by milestone M5 (docs/technical-plan.md, section 7).
export default function Page() {
  return (
    <>
      <PageHeader title="About" intro="Who we are, how we work, and what you can expect from us." />
      <CtaBand />
    </>
  );
}
