'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Star, CheckCircle, Sparkles, Download, Users } from 'lucide-react';

const floatingBadges = [
  { icon: CheckCircle, text: 'Corporate Template', color: 'bg-green-500', top: '15%', left: '2%' },
  { icon: Download, text: 'Export as PDF/PNG', color: 'bg-blue-500', top: '60%', left: '0%' },
  { icon: Users, text: '50+ Batch Generated', color: 'bg-amber-500', top: '35%', right: '2%' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center gradient-hero overflow-hidden pt-16">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-96 h-96 blob-primary opacity-60 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 blob-accent opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blob-primary opacity-20 pointer-events-none" />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div className="slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-white/80 text-sm font-medium mb-6">
              <Sparkles size={14} className="text-accent" />
              India&apos;s #1 ID Card Designer
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-6">
              Design
              <br />
              <span className="text-gradient-gold">Professional</span>
              <br />
              ID Cards
              <br />
              <span className="text-white/70">in Minutes</span>
            </h1>

            <p className="text-lg text-white/60 mb-8 max-w-lg leading-relaxed">
              Create stunning ID cards for employees, students, and events with 50+ premium templates. 
              Customize every detail and export in high quality — no design skills needed.
            </p>

            {/* Trust signals */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex -space-x-2">
                {['bg-violet-400', 'bg-blue-400', 'bg-emerald-400', 'bg-amber-400', 'bg-pink-400']?.map((color, i) => (
                  <div
                    key={`avatar-${i}`}
                    className={`w-8 h-8 rounded-full ${color} border-2 border-white/20 flex items-center justify-center text-white text-xs font-bold`}
                    style={{ zIndex: 5 - i }}
                  >
                    {['R', 'P', 'S', 'A', 'M']?.[i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5]?.map((s) => (
                    <Star key={`star-${s}`} size={12} className="fill-accent text-accent" />
                  ))}
                  <span className="text-white/80 text-sm font-semibold ml-1">4.9/5</span>
                </div>
                <p className="text-white/50 text-xs">Trusted by 12,000+ organizations</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/id-card-creator"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base bg-accent text-accent-foreground hover:bg-accent/90 active:scale-95 transition-all duration-150 pulse-glow"
              >
                <Sparkles size={18} />
                Start Creating Free
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/template-gallery"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base glass-card text-white hover:bg-white/15 active:scale-95 transition-all duration-150"
              >
                <Play size={18} />
                Browse Templates
              </Link>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 mt-8">
              {['50+ Templates', 'Batch Export', 'PNG & PDF', 'No Watermark', 'Free to Use']?.map((f) => (
                <span
                  key={`pill-${f}`}
                  className="px-3 py-1 rounded-full glass-card text-white/70 text-xs font-medium"
                >
                  ✓ {f}
                </span>
              ))}
            </div>
          </div>

          {/* Right: ID Card Mockup */}
          <div className="relative flex justify-center items-center">
            {/* Floating badges */}
            {floatingBadges?.map((badge) => (
              <div
                key={`fbadge-${badge?.text}`}
                className="absolute z-20 hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl glass-card-light text-xs font-semibold text-foreground shadow-card-lg"
                style={{
                  top: badge?.top,
                  left: badge?.left,
                  right: badge?.right,
                }}
              >
                <div className={`w-5 h-5 rounded-full ${badge?.color} flex items-center justify-center`}>
                  <badge.icon size={10} className="text-white" />
                </div>
                {badge?.text}
              </div>
            ))}

            {/* Main ID Card Preview */}
            <div className="float-card relative">
              <div className="id-card-shadow rounded-2xl overflow-hidden" style={{ width: '280px', height: '176px' }}>
                {/* Corporate ID Card Mock */}
                <div className="w-full h-full relative bg-gradient-to-br from-violet-700 to-violet-900">
                  {/* Header bar */}
                  <div className="absolute top-0 left-0 right-0 h-10 bg-white/10 flex items-center px-4 gap-2">
                    <div className="w-6 h-6 rounded-full bg-white/30" />
                    <div className="flex-1">
                      <div className="h-2 w-24 bg-white/40 rounded" />
                    </div>
                    <div className="text-white/60 text-xs font-bold">TUSHAR CORP</div>
                  </div>
                  {/* Content */}
                  <div className="absolute top-12 left-4 right-4 flex gap-3 items-start">
                    <div className="w-14 h-14 rounded-xl bg-white/20 border-2 border-white/30 overflow-hidden flex items-center justify-center">
                      <div className="w-10 h-10 rounded-lg bg-white/40" />
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="h-3 w-28 bg-white rounded mb-1.5" />
                      <div className="h-2 w-20 bg-white/60 rounded mb-1" />
                      <div className="h-2 w-16 bg-white/40 rounded mb-2" />
                      <div className="inline-block px-2 py-0.5 rounded-full bg-accent text-xs text-white font-bold">Engineering</div>
                    </div>
                  </div>
                  {/* Footer */}
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-white/10 flex items-center justify-between px-4">
                    <div className="h-2 w-20 bg-white/30 rounded" />
                    <div className="w-8 h-6 bg-white/20 rounded flex items-center justify-center">
                      <div className="grid grid-cols-3 gap-px">
                        {Array.from({ length: 9 })?.map((_, qi) => (
                          <div key={`qr-${qi}`} className="w-1 h-1 bg-white/70 rounded-sm" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Second card (behind) */}
              <div
                className="absolute -bottom-4 -right-4 rounded-2xl overflow-hidden opacity-60"
                style={{ width: '260px', height: '164px', zIndex: -1 }}
              >
                <div className="w-full h-full bg-gradient-to-br from-blue-600 to-blue-900" />
              </div>

              {/* Third card (further behind) */}
              <div
                className="absolute -bottom-8 -right-8 rounded-2xl overflow-hidden opacity-30"
                style={{ width: '240px', height: '152px', zIndex: -2 }}
              >
                <div className="w-full h-full bg-gradient-to-br from-emerald-600 to-emerald-900" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 40C480 80 240 0 0 40L0 80Z" fill="var(--background)" />
        </svg>
      </div>
    </section>
  );
}