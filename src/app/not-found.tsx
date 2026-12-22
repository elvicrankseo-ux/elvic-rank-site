import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: `The page you requested could not be found on ${siteConfig.name}. Explore our digital growth, SEO, and web development services instead.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-28 lg:py-36">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-paper-border bg-paper px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-deep">
          404 Error
        </span>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          The link may be outdated or moved. Use one of the links below to jump back into{" "}
          {siteConfig.name}.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-deep"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-paper-border bg-paper px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent-deep hover:text-accent-deep"
          >
            Explore Services
            <ArrowRight size={16} aria-hidden />
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-paper-border bg-paper px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent-deep hover:text-accent-deep"
          >
            Resources &amp; Blog
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-paper-border bg-paper px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent-deep hover:text-accent-deep"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
