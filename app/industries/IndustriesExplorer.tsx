"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IndustryCard } from "@/components/IndustryCard";
import {
  industries,
  industryServiceIds,
  industryServiceTags,
  type IndustryServiceTagId,
} from "@/lib/industries";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IndustriesExplorer() {
  const [active, setActive] = useState<IndustryServiceTagId | "all">("all");

  const servicesBySlug = useMemo(
    () => new Map(industries.map((i) => [i.slug, industryServiceIds(i)])),
    []
  );

  // Only offer filters that match at least one industry.
  const tags = useMemo(
    () =>
      industryServiceTags
        .map((tag) => ({
          ...tag,
          count: industries.filter((i) => servicesBySlug.get(i.slug)?.includes(tag.id)).length,
        }))
        .filter((tag) => tag.count > 0),
    [servicesBySlug]
  );

  const visible =
    active === "all" ? industries : industries.filter((i) => servicesBySlug.get(i.slug)?.includes(active));

  const chip = (selected: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
      selected
        ? "border-ember bg-ember/10 text-ember"
        : "border-white/10 text-white/70 hover:border-white/30 hover:text-white"
    }`;

  return (
    <section className="container-page pb-8">
      <div role="group" aria-label="Filter industries by service" className="flex flex-wrap justify-center gap-2">
        <button type="button" aria-pressed={active === "all"} onClick={() => setActive("all")} className={chip(active === "all")}>
          All industries
          <span className="text-xs text-white/40">{industries.length}</span>
        </button>
        {tags.map((tag) => (
          <button
            key={tag.id}
            type="button"
            aria-pressed={active === tag.id}
            onClick={() => setActive(tag.id)}
            className={chip(active === tag.id)}
          >
            {tag.label}
            <span className="text-xs text-white/40">{tag.count}</span>
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-white/40" aria-live="polite">
        Showing {visible.length} of {industries.length} industries
      </p>

      <motion.div layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((i) => (
            <motion.div
              key={i.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <IndustryCard industry={i} showImage ctaLabel="View industry solutions" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
