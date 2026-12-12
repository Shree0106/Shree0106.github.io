import { Compass, Cpu, GraduationCap, MapPin, ServerCog } from 'lucide-react';
import { ABOUT_CONTENT, PORTFOLIO_PROFILE } from '../data/portfolio';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionHeader } from './SectionHeader';

const PILLAR_ICONS = [Cpu, Compass, ServerCog];

export function About() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering practical AI from research concepts to production products."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative Bio */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-[#B6B2C9]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 grid gap-3 border-t border-[#B69AFF]/12 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0D0C18]/75 p-3.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#B69AFF]" />
                  <div>
                    <p className="text-xs font-semibold text-white">Education</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#9E99B5]">
                      {PORTFOLIO_PROFILE.degree}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0D0C18]/75 p-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B69AFF]" />
                  <div>
                    <p className="text-xs font-semibold text-white">Institution</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#9E99B5]">
                      {PORTFOLIO_PROFILE.university}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Engineering Focus Pillars */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={pillar.title} className="glass-card rounded-2xl p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8957E5]/35 bg-[#8957E5]/15 text-[#B69AFF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A19DB5]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
