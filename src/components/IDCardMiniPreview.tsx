import React from 'react';
import type { Template } from '@/data/templates';

interface IDCardMiniPreviewProps {
  template: Template;
  side?: 'front' | 'back';
  large?: boolean;
}

export default function IDCardMiniPreview({ template, side = 'front', large = false }: IDCardMiniPreviewProps) {
  const w = large ? 240 : 160;
  const h = large ? 151 : 101;

  if (side === 'back') {
    return (
      <div
        className="rounded-xl overflow-hidden border border-white/10 shadow-id-card mx-auto"
        style={{
          width: w,
          height: h,
          background: `linear-gradient(135deg, ${template.colors[0]}dd, ${template.colors[1] || template.colors[0]}ff)`,
        }}
      >
        <div className="w-full h-full flex flex-col p-3 gap-2">
          <div className="flex-1 grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, qi) => (
              <div key={`qr-b-${qi}`} className="bg-white/20 rounded-sm" />
            ))}
          </div>
          <div className="space-y-1">
            <div className="h-1.5 bg-white/30 rounded w-3/4" />
            <div className="h-1 bg-white/20 rounded w-1/2" />
          </div>
          <div className="h-4 bg-white/10 rounded flex items-center px-1 gap-px">
            {Array.from({ length: 20 }).map((_, bi) => (
              <div
                key={`bar-b-${bi}`}
                className="bg-white/60 rounded-sm"
                style={{ width: 2, height: bi % 3 === 0 ? 12 : bi % 2 === 0 ? 10 : 8 }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl overflow-hidden border border-white/10 shadow-id-card mx-auto"
      style={{
        width: w,
        height: h,
        background: `linear-gradient(135deg, ${template.colors[0]}ee, ${template.colors[1] || template.colors[0]}ff)`,
      }}
    >
      {/* Header */}
      <div className="h-8 bg-black/20 flex items-center px-3 gap-2">
        <div className="w-4 h-4 rounded-full bg-white/30" />
        <div className="flex-1 h-1.5 bg-white/30 rounded" />
        <div className="text-white/50 font-bold" style={{ fontSize: large ? 7 : 5 }}>
          {template.category.toUpperCase()}
        </div>
      </div>
      {/* Body */}
      <div className="flex gap-2 p-2">
        <div className="w-10 h-10 rounded-lg bg-white/20 flex-shrink-0" />
        <div className="flex-1 space-y-1 pt-0.5">
          <div className="h-2 bg-white/80 rounded w-3/4" />
          <div className="h-1.5 bg-white/50 rounded w-1/2" />
          <div className="h-1.5 bg-white/30 rounded w-2/3" />
          {large && <div className="inline-block mt-1 px-2 py-0.5 rounded-full bg-white/20 text-white/70" style={{ fontSize: 6 }}>DEPT</div>}
        </div>
      </div>
    </div>
  );
}