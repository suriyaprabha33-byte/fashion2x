import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../../data/catalog';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';

export default function CategoryRibbon() {
  return (
    <section id="categories" className="py-20 lg:py-28 bg-obsidian">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Departments"
          title="Ten Curated Categories"
          subtitle="From structured wool outerwear to sculptural sneakers and numbered atelier capsules."
          action={
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-[11px] font-futuristic uppercase tracking-[0.24em] text-gold hover:text-gold-light transition-colors"
            >
              Browse All Pieces <ArrowUpRight className="w-4 h-4" />
            </Link>
          }
          className="mb-12"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((category, idx) => (
            <Reveal key={category.slug} delay={idx * 0.04} y={18}>
              <Link
                to={`/collections/${category.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-carbon border border-white/[0.07] hover:border-gold/50 transition-all duration-500"
              >
                <SmartImage
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  containerClassName="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[9px] font-futuristic uppercase tracking-[0.24em] text-gold/90">
                      {category.count} Styles
                    </p>
                    <h3 className="font-display text-xl text-ivory mt-0.5 leading-tight">
                      {category.name}
                    </h3>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-silver group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mb-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
