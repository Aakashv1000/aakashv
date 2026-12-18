import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-20 py-14 lg:scroll-mt-16 lg:py-20">
      <Reveal className="mb-10 flex items-center gap-4">
        <span className="font-mono text-xs text-accent">{String(index).padStart(2, "0")}</span>
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-100">{title}</h2>
        <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
      </Reveal>
      {children}
    </section>
  );
}
