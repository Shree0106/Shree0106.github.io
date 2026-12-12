import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#B69AFF]/12 bg-[#090811]/82 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
          aria-label="Shrinivas Pampatwar home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B69AFF]/25 bg-gradient-to-br from-[#8957E5]/30 to-[#161426] font-display text-sm font-bold tracking-tight text-white shadow-[0_0_20px_-6px_rgba(137,87,229,0.7)] transition-transform duration-200 group-hover:scale-105">
            {PORTFOLIO_PROFILE.initials}
          </span>
          <span className="hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight text-white sm:inline-block">
            {PORTFOLIO_PROFILE.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5] ${
                  isActive
                    ? 'text-white'
                    : 'text-[#A19DB5] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#8957E5] to-[#B69AFF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B69AFF]/15 bg-[#121020]/70 text-[#A19DB5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8957E5]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PORTFOLIO_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B69AFF]/15 bg-[#121020]/70 text-[#A19DB5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8957E5]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="ml-1 whitespace-nowrap rounded-lg border border-[#8957E5]/50 bg-[#8957E5]/18 px-4 py-2 text-xs font-semibold tracking-wide text-[#E7DDFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B69AFF]/60 hover:bg-[#8957E5]/30 hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(137,87,229,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B69AFF]/20 bg-[#121020]/80 text-[#F5F4FA] transition-colors hover:border-[#8957E5]/50 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8957E5]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#B69AFF]/12 bg-[#090811]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-[#8957E5]/40 bg-[#8957E5]/15 text-white'
                      : 'text-[#A19DB5] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center gap-3 border-t border-[#B69AFF]/12 pt-4">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#B69AFF]/20 bg-[#131122] px-3 py-2.5 text-xs font-medium text-[#E6E2F5] transition-colors hover:border-[#8957E5]/60"
            >
              <Github className="h-4 w-4 text-[#B69AFF]" />
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#B69AFF]/20 bg-[#131122] px-3 py-2.5 text-xs font-medium text-[#E6E2F5] transition-colors hover:border-[#8957E5]/60"
            >
              <Linkedin className="h-4 w-4 text-[#B69AFF]" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
