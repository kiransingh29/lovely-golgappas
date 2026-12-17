const CELEBRATIONS = [
  {
    title: 'Birthday Parties',
    icon: 'cake',
    iconClasses: 'bg-yellow-tint text-light-on-tertiary-container',
    description:
      'An unforgettable live street-food experience guests of every age line up for.',
  },
  {
    title: 'Festivals',
    icon: 'festival',
    iconClasses: 'bg-orange-tint text-light-primary',
    description:
      'Celebrate Diwali, Holi, Eid, and holiday weekends with authentic festive chaat.',
  },
  {
    title: 'Weddings',
    icon: 'favorite',
    iconClasses: 'bg-mint-tint text-light-on-secondary-container',
    description:
      'Add colour, crunch, and lively conversation to your Mehndi, Sangeet, or reception.',
  },
  {
    title: 'Family Gatherings',
    icon: 'diversity_3',
    iconClasses: 'bg-mint-tint text-light-on-secondary-container',
    description:
      'Spark joyful nostalgia around the table with freshly filled puris made to order.',
  },
  {
    title: 'Potlucks',
    icon: 'soup_kitchen',
    iconClasses: 'bg-yellow-tint text-light-on-tertiary-container',
    description:
      'Be the talk of the potluck without spending hours prepping in your kitchen.',
  },
  {
    title: 'Group Celebrations',
    icon: 'groups',
    iconClasses: 'bg-orange-tint text-light-primary',
    description:
      'Graduations, anniversaries, and weekend hangouts made extra chatpata together.',
  },
];

export default function PartiesSection() {
  return (
    <section
      id="parties"
      className="scroll-mt-16 lg:scroll-mt-24 py-section-sm lg:py-section-lg bg-light-surface"
    >
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-xs sm:gap-gutter-sm">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Every Celebration Deserves Golgappas!
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            From intimate backyard get-togethers to joyful milestone parties, a live pani puri station brings everyone together.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {CELEBRATIONS.map((item) => (
            <div
              key={item.title}
              className="h-full bg-light-surface-container-lowest rounded-xl p-gutter-md sm:p-gutter-lg border border-light-outline-variant flex items-start gap-gutter-md"
            >
              <span
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full inline-flex items-center justify-center shrink-0 ${item.iconClasses}`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
