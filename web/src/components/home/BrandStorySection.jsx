import React from 'react';
import { HERO_MEDIA } from '../../data/catalog';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';
import Button from '../ui/Button';

const PILLARS = [
  { metric: '620 GSM', label: 'Italian Double-Faced Wool' },
  { metric: '100%', label: 'Traceable Atelier Fabrics' },
  { metric: '50 PC', label: 'Numbered Gold Capsules' },
];

export default function BrandStorySection() {
  return (
    <section className="py-20 lg:py-28 bg-carbon/30 border-t border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gold/80" />
              <span className="text-[11px] font-futuristic uppercase tracking-[0.28em] text-gold">
                The House Philosophy
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-[1.08]">
              Crafted for the Next Decade of{' '}
              <span className="italic font-light text-silver">Menswear</span>
            </h2>

            <p className="text-sm sm:text-base text-ash leading-relaxed">
              VOGUE 3D was founded on a singular conviction: digital commerce should honor
              the tactility, silhouette, and restraint of a private fitting room. Every
              garment begins as a hand-draped pattern before being translated into
              precision digital specifications.
            </p>

            <p className="text-sm sm:text-base text-ash leading-relaxed">
              From double-mercerized Supima jersey to brushed titanium hardware, our pieces
              eschew fleeting ornament in favor of timeless architectural form.
            </p>

            <div className="grid grid-cols-3 gap-6 py-6 border-y border-white/10">
              {PILLARS.map((item) => (
                <div key={item.label}>
                  <p className="font-futuristic text-lg sm:text-2xl text-gold">{item.metric}</p>
                  <p className="mt-1 text-[10px] font-futuristic uppercase tracking-[0.16em] text-ash leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <Button to="/collections/premium-collections" variant="goldOutline">
              Discover Atelier Capsules
            </Button>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden border border-white/10 bg-obsidian">
                <SmartImage
                  src={HERO_MEDIA.brandStory}
                  alt="Close-up of bespoke obsidian tailoring craftsmanship"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
              {/* Subtle offset gold border accent */}
              <div className="hidden sm:block pointer-events-none absolute -bottom-4 -right-4 w-2/3 h-2/3 border border-gold/30 -z-10" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
