import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/catalog';
import SectionHeading from '../ui/SectionHeading';
import ProductCard from '../ui/ProductCard';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function FeaturedSection() {
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-carbon/35 border-y border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Signature Selection"
          title="Featured Pieces"
          subtitle="Core silhouettes uniting heavyweight natural textiles with architectural tailoring."
          action={
            <Button to="/collections" variant="outline" size="sm">
              View Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          }
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {featured.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
