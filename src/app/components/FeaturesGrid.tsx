'use client';
import React from 'react';
import { Layers, Sliders, Users, Eye, FileDown, Zap, Shield, Palette } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: '50+ Premium Templates',
    description: 'Corporate, school, hospital, event — professionally designed templates for every use case.',
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Sliders,
    title: 'Full Customization',
    description: 'Change colors, fonts, layout, add logos, photos, QR codes and signatures with ease.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Users,
    title: 'Batch Generation',
    description: 'Import multiple users and generate all ID cards at once. Save hours of manual work.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Eye,
    title: 'Live Preview',
    description: 'See changes in real-time on front and back sides before exporting. What you see is what you get.',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    icon: FileDown,
    title: 'High-Quality Export',
    description: 'Download as PNG or PDF at print-ready resolution. Single card or bulk export.',
    color: 'text-pink-500',
    bg: 'bg-pink-500/10',
  },
  {
    icon: Zap,
    title: 'Instant & Fast',
    description: 'No account needed. Start designing immediately. Your data stays in your browser.',
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
  },
  {
    icon: Shield,
    title: '100% Private',
    description: 'All data processed locally in your browser. Nothing uploaded to any server.',
    color: 'text-teal-500',
    bg: 'bg-teal-500/10',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Upload your company logo and set brand colors for consistent professional cards.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Zap size={14} />
            Everything you need
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Powerful features,
            <br />
            <span className="text-gradient">zero complexity</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From a single employee card to bulk generation for your entire organization — 
            Tushar Graphics handles it all without any learning curve.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features?.map((feature) => (
            <div
              key={`feature-${feature?.title}`}
              className="card-base p-6 hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300 group cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl ${feature?.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <feature.icon size={22} className={feature?.color} />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">{feature?.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature?.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}