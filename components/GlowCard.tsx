"use client";

import { useRef } from "react";
import clsx from "clsx";

/** Card whose border lights up around the cursor (see .glow-card in globals.css). */
export function GlowCard({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      onPointerMove={onMove}
      className={clsx(
        "glow-card print-plain rounded-2xl border border-line bg-surface/60 transition-colors duration-300 hover:bg-white/[0.035]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
