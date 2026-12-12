import {
  ArrowRight,
  Bot,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { NeuralCanvas } from './NeuralCanvas';

export function Hero() {
  const resumeHref = `${import.meta.env.BASE_URL}${PORTFOLIO_PROFILE.resumeFilename}`;

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Ambient Radial Aura & Neural Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(137,87,229,0.22)_0%,rgba(137,87,229,0.06)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(182,154,255,0.12)_0%,transparent_70%)] blur-3xl"
      />
      <div aria-hidden="true" className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-60" />
      <NeuralCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Core Intro */}
        <div className="min-w-0 lg:col-span-7">
          <div className="animate-hero-enter mb-6 inline-flex items-center gap-2 rounded-full border border-[#B69AFF]/22 bg-[#131122]/85 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#8957E5] shadow-[0_0_10px_#8957E5]" />
            <span className="font-mono text-xs font-medium tracking-wide text-[#D8CAFF]">
              {PORTFOLIO_PROFILE.role}
            </span>
          </div>

          <p
            style={{ animationDelay: '60ms' }}
            className="animate-hero-enter mb-2 text-sm font-medium tracking-wide text-[#B69AFF] sm:text-base"
          >
            {PORTFOLIO_PROFILE.name}
          </p>

          <h1
            style={{ animationDelay: '120ms' }}
            className="animate-hero-enter font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.45rem] lg:leading-[1.08]"
          >
            Building Intelligent Systems.{' '}
            <span className="hero-gradient-text bg-clip-text text-transparent">
              Creating Real-World Impact.
            </span>
          </h1>

          <p
            style={{ animationDelay: '180ms' }}
            className="animate-hero-enter mt-6 max-w-2xl text-base leading-relaxed text-[#A7A3BC] sm:text-lg"
          >
            {PORTFOLIO_PROFILE.intro}
          </p>

          {/* CTA Buttons */}
          <div
            style={{ animationDelay: '240ms' }}
            className="animate-hero-enter mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8957E5] to-[#7443D3] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(137,87,229,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#9666EE] hover:to-[#8252DE] hover:shadow-[0_16px_38px_-10px_rgba(137,87,229,0.88)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69AFF]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={resumeHref}
              download={PORTFOLIO_PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-[#B69AFF]/25 bg-[#141224]/80 px-5 py-3.5 text-sm font-semibold text-[#F1EEFF] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8957E5]/60 hover:bg-[#1B1830] hover:shadow-[0_12px_28px_-12px_rgba(137,87,229,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
            >
              <Download className="h-4 w-4 text-[#B69AFF]" />
              Download Resume
            </a>
          </div>

          {/* Social Links & Academic Context */}
          <div
            style={{ animationDelay: '300ms' }}
            className="animate-hero-enter mt-8 flex flex-wrap items-center gap-4 border-t border-[#B69AFF]/12 pt-6"
          >
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#D6D2E8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8957E5]/50 hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
            >
              <Github className="h-4 w-4 text-[#B69AFF]" />
              github.com/Shree0106
            </a>

            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#D6D2E8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8957E5]/50 hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
            >
              <Linkedin className="h-4 w-4 text-[#B69AFF]" />
              LinkedIn Profile
            </a>

            <span className="font-mono text-xs text-[#8D88A3]">
              Parul University • B.Tech CSE (AI)
            </span>
          </div>
        </div>

        {/* Right Column: Architectural AI Engineering Blueprint Panel */}
        <div
          style={{ animationDelay: '180ms' }}
          className="animate-hero-enter relative min-w-0 lg:col-span-5"
        >
          {/* Softly pulsing purple ambient aura */}
          <div
            aria-hidden="true"
            className="animate-glow-pulse pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle_at_50%_40%,rgba(137,87,229,0.22)_0%,rgba(182,154,255,0.06)_50%,transparent_75%)] blur-2xl"
          />

          <div className="animate-blueprint-float glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-7">
            <div
              aria-hidden="true"
              className="animate-glow-pulse pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#8957E5]/25 blur-2xl"
            />

            <div className="mb-5 flex items-center justify-between border-b border-[#B69AFF]/12 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8957E5]/40 bg-[#8957E5]/15 text-[#B69AFF]">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Engineering Stack Blueprint
                  </p>
                  <p className="font-mono text-[11px] text-[#9E99B5]">
                    {PORTFOLIO_PROFILE.positioning}
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-[#B69AFF]/20 bg-[#8957E5]/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#D4C2FF]">
                AI Systems
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-white/8 bg-[#0D0C18]/80 p-3.5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#8957E5]/45 hover:bg-[#131122]/90 hover:shadow-[0_12px_28px_-14px_rgba(137,87,229,0.45)]">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#B69AFF]" />
                  <span className="text-xs font-semibold text-white">
                    Generative AI &amp; RAG Pipelines
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9E99B5]">
                  LangChain, Google Gemini, Embeddings &amp; FAISS retrieval for
                  context-grounded intelligence.
                </p>
              </div>

              <div className="rounded-xl border border-white/8 bg-[#0D0C18]/80 p-3.5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#8957E5]/45 hover:bg-[#131122]/90 hover:shadow-[0_12px_28px_-14px_rgba(137,87,229,0.45)]">
                <div className="flex items-center gap-2.5">
                  <Bot className="h-4 w-4 shrink-0 text-[#B69AFF]" />
                  <span className="text-xs font-semibold text-white">
                    Agentic &amp; Business Automation
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9E99B5]">
                  AI workflow orchestration, intent analysis, retry logic &amp;
                  resilient REST API integrations.
                </p>
              </div>

              <div className="rounded-xl border border-white/8 bg-[#0D0C18]/80 p-3.5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#8957E5]/45 hover:bg-[#131122]/90 hover:shadow-[0_12px_28px_-14px_rgba(137,87,229,0.45)]">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 shrink-0 text-[#B69AFF]" />
                  <span className="text-xs font-semibold text-white">
                    Full-Stack Product Architecture
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9E99B5]">
                  React + TypeScript + Tailwind interfaces powered by FastAPI,
                  Flask, Node.js &amp; Supabase.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#B69AFF]/12 pt-4 font-mono text-[11px] text-[#9E99B5]">
              <span className="inline-flex items-center gap-1.5">
                <Workflow className="h-3.5 w-3.5 text-[#8957E5]" />
                End-to-End AI Delivery
              </span>
              <span className="text-[#C8B5FF]">Gujarat, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
