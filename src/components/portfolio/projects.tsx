"use client";

import * as React from "react";
import { ArrowUpRight, ExternalLink, Layers, MonitorPlay, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "./section";
import { motion } from "framer-motion";

const DEMOS_URL = "https://selloro.kesug.com/demos";

const DEMO_CATEGORIES = [
  "E-commerce Storefronts",
  "POS & ERP Dashboards",
  "Business Websites",
  "Custom Web Apps",
];

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading index="06" title="Featured Projects & Live Demos" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative mt-10 overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-card via-card/95 to-surface-2 p-6 shadow-2xl sm:p-10 lg:p-12"
      >
        {/* Ambient background glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full bg-indigo-500/10 blur-[90px]" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          {/* Left content */}
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span>Interactive Demo Portal</span>
            </div>

            <h3 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Explore All Live Software &amp; Website{" "}
              <span className="text-gradient">Demos</span>
            </h3>

            <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Test real production interfaces directly in your browser — browse e-commerce
              templates, POS &amp; ERP dashboards, and custom business solutions hosted on our
              dedicated demo portal.
            </p>

            {/* Category tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {DEMO_CATEGORIES.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/70 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  <Layers className="size-3 text-primary" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right CTA Buttons */}
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[260px] lg:items-end">
            <a
              href={DEMOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_-5px_rgba(139,92,246,0.55)] transition-all duration-300 hover:scale-[1.02] hover:bg-primary/90 hover:shadow-[0_0_40px_-4px_rgba(139,92,246,0.75)] sm:w-auto sm:text-base"
            >
              <MonitorPlay className="size-5 shrink-0" />
              <span>View All Live Demos</span>
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={DEMOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-5 py-3 text-xs font-medium text-muted-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-foreground sm:w-auto"
            >
              <Sparkles className="size-3.5 text-primary" />
              <span className="truncate">selloro.kesug.com/demos</span>
              <ExternalLink className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
