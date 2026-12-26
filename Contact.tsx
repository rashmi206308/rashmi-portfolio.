import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, MessageSquare, Phone, Send, User } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';
import { profile } from '@/data/profile';

export function Contact() {
  const ref = useReveal<HTMLElement>();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    window.setTimeout(() => setSent(false), 5000);
  };

  const details = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: Github, label: 'GitHub', value: 'github.com/rashmi206308', href: profile.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/your-username', href: profile.linkedin },
  ];

  return (
    <section id="contact" ref={ref} className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(31,174,108,0.08),transparent_55%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          badge="Contact"
          icon={MessageSquare}
          title="Let's work"
          highlight="together"
          description="Looking for an enthusiastic intern for your team? I'd love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="space-y-4">
            {details.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === 'GitHub' || item.label === 'LinkedIn' ? '_blank' : undefined}
                rel={item.label === 'GitHub' || item.label === 'LinkedIn' ? 'noreferrer' : undefined}
                className="reveal card group flex items-center gap-4 p-5 hover:border-primary-500/30 hover:bg-primary-500/[0.06]"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-700/20 text-primary-300 transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{item.label}</span>
                  <span className="block truncate text-sm font-medium text-slate-200 transition-colors group-hover:text-primary-300">
                    {item.value}
                  </span>
                </span>
              </a>
            ))}
            <p className="reveal px-1 pt-2 text-xs leading-relaxed text-slate-500" style={{ transitionDelay: '320ms' }}>
              Phone and LinkedIn are placeholder details for now — update them with real contact
              information before sharing this portfolio.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="reveal card p-6 sm:p-8" style={{ transitionDelay: '150ms' }}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Your name</span>
                <span className="relative block">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Jane Smith"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-primary-400/60 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </span>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-300">Your email</span>
                <span className="relative block">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="jane@company.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-primary-400/60 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </span>
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about the internship opportunity..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-primary-400/60 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </label>
            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Message noted
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send message
                </>
              )}
            </button>
            {sent && (
              <p className="mt-4 rounded-xl border border-primary-500/25 bg-primary-500/10 px-4 py-3 text-sm text-primary-300">
                Thanks for reaching out — I'll get back to you soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <a href="#home" className="flex items-center gap-2.5 font-display text-base font-bold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-sm font-extrabold text-white">
            R
          </span>
          Rashmi Paudel
        </a>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Rashmi Paudel · Aspiring Full Stack Developer
        </p>
        <div className="flex gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-primary-400/50 hover:text-primary-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-primary-400/50 hover:text-primary-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
