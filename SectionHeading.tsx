import { useReveal } from '@/hooks/useReveal';
import type { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  badge: string;
  title: string;
  highlight: string;
  description?: string;
  icon: LucideIcon;
}

export function SectionHeading({ badge, title, highlight, description, icon: Icon }: SectionHeadingProps) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="mb-12 max-w-2xl md:mb-16">
      <div className="reveal">
        <span className="section-badge">
          <Icon className="h-3.5 w-3.5" />
          {badge}
        </span>
      </div>
      <h2 className="reveal mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.6rem]" style={{ transitionDelay: '80ms' }}>
        {title} <span className="text-gradient">{highlight}</span>
      </h2>
      {description && (
        <p className="reveal mt-4 text-base leading-relaxed text-slate-400" style={{ transitionDelay: '160ms' }}>
          {description}
        </p>
      )}
    </div>
  );
}
