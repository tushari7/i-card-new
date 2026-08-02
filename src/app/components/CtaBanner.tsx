'use client';
import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-hero p-12 lg:p-16 text-center">
          {/* Background elements */}
          <div className="absolute top-0 left-0 w-64 h-64 blob-primary opacity-40 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-64 h-64 blob-accent opacity-30 pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-white/80 text-sm font-semibold mb-6">
              <Sparkles size={14} className="text-accent" />
              Free forever, no account needed
            </div>

            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Ready to create your
              <br />
              <span className="text-gradient-gold">first ID card?</span>
            </h2>

            <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
              Join 12,000+ organizations who trust Tushar Graphics for their professional ID card needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/id-card-creator"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base bg-accent text-accent-foreground hover:bg-accent/90 active:scale-95 transition-all duration-150"
              >
                <Sparkles size={18} />
                Create ID Card Free
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/template-gallery"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base glass-card text-white hover:bg-white/15 active:scale-95 transition-all duration-150"
              >
                Browse 50+ Templates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}