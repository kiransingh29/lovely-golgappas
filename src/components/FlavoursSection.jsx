const FLAVOURS = [
  {
    name: 'MEETHA',
    badge: 'Sweet Tamarind',
    image: '/images/image_2.png',
    alt: 'Crisp golgappas drizzled with sweet tangy tamarind meetha pani and pomegranate',
    imageBg: 'bg-yellow-tint',
    badgeClasses: 'bg-yellow-tint text-light-on-tertiary-container',
    description:
      'Sweet, tangy and delicious. Rich tamarind and dates balanced with warm roasted spices for a nostalgic favourite.',
  },
  {
    name: 'TEEKHA',
    badge: 'Spicy Mint',
    image: '/images/image_3.png',
    alt: 'Crispy golgappas filled with spicy emerald mint cilantro teekha pani',
    imageBg: 'bg-mint-tint',
    badgeClasses: 'bg-mint-tint text-light-on-secondary-container',
    description:
      'Bold, spicy and full of flavour. Fresh garden mint, cilantro, green chilies, and zesty chaat masala in every sip.',
  },
  {
    name: 'KHATTA',
    badge: 'Zesty & Sour',
    image: '/images/image_4.png',
    alt: 'Crispy golgappas served with zesty golden khatta pani and crunchy boondi',
    imageBg: 'bg-orange-tint',
    badgeClasses: 'bg-orange-tint text-light-primary',
    description:
      'Refreshingly sour and tangy. Bright citrus, black salt, and toasted cumin that wakes up your taste buds immediately.',
  },
];

export default function FlavoursSection() {
  return (
    <section
      id="flavours"
      className="scroll-mt-16 lg:scroll-mt-24 py-section-sm lg:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-xs sm:gap-gutter-sm">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Our Three Signature Flavours
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Every crispy puri is filled to order with spiced potato-chickpea masala and your choice of vibrant, freshly crafted pani.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {FLAVOURS.map((flavour) => (
            <article
              key={flavour.name}
              className="h-full bg-light-surface-container-lowest rounded-2xl p-gutter-md sm:p-gutter-lg border border-light-outline-variant shadow-sm hover:-translate-y-1 transition-transform duration-state-change ease-state-change flex flex-col gap-gutter-sm sm:gap-gutter-md"
            >
              <div className={`overflow-hidden rounded-lg aspect-[4/3] ${flavour.imageBg}`}>
                <img
                  src={flavour.image}
                  alt={flavour.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {flavour.name}
                </h3>
                <span
                  className={`rounded-full px-gutter-md py-gutter-xs font-label text-label-sm border border-light-outline-variant ${flavour.badgeClasses}`}
                >
                  {flavour.badge}
                </span>
              </header>
              <div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {flavour.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
