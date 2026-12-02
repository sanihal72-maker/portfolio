"use client";

import * as React from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, Package, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "./section";
import { motion } from "framer-motion";

const PACKAGES_URL = "https://selloro.kesug.com/packages";

const HIGHLIGHTS = [
  "Complete E-commerce Storefronts",
  "Advanced POS & ERP Systems",
  "Flexible Monthly & License Plans",
  "Dedicated Setup & Support",
];

export function Solutions() {
  return (
    <Section id="solutions" className="bg-surface-2/40">
      <SectionHeading index="05" title="Ready-Made Business Solutions" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative mt-10 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-10 lg:p-12"
      >
        {/* Subtle ambient accent */}
        <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-primary/15 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 size-64 rounded-full bg-emerald-500/10 blur-[90px]" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          {/* Left content */}
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
              <Package className="size-3.5" />
              <span>Ready-to-Launch Packages</span>
            </div>

            <h3 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Production-Ready Software &amp;{" "}
              <span className="text-gradient">Packages</span>
            </h3>

            <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Launch faster with proven e-commerce platforms and POS/ERP software tailored for
              retail, pharmacy, grocery, fashion, and restaurant businesses. View full package
              features and pricing directly on Selloro.
            </p>

            {/* Highlights */}
            <ul className="grid gap-2.5 pt-1 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                    <CheckCircle2 className="size-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right CTA Buttons */}
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[270px] lg:items-end">
            <a
              href={PACKAGES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_-5px_rgba(139,92,246,0.55)] transition-all duration-300 hover:scale-[1.02] hover:bg-primary/90 hover:shadow-[0_0_40px_-4px_rgba(139,92,246,0.75)] sm:w-auto sm:text-base"
            >
              <Package className="size-5 shrink-0" />
              <span>Explore All Packages</span>
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PACKAGES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-5 py-3 text-xs font-medium text-muted-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-foreground sm:w-auto"
            >
              <Sparkles className="size-3.5 text-primary" />
              <span className="truncate">selloro.kesug.com/packages</span>
              <ExternalLink className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
