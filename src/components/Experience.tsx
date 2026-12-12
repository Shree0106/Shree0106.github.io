import { Briefcase, Layers3, Sparkles } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Applying AI engineering to real-world operations."
          description="Upcoming industry experience bridging LLMs, intelligent automation, and API-driven business workflows."
        />

        <div className="mt-12 space-y-6">
          {EXPERIENCE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#8957E5]/15 blur-3xl"
              />

              <div className="relative flex flex-col justify-between gap-6 border-b border-[#B69AFF]/12 pb-6 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8957E5]/40 bg-gradient-to-br from-[#8957E5]/25 to-[#151326] text-[#B69AFF]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {item.role}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8957E5]/45 bg-[#8957E5]/18 px-3 py-0.5 font-mono text-xs font-medium text-[#DFD1FF]">
                        <Sparkles className="h-3 w-3 text-[#B69AFF]" />
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-base font-medium text-[#B69AFF]">
                      {item.company}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 grid gap-6 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7">
                  <p className="text-sm leading-relaxed text-[#B6B2C9] sm:text-base">
                    {item.summary}
                  </p>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <div className="rounded-xl border border-white/8 bg-[#0C0B16]/80 p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <Layers3 className="h-4 w-4 text-[#B69AFF]" />
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#DFD8FA]">
                        Focus Intersection
                      </h4>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {item.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="rounded-lg border border-[#B69AFF]/18 bg-[#141225] px-3 py-1.5 text-xs font-medium text-[#E5DFFF]"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
