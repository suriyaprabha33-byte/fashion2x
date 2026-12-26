import React from 'react';
import { Sparkles, Ruler, Palette, ArrowRight, Box } from 'lucide-react';
import { HERO_MEDIA } from '../../data/catalog';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';

const HIGHLIGHTS = [
  {
    icon: Box,
    title: '360° Garment Inspection',
    desc: 'Interactive Three.js showroom with zoom, camera presets, and PBR fabric lighting.',
  },
  {
    icon: Ruler,
    title: 'Avatar & Body Sizing',
    desc: 'Select male avatar silhouettes and enter body measurements for digital fitting.',
  },
  {
    icon: Palette,
    title: 'Live Material Customizer',
    desc: 'Preview colorway swaps, hardware finishes, and custom monogram placements.',
  },
];

export default function VirtualTryOnPromo() {
  return (
    <section className="py-20 lg:py-28 bg-obsidian relative overflow-hidden">
      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-15 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-carbon/50 border border-gold/20 p-6 sm:p-10 lg:p-14">
          {/* Editorial Visual */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-obsidian">
              <SmartImage
                src={HERO_MEDIA.tryOn}
                alt="VOGUE 3D Virtual Try-On Studio editorial preview"
                className="w-full h-full object-cover object-top"
                containerClassName="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/20" />
              {/* Honest staging badge */}
              <div className="absolute bottom-5 left-5 right-5 glass-gold px-4 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-[11px] font-futuristic uppercase tracking-[0.2em] text-ivory">
                    Interactive 3D Studio
                  </span>
                </div>
                <span className="text-[10px] font-futuristic uppercase tracking-[0.18em] text-gold whitespace-nowrap">
                  Phases 3–4 Roadmap
                </span>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={0.12} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gold/80" />
              <span className="text-[11px] font-futuristic uppercase tracking-[0.28em] text-gold">
                VOGUE 3D Digital Lab
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-[1.08]">
              Virtual Try-On &amp;{' '}
              <span className="italic text-gold-light">Bespoke Customizer</span>
            </h2>

            <p className="text-sm sm:text-base text-ash leading-relaxed">
              Experience tailoring reimagined for the browser and mobile. Our upcoming
              WebGL showroom and rigged avatar studio bring 360-degree garment inspection
              and material customization directly into your hands.
            </p>

            <div className="space-y-4 pt-2">
              {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 border border-gold/35 bg-obsidian/70 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-gold" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="font-futuristic text-xs uppercase tracking-[0.18em] text-ivory">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ash mt-1 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3.5">
              <Button to="/try-on">
                Preview Try-On Lab <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/customizer" variant="outline">
                Open Customizer
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
