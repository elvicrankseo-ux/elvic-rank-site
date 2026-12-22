import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Services } from "@/components/sections/services";

export const metadata: Metadata = buildMetadata({
  title: "Our Services",
  description:
    "Comprehensive web development, SEO, local search, GEO, paid advertising, and AI automation services built for measurable growth.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <Services headingAs="h1" />
    </main>
  );
}
