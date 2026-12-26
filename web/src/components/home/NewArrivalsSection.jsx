import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/catalog';
import SectionHeading from '../ui/SectionHeading';
import ProductCard from '../ui/ProductCard';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function NewArrivalsSection() {
  const arrivals = PRODUCTS.filter((p) => p.isNew && !p.isFeatured).slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-obsidian">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Fresh Drop • AW26"
          title="New Arrivals"
          subtitle="Just released from our atelier — minimal silhouettes designed for precision layering."
          action={
            <Button to="/collections?sort=newest" variant="outline" size="sm">
              Shop New In <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          }
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {arrivals.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
