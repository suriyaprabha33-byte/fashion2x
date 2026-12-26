import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Star,
  Ruler,
  Box,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { PRODUCTS, formatPrice, getProductBySlug } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import SmartImage from '../components/ui/SmartImage';
import Button from '../components/ui/Button';
import ProductCard from '../components/ui/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeImg, setActiveImg] = useState('');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0].name);
      setActiveImg(product.gallery?.[0] || product.image);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-36 pb-28 min-h-screen bg-obsidian text-center px-6">
        <h1 className="font-display text-4xl text-ivory mb-4">Piece Not Found</h1>
        <p className="text-ash mb-8">The requested garment may have been moved or archived.</p>
        <Button to="/collections">Return to Collections</Button>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const gallery = product.gallery?.length ? product.gallery : [product.image];

  return (
    <div className="pt-28 pb-24 min-h-screen bg-obsidian">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            to={`/collections/${product.category}`}
            className="inline-flex items-center gap-2 text-[11px] font-futuristic uppercase tracking-[0.22em] text-silver hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to {product.categoryLabel}
          </Link>
          <span className="text-[10px] font-futuristic uppercase tracking-[0.22em] text-ash">
            SKU: {product.id.toUpperCase()}
          </span>
        </div>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[3/4] max-h-[78vh] w-full bg-carbon border border-white/10 overflow-hidden relative">
              <SmartImage
                src={activeImg}
                alt={product.name}
                loading="eager"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
              {product.has3DReady && (
                <Link
                  to={`/showroom?product=${product.slug}`}
                  className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-4 py-2.5 glass-gold text-[10px] font-futuristic uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-obsidian transition-colors"
                >
                  <Box className="w-3.5 h-3.5" /> View in 3D Showroom
                </Link>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImg(img)}
                    className={`w-20 h-24 overflow-hidden border transition-colors ${
                      activeImg === img ? 'border-gold' : 'border-white/15 opacity-60 hover:opacity-100'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <SmartImage src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-[11px] font-futuristic uppercase tracking-[0.28em] text-gold mb-3">
              {product.collection}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl text-ivory leading-[1.08]">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4 pb-6 border-b border-white/10">
              <span className="font-futuristic text-2xl text-ivory">
                {formatPrice(product.discountPrice ?? product.price)}
              </span>
              {product.discountPrice && (
                <span className="text-base text-ash line-through">{formatPrice(product.price)}</span>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-silver">
                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                {product.rating} ({product.reviewsCount})
              </span>
            </div>

            <p className="mt-6 text-sm sm:text-base text-silver/90 leading-relaxed font-light">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-7">
              <p className="text-[10px] font-futuristic uppercase tracking-[0.24em] text-ash mb-3">
                Color — <span className="text-ivory">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    className={`w-8 h-8 rounded-full border p-0.5 transition-all ${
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
            <div className="mt-7">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] font-futuristic uppercase tracking-[0.24em] text-ash">
                  Select Size
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-futuristic uppercase tracking-[0.18em] text-gold hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[54px] px-4 py-2.5 text-xs font-futuristic border transition-colors ${
                      selectedSize === size
                        ? 'bg-gold text-obsidian border-gold'
                        : 'bg-carbon border-white/15 text-silver hover:border-gold/60'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock Indicator */}
            <p className="mt-5 text-xs font-futuristic tracking-wide text-silver">
              <span className="inline-block w-2 h-2 rounded-full bg-gold mr-2" />
              {product.stock <= 6
                ? `Only ${product.stock} remaining in atelier inventory`
                : `In stock — ready to dispatch`}
            </p>

            {/* CTAs */}
            <div className="mt-7 space-y-3">
              <div className="flex gap-3">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() =>
                    addToCart(product, { size: selectedSize, color: selectedColor })
                  }
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Save to wishlist"
                  className="px-5"
                >
                  <Heart className={`w-4 h-4 ${saved ? 'fill-gold text-gold' : ''}`} />
                </Button>
              </div>
              <Button
                size="lg"
                variant="goldOutline"
                className="w-full"
                onClick={() => {
                  addToCart(product, { size: selectedSize, color: selectedColor });
                  showToast('Added to bag — Razorpay checkout arrives in Phase 7.');
                }}
              >
                Buy Now
              </Button>
            </div>

            {/* Specifications */}
            <div className="mt-9 pt-7 border-t border-white/10 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-ash">Composition</span>
                <span className="text-ivory text-right">{product.fabric}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-ash">Silhouette</span>
                <span className="text-ivory text-right">{product.fit}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-ash">Origin</span>
                <span className="text-ivory text-right">{product.origin}</span>
              </div>
            </div>

            {/* Assurance */}
            <div className="mt-7 grid grid-cols-2 gap-3 text-[11px] text-silver">
              <div className="p-3.5 bg-carbon/60 border border-white/10 flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-gold shrink-0" />
                <span>Free express courier over ₹15,000</span>
              </div>
              <div className="p-3.5 bg-carbon/60 border border-white/10 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                <span>Authenticity certificate included</span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-20 pt-14 border-t border-white/10">
          <h2 className="font-display text-3xl text-ivory mb-6">Client Impressions</h2>
          {product.reviews?.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-carbon/50 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-futuristic text-xs uppercase tracking-[0.18em] text-ivory">
                      {rev.author}
                    </span>
                    <span className="text-[11px] text-ash">{rev.date}</span>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-sm text-silver leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-ash">
              Be the first to review this piece once customer accounts launch in Phase 6.
            </p>
          )}
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20 pt-14 border-t border-white/10">
            <h2 className="font-display text-3xl text-ivory mb-8">Complementary Pieces</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-carbon border border-gold/30 p-7 relative">
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="absolute top-4 right-4 text-silver hover:text-gold"
              aria-label="Close size guide"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-3xl text-ivory mb-2">Atelier Size Guide</h3>
            <p className="text-xs text-ash mb-6">Measurements in inches. Tailored fit.</p>
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-[10px] font-futuristic uppercase tracking-[0.2em] text-gold">
                  <th className="py-2.5">Size</th>
                  <th className="py-2.5">Chest</th>
                  <th className="py-2.5">Shoulder</th>
                  <th className="py-2.5">Waist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-silver">
                {[
                  ['S', '36 – 38"', '17.2"', '30 – 31"'],
                  ['M', '39 – 40"', '18.0"', '32 – 33"'],
                  ['L', '41 – 42"', '18.8"', '34 – 35"'],
                  ['XL', '43 – 44"', '19.5"', '36 – 38"'],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="py-3 text-ivory font-futuristic">{row[0]}</td>
                    <td className="py-3">{row[1]}</td>
                    <td className="py-3">{row[2]}</td>
                    <td className="py-3">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
