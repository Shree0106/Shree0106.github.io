import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  programming: Code2,
  'ai-genai': BrainCircuit,
  backend: Server,
  frontend: Layout,
  databases: Database,
  tools: Wrench,
};

export function Skills() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal-section relative overflow-x-clip py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(137,87,229,0.08)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core technologies across AI systems and full-stack engineering."
          description="A focused toolkit spanning LLM orchestration, retrieval pipelines, API services, and responsive web interfaces."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <article
                key={category.id}
                className="glass-card flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B69AFF]/20 bg-gradient-to-br from-[#8957E5]/25 to-[#161426] text-[#B69AFF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9E99B5]">
                    {category.subtitle}
                  </p>
                </div>

                <ul
                  aria-label={`${category.title} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-[#B69AFF]/15 bg-[#0C0B16]/90 px-3 py-1.5 font-mono text-xs font-medium text-[#E5DFFF] transition-colors hover:border-[#8957E5]/50 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
