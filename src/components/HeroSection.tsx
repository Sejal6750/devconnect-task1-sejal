import React, { useState } from 'react';
import { Code2 } from 'lucide-react';

const STITCH_HERO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDDQU_D02PTHZPHpR_0bVPwFy_yoq-f3SUV8el1xrV7CecNEtXtmv-AYDcvd6yrnDVqR-4AiheqQPo_cFDotR3Qo-95zY7VTRJ1ClOHDi7FNWJO_5RjedTphCdbkl4w_gSzehhjROZG5iAiv5uV6-l_nZzXP9dtjX-S8A4cHvC6wwgJroT85iC0TknyteobC8tGXshtH-c11khMnzjpg7K96z4tdRl8-a1olZUANjSteN-nMNbeiLtT';
const LOCAL_FALLBACK_URL = '/src/assets/images/hero_workspace_1796543202859.jpg';

interface HeroSectionProps {
  onJoinClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClick }) => {
  const [imageSource, setImageSource] = useState<'stitch' | 'local' | 'fallback'>('stitch');

  const handleImageError = () => {
    setImageSource((prev) => {
      if (prev === 'stitch') return 'local';
      return 'fallback';
    });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-14 pb-16 md:pt-[5.5rem] md:pb-20 scroll-mt-[76px]"
    >
      <div className="max-w-[1160px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] items-center gap-10 md:gap-12 lg:gap-[4.5rem]">
          <div className="max-w-[560px]">
            <div className="inline-flex items-center gap-3 text-[0.8125rem] font-medium tracking-[0.08em] text-deep-burgundy mb-5">
              <span className="inline-block w-7 h-px bg-deep-burgundy" aria-hidden="true" />
              <span>Web Development Hub</span>
            </div>

            <h1
              id="hero-heading"
              className="font-serif text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-dark-espresso mb-6 [text-wrap:balance]"
            >
              Build Your Future with Web Development
            </h1>

            <p className="text-[1.125rem] leading-[1.75] text-warm-grey max-w-[48ch] mb-9">
              Discover the art of building beautiful digital experiences. Learn, create and
              transform your ideas into meaningful websites with the power of web development.
            </p>

            <button
              type="button"
              onClick={onJoinClick}
              className="inline-flex items-center justify-center bg-deep-burgundy hover:bg-burgundy-hover text-soft-ivory font-sans text-[0.9375rem] font-medium tracking-[0.03em] px-8 py-4 border border-deep-burgundy hover:border-burgundy-hover rounded-[6px] shadow-[0_6px_18px_rgba(114,47,55,0.22)] hover:shadow-[0_10px_24px_rgba(114,47,55,0.28)] hover:-translate-y-0.5 active:translate-y-0 transition-[background-color,border-color,transform,box-shadow] duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              Join the Community
            </button>
          </div>

          <figure className="m-0">
            <div className="bg-soft-ivory p-3.5 rounded-[16px] border border-dark-espresso/14 shadow-[0_18px_44px_rgba(53,37,31,0.09)]">
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[12px] bg-mocha-cream/70">
                {imageSource !== 'fallback' ? (
                  <img
                    src={imageSource === 'stitch' ? STITCH_HERO_URL : LOCAL_FALLBACK_URL}
                    alt="Minimalist developer workspace with a laptop displaying code beside a ceramic latte cup and botanical olive sprig on warm linen"
                    width={1200}
                    height={900}
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="w-full h-full object-cover block"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-mocha-cream via-soft-ivory to-cosmic-latte/40 text-dark-espresso">
                    <Code2 className="w-10 h-10 text-deep-burgundy mb-3" strokeWidth={1.5} />
                    <p className="font-serif text-lg font-semibold">Editorial Studio</p>
                    <p className="text-sm text-warm-grey mt-1">
                      Minimalist Web Development Workspace
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="flex items-center justify-between pt-3.5 px-1.5 pb-1 text-[0.8125rem] tracking-[0.04em] text-warm-grey">
                <span>Editorial Studio</span>
                <span className="font-serif italic text-deep-burgundy text-[0.9375rem] tracking-[0.02em]">
                  Craft &amp; Code
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};
