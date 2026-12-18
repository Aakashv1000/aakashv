"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, MapPin, FileText } from "lucide-react";
import clsx from "clsx";
import { profile } from "@/content/resume";
import { sections } from "./sections";
import { useActiveSection } from "./useActiveSection";
import { GithubIcon, LinkedinIcon } from "./icons";

const ids = sections.map((s) => s.id);

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export function Sidebar() {
  const active = useActiveSection(ids);

  return (
    <header className="lg:sticky lg:top-0 lg:self-start lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:overflow-y-auto lg:py-10 pt-14 pb-4">
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.07 } } }}
      >
        <motion.div variants={fadeUp} data-reveal className="flex items-center gap-4">
          <div className="relative">
            <img
              src="/profile.jpg"
              alt="Aakash Vashishtha"
              width={56}
              height={56}
              className="size-14 rounded-full object-cover ring-1 ring-white/10"
            />
            <span className="absolute -inset-1 -z-10 rounded-full bg-gradient-to-tr from-accent/40 to-accent-2/30 blur-md" />
          </div>
          <CurrentBadge />
        </motion.div>

        <motion.h1
          variants={fadeUp}
          data-reveal
          className="mt-6 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-[2.75rem] sm:leading-[1.08]"
        >
          {profile.name}
        </motion.h1>

        <motion.p variants={fadeUp} data-reveal className="mt-2.5 text-lg font-medium text-zinc-200">
          {profile.role} <span className="text-zinc-500">at</span>{" "}
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent print-dark">
            {profile.company}
          </span>
        </motion.p>

        <motion.p variants={fadeUp} data-reveal className="mt-3.5 max-w-sm text-[15px] leading-relaxed">
          {profile.tagline}
        </motion.p>

        <motion.div variants={fadeUp} data-reveal className="no-print mt-4">
          <RotatingFocus />
        </motion.div>

        <motion.nav
          variants={fadeUp}
          data-reveal
          aria-label="Sections"
          className="no-print mt-8 hidden lg:block"
        >
          <ul className="space-y-0.5">
            {sections.map((s, i) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex items-center gap-4 py-1.5">
                    <span className="w-5 font-mono text-[11px] text-zinc-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={clsx(
                        "h-px transition-all duration-300",
                        isActive
                          ? "w-14 bg-zinc-100"
                          : "w-7 bg-zinc-700 group-hover:w-14 group-hover:bg-zinc-300",
                      )}
                    />
                    <span
                      className={clsx(
                        "text-xs font-semibold uppercase tracking-[0.18em] transition-colors",
                        isActive ? "text-zinc-100" : "text-zinc-500 group-hover:text-zinc-200",
                      )}
                    >
                      {s.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        data-reveal
        className="mt-6 flex flex-col gap-3.5"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" /> {profile.location}
          </span>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
          >
            <Mail className="size-3.5" /> {profile.email}
          </a>
        </div>
        <div className="no-print flex items-center gap-2">
          <IconLink href={profile.socials.github} label="GitHub">
            <GithubIcon className="size-[18px]" />
          </IconLink>
          <IconLink href={profile.socials.linkedin} label="LinkedIn">
            <LinkedinIcon className="size-[18px]" />
          </IconLink>
          <button
            type="button"
            onClick={() => window.print()}
            className="ml-1 inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/[0.07]"
          >
            <FileText className="size-4" /> Resume PDF
          </button>
        </div>
      </motion.div>
    </header>
  );
}

function CurrentBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-xs font-medium text-emerald-300 print-plain">
      <span className="relative flex size-2">
        <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-emerald-400" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
      </span>
      Currently at {profile.company}
    </span>
  );
}

function RotatingFocus() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.rotatingRoles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <p className="flex items-center gap-2 font-mono text-sm">
      <span className="text-zinc-600">~/focus</span>
      <span className="text-accent">❯</span>
      <span className="relative inline-flex h-5 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={profile.rotatingRoles[i]}
            initial={{ y: 14, opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -14, opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-zinc-200"
          >
            {profile.rotatingRoles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-white/[0.03] text-zinc-400 transition hover:-translate-y-0.5 hover:border-white/20 hover:text-zinc-100"
    >
      {children}
    </a>
  );
}
