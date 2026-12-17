import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#flavours', label: 'Our Flavours' },
  { href: '#parties', label: 'Perfect for Parties' },
  { href: '#story', label: 'Our Story' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-light-outline-variant shadow-sm">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-sm sm:py-gutter-md flex items-center justify-between gap-gutter-sm sm:gap-gutter-md">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-gutter-xs sm:gap-gutter-sm min-w-0 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-full"
        >
          <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-brand-yellow border border-light-outline-variant inline-flex items-center justify-center shrink-0 transition-transform duration-state-change ease-state-change group-hover:scale-105">
            <svg viewBox="0 0 40 40" className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true">
              <circle cx="20" cy="21" r="14" fill="#F25C05" stroke="#2E1509" strokeWidth="2" />
              <ellipse cx="20" cy="18" rx="9" ry="6" fill="#2E1509" />
              <ellipse cx="20" cy="18.5" rx="7" ry="4" fill="#2BB673" />
              <circle cx="17" cy="17.5" r="1.5" fill="#FFC82C" />
              <circle cx="22.5" cy="18.5" r="1.5" fill="#FFC82C" />
            </svg>
          </span>
          <span className="flex flex-col min-w-0">
            <span className="font-headline text-headline-sm text-light-on-surface leading-none">
              Lovely Golgappas
            </span>
            <span className="font-label text-label-sm text-light-primary leading-tight hidden sm:inline">
              Live Pani Puri Catering
            </span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <a
            href="tel:+14243219552"
            className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-md sm:px-gutter-xl py-gutter-sm sm:py-gutter-md font-label text-label-sm sm:text-label-lg shadow-md hover:bg-light-primary-container hover:-translate-y-0.5 active:translate-y-0 transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
          >
            <span className="material-symbols-outlined text-base sm:text-lg" aria-hidden="true">
              call
            </span>
            <span>CALL TO BOOK</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shrink-0"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md sm:px-gutter-lg py-gutter-md sm:py-gutter-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm sm:gap-gutter-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-label text-label-lg text-light-on-surface hover:text-light-primary py-gutter-xs transition-colors duration-state-change ease-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
