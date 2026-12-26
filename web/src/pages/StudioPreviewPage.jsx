import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  Check,
  RotateCw,
  ShieldAlert,
  ShoppingBag,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import SmartImage from '../components/ui/SmartImage';

const READY_PIECES = PRODUCTS.filter((product) => product.has3DReady);
const GarmentViewer = lazy(() => import('../components/3d/GarmentViewer'));

const STUDIO_CONFIG = {
  'try-on': {
    phase: 'Scheduled for Phase 4',
    eyebrow: 'Rigged Avatars · Body Measurements',
    title: 'Virtual Try-On Studio',
    description:
      'This studio will introduce selectable male 3D avatar silhouettes, garment combination switching, body measurement inputs, and saved favorite outfits using rigged avatar geometry.',
    icon: Sparkles,
    features: [
      'Selectable male avatar body types',
      'Compatible layered outfit previews',
      '360-degree avatar orbit & zoom',
      'Body measurement profile & saved outfits',
    ],
  },
  customizer: {
    phase: 'Scheduled for Phase 4',
    eyebrow: 'Material & Geometry Customization',
    title: '3D Clothing Customizer',
    description:
      'This module will let you customize real 3D garment materials, accent colors, supported design variants, and custom text or monogram placements directly on the 3D mesh.',
    icon: Sliders,
    features: [
      'Live 3D PBR material color updates',
      'Supported collar, cuff & hardware variations',
      'Text / monogram placement preview on mesh',
      'Reset & save custom configurations',
    ],
  },
};

function ShowroomPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialProduct = READY_PIECES.find((item) => item.slug === searchParams.get('product')) || READY_PIECES[0];
  const [selectedColor, setSelectedColor] = useState(initialProduct.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(initialProduct.sizes[0] || 'M');
  const [autoRotate, setAutoRotate] = useState(false);
  const { addToCart } = useStore();

  const product = READY_PIECES.find((item) => item.slug === searchParams.get('product')) || READY_PIECES[0];
  const currentColor = product.colors.find((variant) => variant.name === selectedColor)?.name || product.colors[0]?.name;
  const currentSize = product.sizes.includes(selectedSize) ? selectedSize : product.sizes[0];

  useEffect(() => {
    setSelectedColor(product.colors[0]?.name || '');
    setSelectedSize(product.sizes[0] || 'M');
    setAutoRotate(false);
  }, [product.id]);

  const chooseProduct = (slug) => {
    const next = new URLSearchParams(searchParams);
    next.set('product', slug);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="min-h-screen bg-obsidian pb-24 pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-8 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="text-[10px] font-futuristic uppercase tracking-[0.28em] text-gold">
                VOGUE 3D Digital Atelier
              </span>
            </div>
            <h1 className="font-display text-4xl leading-tight text-ivory sm:text-5xl lg:text-6xl">
              The Garment, <span className="italic text-gold">In Motion.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ash sm:text-base">
              Inspect a generated 3D garment from every angle. Choose a colorway, zoom into the silhouette, and explore the atelier.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 border border-gold/25 bg-gold/5 px-3.5 py-2 text-[9px] font-futuristic uppercase tracking-[0.18em] text-gold">
            <Box className="h-3.5 w-3.5" /> Interactive WebGL Showroom
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <section className="relative overflow-hidden border border-white/10 bg-[#111110] lg:col-span-8" aria-label="Interactive garment viewer">
            <Suspense
              fallback={
                <div className="flex h-[520px] items-center justify-center bg-[#111110] sm:h-[620px] lg:h-[min(72vh,760px)]">
                  <div className="flex items-center gap-3 text-[10px] font-futuristic uppercase tracking-[0.18em] text-silver">
                    <span className="h-3 w-3 animate-spin rounded-full border border-gold/30 border-t-gold" />
                    Loading interactive viewer
                  </div>
                </div>
              }
            >
              <GarmentViewer
                key={product.id}
                product={product}
                color={currentColor}
                autoRotate={autoRotate}
                className="h-[520px] sm:h-[620px] lg:h-[min(72vh,760px)]"
              />
            </Suspense>
            <button
              type="button"
              onClick={() => setAutoRotate((value) => !value)}
              aria-pressed={autoRotate}
              className={`absolute left-4 top-14 inline-flex items-center gap-2 border px-3 py-2 text-[9px] font-futuristic uppercase tracking-[0.16em] backdrop-blur-sm transition-colors sm:left-5 sm:top-16 ${
                autoRotate
                  ? 'border-gold bg-gold text-obsidian'
                  : 'border-white/15 bg-obsidian/75 text-silver hover:border-gold/60 hover:text-gold'
              }`}
            >
              <RotateCw className={`h-3.5 w-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
              {autoRotate ? 'Stop rotation' : 'Auto rotate'}
            </button>
            <div className="absolute bottom-5 left-5 hidden max-w-[58%] sm:block">
              <p className="text-[9px] font-futuristic uppercase tracking-[0.2em] text-gold">{product.collection}</p>
              <p className="mt-1 font-display text-2xl text-ivory">{product.name}</p>
            </div>
          </section>

          <aside className="flex flex-col border border-white/10 bg-carbon/55 p-5 sm:p-7 lg:col-span-4">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="min-w-0">
                <p className="text-[9px] font-futuristic uppercase tracking-[0.2em] text-gold">Select a piece</p>
                <h2 className="mt-1 font-display text-2xl text-ivory">Atelier collection</h2>
              </div>
              <span className="shrink-0 border border-white/10 px-2.5 py-1.5 text-[9px] font-futuristic uppercase tracking-[0.14em] text-ash">
                {READY_PIECES.length} Pieces
              </span>
            </div>

            <label htmlFor="showroom-product" className="mb-2 mt-5 text-[9px] font-futuristic uppercase tracking-[0.2em] text-ash">
              Garment
            </label>
            <select
              id="showroom-product"
              value={product.slug}
              onChange={(event) => chooseProduct(event.target.value)}
              className="w-full appearance-none border border-white/15 bg-obsidian px-3.5 py-3 text-sm text-ivory outline-none transition-colors focus:border-gold"
            >
              {READY_PIECES.map((item) => (
                <option key={item.id} value={item.slug} className="bg-carbon">
                  {item.name}
                </option>
              ))}
            </select>

            <div className="mt-6 flex gap-4 border-b border-white/10 pb-5">
              <div className="h-24 w-20 shrink-0 overflow-hidden border border-white/10 bg-obsidian">
                <SmartImage src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex min-w-0 flex-col justify-center">
                <p className="text-[9px] font-futuristic uppercase tracking-[0.18em] text-ash">{product.categoryLabel}</p>
                <p className="mt-1 line-clamp-2 font-display text-xl leading-tight text-ivory">{product.name}</p>
                <p className="mt-2 font-futuristic text-sm text-silver">{formatPrice(product.discountPrice ?? product.price)}</p>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-[9px] font-futuristic uppercase tracking-[0.2em] text-ash">Colorway</p>
                <span className="text-[10px] text-silver">{currentColor}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((variant) => (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setSelectedColor(variant.name)}
                    aria-label={`Select ${variant.name}`}
                    aria-pressed={currentColor === variant.name}
                    className={`relative h-9 w-9 rounded-full border p-1 transition-transform hover:scale-105 ${
                      currentColor === variant.name ? 'border-gold' : 'border-white/20'
                    }`}
                  >
                    <span className="block h-full w-full rounded-full border border-white/10" style={{ backgroundColor: variant.hex }} />
                    {currentColor === variant.name && <Check className="absolute inset-0 m-auto h-3.5 w-3.5 text-white drop-shadow" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-[9px] font-futuristic uppercase tracking-[0.2em] text-ash">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={currentSize === size}
                    className={`min-w-10 border px-3 py-2 text-[10px] font-futuristic transition-colors ${
                      currentSize === size
                        ? 'border-gold bg-gold text-obsidian'
                        : 'border-white/15 bg-obsidian/70 text-silver hover:border-gold/60'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-7">
              <Button
                size="lg"
                className="w-full"
                onClick={() => addToCart(product, { size: currentSize, color: currentColor })}
              >
                <ShoppingBag className="h-4 w-4" /> Add to Bag
              </Button>
              <Link
                to={`/product/${product.slug}`}
                className="mt-4 inline-flex items-center gap-2 text-[9px] font-futuristic uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
              >
                Full product details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            ['01', 'Rotate freely', 'Drag to inspect the front, back, and side profile.'],
            ['02', 'Inspect details', 'Zoom with your wheel, trackpad, or a two-finger pinch.'],
            ['03', 'Switch materials', 'Color selection updates the garment mesh in real time.'],
          ].map(([number, title, copy]) => (
            <div key={number} className="flex gap-4 border border-white/10 bg-carbon/30 p-4 sm:p-5">
              <span className="font-futuristic text-[10px] tracking-[0.1em] text-gold">{number}</span>
              <div>
                <p className="font-futuristic text-[10px] uppercase tracking-[0.16em] text-ivory">{title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ash">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FutureStudioPage({ mode }) {
  const cfg = STUDIO_CONFIG[mode] || STUDIO_CONFIG['try-on'];
  const Icon = cfg.icon;
  const readyPieces = PRODUCTS.filter((product) => product.has3DReady).slice(0, 4);

  return (
    <div className="min-h-screen bg-obsidian pb-24 pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="relative overflow-hidden border border-gold/25 bg-carbon/60 p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-15 blur-[100px]" style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }} />
          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2.5 border border-gold/40 bg-obsidian/80 px-3.5 py-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-gold" />
              <span className="text-[10px] font-futuristic uppercase tracking-[0.24em] text-gold">{cfg.phase}</span>
            </div>
            <div className="mb-3 flex items-center gap-3 text-silver">
              <Icon className="h-5 w-5 text-gold" strokeWidth={1.6} />
              <span className="text-[11px] font-futuristic uppercase tracking-[0.24em]">{cfg.eyebrow}</span>
            </div>
            <h1 className="font-display text-4xl leading-tight text-ivory sm:text-5xl lg:text-6xl">{cfg.title}</h1>
            <p className="mt-5 text-sm leading-relaxed text-silver/90 sm:text-base">{cfg.description}</p>
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {cfg.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 border border-white/10 bg-obsidian/70 px-4 py-3.5 text-xs text-ivory sm:text-sm">
                  <Sparkles className="h-4 w-4 shrink-0 text-gold" /> {feature}
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Button to="/collections">Browse Active Catalog <ArrowRight className="h-4 w-4" /></Button>
              <Button to="/" variant="outline">Return Home</Button>
            </div>
          </div>
        </Reveal>

        <section className="mt-16">
          <h2 className="mb-2 font-display text-3xl text-ivory">Pieces in the 3D pipeline</h2>
          <p className="mb-8 text-sm text-ash">Static photographs remain catalog references; the showroom uses generated 3D meshes until garment assets are added.</p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {readyPieces.map((item) => (
              <Link key={item.id} to={`/showroom?product=${item.slug}`} className="group flex flex-col overflow-hidden border border-white/10 bg-carbon/40">
                <div className="aspect-[3/4] overflow-hidden bg-obsidian">
                  <SmartImage src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
                <div className="flex items-center justify-between gap-2 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg text-ivory">{item.name}</p>
                    <p className="text-[9px] font-futuristic uppercase tracking-[0.18em] text-gold">Open in 3D showroom</p>
                  </div>
                  <Box className="h-4 w-4 shrink-0 text-gold" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function StudioPreviewPage({ mode = 'showroom' }) {
  return mode === 'showroom' ? <ShowroomPage /> : <FutureStudioPage mode={mode} />;
}
