const STEPS = [
  {
    step: 'Step 1',
    title: 'Call us.',
    icon: 'call',
    iconClasses: 'bg-light-primary text-light-on-primary',
    description:
      'Give us a quick ring directly to check open weekend and holiday dates for your party.',
  },
  {
    step: 'Step 2',
    title: 'Share your event details.',
    icon: 'event_note',
    iconClasses: 'bg-brand-yellow text-light-on-surface',
    description:
      'Tell us your event date, location and guest count so we can plan the right setup.',
  },
  {
    step: 'Step 3',
    title: 'Arrange your live catering.',
    icon: 'celebration',
    iconClasses: 'bg-light-secondary text-light-on-secondary',
    description:
      'We discuss availability and arrange your live pani puri catering with all three flavours.',
  },
];

export default function HowToBookSection() {
  return (
    <section
      id="how-to-book"
      className="scroll-mt-16 lg:scroll-mt-24 py-section-sm lg:py-section-lg bg-light-surface"
    >
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-xs sm:gap-gutter-sm">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            How to Book Your Live Catering
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Bookings by phone only. Available on weekends and holidays. Advance booking recommended.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="h-full bg-light-surface-container-low rounded-2xl p-gutter-lg lg:p-gutter-xl border border-light-outline-variant flex flex-col gap-gutter-sm lg:gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full inline-flex items-center justify-center ${item.iconClasses}`}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <span className="rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm text-light-primary">
                  {item.step}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
