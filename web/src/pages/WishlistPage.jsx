import React from 'react';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ui/ProductCard';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';

export default function WishlistPage() {
  const { wishlistProducts } = useStore();

  return (
    <div className="pt-28 pb-24 min-h-screen bg-obsidian">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="pb-10 border-b border-white/10 mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] font-futuristic uppercase tracking-[0.28em] text-gold">
              Saved Selection
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl text-ivory">Your Wishlist</h1>
          <p className="mt-2 text-sm text-ash">
            {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </Reveal>

        {wishlistProducts.length === 0 ? (
          <div className="py-24 text-center border border-white/10 bg-carbon/30">
            <Heart className="w-10 h-10 text-ash/40 mx-auto mb-4" strokeWidth={1.2} />
            <p className="font-display text-3xl text-ivory mb-3">Nothing saved yet</p>
            <p className="text-sm text-ash mb-8 max-w-md mx-auto">
              Curate your private wardrobe by tapping the heart icon on any piece across the
              collection.
            </p>
            <Button to="/collections">Explore Collection</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
