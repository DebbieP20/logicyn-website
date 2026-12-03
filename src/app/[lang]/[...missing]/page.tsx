import { notFound } from "next/navigation";
import { notFoundSegment } from "@/content/slugs";

// The proxy (src/proxy.ts) sends every address no page answers to here. Because this one
// path is built ahead of time, notFound() runs before the response starts, so visitors and
// search engines get our not-found page (app/[lang]/not-found.tsx) with a real 404 status.
export function generateStaticParams() {
  return [{ missing: [notFoundSegment] }];
}

export default function Missing() {
  notFound();
}
