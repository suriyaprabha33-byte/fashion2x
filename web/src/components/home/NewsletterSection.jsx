import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="py-20 lg:py-28 bg-obsidian relative overflow-hidden border-t border-white/[0.06]"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[280px] opacity-15 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 72%)' }}
      />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center relative z-10">
        <Reveal>
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gold/70" />
            <span className="text-[11px] font-futuristic uppercase tracking-[0.28em] text-gold">
              Private Dispatch
            </span>
            <span className="h-px w-8 bg-gold/70" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl text-ivory leading-tight">
            Enter the Inner Circle
          </h2>

          <p className="mt-4 text-sm sm:text-base text-ash leading-relaxed max-w-xl mx-auto">
            Receive early invitations to numbered capsule releases, new digital atelier
            experiences, and private styling sessions.
          </p>

          {subscribed ? (
            <div className="mt-9 inline-flex items-center gap-3 px-6 py-4 glass-gold text-ivory">
              <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
              <span className="text-sm font-futuristic tracking-[0.06em]">
                Welcome to VOGUE 3D. Your invitation is registered locally.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-9 max-w-lg mx-auto flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="your@email.com"
                aria-label="Email address"
                className="flex-1 px-5 py-3.5 bg-carbon border border-white/15 text-sm text-ivory placeholder:text-ash/70 focus:outline-none focus:border-gold transition-colors"
              />
              <Button type="submit" size="lg">
                Subscribe <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          )}

          {error && (
            <p className="mt-3 text-xs text-red-400 font-futuristic" role="alert">
              {error}
            </p>
          )}

          <p className="mt-5 text-[11px] text-ash/75 tracking-wide">
            No spam. Unsubscribe anytime. API persistence connects in Phase 5.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
