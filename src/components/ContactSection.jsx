export default function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 lg:scroll-mt-24 py-section-sm lg:py-section-lg bg-light-surface-container border-t border-light-outline-variant"
    >
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg">
        <div className="bg-light-surface-container-lowest rounded-2xl p-gutter-lg sm:p-gutter-xl lg:p-section-sm border border-light-outline-variant shadow-md text-center flex flex-col items-center gap-gutter-md lg:gap-gutter-lg">
          <span className="inline-flex items-center gap-gutter-xs sm:gap-gutter-sm rounded-full bg-mint-tint text-light-on-secondary-container px-gutter-md py-gutter-xs border border-light-outline-variant">
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              schedule
            </span>
            <span className="font-label text-label-sm">
              Weekend &amp; Holiday Catering Only.
            </span>
          </span>

          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Let&apos;s Make Your Celebration Extra Chatpata!
          </h2>

          <a
            href="tel:+14243219552"
            className="font-mono text-headline-lg-mobile md:text-headline-lg text-light-primary hover:underline tabular-nums"
          >
            +1 424 321 9552
          </a>

          <a
            href="tel:+14243219552"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg shadow-lg hover:bg-light-primary-container hover:-translate-y-0.5 active:translate-y-0 transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              call
            </span>
            <span>CALL NOW</span>
          </a>

          <div className="flex items-start sm:items-center justify-center gap-gutter-xs sm:gap-gutter-sm text-light-on-surface-variant max-w-lg text-left sm:text-center">
            <span
              className="material-symbols-outlined text-lg text-light-primary shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            >
              location_on
            </span>
            <p className="font-body text-body-md text-pretty">
              Serving Los Angeles and surrounding areas, up to 100 miles, subject to availability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
