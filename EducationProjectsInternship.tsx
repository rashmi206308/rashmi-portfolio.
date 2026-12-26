import { useState } from 'react';
import { Briefcase, Building2, CalendarDays, Code2, FolderGit2, GraduationCap, MapPin, Send } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';
import { profile } from '@/data/profile';

export function Education() {
  const ref = useReveal<HTMLElement>();
  const edu = profile.education;
  return (
    <section id="education" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          badge="Education"
          icon={GraduationCap}
          title="Where I'm"
          highlight="studying"
          description="My academic journey in computer applications."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-4 left-[22px] top-2 w-px bg-gradient-to-b from-primary-500/60 via-primary-500/25 to-transparent sm:left-[26px]" aria-hidden="true" />

          <div className="reveal relative pl-16 sm:pl-20">
            <span className="absolute left-0 top-1 grid h-11 w-11 place-items-center rounded-xl border border-primary-500/30 bg-ink-900 text-primary-300 shadow-lg shadow-primary-500/10 sm:h-[52px] sm:w-[52px]">
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <div className="card p-6 hover:border-primary-500/30 sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-300">
                <CalendarDays className="h-3.5 w-3.5" />
                {edu.period}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">{edu.degree}</h3>
              <p className="mt-1.5 text-sm font-medium text-primary-300">{edu.year}</p>
              <div className="mt-4 space-y-1.5 text-sm text-slate-400">
                <p className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 shrink-0 text-primary-400" />
                  {edu.college}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-primary-400" />
                  {edu.collegeCity}
                </p>
              </div>
              <p className="mt-5 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-slate-400">
                Building a strong foundation in programming, databases, web technologies and software
                development practices through the BCA curriculum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="projects" ref={ref} className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(31,174,108,0.07),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          badge="Projects"
          icon={FolderGit2}
          title="Things I've"
          highlight="built"
          description="Project work that shows how I apply what I'm learning."
        />

        <div className="reveal card group relative overflow-hidden p-7 hover:border-primary-500/30 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-500/10 blur-[80px] transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />

          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-300">
                <Code2 className="h-3.5 w-3.5" />
                Featured Project
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                PocketSmart AI
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                A smart personal finance assistant that helps users track expenses, understand their
                spending habits, and make better money decisions. The project combines a clean,
                easy-to-use interface with intelligent insights powered by AI.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                {[
                  'Track daily expenses and income in one place',
                  'Smart categorisation of spending patterns',
                  'AI-generated insights and simple budgeting tips',
                  'Clean, mobile-friendly dashboard design',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {['HTML', 'CSS', 'JavaScript', 'Python', 'SQL'].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-white/10 bg-ink-900/80 p-5 shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:-translate-y-1">
                <div className="flex items-center gap-1.5 pb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-primary-400/80" />
                  <span className="ml-3 text-xs text-slate-500">pocketsmart-ai</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-white/[0.04] p-3.5">
                    <div>
                      <p className="text-xs text-slate-500">Total Balance</p>
                      <p className="font-display text-lg font-bold text-white">₹ 24,500</p>
                    </div>
                    <span className="rounded-lg bg-primary-500/15 px-2.5 py-1 text-xs font-semibold text-primary-300">+12%</span>
                  </div>
                  <div className="flex h-24 items-end gap-2 rounded-xl bg-white/[0.04] p-3.5">
                    {[35, 55, 40, 70, 50, 85, 60].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-primary-700 to-primary-400 transition-all duration-500 group-hover:opacity-90"
                        style={{ height: `${h}%`, transitionDelay: `${i * 60}ms` }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/[0.04] p-3.5 text-xs">
                    <span className="text-slate-500">Top category</span>
                    <span className="font-semibold text-slate-200">Food & Travel</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Internship() {
  const ref = useReveal<HTMLElement>();
  const intern = profile.internship;
  return (
    <section id="internship" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          badge="Internship"
          icon={Briefcase}
          title="Practical"
          highlight="experience"
          description="Where I'm getting real-world exposure as a student developer."
        />

        <div className="reveal card mx-auto max-w-3xl p-7 hover:border-primary-500/30 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-700/20 text-primary-300">
                <Briefcase className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{intern.title}</h3>
                <p className="mt-1 text-sm font-medium text-primary-300">{intern.company}</p>
              </div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300">
              {intern.period}
            </span>
          </div>

          <p className="mt-5 text-sm leading-[1.8] text-slate-400 sm:text-[0.95rem]">{intern.description}</p>

          <ul className="mt-6 grid gap-2.5 border-t border-white/[0.07] pt-6 text-sm text-slate-300 sm:grid-cols-2">
            {intern.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
