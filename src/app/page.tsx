import Image from "next/image";
import { site } from "@/lib/site";

// Placeholder until the real home page (milestone M2).
export default function Home() {
  return (
    <main className="grid flex-1 place-items-center bg-ivory px-4 py-24 text-center">
      <div className="max-w-xl">
        <Image
          src="/brand/logicyn-logo.png"
          alt={site.name}
          width={1376}
          height={393}
          priority
          className="mx-auto h-auto w-full max-w-md"
        />
        <h1 className="mt-10 text-2xl sm:text-3xl">Our new website is on its way.</h1>
        <p className="mt-3 text-muted">{site.description}</p>
      </div>
    </main>
  );
}
