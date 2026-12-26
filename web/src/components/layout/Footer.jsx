import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Twitter, Youtube, Globe } from 'lucide-react';
import VogueLogo from '../brand/VogueLogo';

const FOOTER_COLUMNS = [
  {
    title: 'Collections',
    links: [
      { label: 'All Arrivals', to: '/collections' },
      { label: 'Jackets & Coats', to: '/collections/jackets' },
      { label: 'Formal Wear', to: '/collections/formal-wear' },
      { label: 'Hoodies', to: '/collections/hoodies' },
      { label: 'Sneakers', to: '/collections/sneakers' },
      { label: 'Premium Capsules', to: '/collections/premium-collections' },
    ],
  },
  {
    title: 'Digital Atelier',
    links: [
      { label: '3D Product Showroom', to: '/showroom' },
      { label: 'Virtual Try-On Studio', to: '/try-on' },
      { label: 'Clothing Customizer', to: '/customizer' },
      { label: 'Wishlist', to: '/wishlist' },
    ],
  },
  {
    title: 'Client Care',
    links: [
      { label: 'Sizing & Fit Guide', to: '/collections' },
      { label: 'Shipping & Returns', to: '/collections' },
      { label: 'Private Styling', to: '/try-on' },
      { label: 'Authenticity Guarantee', to: '/showroom' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-white/10 text-silver">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <VogueLogo size="lg" showTagline />
            <p className="text-sm text-ash leading-relaxed max-w-sm">
              Architectural menswear engineered at the intersection of Italian sartorial
              craft and real-time 3D retail technology. Built for web, mobile, and the
              digital wardrobe of tomorrow.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'X / Twitter' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Globe, label: 'Global Atelier' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#newsletter"
                  aria-label={label}
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-silver hover:text-gold hover:border-gold transition-colors duration-300"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-futuristic text-[11px] uppercase tracking-[0.26em] text-ivory mb-5">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-1.5 text-sm text-ash hover:text-gold transition-colors duration-300"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ash tracking-[0.12em]">
          <p>© {new Date().getFullYear()} VOGUE 3D Atelier. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Obsidian Edition • INR (₹)</span>
            <span className="text-gold/80">Digital Atelier · Web</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
