import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, PRODUCTS, formatPrice } from '../../data/catalog';
import SmartImage from './SmartImage';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    if (isSearchOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[85] flex flex-col">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="absolute inset-0 bg-obsidian/92 backdrop-blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-5xl w-full mx-auto px-6 py-10 sm:py-16"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-[10px] font-futuristic uppercase tracking-[0.28em] text-gold">
                Search VOGUE 3D
              </span>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="p-2 text-silver hover:text-gold transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative border-b border-gold/50 pb-4 mb-8 flex items-center gap-4">
              <Search className="w-6 h-6 text-gold shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search overcoats, tuxedos, sneakers, hoodies..."
                className="w-full bg-transparent text-2xl sm:text-3xl font-display text-ivory placeholder:text-ash/60 focus:outline-none"
              />
            </div>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap gap-2 mb-10">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/collections/${cat.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="px-3.5 py-1.5 border border-white/15 text-[11px] font-futuristic uppercase tracking-[0.18em] text-silver hover:border-gold hover:text-gold transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            {/* Results */}
            <p className="text-[10px] font-futuristic uppercase tracking-[0.24em] text-ash mb-4">
              {query.trim() ? `${results.length} Results` : 'Popular Pieces'}
            </p>

            {results.length === 0 ? (
              <p className="text-ash py-8">No pieces matched &ldquo;{query}&rdquo;.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-h-[50vh] overflow-y-auto pr-1">
                {results.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="group bg-carbon/60 border border-white/10 hover:border-gold/50 transition-colors flex flex-col"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-carbon">
                      <SmartImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-display text-base text-ivory truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-ash font-futuristic">
                          {formatPrice(item.discountPrice ?? item.price)}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gold shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
