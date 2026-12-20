import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { IndustryCard } from "@/components/IndustryCard";
import { CTABanner } from "@/components/CTABanner";
import { industries, getIndustry } from "@/lib/industries";
import { getIndustryContent } from "@/lib/industry-content";
import type { IndustryContent } from "@/lib/industry-content";
import { getSeoById, buildMetadata } from "@/lib/seoStore";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  CircleAlert,
  CircleX,
  CircleCheck,
  Magnet,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

const growthLevers: { key: keyof IndustryContent["growthPlan"]; label: string; Icon: LucideIcon }[] = [
  { key: "leads", label: "More leads", Icon: Magnet },
  { key: "marketing", label: "Marketing that converts", Icon: Megaphone },
  { key: "automation", label: "Sales on autopilot", Icon: Bot },
];

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const seo = await getSeoById(`industry-${slug}`);
  if (seo) return buildMetadata(seo) as Metadata;
  const ind = getIndustry(slug);
  return { title: ind ? `${ind.name} Marketing Across the Globe — Ajumi AI` : "Industries — Ajumi AI" };
}

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 flex items-center gap-3 text-sm md:text-base uppercase tracking-[0.2em] text-white/85 font-semibold">
        <span className="text-ember">◉</span>
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl md:text-4xl text-white leading-tight">{title}</h2>
      {intro && <p className="mt-3 text-white/60 leading-relaxed">{intro}</p>}
    </div>
  );
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  const content = getIndustryContent(slug);
  if (!ind || !content) notFound();
  const framing = content.framing ?? {};

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <PageShell
      eyebrow={ind.name}
      title={ind.headline}
      intro={ind.problem}
      titleClassName="text-[clamp(2.5rem,5vw,5rem)]"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: ind.name }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="container-page pb-8 space-y-24">
        {/* Pain points, each paired with how Ajumi AI solves it */}
        <section>
          <SectionHeading
            eyebrow="Problems we solve"
            title={
              framing.painTitle ? (
                <>
                  {framing.painTitle.lead} <span className="text-ember italic">{framing.painTitle.highlight}</span>
                </>
              ) : (
                <>
                  Where you&apos;re losing revenue, and <span className="text-ember italic">how Ajumi AI fixes it</span>
                </>
              )
            }
            intro={
              framing.painIntro ??
              `The problems ${ind.name.toLowerCase()} owners tell us about most, and the exact system we put in place for each one.`
            }
          />
          <ul className="grid md:grid-cols-2 gap-5">
            {content.painPoints.map((p) => (
              <li key={p.title} className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                <div className="p-6 md:p-7">
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-white/85">
                    <CircleAlert className="w-4 h-4 text-white/80" aria-hidden />
                    The problem
                  </p>
                  <h3 className="mt-3 font-display text-xl text-white leading-snug">{p.title}</h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">{p.detail}</p>
                </div>
                <div className="flex flex-1 flex-col border-t border-ember/20 bg-ember/[0.04] p-6 md:p-7">
                  <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ember">
                    <CircleCheck className="w-4 h-4" aria-hidden />
                    How Ajumi AI will solve {p.short}
                  </p>
                  <p className="mt-3 flex-1 text-[0.95rem] text-white/85 leading-relaxed">{p.fix}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology used">
                    {p.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-ember/30 bg-black/20 px-3 py-1 text-xs text-white/75"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* What it costs */}
        <section
          className="relative overflow-hidden rounded-2xl border border-white/10 p-8 md:p-12"
          style={{ background: "linear-gradient(135deg, rgba(255,90,42,0.08), rgba(255,90,42,0.01) 60%, transparent)" }}
        >
          <p className="mb-4 flex items-center gap-3 text-sm md:text-base uppercase tracking-[0.2em] text-white/85 font-semibold">
            <span className="text-ember">◉</span>
            What it&apos;s costing you
          </p>
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
            <h2 className="font-display text-3xl md:text-[2.75rem] text-white leading-[1.1]">{content.stakes.headline}</h2>
            <p className="text-white/65 leading-relaxed md:text-lg font-light text-justify hyphens-auto">{content.stakes.body}</p>
          </div>
        </section>

        {/* Growth plan: the three revenue levers, for the owner / CEO */}
        <section>
          <SectionHeading
            eyebrow={framing.growthEyebrow ?? "Your growth plan"}
            title={framing.growthTitle ?? "More leads, more sales, less manual work"}
            intro={
              framing.growthIntro ??
              `Ajumi AI connects lead generation, digital marketing and sales automation into one system, so more of the people looking for ${ind.name.toLowerCase()} become paying customers.`
            }
          />
          <ol className="grid md:grid-cols-3 gap-6">
            {growthLevers.map(({ key, label, Icon }, idx) => (
              <li key={key} className="relative p-8 rounded-xl border border-white/10 bg-white/[0.02]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ember/40 bg-ember/10">
                    <Icon className="h-5 w-5 text-ember" aria-hidden />
                  </span>
                  <span className="text-xs tabular-nums tracking-[0.25em] text-white/35">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-white">{framing.growthLabels?.[key] ?? label}</h3>
                <p className="mt-3 text-white/65 leading-relaxed">{content.growthPlan[key]}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* How we help */}
        <section>
          <SectionHeading
            eyebrow="The services behind it"
            title="What we set up for you"
            intro={`The three services that make the biggest difference for ${ind.name.toLowerCase()}, and exactly what we do in each.`}
          />
          <div className="grid md:grid-cols-3 gap-6">
            {ind.solutions.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="hover-card group flex flex-col p-8 rounded-xl border border-white/10 bg-white/[0.02] hover:border-ember/50 transition-colors"
              >
                <h3 className="font-display text-2xl text-white group-hover:text-ember transition-colors">{s.title}</h3>
                <p className="mt-3 text-white/60 text-sm leading-relaxed text-justify hyphens-auto">{s.desc}</p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/10 pt-5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-white/75">
                      <Check className="w-4 h-4 text-ember mt-0.5 flex-shrink-0" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ember">
                  Learn more <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Before / after */}
        <section>
          <SectionHeading eyebrow="The difference" title="What changes when you work with us" />
          <div className="rounded-xl border border-white/10 overflow-hidden">
            <div className="hidden md:grid grid-cols-2 bg-white/[0.03] text-xs uppercase tracking-[0.25em]">
              <div className="px-6 py-4 text-white/40">Today</div>
              <div className="px-6 py-4 text-ember border-l border-white/10">With Ajumi</div>
            </div>
            <ul>
              {content.beforeAfter.map((row) => (
                <li key={row.before} className="grid md:grid-cols-2 border-t border-white/10 first:border-t-0 md:first:border-t">
                  <div className="flex items-start gap-3 px-6 py-5 text-white/50">
                    <CircleX className="w-5 h-5 mt-0.5 flex-shrink-0 text-white/30" aria-hidden />
                    <span>
                      <span className="sr-only">Today: </span>
                      {row.before}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 px-6 pb-5 md:py-5 text-white md:border-l border-white/10 bg-ember/[0.03]">
                    <CircleCheck className="w-5 h-5 mt-0.5 flex-shrink-0 text-ember" aria-hidden />
                    <span>
                      <span className="sr-only">With Ajumi: </span>
                      {row.after}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* First 90 days */}
        <section>
          <SectionHeading
            eyebrow="Getting started"
            title="Your first 90 days"
            intro="No long setup and no guesswork. Here's what happens after you sign up."
          />
          <ol className="grid md:grid-cols-3 gap-6">
            {content.firstNinetyDays.map((step, idx) => (
              <li key={step.title} className="relative p-8 rounded-xl border border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ember/40 text-sm tabular-nums text-ember">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em] text-white/45">{step.phase}</span>
                </div>
                <h3 className="mt-6 font-display text-xl text-white">{step.title}</h3>
                <p className="mt-3 text-sm text-white/60 leading-relaxed text-justify hyphens-auto">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQs */}
        <section>
          <SectionHeading eyebrow="Questions" title={`${ind.name}: common questions`} />
          <div className="max-w-4xl space-y-3">
            {content.faqs.map((faq, idx) => (
              <details
                key={faq.q}
                open={idx === 0}
                className="group rounded-xl border border-white/10 bg-white/[0.02] open:border-ember/30"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-6 font-display text-lg text-white [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start gap-3">
                    <span className="text-ember font-sans font-semibold">Q.</span>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className="mt-1 h-4 w-4 flex-shrink-0 text-white/50 transition-transform duration-300 group-open:rotate-180 group-open:text-ember"
                    aria-hidden
                  />
                </summary>
                <p className="px-6 pb-6 pl-[3.25rem] text-white/60 leading-relaxed text-sm md:text-base text-justify hyphens-auto">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <CTABanner
        justify
        title={
          <>
            {content.cta.title}
            <br />
            <span className="shine-text italic">{content.cta.highlight}</span>
          </>
        }
        text={content.cta.text}
      />

      {/* Other industries */}
      <section className="container-page pb-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl md:text-4xl text-white">Other industries</h2>
          <Link
            href="/industries"
            className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-ember"
          >
            View all industries
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {industries
            .filter((i) => i.slug !== ind.slug)
            .map((i) => (
              <IndustryCard key={i.slug} industry={i} />
            ))}
        </div>
      </section>
    </PageShell>
  );
}
