export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden py-gutter-xl lg:py-section-lg bg-light-surface">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-x-gutter-xl lg:gap-y-gutter-lg items-center">
        {/* Hero Copy */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 flex flex-col items-start gap-gutter-md lg:gap-gutter-lg">
          <span className="inline-flex items-center gap-gutter-xs sm:gap-gutter-sm rounded-full bg-yellow-tint border border-light-outline-variant px-gutter-md py-gutter-xs text-light-on-surface">
            <span className="material-symbols-outlined text-base text-light-primary shrink-0" aria-hidden="true">
              celebration
            </span>
            <span className="font-label text-label-sm">
              Weekend &amp; Holiday Catering | Los Angeles Area
            </span>
          </span>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Happiness is a Plate Full of Golgappas!
          </h1>

          <p className="font-headline text-headline-md text-light-primary text-pretty">
            Bring the magic of live pani puri to your celebrations.
          </p>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Freshly served. Bursting with flavour. Made with love.
          </p>
        </div>

        {/* Hero Food Photography + Floating Puri Illustrations */}
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 relative">
          {/* Floating Puri Illustration Top-Left */}
          <div
            className="absolute top-2 left-2 sm:-top-6 sm:-left-6 z-10 w-12 h-12 sm:w-20 sm:h-20 animate-puri-slow pointer-events-none"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-md">
              <circle cx="40" cy="40" r="32" fill="#FFC82C" stroke="#2E1509" strokeWidth="3" />
              <ellipse cx="40" cy="34" rx="18" ry="11" fill="#2E1509" />
              <ellipse cx="40" cy="35" rx="14" ry="8" fill="#2BB673" />
              <circle cx="34" cy="33" r="3" fill="#F25C05" />
              <circle cx="45" cy="36" r="2.5" fill="#FFF8EE" />
            </svg>
          </div>

          {/* Main Appetizing Photo Card */}
          <div className="bg-light-surface-container-lowest rounded-2xl p-gutter-sm sm:p-gutter-md border border-light-outline-variant shadow-md sm:shadow-lg">
            <div className="overflow-hidden rounded-xl aspect-[4/3] bg-light-surface-container">
              <img
                src="/images/image_1.png"
                alt="Crispy golden Indian golgappas filled with spiced masala alongside three colourful bowls of mint, tamarind, and tangy pani"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-gutter-sm sm:pt-gutter-md px-gutter-xs sm:px-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-brand-mint inline-block" aria-hidden="true" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-brand-orange inline-block" aria-hidden="true" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-brand-yellow inline-block" aria-hidden="true" />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Live Pani Puri Bar
                </span>
              </div>
              <span className="font-label text-label-sm text-light-primary">
                <span className="sm:hidden">Los Angeles</span>
                <span className="hidden sm:inline">Serving Greater Los Angeles</span>
              </span>
            </div>
          </div>

          {/* Floating Puri Illustration Bottom-Right */}
          <div
            className="absolute bottom-10 right-2 sm:-bottom-5 sm:-right-4 z-10 w-11 h-11 sm:w-16 sm:h-16 animate-puri-alt pointer-events-none"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-md">
              <circle cx="40" cy="40" r="30" fill="#F25C05" stroke="#2E1509" strokeWidth="3" />
              <ellipse cx="40" cy="36" rx="16" ry="10" fill="#2E1509" />
              <ellipse cx="40" cy="37" rx="12" ry="7" fill="#FFC82C" />
              <circle cx="38" cy="36" r="2.5" fill="#2BB673" />
            </svg>
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md lg:self-start">
          <a
            href="tel:+14243219552"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg sm:px-gutter-xl py-gutter-md font-label text-label-lg shadow-md hover:bg-light-primary-container hover:-translate-y-0.5 active:translate-y-0 transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              call
            </span>
            <span>CALL TO BOOK</span>
          </a>

          <a
            href="#flavours"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-brand-yellow text-light-on-surface px-gutter-lg sm:px-gutter-xl py-gutter-md font-label text-label-lg border border-light-outline-variant hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Explore Our Flavours</span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_downward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
