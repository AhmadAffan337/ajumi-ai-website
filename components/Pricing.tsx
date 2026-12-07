"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Check,
  Sparkles,
  Globe,
  Search,
  Share2,
  Bot,
  PlusCircle,
  Zap,
  ShieldCheck,
  Layers,
  ArrowRight
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CTAButton } from "./CTAButton";
import {
  additionalServices,
  automationPlans,
  bundles,
  seoPlans,
  socialPlans,
  websitePlans,
  type AddonIcon,
} from "@/lib/pricing";

type CategoryKey = "bundles" | "website" | "seo" | "social" | "automation" | "addons";

const ADDON_ICONS: Record<AddonIcon, LucideIcon> = { creative: Zap, retention: ShieldCheck, tech: Layers };

export function Pricing({ justify = false }: { justify?: boolean } = {}) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("bundles");
  const router = useRouter();

  const handleChoosePlan = (planName: string) => {
    router.push(`/contact?plan=${encodeURIComponent(planName)}`);
  };

  const categories = [
    { key: "bundles" as CategoryKey, label: "Growth Bundles", icon: Sparkles },
    { key: "website" as CategoryKey, label: "Website Dev", icon: Globe },
    { key: "seo" as CategoryKey, label: "SEO & Growth", icon: Search },
    { key: "social" as CategoryKey, label: "Social & Paid Ads", icon: Share2 },
    { key: "automation" as CategoryKey, label: "AI & Automation", icon: Bot },
    { key: "addons" as CategoryKey, label: "Additional Services", icon: PlusCircle },
  ];

  return (
    <section id="pricing" className="relative py-20 md:py-24 container-page text-center flex flex-col items-center">
      {/* Header Badge */}
      <div className="flex items-center justify-center gap-4 text-sm md:text-base uppercase tracking-[0.2em] text-white/85 font-semibold mb-8">
        <span className="text-ember">(07)</span>
        <span className="h-px w-8 bg-white/40" />
        <span>Comprehensive Pricing & Services Guide</span>
        <span className="h-px w-8 bg-white/40" />
      </div>

      {/* Main Heading */}
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto gap-6 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-[1.02] tracking-tight max-w-4xl"
        >
          Transparent, ROI-focused solutions for every <span className="text-ember italic">growth stage</span>.
        </motion.h2>

        <p className="text-white/60 text-base max-w-2xl leading-relaxed font-light">
          Choose the level of support that fits your business, from local SEO and social media management to full-service digital marketing, AI automation, CRM systems, and technology solutions.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 max-w-full overflow-x-auto pb-4 mb-16 scrollbar-none border-b border-white/10">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`relative flex items-center gap-2.5 px-4 min-[1440px]:px-6 py-3 rounded-full text-xs uppercase tracking-widest font-semibold transition-all whitespace-nowrap ${
                isActive ? "text-black" : "text-white/60 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="pricingTabPill"
                  className="absolute inset-0 bg-ember rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon className={`w-4 h-4 ${isActive ? "text-black" : "text-ember"}`} />
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <AnimatePresence mode="wait">
        {/* CATEGORY 1: BUNDLES */}
        {activeCategory === "bundles" && (
          <motion.div
            key="bundles"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="space-y-12"
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {bundles.map((p, i) => (
                <div
                  key={p.name}
                  className={`hover-card relative p-6 min-[1440px]:p-8 rounded-xl border flex flex-col justify-between ${
                    p.popular
                      ? "border-ember bg-ember/[0.05] shadow-2xl shadow-ember/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div>
                    <div className="h-6 mb-4 flex items-center justify-center">
                      {p.badge && (
                      <span className="inline-block px-3 py-1 rounded-full bg-ember text-black text-[10px] uppercase tracking-widest font-bold">
                        {p.badge}
                      </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl min-[1440px]:text-2xl text-white">{p.name}</h3>
                    <div className="mt-6 flex items-end gap-2">
                      <span className="font-display text-4xl md:text-5xl leading-none text-white">{p.price}</span>
                      <span className="text-white/50 text-xs mb-1">{p.period}</span>
                    </div>
                    <p className={`mt-4 text-white/60 text-xs leading-relaxed min-h-[3.75rem] ${justify ? "text-justify hyphens-auto" : ""}`}>{p.desc}</p>
                    <div className="my-6 h-px bg-white/10" />
                    <div className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Included Features</div>
                    <ul className="space-y-3">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-xs text-white/80">
                          <Check className="w-4 h-4 text-ember flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8">
                    <CTAButton
                      variant={p.popular ? "primary" : "ghost"}
                      onClick={() => handleChoosePlan(p.name)}
                    >
                      Select Bundle
                    </CTAButton>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CATEGORY 2: WEBSITE DEV */}
        {activeCategory === "website" && (
          <motion.div
            key="website"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="space-y-12"
          >
            <div className="p-6 rounded-xl border border-white/10 bg-white/[0.01] text-center max-w-3xl mx-auto mb-8">
              <h3 className="font-display text-xl text-white mb-2">High-Performance Website Development</h3>
              <p className="text-white/60 text-xs leading-relaxed">
                Build a high-speed, SEO-optimized website engineered as your primary sales and lead generation engine.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {websitePlans.map((p) => (
                <div
                  key={p.name}
                  className={`relative p-6 min-[1440px]:p-8 rounded-xl border flex flex-col justify-between ${
                    p.popular ? "border-ember bg-ember/[0.05]" : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div>
                    <div className="h-6 mb-4 flex items-center justify-center">
                      {p.badge && (
                      <span className="inline-block px-3 py-1 rounded-full bg-ember text-black text-[10px] uppercase tracking-widest font-bold">
                        {p.badge}
                      </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl min-[1440px]:text-2xl text-white">{p.name}</h3>
                    <div className="mt-6 flex items-end gap-2">
                      <span className="font-display text-4xl leading-none text-white">{p.price}</span>
                      <span className="text-white/50 text-xs mb-1">{p.period}</span>
                    </div>
                    <p className={`mt-4 text-white/60 text-xs leading-relaxed min-h-[2.5rem] ${justify ? "text-justify hyphens-auto" : ""}`}>{p.desc}</p>
                    <div className="my-6 h-px bg-white/10" />
                    <ul className="space-y-3">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-xs text-white/80">
                          <Check className="w-4 h-4 text-ember flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8">
                    <CTAButton
                      variant={p.popular ? "primary" : "ghost"}
                      onClick={() => handleChoosePlan(p.name)}
                    >
                      Get Started
                    </CTAButton>
                  </div>
                </div>
              ))}
            </div>

            {/* Included in All Website Plans Bar */}
            <div className="p-8 rounded-xl border border-white/10 bg-white/[0.02]">
              <div className="text-xs uppercase tracking-widest text-ember font-semibold mb-4 text-center">
                Included in All Website Development Plans
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center text-xs text-white/70">
                {[
                  "Fast Performance",
                  "Contact Forms",
                  "Service Pages",
                  "Portfolio Gallery",
                  "Testimonials",
                  "Maps Integration",
                  "SSL Certificate",
                  "Google Analytics"
                ].map((feat) => (
                  <div key={feat} className="p-3 rounded-lg border border-white/5 bg-white/[0.01]">
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* CATEGORY 3: SEO */}
        {activeCategory === "seo" && (
          <motion.div
            key="seo"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {seoPlans.map((p) => (
              <div
                key={p.name}
                className={`relative p-8 rounded-xl border flex flex-col justify-between ${
                  p.popular ? "border-ember bg-ember/[0.05]" : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div>
                  <div className="h-6 mb-4 flex items-center justify-center">
                    {p.badge && (
                    <span className="inline-block px-3 py-1 rounded-full bg-ember text-black text-[10px] uppercase tracking-widest font-bold">
                      {p.badge}
                    </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl text-white">{p.name}</h3>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="font-display text-5xl leading-none text-white">{p.price}</span>
                    <span className="text-white/50 text-xs mb-1">{p.period}</span>
                  </div>
                  <p className={`mt-4 text-white/60 text-xs leading-relaxed min-h-[2.5rem] ${justify ? "text-justify hyphens-auto" : ""}`}>{p.desc}</p>
                  <div className="my-6 h-px bg-white/10" />
                  <ul className="space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-white/80">
                        <Check className="w-4 h-4 text-ember flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <CTAButton
                    variant={p.popular ? "primary" : "ghost"}
                    onClick={() => handleChoosePlan(p.name)}
                  >
                    Start SEO Campaign
                  </CTAButton>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* CATEGORY 4: SOCIAL & PAID ADS */}
        {activeCategory === "social" && (
          <motion.div
            key="social"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {socialPlans.map((p) => (
              <div
                key={p.name}
                className="relative p-8 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-between hover:border-white/20 transition-all"
              >
                <div>
                  <div className="h-6 mb-4 flex items-center justify-center">
                    {p.badge && (
                    <span className="inline-block px-3 py-1 rounded-full bg-ember/20 border border-ember/40 text-ember text-[10px] uppercase tracking-widest font-bold">
                      {p.badge}
                    </span>
                    )}
                  </div>
                  <h3 className="font-display text-3xl text-white">{p.name}</h3>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="font-display text-4xl md:text-5xl leading-none text-white">{p.price}</span>
                    <span className="text-white/50 text-xs mb-1">{p.period}</span>
                  </div>
                  <p className={`mt-4 text-white/60 text-sm leading-relaxed ${justify ? "text-justify hyphens-auto" : ""}`}>{p.desc}</p>
                  <div className="my-6 h-px bg-white/10" />
                  <div className="text-xs uppercase tracking-widest text-white/40 mb-4">Service Scope</div>
                  <ul className="space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-white/80">
                        <Check className="w-4 h-4 text-ember flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <CTAButton
                    variant="primary"
                    onClick={() => handleChoosePlan(p.name)}
                  >
                    Inquire for Campaign
                  </CTAButton>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* CATEGORY 5: AI & AUTOMATION */}
        {activeCategory === "automation" && (
          <motion.div
            key="automation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {automationPlans.map((p) => (
              <div
                key={p.name}
                className={`relative p-6 min-[1440px]:p-8 rounded-xl border flex flex-col justify-between ${
                  p.popular ? "border-ember bg-ember/[0.05]" : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div>
                  <div className="h-6 mb-4 flex items-center justify-center">
                    {p.badge && (
                    <span className="inline-block px-3 py-1 rounded-full bg-ember text-black text-[10px] uppercase tracking-widest font-bold">
                      {p.badge}
                    </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl text-white">{p.name}</h3>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="font-display text-3xl leading-none text-white">{p.price}</span>
                    <span className="text-white/50 text-[10px] mb-1">{p.period}</span>
                  </div>
                  <p className={`mt-4 text-white/60 text-xs leading-relaxed min-h-[3rem] ${justify ? "text-justify hyphens-auto" : ""}`}>{p.desc}</p>
                  <div className="my-6 h-px bg-white/10" />
                  <ul className="space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-white/80">
                        <Check className="w-4 h-4 text-ember flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <CTAButton
                    variant={p.popular ? "primary" : "ghost"}
                    onClick={() => handleChoosePlan(p.name)}
                  >
                    Deploy AI
                  </CTAButton>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* CATEGORY 6: ADDITIONAL SERVICES */}
        {activeCategory === "addons" && (
          <motion.div
            key="addons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="space-y-12"
          >
            <div className="grid md:grid-cols-3 gap-8">
              {additionalServices.map((sec) => {
                const SecIcon = ADDON_ICONS[sec.icon];
                return (
                  <div
                    key={sec.category}
                    className="p-8 rounded-xl border border-white/10 bg-white/[0.02] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 rounded-lg bg-ember/10 border border-ember/20 text-ember">
                          <SecIcon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-xl text-white">{sec.category}</h3>
                      </div>
                      <div className="space-y-6">
                        {sec.items.map((item) => (
                          <div key={item.title} className="p-4 rounded-lg border border-white/5 bg-white/[0.01]">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-semibold text-sm text-white">{item.title}</span>
                              <span className="text-xs font-display text-ember">{item.price}</span>
                            </div>
                            <p className={`text-xs text-white/55 leading-relaxed ${justify ? "text-justify hyphens-auto" : ""}`}>{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-8">
                      <CTAButton
                        variant="ghost"
                        onClick={() => handleChoosePlan(sec.category)}
                      >
                        Request Add-on Quote
                      </CTAButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
