import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "Start a Project", description: "Tell us about your business and what you need. We'll get back to you with ideas and next steps." };

// Filled in by milestone M5 (docs/technical-plan.md, section 7).
export default function Page() {
  return (
    <>
      <PageHeader title="Start a Project" intro="Tell us about your business and what you need. We'll get back to you with ideas and next steps." />
      <CtaBand />
    </>
  );
}
