'use client';
import React, { useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useIDCard } from '@/context/IDCardContext';
import IDCardFront from './IDCardFront';
import IDCardBack from './IDCardBack';

type ViewDevice = 'desktop' | 'tablet' | 'mobile';

export default function LivePreviewPanel() {
  const { currentUser, customization } = useIDCard();
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [isFlipped, setIsFlipped] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [device] = useState<ViewDevice>('desktop');

  const handleFlip = () => {
    setIsFlipped((v) => !v);
    setSide((s) => (s === 'front' ? 'back' : 'front'));
  };

  const isLandscape = customization.orientation === 'landscape';

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between flex-shrink-0">
        <p className="text-sm font-semibold text-foreground">Live Preview</p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
            className="w-7 h-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted flex items-center justify-center transition-all"
            title="Zoom out"
          >
            <ZoomOut size={13} />
          </button>
          <span className="text-xs font-mono text-muted-foreground w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}
            className="w-7 h-7 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted flex items-center justify-center transition-all"
            title="Zoom in"
          >
            <ZoomIn size={13} />
          </button>
        </div>
      </div>

      {/* Side Toggle */}
      <div className="px-4 py-2 border-b border-border flex items-center gap-2 flex-shrink-0">
        {(['front', 'back'] as const).map((s) => (
          <button
            key={`preview-side-${s}`}
            onClick={() => setSide(s)}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              side === s ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            {s === 'front' ? 'Front' : 'Back'}
          </button>
        ))}
        <button
          onClick={handleFlip}
          className="w-8 h-8 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 flex items-center justify-center transition-all flex-shrink-0"
          title="Flip card"
        >
          <RotateCcw size={14} />
        </button>
      </div>

      {/* Preview Area */}
      <div className="flex-1 flex items-center justify-center p-6 bg-muted/20 overflow-hidden">
        <div
          className="flip-container"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
        >
          <div className={`flip-card ${isFlipped ? 'flipped' : ''}`}>
            {/* Front */}
            <div className="flip-front absolute inset-0">
              {side === 'front' && (
                <IDCardFront user={currentUser} customization={customization} />
              )}
            </div>
            {/* Back */}
            <div className="flip-back">
              {side === 'back' && (
                <IDCardBack user={currentUser} customization={customization} />
              )}
            </div>
          </div>

          {/* Static non-flip display */}
          {!isFlipped && side === 'front' && <IDCardFront user={currentUser} customization={customization} />}
          {!isFlipped && side === 'back' && <IDCardBack user={currentUser} customization={customization} />}
        </div>
      </div>

      {/* Bottom info */}
      <div className="px-4 py-3 border-t border-border flex-shrink-0">
        <p className="text-xs text-muted-foreground text-center">
          {isLandscape ? '85.6 × 54mm (CR80 Standard)' : '54 × 85.6mm (Portrait)'}
          {' · '}
          <span className="text-primary font-medium">{customization.orientation}</span>
        </p>
      </div>
    </div>
  );
}