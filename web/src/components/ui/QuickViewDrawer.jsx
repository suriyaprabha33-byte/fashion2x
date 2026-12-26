import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingBag, ArrowRight, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../data/catalog';
import SmartImage from './SmartImage';
import Button from './Button';

export default function QuickViewDrawer() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes?.[0] || '');
      setSelectedColor(quickViewProduct.colors?.[0]?.name || '');
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    if (quickViewProduct) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-carbon border border-white/15 shadow-elevated grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-obsidian/80 border border-white/15 text-silver hover:text-gold hover:border-gold flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[3/4] md:aspect-auto bg-obsidian relative">
              <SmartImage
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full min-h-[320px]"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[10px] font-futuristic uppercase tracking-[0.26em] text-gold mb-2">
                  {quickViewProduct.collection}
                </p>
                <h3 className="font-display text-3xl text-ivory leading-tight">
                  {quickViewProduct.name}
                </h3>

                <div className="mt-3 flex items-center gap-4">
                  <span className="font-futuristic text-lg text-ivory">
                    {formatPrice(quickViewProduct.discountPrice ?? quickViewProduct.price)}
                  </span>
                  {quickViewProduct.discountPrice && (
                    <span className="text-sm text-ash line-through">
                      {formatPrice(quickViewProduct.price)}
                    </span>
                  )}
                  <span className="ml-auto inline-flex items-center gap-1 text-xs text-silver">
                    <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                    {quickViewProduct.rating}
                  </span>
                </div>

                <p className="mt-5 text-sm text-ash leading-relaxed">
                  {quickViewProduct.description}
                </p>

                {/* Color Selection */}
                <div className="mt-6">
                  <p className="text-[10px] font-futuristic uppercase tracking-[0.22em] text-silver mb-2.5">
                    Color — <span className="text-ivory">{selectedColor}</span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {quickViewProduct.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        title={c.name}
                        className={`w-7 h-7 rounded-full border p-0.5 transition-all ${
                          selectedColor === c.name ? 'border-gold scale-110' : 'border-white/25'
                        }`}
                      >
                        <span
                          className="block w-full h-full rounded-full"
                          style={{ backgroundColor: c.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mt-5">
                  <p className="text-[10px] font-futuristic uppercase tracking-[0.22em] text-silver mb-2.5">
                    Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`px-3.5 py-2 text-xs font-futuristic border transition-colors ${
                          selectedSize === size
                            ? 'bg-gold text-obsidian border-gold'
                            : 'bg-obsidian/40 text-silver border-white/15 hover:border-gold/60'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex gap-3">
                  <Button
                    className="flex-1"
                    onClick={() => {
                      addToCart(quickViewProduct, {
                        size: selectedSize,
                        color: selectedColor,
                      });
                      setQuickViewProduct(null);
                    }}
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Bag
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => toggleWishlist(quickViewProduct)}
                    aria-label="Toggle wishlist"
                    className="px-4"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted(quickViewProduct.id) ? 'fill-gold text-gold' : ''
                      }`}
                    />
                  </Button>
                </div>

                <Link
                  to={`/product/${quickViewProduct.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="inline-flex items-center gap-2 text-[11px] font-futuristic uppercase tracking-[0.22em] text-gold hover:text-gold-light transition-colors"
                >
                  View Full Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
