import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, getCategoryBySlug } from '../data/catalog';
import ProductCard from '../components/ui/ProductCard';
import Reveal from '../components/ui/Reveal';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function CollectionsPage() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSort = searchParams.get('sort') || 'featured';
  const [sortBy, setSortBy] = useState(initialSort);
  const [search, setSearch] = useState('');
  const [only3D, setOnly3D] = useState(false);

  const activeCategory = category ? getCategoryBySlug(category) : null;

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (category) {
      list = list.filter((p) => p.category === category);
    }
    if (only3D) {
      list = list.filter((p) => p.has3DReady);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q),
      );
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
        break;
      case 'price-desc':
        list.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return list;
  }, [category, only3D, search, sortBy]);

  const handleSortChange = (value) => {
    setSortBy(value);
    const next = new URLSearchParams(searchParams);
    next.set('sort', value);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-obsidian">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <Reveal className="pb-10 border-b border-white/10">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[11px] font-futuristic uppercase tracking-[0.28em] text-gold">
              VOGUE 3D Catalog
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ivory">
            {activeCategory ? activeCategory.name : 'All Collections'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ash max-w-2xl">
            {activeCategory
              ? activeCategory.tagline
              : 'Explore all ten luxury menswear categories crafted for architectural silhouette and enduring quality.'}
          </p>
        </Reveal>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-6 border-b border-white/10">
          <Link
            to="/collections"
            className={`shrink-0 px-4 py-2 text-[11px] font-futuristic uppercase tracking-[0.2em] border transition-colors ${
              !category
                ? 'bg-gold text-obsidian border-gold'
                : 'border-white/15 text-silver hover:border-gold/60 hover:text-ivory'
            }`}
          >
            All ({PRODUCTS.length})
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/collections/${cat.slug}`}
              className={`shrink-0 px-4 py-2 text-[11px] font-futuristic uppercase tracking-[0.2em] border transition-colors ${
                category === cat.slug
                  ? 'bg-gold text-obsidian border-gold'
                  : 'border-white/15 text-silver hover:border-gold/60 hover:text-ivory'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Filter & Sort Toolbar */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-ash absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter pieces..."
                className="pl-10 pr-8 py-2.5 bg-carbon border border-white/15 text-xs text-ivory placeholder:text-ash focus:outline-none focus:border-gold w-56 sm:w-64"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ash hover:text-ivory"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnly3D((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-futuristic uppercase tracking-[0.18em] border transition-colors ${
                only3D
                  ? 'border-gold text-gold bg-gold/10'
                  : 'border-white/15 text-silver hover:border-white/35'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              3D Planned Only
            </button>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-[11px] font-futuristic uppercase tracking-[0.18em] text-ash">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              aria-label="Sort products"
              className="px-4 py-2.5 bg-carbon border border-white/15 text-xs font-futuristic text-ivory focus:outline-none focus:border-gold cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-carbon">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border border-white/10 bg-carbon/30">
            <p className="font-display text-3xl text-ivory mb-3">No garments found</p>
            <p className="text-sm text-ash mb-6">
              Try clearing your filter or switching to another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setOnly3D(false);
              }}
              className="px-6 py-2.5 border border-gold text-gold text-xs font-futuristic uppercase tracking-[0.2em] hover:bg-gold hover:text-obsidian transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
