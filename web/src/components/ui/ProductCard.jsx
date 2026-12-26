import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Box } from 'lucide-react';
import { formatPrice } from '../../data/catalog';
import { useStore } from '../../context/StoreContext';
import SmartImage from './SmartImage';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const saved = isWishlisted(product.id);
  const displayPrice = product.discountPrice ?? product.price;
  const hasDiscount = Boolean(product.discountPrice);

  return (
    <article className="group relative flex flex-col bg-carbon/50 border border-white/[0.06] hover:border-gold/40 transition-all duration-500">
      {/* Image Frame */}
      <div className="relative aspect-[3/4] overflow-hidden bg-carbon">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <SmartImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/15 opacity-75 group-hover:opacity-60 transition-opacity duration-500" />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 pointer-events-none">
          {product.badge && (
            <span className="px-2.5 py-1 bg-obsidian/85 backdrop-blur-md border border-gold/40 text-[9px] font-futuristic uppercase tracking-[0.22em] text-gold">
              {product.badge}
            </span>
          )}
          {product.has3DReady && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-obsidian/80 backdrop-blur-md border border-white/15 text-[9px] font-futuristic uppercase tracking-[0.18em] text-silver">
              <Box className="w-2.5 h-2.5 text-gold" /> 3D Planned
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 ${
            saved
              ? 'bg-gold border-gold text-obsidian'
              : 'bg-obsidian/70 border-white/15 text-ivory hover:border-gold hover:text-gold'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} strokeWidth={1.6} />
        </button>

        {/* Hover Quick Actions */}
        <div className="absolute inset-x-3.5 bottom-3.5 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 bg-gold text-obsidian text-[10px] font-futuristic uppercase tracking-[0.2em] font-medium hover:bg-gold-light transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-10 inline-flex items-center justify-center bg-obsidian/90 border border-white/20 text-ivory hover:border-gold hover:text-gold transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] font-futuristic uppercase tracking-[0.22em] text-ash">
            {product.categoryLabel}
          </span>
          {/* Swatches */}
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 3).map((color) => (
              <span
                key={color.name}
                title={color.name}
                style={{ backgroundColor: color.hex }}
                className="w-2.5 h-2.5 rounded-full border border-white/30"
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-display text-xl text-ivory hover:text-gold transition-colors leading-snug"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-3 flex items-baseline gap-2.5">
          <span className="font-futuristic text-sm tracking-wide text-ivory">
            {formatPrice(displayPrice)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-ash line-through">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
