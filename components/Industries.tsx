"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/industries";
import { IndustryCard } from "./IndustryCard";

function ViewAllLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/industries"
      className={`group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm text-white/80 transition-colors hover:border-ember/40 hover:text-ember ${className}`}
    >
      View all industries
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function Industries() {
  return (
    <section id="industries" className="relative py-20 md:py-24 container-page">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-sm md:text-base uppercase tracking-[0.2em] text-white/85 font-semibold">
            <span className="text-ember">◉</span>
            Industries
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
            className="mt-5 font-display text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[1.05] tracking-tight"
          >
            Built for <span className="text-ember italic">your industry</span>.
          </motion.h2>
          <p className="mt-4 text-white/60">
            Every industry loses revenue in a different place. Pick yours to see where, and how Ajumi AI brings in more
            leads and automates the follow-up.
          </p>
        </div>
        <ViewAllLink className="hidden self-start md:inline-flex md:self-auto" />
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((i, idx) => (
          <motion.div
            key={i.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: idx * 0.08 }}
          >
            <IndustryCard industry={i} />
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex justify-center md:hidden">
        <ViewAllLink />
      </div>
    </section>
  );
}
