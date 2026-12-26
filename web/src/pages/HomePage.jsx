import React from 'react';
import HeroSection from '../components/home/HeroSection';
import MarqueeStrip from '../components/home/MarqueeStrip';
import CategoryRibbon from '../components/home/CategoryRibbon';
import FeaturedSection from '../components/home/FeaturedSection';
import NewArrivalsSection from '../components/home/NewArrivalsSection';
import TrendingCollections from '../components/home/TrendingCollections';
import VirtualTryOnPromo from '../components/home/VirtualTryOnPromo';
import BrandStorySection from '../components/home/BrandStorySection';
import NewsletterSection from '../components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <CategoryRibbon />
      <FeaturedSection />
      <NewArrivalsSection />
      <TrendingCollections />
      <VirtualTryOnPromo />
      <BrandStorySection />
      <NewsletterSection />
    </>
  );
}
