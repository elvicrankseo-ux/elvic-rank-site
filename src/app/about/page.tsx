import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { AboutPageContent } from "@/components/pages/about-page-content";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn more about Elvic Rank, our team, and how we help businesses become easier to find, trust, and choose.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutPageContent />
    </main>
  );
}
