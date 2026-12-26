import { GraduationCap, Sparkles, Target, Code2, Database, Globe, ServerCog, Braces } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';
import { profile } from '@/data/profile';

const highlights = [
  { icon: GraduationCap, title: 'BCA 2nd Year', text: 'Patrician College of Arts and Science, Chennai' },
  { icon: Target, title: 'Career Goal', text: 'Full Stack Developer role after graduation' },
  { icon: Sparkles, title: 'Currently Building', text: 'PocketSmart AI — a personal finance assistant' },
];

const skillGroups = [
  {
    icon: Globe,
    name: 'Web Fundamentals',
    skills: ['HTML', 'CSS'],
    level: 'Core building blocks — semantic markup and responsive, modern layouts.',
  },
  {
    icon: Braces,
    name: 'Programming Languages',
    skills: ['JavaScript', 'Java', 'Python'],
    level: 'Comfortable with logic building, OOP concepts and problem solving.',
  },
  {
    icon: Database,
    name: 'Databases',
    skills: ['SQL'],
    level: 'Designing schemas and writing queries to store and retrieve data.',
  },
  {
    icon: ServerCog,
    name: 'Next on My Path',
    skills: ['Backend frameworks', 'Version control'],
    level: 'Actively learning — moving toward true full stack capability.',
  },
];

export function About() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="about" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          badge="About Me"
          icon={Sparkles}
          title="A quick introduction to"
          highlight="who I am"
          description="Student, self-taught builder, and quietly obsessed with how software comes together."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div className="space-y-5">
            {profile.about.map((para, i) => (
              <p key={i} className="reveal text-base leading-[1.8] text-slate-400 sm:text-[1.05rem]" style={{ transitionDelay: `${i * 90}ms` }}>
                {para}
              </p>
            ))}
            <div className="reveal flex flex-wrap gap-3 pt-2" style={{ transitionDelay: '200ms' }}>
              {profile.education.degree.split('—')[0].trim() && (
                <span className="rounded-full border border-primary-500/25 bg-primary-500/10 px-4 py-1.5 text-sm font-medium text-primary-300">
                  BCA 2nd Year
                </span>
              )}
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-slate-300">
                Chennai, India
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm font-medium text-slate-300">
                Aspiring Full Stack Developer
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                className="reveal card group flex items-start gap-4 p-5 hover:border-primary-500/30 hover:bg-primary-500/[0.06]"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-700/20 text-primary-300 transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="skills" ref={ref} className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(31,174,108,0.07),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          badge="Technical Skills"
          icon={Code2}
          title="The tools I use to"
          highlight="build things"
          description="A foundation across the stack — I learn fastest by shipping small projects end to end."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <div
              key={group.name}
              className="reveal card group p-6 hover:border-primary-500/30 hover:bg-primary-500/[0.06] sm:p-7"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-700/20 text-primary-300 transition-transform duration-300 group-hover:scale-110">
                  <group.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{group.name}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{group.level}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.05] px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-200 transition-colors duration-200 hover:border-primary-400/40 hover:text-primary-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
