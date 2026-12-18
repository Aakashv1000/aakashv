"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import type { Experience, ExperienceGroup } from "@/content/resume";
import { Reveal } from "./Reveal";

const PREVIEW = 2;

/** Split grouped bullets into an always-visible preview and an expandable remainder. */
function split(groups: ExperienceGroup[], n: number) {
  const preview: ExperienceGroup[] = [];
  const rest: ExperienceGroup[] = [];
  let left = n;
  for (const g of groups) {
    const head = g.bullets.slice(0, left);
    const tail = g.bullets.slice(left);
    left -= head.length;
    if (head.length) preview.push({ title: g.title, bullets: head });
    if (tail.length) rest.push({ title: head.length ? undefined : g.title, bullets: tail });
  }
  return { preview, rest, hidden: rest.reduce((a, g) => a + g.bullets.length, 0) };
}

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    // Hovering one entry dims its siblings.
    <ol className="group/list space-y-3">
      {items.map((job, i) => (
        <li key={`${job.company}-${job.start}`}>
          <Reveal delay={Math.min(i * 0.03, 0.15)}>
            <ExperienceItem job={job} />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function ExperienceItem({ job }: { job: Experience }) {
  const [open, setOpen] = useState(false);
  const { preview, rest, hidden } = split(job.groups, PREVIEW);

  return (
    <article
      className={clsx(
        "print-plain relative grid gap-x-6 gap-y-3 rounded-2xl border border-transparent p-5 transition-all duration-300 sm:grid-cols-[10rem_1fr] sm:p-6",
        "hover:border-line hover:bg-white/[0.025] hover:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.04)]",
        "lg:group-hover/list:opacity-55 lg:hover:!opacity-100",
      )}
    >
      <header className="pt-1 font-mono text-xs uppercase tracking-wide text-zinc-500 tabular-nums">
        <span className="whitespace-nowrap">
          {job.start} — {job.end}
        </span>
        {job.current && (
          <span className="mt-2 flex w-fit items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-400" /> NOW
          </span>
        )}
      </header>

      <div>
        <h3 className="text-base font-medium leading-snug text-zinc-100">
          {job.role} <span className="text-zinc-600">·</span>{" "}
          <span className="text-accent print-dark">{job.company}</span>
        </h3>
        {(job.meta || job.location) && (
          <p className="mt-1 text-sm text-zinc-500">
            {[job.meta, job.location].filter(Boolean).join(" · ")}
          </p>
        )}

        <Bullets groups={preview} />

        {hidden > 0 && (
          <>
            <div
              className={clsx(
                "print-expand grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className={clsx("overflow-hidden", !open && "invisible")} aria-hidden={!open}>
                <Bullets groups={rest} continued />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="no-print mt-3 inline-flex items-center gap-1 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {open ? "Show less" : `Show ${hidden} more`}
              <ChevronDown
                className={clsx("size-4 transition-transform duration-300", open && "rotate-180")}
              />
            </button>
          </>
        )}

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {job.stack.map((t) => (
            <li
              key={t}
              className="print-plain rounded-full border border-accent/15 bg-accent/[0.07] px-2.5 py-0.5 text-xs font-medium text-accent/90"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Bullets({ groups, continued }: { groups: ExperienceGroup[]; continued?: boolean }) {
  return (
    <div className={clsx(continued ? "pt-2.5" : "mt-3")}>
      {groups.map((g, gi) => (
        <div key={gi} className={clsx(gi > 0 && "mt-4")}>
          {g.title && (
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {g.title}
            </p>
          )}
          <ul className="space-y-2.5">
            {g.bullets.map((b) => (
              <li key={b} className="relative pl-4 text-[15px] leading-relaxed">
                <span className="absolute left-0 top-[0.7em] size-1 rounded-full bg-zinc-600" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
