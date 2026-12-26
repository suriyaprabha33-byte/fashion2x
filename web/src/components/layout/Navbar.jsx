import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, Box } from 'lucide-react';
import VogueLogo from '../brand/VogueLogo';
import { useStore } from '../../context/StoreContext';
import MobileDrawer from './MobileDrawer';

const NAV_LINKS = [
  { to: '/collections', label: 'Collections' },
  { to: '/collections/jackets', label: 'Outerwear' },
  { to: '/collections/formal-wear', label: 'Formal' },
  { to: '/showroom', label: '3D Showroom', accent: true },
  { to: '/try-on', label: 'Virtual Try-On' },
  { to: '/customizer', label: 'Customizer' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? 'bg-obsidian/88 backdrop-blur-xl border-b border-white/10 py-3.5'
            : 'bg-gradient-to-b from-obsidian/85 via-obsidian/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Left: Mobile toggle + Logo */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-ivory hover:text-gold transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <VogueLogo size="md" />
          </div>

          {/* Center: Primary Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-1.5 text-[11px] font-futuristic uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive
                      ? 'text-gold'
                      : link.accent
                        ? 'text-gold/90 hover:text-gold-light'
                        : 'text-silver hover:text-ivory'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.accent && <Box className="w-3.5 h-3.5" strokeWidth={1.6} />}
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="absolute -bottom-1.5 inset-x-0 h-px bg-gold shadow-gold-sm" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-silver hover:text-ivory transition-colors"
              aria-label="Search catalog"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/wishlist"
              className="relative p-2 text-silver hover:text-ivory transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-gold text-obsidian text-[9px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-silver hover:text-ivory transition-colors"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-gold text-obsidian text-[9px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
