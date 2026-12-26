import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Box, ChevronDown } from 'lucide-react';
import { HERO_MEDIA } from '../../data/catalog';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-obsidian">
      {/* Full-bleed editorial background */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <SmartImage
          src={HERO_MEDIA.main}
          alt="VOGUE 3D tailored obsidian overcoat campaign"
          loading="eager"
          className="w-full h-full object-cover object-[65%_20%]"
          containerClassName="w-full h-full"
        />
        {/* Sculpted directional gradients for crisp left-side legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55" />
        {/* Subtle warm gold ambient aura */}
        <div
          className="absolute -left-24 top-1/3 w-[480px] h-[480px] rounded-full pointer-events-none opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
        />
      </motion.div>

      {/* Architectural vertical hairlines */}
      <div className="pointer-events-none absolute inset-y-0 left-8 lg:left-16 w-px bg-white/[0.06] hidden sm:block" />
      <div className="pointer-events-none absolute inset-y-0 right-8 lg:right-16 w-px bg-white/[0.06] hidden sm:block" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-3 mb-7"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] font-futuristic uppercase tracking-[0.32em] text-gold">
              AW26 Digital Atelier • Men&rsquo;s Couture
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-normal tracking-[0.02em] leading-[1.01] text-ivory"
          >
            THE FUTURE OF
            <br />
            <span className="italic font-light text-gold-light">MEN&rsquo;S FASHION</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            className="mt-7 text-base sm:text-lg text-silver/90 font-light max-w-xl leading-relaxed"
          >
            Explore fashion beyond reality. Architectural menswear engineered with Italian
            sartorial craft, real-time 3D inspection, and bespoke digital fitting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button to="/collections" size="lg">
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/showroom" variant="goldOutline" size="lg">
              <Box className="w-4 h-4" /> Enter 3D Showroom
            </Button>
          </motion.div>

          {/* Subtle Editorial Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.72 }}
            className="mt-16 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              { value: '10', label: 'Curated Categories' },
              { value: '360°', label: '3D Lab Architecture' },
              { value: 'AW26', label: 'Obsidian Capsule' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-futuristic text-xl sm:text-2xl text-ivory tracking-wider">
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] font-futuristic uppercase tracking-[0.2em] text-ash">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#categories"
        aria-label="Scroll down to categories"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ash hover:text-gold transition-colors"
      >
        <span className="text-[9px] font-futuristic uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </a>
    </section>
  );
}
