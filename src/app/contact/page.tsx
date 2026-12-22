import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Contact as ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Elvic Rank. Schedule a free strategy call or send us a message to discuss your website, SEO, or growth goals.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="flex-1 pt-20">
      <ContactSection headingAs="h1" />
    </main>
  );
}
