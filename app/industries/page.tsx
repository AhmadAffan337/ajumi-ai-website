import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { CTABanner } from "@/components/CTABanner";
import { getSeoById, buildMetadata, getJsonLdSchema } from "@/lib/seoStore";
import { IndustriesExplorer } from "./IndustriesExplorer";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoById("industries");
  if (!seo) return { title: "Industries We Serve — Ajumi AI" };
  return buildMetadata(seo) as Metadata;
}

export default async function IndustriesPage() {
  const seo = await getSeoById("industries");
  const jsonLd = seo ? getJsonLdSchema(seo) : null;

  return (
    <PageShell
      titleClassName="text-[clamp(2.5rem,5vw,5rem)]"
      eyebrow="Industries"
      title={<>Marketing built for <span className="text-ember italic">your industry</span>.</>}
      intro="Every industry wins customers differently. Pick yours to see the problems we solve and the services that fix them, or filter by the service you need."
    >
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
      <div className="container-page -mt-2 mb-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/contact"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-medium text-black transition-colors hover:bg-ember-glow sm:w-auto"
        >
          Book a free strategy call
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </Link>
        <Link
          href="/pricing"
          className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm text-white/80 transition-colors hover:border-ember/40 hover:text-ember sm:w-auto"
        >
          See pricing
        </Link>
      </div>
      <IndustriesExplorer />
      <CTABanner justify />
    </PageShell>
  );
}
