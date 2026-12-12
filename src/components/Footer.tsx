import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#B69AFF]/12 bg-[#07060E] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            {PORTFOLIO_PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#8D88A3]">
            {PORTFOLIO_PROFILE.positioning}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium text-[#A19DB5] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A19DB5] transition-colors hover:border-[#8957E5]/50 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#A19DB5] transition-colors hover:border-[#8957E5]/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#B69AFF]/20 bg-[#131122] text-[#B69AFF] transition-colors hover:border-[#8957E5] hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
