"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ParticleField } from "./ParticleField";

interface PageShellProps {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  titleClassName?: string;
  /** Optional trail shown above the eyebrow; the last item is the current page. */
  breadcrumbs?: { label: string; href?: string }[];
  children: ReactNode;
}

export function PageShell({ eyebrow, title, intro, titleClassName, breadcrumbs, children }: PageShellProps) {
  return (
    <main className="relative min-h-screen bg-[#050505] text-white overflow-x-clip">
      <ParticleField density={70} />
      <Navbar />

      <section className="relative pt-28 md:pt-36 pb-12 container-page text-center flex flex-col items-center">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center justify-center gap-2.5 text-sm md:text-base font-semibold text-white/70">
              {breadcrumbs.map((b, i) => (
                <li key={b.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-white/40">/</span>}
                  {b.href ? (
                    <Link href={b.href} className="transition-colors hover:text-ember">
                      {b.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white">
                      {b.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-4 text-sm md:text-base uppercase tracking-[0.2em] text-white/85 font-semibold mb-8"
        >
          <span className="text-ember">◉</span>
          <span className="h-px w-8 bg-white/40" />
          <span>{eyebrow}</span>
          <span className="h-px w-8 bg-white/40" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`font-display ${titleClassName ?? "text-[clamp(3rem,7.5vw,7.5rem)]"} leading-[0.95] tracking-tight max-w-5xl mx-auto`}
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-8 max-w-3xl mx-auto text-white/60 text-lg leading-relaxed font-light"
          >
            {intro}
          </motion.p>
        )}
      </section>

      {children}

      <Footer />
    </main>
  );
}
