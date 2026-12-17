export default function Footer() {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-gutter-xl md:py-section-sm border-t border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-md md:gap-gutter-xl">
        <div className="flex flex-col items-center md:items-start gap-gutter-xs text-center md:text-left">
          <span className="font-headline text-headline-lg-mobile md:text-headline-md text-light-inverse-on-surface">
            Lovely Golgappas
          </span>
          <p className="font-body text-body-md text-light-inverse-on-surface opacity-90">
            Made with love. Served with happiness.
          </p>
        </div>

        <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-gutter-md">
          <a
            href="tel:+14243219552"
            className="font-mono text-title-lg text-light-inverse-on-surface hover:underline tabular-nums"
          >
            +1 424 321 9552
          </a>

          <a
            href="tel:+14243219552"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-brand-yellow text-light-on-surface px-gutter-xl py-gutter-md font-label text-label-lg shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              call
            </span>
            <span>CALL TO BOOK</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
