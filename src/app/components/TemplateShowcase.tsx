'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';

const showcaseTemplates = [
  {
    id: 'showcase-corp-001',
    name: 'Executive Pro',
    category: 'Corporate',
    rating: 4.9,
    uses: '8.2k',
    gradient: 'from-violet-700 to-violet-900',
    accentColor: 'bg-amber-400',
    tagColor: 'bg-violet-500/20 text-violet-300',
  },
  {
    id: 'showcase-school-001',
    name: 'Scholar ID',
    category: 'School',
    rating: 4.8,
    uses: '5.4k',
    gradient: 'from-blue-600 to-blue-900',
    accentColor: 'bg-blue-300',
    tagColor: 'bg-blue-500/20 text-blue-300',
  },
  {
    id: 'showcase-hosp-001',
    name: 'MedStaff Card',
    category: 'Hospital',
    rating: 4.9,
    uses: '3.1k',
    gradient: 'from-teal-600 to-teal-900',
    accentColor: 'bg-teal-300',
    tagColor: 'bg-teal-500/20 text-teal-300',
  },
];

export default function TemplateShowcase() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              <Star size={14} className="fill-primary" />
              Top Templates
            </div>
            <h2 className="text-4xl font-extrabold text-foreground">
              Designs that
              <br />
              <span className="text-gradient">make an impression</span>
            </h2>
          </div>
          <Link
            href="/template-gallery"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-200 flex-shrink-0"
          >
            View all templates
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Template Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {showcaseTemplates?.map((template) => (
            <div
              key={template?.id}
              className="group card-base overflow-hidden hover:card-shadow-hover hover:-translate-y-2 transition-all duration-300"
            >
              {/* Preview */}
              <div className={`relative h-52 bg-gradient-to-br ${template?.gradient} p-6`}>
                {/* Mock ID Card inside */}
                <div className="absolute inset-4 rounded-xl bg-white/10 border border-white/20 overflow-hidden">
                  <div className="h-10 bg-white/10 flex items-center px-4 gap-2">
                    <div className="w-5 h-5 rounded-full bg-white/30" />
                    <div className="flex-1 h-1.5 bg-white/30 rounded" />
                    <div className="text-white/50 text-xs font-bold">{template?.category?.toUpperCase()}</div>
                  </div>
                  <div className="flex gap-3 p-4">
                    <div className="w-12 h-12 rounded-lg bg-white/20 flex-shrink-0" />
                    <div className="flex-1 space-y-1.5 pt-1">
                      <div className="h-2.5 w-24 bg-white/70 rounded" />
                      <div className="h-2 w-16 bg-white/40 rounded" />
                      <div className="h-2 w-20 bg-white/30 rounded" />
                    </div>
                  </div>
                </div>

                {/* Category badge */}
                <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold ${template?.tagColor}`}>
                  {template?.category}
                </div>
              </div>

              {/* Meta */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-foreground">{template?.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-accent text-accent" />
                    <span className="text-sm font-semibold text-foreground">{template?.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{template?.uses} cards created</span>
                  <Link
                    href="/id-card-creator"
                    className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-150"
                  >
                    Use Template
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}