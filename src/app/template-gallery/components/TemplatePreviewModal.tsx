'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { X, Star, Users, Zap, Check } from 'lucide-react';
import type { Template } from '@/data/templates';
import IDCardMiniPreview from '@/components/IDCardMiniPreview';

interface TemplatePreviewModalProps {
  template: Template;
  onClose: () => void;
}

export default function TemplatePreviewModal({ template, onClose }: TemplatePreviewModalProps) {
  const [side, setSide] = useState<'front' | 'back'>('front');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-card rounded-3xl border border-border shadow-card-lg w-full max-w-2xl overflow-hidden scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-bold text-foreground">{template.name}</h2>
            <p className="text-sm text-muted-foreground">{template.category} Template</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Preview */}
          <div className="bg-muted/30 p-8 flex flex-col items-center justify-center gap-4 border-r border-border">
            {/* Side toggle */}
            <div className="flex gap-2 mb-2">
              {(['front', 'back'] as const).map((s) => (
                <button
                  key={`side-${s}`}
                  onClick={() => setSide(s)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    side === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {s === 'front' ? 'Front Side' : 'Back Side'}
                </button>
              ))}
            </div>

            <div className="w-full max-w-xs">
              <IDCardMiniPreview template={template} side={side} large />
            </div>

            {/* Color palette */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-muted-foreground">Colors:</span>
              {template.colors.map((color, ci) => (
                <div
                  key={`color-${template.id}-${ci}`}
                  className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1.5">
                <Star size={14} className="fill-accent text-accent" />
                <span className="text-sm font-bold text-foreground">{template.rating}</span>
                <span className="text-xs text-muted-foreground">rating</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users size={14} className="text-primary" />
                <span className="text-sm font-bold text-foreground font-tabular">{template.uses.toLocaleString()}</span>
                <span className="text-xs text-muted-foreground">uses</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{template.description}</p>

            {/* Features */}
            <div className="space-y-2 mb-6">
              <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Includes</p>
              {template.features.map((feat) => (
                <div key={`feat-${template.id}-${feat}`} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check size={14} className="text-emerald-500 flex-shrink-0" />
                  {feat}
                </div>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-3">
              <Link
                href={`/id-card-creator?template=${template.id}`}
                onClick={onClose}
                className="btn-primary w-full justify-center"
              >
                <Zap size={16} />
                Use This Template
              </Link>
              <button
                onClick={onClose}
                className="btn-ghost w-full justify-center"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}