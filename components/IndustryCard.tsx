import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryNumber, type Industry } from "@/lib/industries";

interface IndustryCardProps {
  industry: Industry;
  /** Show the industry photo above the text, when one is set. */
  showImage?: boolean;
  /** Highlight the card as the page the visitor is on. */
  current?: boolean;
  ctaLabel?: string;
}

export function IndustryCard({ industry, showImage = false, current = false, ctaLabel = "View solutions" }: IndustryCardProps) {
  return (
    <Link
      href={`/industries/${industry.slug}`}
      aria-current={current ? "page" : undefined}
      className={`hover-card group flex h-full flex-col overflow-hidden rounded-xl border transition-colors ${
        current ? "border-ember/60 bg-ember/[0.06]" : "border-white/10 bg-white/[0.02] hover:border-ember/50"
      }`}
    >
      {showImage && industry.image && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
          <Image
            src={industry.image}
            alt={industry.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs tabular-nums tracking-[0.25em] text-ember/80">{industryNumber(industry.slug)}</span>
        <h3
          className={`mt-4 font-display text-xl md:text-2xl transition-colors ${
            current ? "text-ember" : "text-white group-hover:text-ember"
          }`}
        >
          {industry.name}
        </h3>
        <dl className="mt-4 flex-1 space-y-3 text-sm leading-relaxed">
          <div>
            <dt className="text-[0.7rem] uppercase tracking-[0.2em] font-semibold text-white/85">The problem</dt>
            <dd className="mt-1 text-white/75">{industry.pain}</dd>
          </div>
          <div className="border-l-2 border-ember/50 pl-3">
            <dt className="text-[0.7rem] uppercase tracking-[0.2em] text-ember">How Ajumi AI helps</dt>
            <dd className="mt-1 text-white/80">{industry.summary}</dd>
          </div>
        </dl>
        <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ember">
          {ctaLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
