'use client';
import React from 'react';
import Link from 'next/link';
import { Eye, Star, Zap, Users } from 'lucide-react';
import type { Template } from '@/data/templates';
import IDCardMiniPreview from '@/components/IDCardMiniPreview';

interface TemplateCardProps {
  template: Template;
  onPreview: () => void;
}

export default function TemplateCard({ template, onPreview }: TemplateCardProps) {
  return (
    <div className="group card-base overflow-hidden hover:card-shadow-hover hover:-translate-y-1.5 transition-all duration-300">
      {/* Card Preview Area */}
      <div className="relative h-48 overflow-hidden bg-muted/50 flex items-center justify-center p-4">
        <IDCardMiniPreview template={template} />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
          <button
            onClick={onPreview}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-foreground text-xs font-semibold hover:bg-white/90 transition-all active:scale-95"
          >
            <Eye size={14} />
            Preview
          </button>
          <Link
            href={`/id-card-creator?template=${template.id}`}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all active:scale-95"
          >
            <Zap size={14} />
            Use This
          </Link>
        </div>

        {/* Category Badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{ backgroundColor: template.categoryColor + '22', color: template.categoryColor }}
        >
          {template.category}
        </div>

        {/* Featured badge */}
        {template.featured && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold">
            ⭐ Featured
          </div>
        )}
      </div>

      {/* Card Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-bold text-foreground leading-tight">{template.name}</h3>
          <div className="flex items-center gap-0.5 flex-shrink-0">
            <Star size={11} className="fill-accent text-accent" />
            <span className="text-xs font-semibold text-foreground font-tabular">{template.rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Users size={11} />
            <span className="font-tabular">{template.uses.toLocaleString()}</span> used
          </div>
          <div className="flex gap-1">
            {template.colors.slice(0, 3).map((color, ci) => (
              <div
                key={`tc-${template.id}-${ci}`}
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}