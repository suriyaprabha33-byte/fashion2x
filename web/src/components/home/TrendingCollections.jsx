import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TRENDING_COLLECTIONS } from '../../data/catalog';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';

export default function TrendingCollections() {
  return (
    <section className="py-20 lg:py-28 bg-carbon/30 border-t border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Curated Universes"
          title="Trending Collections"
          subtitle="Three signature aesthetic directions defining the season."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRENDING_COLLECTIONS.map((col, idx) => (
            <Reveal key={col.id} delay={idx * 0.08}>
              <Link
                to={`/collections/${col.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-carbon border border-white/[0.08] hover:border-gold/50 transition-all duration-500"
              >
                <SmartImage
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 flex flex-col items-start">
                  <span className="text-[10px] font-futuristic uppercase tracking-[0.28em] text-gold mb-2">
                    {col.season}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-ivory leading-tight">
                    {col.title}
                  </h3>
                  <p className="mt-3 text-sm text-silver/85 max-w-sm leading-relaxed">
                    {col.subtitle}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-futuristic uppercase tracking-[0.22em] text-ivory group-hover:text-gold transition-colors">
                    Explore Capsule
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
