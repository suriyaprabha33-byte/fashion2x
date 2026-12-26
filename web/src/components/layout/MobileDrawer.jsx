import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X, Box, Sparkles, Sliders } from 'lucide-react';
import VogueLogo from '../brand/VogueLogo';
import { CATEGORIES } from '../../data/catalog';

export default function MobileDrawer({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-[86%] max-w-sm bg-obsidian border-r border-white/10 flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <VogueLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-silver hover:text-gold transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-6 space-y-7 flex-1">
              {/* Studios */}
              <div className="space-y-3">
                <p className="text-[10px] font-futuristic uppercase tracking-[0.26em] text-gold">
                  Interactive Labs
                </p>
                <div className="grid gap-2">
                  {[
                    { to: '/showroom', label: '3D Product Showroom', icon: Box, tag: 'Live' },
                    { to: '/try-on', label: 'Virtual Try-On Studio', icon: Sparkles, tag: 'Phase 4' },
                    { to: '/customizer', label: 'Clothing Customizer', icon: Sliders, tag: 'Phase 4' },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className="flex items-center justify-between px-4 py-3 bg-carbon border border-gold/25 hover:border-gold transition-colors"
                    >
                      <span className="flex items-center gap-3 text-xs font-futuristic uppercase tracking-[0.18em] text-ivory">
                        <item.icon className="w-4 h-4 text-gold" />
                        {item.label}
                      </span>
                      <span className="text-[10px] text-gold/80 tracking-wider">{item.tag}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-futuristic uppercase tracking-[0.26em] text-ash">
                    Categories
                  </p>
                  <Link
                    to="/collections"
                    onClick={onClose}
                    className="text-[10px] uppercase tracking-[0.2em] text-gold hover:underline"
                  >
                    View All
                  </Link>
                </div>
                <ul className="divide-y divide-white/5">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        to={`/collections/${cat.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between py-2.5 text-sm text-silver hover:text-ivory transition-colors"
                      >
                        <span>{cat.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-5 border-t border-white/10 text-[11px] text-ash">
              Wear the Future. Define Your Style.
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
