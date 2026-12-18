"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";
import { sections } from "./sections";
import { useActiveSection } from "./useActiveSection";

const ids = sections.map((s) => s.id);

/** Sticky, horizontally scrollable section nav for small screens. */
export function MobileNav() {
  const active = useActiveSection(ids);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Center the active chip horizontally without scrolling the page.
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (list && el) {
      list.scrollTo({
        left: el.offsetLeft - (list.clientWidth - el.clientWidth) / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  return (
    <nav
      aria-label="Sections"
      className="no-print sticky top-0 z-40 -mx-6 border-b border-line bg-bg/75 backdrop-blur-xl sm:-mx-10 lg:hidden"
    >
      <ul
        ref={listRef}
        className="flex gap-1 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((s) => (
          <li key={s.id} data-id={s.id}>
            <a
              href={`#${s.id}`}
              className={clsx(
                "block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                active === s.id
                  ? "bg-white/10 text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-200",
              )}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
