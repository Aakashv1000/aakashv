"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import type { Project } from "@/content/resume";
import { GlowCard } from "./GlowCard";
import { Reveal } from "./Reveal";

const INITIAL = 7;

export function Projects({ items }: { items: Project[] }) {
  const [open, setOpen] = useState(false);
  const featured = items.filter((p) => p.featured);
  const others = items.filter((p) => !p.featured);
  const shown = others.slice(0, INITIAL - featured.length);
  const hidden = others.slice(INITIAL - featured.length);

  return (
    <div>
      <div className="grid gap-3">
        {featured.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.05}>
            <ProjectCard project={p} large />
          </Reveal>
        ))}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.05}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      {hidden.length > 0 && (
        <>
          <div
            className={clsx(
              "print-expand grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className={clsx("overflow-hidden", !open && "invisible")} aria-hidden={!open}>
              <div className="grid gap-3 pt-3 sm:grid-cols-2">
                {hidden.map((p) => (
                  <ProjectCard key={p.name} project={p} />
                ))}
              </div>
            </div>
          </div>
          <div className="no-print mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-5 py-2 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-zinc-100"
            >
              {open ? "Show fewer projects" : `Show ${hidden.length} more projects`}
              <ChevronDown
                className={clsx("size-4 transition-transform duration-300", open && "rotate-180")}
              />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function ProjectCard({ project: p, large }: { project: Project; large?: boolean }) {
  return (
    <GlowCard as="article" className={clsx("flex h-full flex-col", large ? "p-6 sm:p-7" : "p-5")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">{p.kind}</p>
          <h3
            className={clsx(
              "mt-1.5 font-medium tracking-tight text-zinc-100",
              large ? "text-xl" : "text-base",
            )}
          >
            {p.name}
          </h3>
        </div>
        <span className="shrink-0 font-mono text-xs text-zinc-500">{p.date}</span>
      </div>

      <p className={clsx("mt-3 leading-relaxed", large ? "text-[15px]" : "text-sm")}>
        {p.description}
      </p>

      {p.bullets && (
        <ul className="mt-3 space-y-1.5 text-sm">
          {p.bullets.map((b) => (
            <li key={b} className="relative pl-4 leading-relaxed">
              <span className="absolute left-0 top-[0.65em] size-1 rounded-full bg-zinc-600" />
              {b}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {p.tags.map((t) => (
          <li
            key={t}
            className="print-plain rounded-md border border-line bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
          >
            {t}
          </li>
        ))}
      </ul>
    </GlowCard>
  );
}
