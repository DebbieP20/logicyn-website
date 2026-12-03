import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "Our Work", description: "Projects we've designed and built, and the problems they solve." };

// Filled in by milestone M4 (docs/technical-plan.md, section 7).
export default function Page() {
  return (
    <>
      <PageHeader title="Our Work" intro="Projects we've designed and built, and the problems they solve." />
      <CtaBand />
    </>
  );
}
