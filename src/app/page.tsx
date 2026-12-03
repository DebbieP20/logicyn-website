import { CtaBand } from "@/components/sections/cta-band";
import { PageHeader } from "@/components/sections/page-header";
import { site } from "@/lib/site";

// Placeholder until the real home page (milestone M2).
export default function Home() {
  return (
    <>
      <PageHeader eyebrow={site.tagline} title="Your business deserves more than just a website." intro={site.description} />
      <CtaBand />
    </>
  );
}
