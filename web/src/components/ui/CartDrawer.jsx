import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../data/catalog';
import SmartImage from './SmartImage';
import Button from './Button';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    showToast,
  } = useStore();

  const freeShippingThreshold = 15000;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[80] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md h-full bg-obsidian border-l border-white/10 flex flex-col shadow-elevated"
            aria-label="Shopping bag"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-gold" />
                <h2 className="font-futuristic text-xs uppercase tracking-[0.26em] text-ivory">
                  Your Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 text-silver hover:text-gold transition-colors"
                aria-label="Close bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Shipping Notice */}
            {cart.length > 0 && (
              <div className="px-6 py-3 bg-carbon/80 border-b border-white/5 text-[11px] text-silver">
                {remaining === 0 ? (
                  <span className="text-gold">Complimentary express courier unlocked.</span>
                ) : (
                  <span>
                    Add <strong className="text-ivory">{formatPrice(remaining)}</strong> more
                    for complimentary express shipping.
                  </span>
                )}
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-ash/40 mb-4" strokeWidth={1.2} />
                  <p className="font-display text-2xl text-ivory mb-2">Your bag is empty</p>
                  <p className="text-sm text-ash max-w-xs mb-7">
                    Explore tailored silhouettes and numbered capsules crafted in our digital
                    atelier.
                  </p>
                  <Button onClick={() => setIsCartOpen(false)} to="/collections">
                    Explore Collection
                  </Button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-5 border-b border-white/10 last:border-b-0"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="w-20 h-28 shrink-0 bg-carbon overflow-hidden"
                    >
                      <SmartImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={() => setIsCartOpen(false)}
                            className="font-display text-lg text-ivory hover:text-gold transition-colors truncate"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-ash hover:text-red-400 transition-colors p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[11px] text-ash mt-0.5">
                          {item.color} • Size {item.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3">
                        <div className="inline-flex items-center border border-white/15">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, -1)}
                            className="w-7 h-7 flex items-center justify-center text-silver hover:text-gold"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs text-ivory font-futuristic">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.key, 1)}
                            className="w-7 h-7 flex items-center justify-center text-silver hover:text-gold"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-futuristic text-sm text-ivory">
                          {formatPrice(item.unitPrice * item.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-6 bg-carbon/90 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ash uppercase tracking-[0.18em] text-[11px] font-futuristic">
                    Estimated Subtotal
                  </span>
                  <span className="font-futuristic text-lg text-ivory">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <p className="flex items-center gap-2 text-[11px] text-ash">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
                  Secure Razorpay checkout & backend verification arrive in Phase 7.
                </p>
                <Button
                  className="w-full"
                  onClick={() => {
                    showToast('Server checkout & Razorpay integration scheduled for Phases 6–7.');
                  }}
                >
                  Continue to Checkout (Phase 7)
                </Button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
