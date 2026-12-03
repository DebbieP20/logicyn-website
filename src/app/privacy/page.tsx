import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "Privacy Policy", description: "What information this website collects and how it is used." };

// Filled in by milestone M6 (docs/technical-plan.md, section 7).
export default function Page() {
  return (
    <>
      <PageHeader title="Privacy Policy" intro="What information this website collects and how it is used." />
      <CtaBand />
    </>
  );
}
