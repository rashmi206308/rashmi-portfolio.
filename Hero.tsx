import { ArrowDown, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';

const techStack = ['HTML', 'CSS', 'JavaScript', 'Java', 'Python', 'SQL', 'Git', 'React', 'Node.js', 'MySQL'];

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="animate-float-slow absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-primary-600/20 blur-[120px]" />
        <div className="animate-float-slow absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-accent-500/10 blur-[110px]" style={{ animationDelay: '3s' }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.045),transparent_60%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8 md:pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-hero-rise" style={{ animationDelay: '0.05s' }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring inline-flex h-2 w-2 rounded-full bg-primary-400" />
              </span>
              Open to internship opportunities
            </span>
          </div>

          <h1 className="animate-hero-rise mt-7 font-display text-4xl font-extrabold leading-[1.12] text-white sm:text-6xl md:text-7xl" style={{ animationDelay: '0.15s' }}>
            Hi, I'm <span className="text-gradient">{profile.firstName}</span>
            <span className="mt-3 block text-2xl font-semibold text-slate-200 sm:text-3xl md:text-4xl">
              {profile.role}
            </span>
          </h1>

          <p className="animate-hero-rise mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg" style={{ animationDelay: '0.25s' }}>
            {profile.tagline}
          </p>

          <div className="animate-hero-rise mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row" style={{ animationDelay: '0.35s' }}>
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View my work
              <ArrowDown className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-ghost w-full sm:w-auto">
              Get in touch
            </a>
          </div>

          <div className="animate-hero-rise mt-8 flex items-center justify-center gap-4" style={{ animationDelay: '0.45s' }}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-300"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-300"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
              <MapPin className="h-4 w-4 text-primary-400" />
              {profile.location}
            </span>
          </div>
        </div>

        <div className="mt-20 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max gap-4">
            {[...techStack, ...techStack].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.04] px-5 py-2 text-sm font-medium text-slate-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
