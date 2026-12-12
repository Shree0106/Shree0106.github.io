import { Check, ExternalLink, Github, Globe } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal-section relative py-20 sm:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected AI engineering, RAG, and full-stack builds."
          description="Practical applications spanning AI-assisted business workspaces, transcript-grounded retrieval systems, workflow automation, and Web3 routing."
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="glass-card group flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-7"
            >
              <div className="min-w-0">
                {/* Card Top Meta */}
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium text-[#B69AFF]">
                    0{index + 1} / {project.category}
                  </span>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#B69AFF]/20 bg-[#131122] px-2.5 py-1 font-mono text-[11px] text-[#D8CAFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8957E5] hover:bg-[#1A1730] hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                      <ExternalLink className="h-3 w-3 opacity-75" />
                    </a>
                  )}
                </div>

                {/* Custom Architectural Visual */}
                <ProjectVisual type={project.visualType} />

                {/* Title & Description */}
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7A3BC] sm:text-[15px]">
                  {project.description}
                </p>

                {/* Optional Highlights (e.g. CRM Workflow Assistant) */}
                {project.highlights && project.highlights.length > 0 && (
                  <div className="mt-4 rounded-xl border border-white/8 bg-[#0B0A15]/80 p-4">
                    <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[#C8B5FF]">
                      Key Engineering Capabilities
                    </p>
                    <ul className="grid gap-1.5 sm:grid-cols-2">
                      {project.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-snug text-[#C4C0D6]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8957E5]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Footer: Tech Badges + Action Links */}
              <div className="mt-6 border-t border-[#B69AFF]/12 pt-5">
                <ul
                  aria-label={`${project.title} technologies`}
                  className="flex flex-wrap gap-2"
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[#B69AFF]/15 bg-[#121022] px-2.5 py-1 font-mono text-[11px] text-[#DFD8FA]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.githubUrl || project.demoUrl) && (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#8957E5]/50 bg-[#8957E5]/18 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B69AFF] hover:bg-[#8957E5]/30 hover:shadow-[0_10px_26px_-10px_rgba(137,87,229,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
                      >
                        <Github className="h-4 w-4 text-[#B69AFF]" />
                        View on GitHub
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#B69AFF]/20 bg-[#141224] px-4 py-2 text-xs font-semibold text-[#E5DFFF] transition-colors hover:border-[#8957E5]/60 hover:text-white"
                      >
                        <Globe className="h-4 w-4 text-[#B69AFF]" />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
