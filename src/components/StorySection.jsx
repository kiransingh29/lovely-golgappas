export default function StorySection() {
  return (
    <section
      id="story"
      className="scroll-mt-16 lg:scroll-mt-24 py-section-sm lg:py-section-lg bg-yellow-tint border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        {/* Story Image */}
        <div className="lg:col-span-5">
          <div className="bg-light-surface-container-lowest rounded-2xl p-gutter-sm sm:p-gutter-md border border-light-outline-variant shadow-md">
            <div className="overflow-hidden rounded-xl aspect-[4/3] bg-light-surface-container">
              <img
                src="/images/image_5.jpg"
                alt="Live Lovely Golgappas catering station with baskets of crispy puris and fresh pani bowls in Los Angeles"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Story Copy */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            A Love Story That Started With a Golgappa!
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface leading-relaxed max-w-prose text-pretty">
            Living in Los Angeles, I found myself missing the delicious pani puri I grew up loving. I just couldn&apos;t find pani puri that tasted quite right! So whenever there was a gathering, a potluck or a celebration, I started making pani puri myself. Because honestly, I LOVE pani puri! What started as my love for this favourite street food turned into Lovely Golgappas. Now I want to bring that same happiness, flavour and fun to your celebrations!
          </p>
          <div className="pt-gutter-xs flex items-center gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface">
              <span className="material-symbols-outlined text-base text-light-primary" aria-hidden="true">
                favorite
              </span>
              Handmade with authentic recipes
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
