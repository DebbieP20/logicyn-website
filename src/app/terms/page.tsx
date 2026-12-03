import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "Terms", description: "The terms for using this website." };

// Filled in by milestone M6 (docs/technical-plan.md, section 7).
export default function Page() {
  return (
    <>
      <PageHeader title="Terms" intro="The terms for using this website." />
      <CtaBand />
    </>
  );
}
