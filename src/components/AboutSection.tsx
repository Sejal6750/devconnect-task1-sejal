import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-[5.5rem] scroll-mt-[76px]"
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] items-start gap-7 md:gap-10 lg:gap-16">
          <div className="pt-2">
            <div className="inline-flex items-center gap-3 text-[0.8125rem] font-medium tracking-[0.08em] text-deep-burgundy mb-5">
              <span className="inline-block w-7 h-px bg-deep-burgundy" aria-hidden="true" />
              <span>Our Philosophy</span>
            </div>

            <h2
              id="about-heading"
              className="font-serif text-[clamp(2rem,3.2vw,2.85rem)] font-semibold leading-[1.15] text-dark-espresso mb-5 [text-wrap:balance]"
            >
              Where Creativity Meets Code
            </h2>

            <p className="text-[0.9375rem] text-warm-grey max-w-[32ch]">
              Thoughtful structure, clean semantics, and timeless visual craft.
            </p>
          </div>

          <div className="bg-soft-ivory border border-dark-espresso/14 rounded-[16px] p-7 sm:p-10 lg:px-[3.25rem] lg:py-12 shadow-[0_12px_32px_rgba(53,37,31,0.07)]">
            <div className="w-11 h-0.5 bg-deep-burgundy mb-6" aria-hidden="true" />
            <p className="text-[1.125rem] leading-[1.82] text-warm-grey m-0">
              Web development is the craft that turns quiet ideas into living spaces on the open
              web. Behind every memorable digital experience lies a balance of clear structure,
              accessible design, and expressive typography—empowering creators, students, and
              builders to share their work with the world and shape how people connect online.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
