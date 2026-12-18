import { Activity, BookOpen, Mic, Music, Trophy, GraduationCap } from "lucide-react";
import {
  achievements,
  education,
  experience,
  interests,
  profile,
  projects,
  skills,
} from "@/content/resume";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { Spotlight } from "@/components/Spotlight";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { ExperienceList } from "@/components/ExperienceList";
import { Projects } from "@/components/Projects";
import { GlowCard } from "@/components/GlowCard";

const interestIcons = { activity: Activity, music: Music, mic: Mic, book: BookOpen };

export default function Home() {
  return (
    <>
      {/* Ambient background */}
      <div aria-hidden className="no-print pointer-events-none fixed inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[120px]" />
      </div>
      <Spotlight />

      <div className="relative z-10 mx-auto min-h-dvh max-w-7xl px-6 sm:px-10 lg:px-16">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-zinc-100 focus:px-3 focus:py-2 focus:text-zinc-900"
        >
          Skip to content
        </a>

        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Sidebar />

          <main id="main" className="lg:py-4">
            <MobileNav />

            {/* About */}
            <Section id="about" index={1} title="About">
              <div className="space-y-4 text-[15.5px] leading-relaxed">
                {profile.about.map((p, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    <p>
                      <RichText text={p} />
                    </p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.1} className="mt-8 grid grid-cols-3 gap-3">
                {profile.stats.map((s) => (
                  <GlowCard key={s.label} className="p-4 sm:p-5">
                    <div className="bg-gradient-to-br from-zinc-50 to-zinc-400 bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl print-dark">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs leading-snug text-zinc-500">{s.label}</div>
                  </GlowCard>
                ))}
              </Reveal>
            </Section>

            {/* Experience */}
            <Section id="experience" index={2} title="Experience">
              <div className="-mx-5 sm:-mx-6">
                <ExperienceList items={experience} />
              </div>
            </Section>

            {/* Projects */}
            <Section id="projects" index={3} title="Projects">
              <Projects items={projects} />
            </Section>

            {/* Skills */}
            <Section id="skills" index={4} title="Skills">
              <div className="grid gap-3 sm:grid-cols-2">
                {skills.map((g, i) => (
                  <Reveal key={g.group} delay={(i % 2) * 0.05}>
                    <GlowCard className="h-full p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        {g.group}
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {g.items.map((s) => (
                          <li
                            key={s}
                            className="print-plain rounded-md border border-line bg-white/[0.03] px-2 py-1 text-[13px] text-zinc-300 transition-colors hover:border-accent/30 hover:text-zinc-50"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                    </GlowCard>
                  </Reveal>
                ))}
              </div>
            </Section>

            {/* Education */}
            <Section id="education" index={5} title="Education">
              <div className="grid gap-3">
                {education.map((e, i) => (
                  <Reveal key={e.school} delay={i * 0.05}>
                    <GlowCard className="flex items-start gap-4 p-5 sm:p-6">
                      <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-accent">
                        <GraduationCap className="size-5" />
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                          <h3 className="font-medium text-zinc-100">{e.school}</h3>
                          <span className="font-mono text-xs text-zinc-500">
                            {e.start} — {e.end}
                          </span>
                        </div>
                        <p className="mt-1 text-sm">{e.degree}</p>
                        <p className="mt-1 text-sm text-zinc-500">
                          {e.location} · {e.detail}
                        </p>
                      </div>
                    </GlowCard>
                  </Reveal>
                ))}
              </div>
            </Section>

            {/* Interests */}
            <Section id="interests" index={6} title="Interests">
              <div className="grid gap-3 sm:grid-cols-2">
                {interests.map((it, i) => {
                  const Icon = interestIcons[it.icon];
                  return (
                    <Reveal key={it.title} delay={(i % 2) * 0.05}>
                      <GlowCard className="h-full p-5">
                        <Icon className="size-5 text-accent" />
                        <h3 className="mt-3 font-medium text-zinc-100">{it.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed">{it.text}</p>
                      </GlowCard>
                    </Reveal>
                  );
                })}
              </div>
            </Section>

            {/* Achievements */}
            <Section id="achievements" index={7} title="Achievements">
              <Reveal>
                <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {achievements.map((a) => (
                    <li key={a} className="flex gap-3 text-[15px] leading-relaxed">
                      <Trophy className="mt-1 size-4 shrink-0 text-amber-300/80" />
                      {a}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </Section>

            <footer className="no-print border-t border-line py-10 text-sm text-zinc-600">
              <p>
                Built with Next.js, Tailwind CSS &amp; Motion. Set in Geist.{" "}
                <span className="whitespace-nowrap">© {new Date().getFullYear()} Aakash Vashishtha.</span>
              </p>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
