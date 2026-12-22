import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { FAQ } from "@/components/sections/faq";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Get straight answers to the most common questions about our SEO, web development, digital growth services, contracts, and process.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <main className="flex-1 pt-20">
      <FAQ headingAs="h1" />
    </main>
  );
}
