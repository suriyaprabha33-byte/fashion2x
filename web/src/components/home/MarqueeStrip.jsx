import React from 'react';

const ITEMS = [
  'WEAR THE FUTURE. DEFINE YOUR STYLE.',
  'OBSIDIAN AW26 CAPSULE',
  'ITALIAN DOUBLE-FACED WOOL',
  '3D SHOWROOM • COMING PHASE 3',
  'COMPLIMENTARY EXPRESS COURIER',
  'BESPOKE DIGITAL ATELIER',
];

export default function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden bg-carbon/80 border-y border-white/[0.08] py-3.5 select-none">
      <div className="animate-marquee flex items-center gap-10">
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="text-[10px] font-futuristic uppercase tracking-[0.28em] text-silver/85">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-gold/80 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
