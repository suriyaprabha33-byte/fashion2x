import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ToastBanner() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] px-5 py-3 glass-gold shadow-gold flex items-center gap-3 max-w-[92vw]"
          role="status"
          aria-live="polite"
        >
          {toast.tone === 'gold' ? (
            <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-silver shrink-0" />
          )}
          <span className="text-xs font-futuristic tracking-[0.08em] text-ivory whitespace-nowrap truncate">
            {toast.message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
