'use client';
import React, { useState } from 'react';
import { Palette, Type, Layout, Eye, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useIDCard } from '@/context/IDCardContext';
import toast from 'react-hot-toast';

export type PhotoShape = 'circle' | 'rounded' | 'square';

export interface IDCardCustomization {
  bgFrom: string;
  bgTo: string;
  textColor: string;
  accentColor: string;
  borderColor: string;
  borderWidth: number;
  fontFamily: string;
  nameFontSize: number;
  detailFontSize: number;
  orientation: 'landscape' | 'portrait';
  photoShape: PhotoShape;
  cardRadius: number;
  photoSize: number;
  logoSize: number;
  showQR: boolean;
  showBarcode: boolean;
  showLogo: boolean;
  showPhoto: boolean;
  showBloodGroup: boolean;
  showAddress: boolean;
  showEmergencyContact: boolean;
  showSignature: boolean;
  showValidTill: boolean;
  showDepartment: boolean;
}

export const defaultCustomization: IDCardCustomization = {
  bgFrom: '#6C3FE8',
  bgTo: '#4C1D95',
  textColor: '#FFFFFF',
  accentColor: '#F59E0B',
  borderColor: '#FFFFFF',
  borderWidth: 2,
  fontFamily: 'Plus Jakarta Sans',
  nameFontSize: 16,
  detailFontSize: 11,
  orientation: 'landscape',
  photoShape: 'rounded',
  cardRadius: 12,
  photoSize: 64,
  logoSize: 40,
  showQR: true,
  showBarcode: false,
  showLogo: true,
  showPhoto: true,
  showBloodGroup: true,
  showAddress: false,
  showEmergencyContact: true,
  showSignature: false,
  showValidTill: true,
  showDepartment: true,
};

const fontOptions = [
  { value: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans' },
  { value: 'DM Sans', label: 'DM Sans' },
  { value: 'Manrope', label: 'Manrope' },
  { value: 'IBM Plex Sans', label: 'IBM Plex Sans' },
  { value: 'Geist', label: 'Geist' },
];

const gradientPresets = [
  { label: 'Corporate Violet', from: '#6C3FE8', to: '#4C1D95' },
  { label: 'Ocean Blue', from: '#1D4ED8', to: '#0C4A6E' },
  { label: 'Forest Green', from: '#065F46', to: '#14532D' },
  { label: 'Sunset Gold', from: '#B45309', to: '#92400E' },
  { label: 'Rose Pink', from: '#BE185D', to: '#831843' },
  { label: 'Slate Dark', from: '#1E293B', to: '#0F172A' },
];

interface Section {
  id: string;
  label: string;
  icon: React.ElementType;
}

const sections: Section[] = [
  { id: 'colors', label: 'Colors & Background', icon: Palette },
  { id: 'typography', label: 'Typography', icon: Type },
  { id: 'layout', label: 'Layout & Shape', icon: Layout },
  { id: 'visibility', label: 'Element Visibility', icon: Eye },
];

export default function CustomizationTab() {
  const { customization, setCustomization } = useIDCard();
  const [openSection, setOpenSection] = useState<string>('colors');

  const update = (key: string, value: unknown) => {
    setCustomization((prev) => ({ ...prev, [key]: value }));
  };

  const resetToDefault = () => {
    setCustomization(defaultCustomization);
    toast.success('Reset to default settings.');
  };

  const toggleSection = (id: string) => {
    setOpenSection((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-1">Customize Card</h2>
          <p className="text-sm text-muted-foreground">Adjust colors, typography, and layout. Changes apply instantly.</p>
        </div>
        <button onClick={resetToDefault} className="btn-ghost gap-1.5 text-xs">
          <RotateCcw size={13} />
          Reset
        </button>
      </div>

      {sections.map((section) => (
        <div key={`section-${section.id}`} className="card-base overflow-hidden">
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <section.icon size={15} className="text-primary" />
              </div>
              <span className="text-sm font-semibold text-foreground">{section.label}</span>
            </div>
            {openSection === section.id ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
          </button>

          {openSection === section.id && (
            <div className="px-5 pb-5 border-t border-border pt-4 space-y-4 fade-in">
              {section.id === 'colors' && (
                <>
                  {/* Gradient Presets */}
                  <div>
                    <label className="label-text">Background Preset</label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {gradientPresets.map((preset) => (
                        <button
                          key={`preset-${preset.label}`}
                          onClick={() => {
                            update('bgFrom', preset.from);
                            update('bgTo', preset.to);
                          }}
                          className={`h-10 rounded-xl border-2 transition-all ${
                            customization.bgFrom === preset.from
                              ? 'border-primary scale-105' :'border-transparent hover:border-border'
                          }`}
                          style={{ background: `linear-gradient(135deg, ${preset.from}, ${preset.to})` }}
                          title={preset.label}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-text">Background From</label>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="color"
                          value={customization.bgFrom}
                          onChange={(e) => update('bgFrom', e.target.value)}
                          className="w-10 h-10 rounded-lg border border-border cursor-pointer"
                        />
                        <input
                          type="text"
                          value={customization.bgFrom}
                          onChange={(e) => update('bgFrom', e.target.value)}
                          className="input-field font-mono text-xs flex-1"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="label-text">Background To</label>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="color"
                          value={customization.bgTo}
                          onChange={(e) => update('bgTo', e.target.value)}
                          className="w-10 h-10 rounded-lg border border-border cursor-pointer"
                        />
                        <input
                          type="text"
                          value={customization.bgTo}
                          onChange={(e) => update('bgTo', e.target.value)}
                          className="input-field font-mono text-xs flex-1"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="label-text">Primary Text Color</label>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="color"
                          value={customization.textColor}
                          onChange={(e) => update('textColor', e.target.value)}
                          className="w-10 h-10 rounded-lg border border-border cursor-pointer"
                        />
                        <input
                          type="text"
                          value={customization.textColor}
                          onChange={(e) => update('textColor', e.target.value)}
                          className="input-field font-mono text-xs flex-1"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="label-text">Accent Color</label>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="color"
                          value={customization.accentColor}
                          onChange={(e) => update('accentColor', e.target.value)}
                          className="w-10 h-10 rounded-lg border border-border cursor-pointer"
                        />
                        <input
                          type="text"
                          value={customization.accentColor}
                          onChange={(e) => update('accentColor', e.target.value)}
                          className="input-field font-mono text-xs flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-text">Border Color</label>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="color"
                          value={customization.borderColor}
                          onChange={(e) => update('borderColor', e.target.value)}
                          className="w-10 h-10 rounded-lg border border-border cursor-pointer"
                        />
                        <input
                          type="text"
                          value={customization.borderColor}
                          onChange={(e) => update('borderColor', e.target.value)}
                          className="input-field font-mono text-xs flex-1"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="label-text">Border Width</label>
                      <div className="flex items-center gap-3 mt-1">
                        <input
                          type="range"
                          min={0}
                          max={8}
                          value={customization.borderWidth}
                          onChange={(e) => update('borderWidth', Number(e.target.value))}
                          className="flex-1 accent-primary"
                        />
                        <span className="text-sm font-mono text-muted-foreground w-8 text-right">{customization.borderWidth}px</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {section.id === 'typography' && (
                <>
                  <div>
                    <label className="label-text">Font Family</label>
                    <select
                      value={customization.fontFamily}
                      onChange={(e) => update('fontFamily', e.target.value)}
                      className="input-field mt-1"
                    >
                      {fontOptions.map((f) => (
                        <option key={`font-${f.value}`} value={f.value}>{f.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-text">Name Font Size</label>
                      <div className="flex items-center gap-3 mt-1">
                        <input
                          type="range"
                          min={10}
                          max={24}
                          value={customization.nameFontSize}
                          onChange={(e) => update('nameFontSize', Number(e.target.value))}
                          className="flex-1 accent-primary"
                        />
                        <span className="text-sm font-mono text-muted-foreground w-8 text-right">{customization.nameFontSize}px</span>
                      </div>
                    </div>
                    <div>
                      <label className="label-text">Detail Font Size</label>
                      <div className="flex items-center gap-3 mt-1">
                        <input
                          type="range"
                          min={8}
                          max={16}
                          value={customization.detailFontSize}
                          onChange={(e) => update('detailFontSize', Number(e.target.value))}
                          className="flex-1 accent-primary"
                        />
                        <span className="text-sm font-mono text-muted-foreground w-8 text-right">{customization.detailFontSize}px</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {section.id === 'layout' && (
                <>
                  <div>
                    <label className="label-text">Card Orientation</label>
                    <div className="flex gap-3 mt-2">
                      {(['landscape', 'portrait'] as const).map((orient) => (
                        <button
                          key={`orient-${orient}`}
                          onClick={() => update('orientation', orient)}
                          className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                            customization.orientation === orient
                              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/40'
                          }`}
                        >
                          <div
                            className={`rounded border-2 border-current ${
                              orient === 'landscape' ? 'w-12 h-8' : 'w-8 h-12'
                            } ${customization.orientation === orient ? 'text-primary' : 'text-muted-foreground'}`}
                          />
                          <span className={`text-xs font-semibold capitalize ${customization.orientation === orient ? 'text-primary' : 'text-muted-foreground'}`}>
                            {orient}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="label-text">Photo Shape</label>
                    <div className="flex gap-3 mt-2">
                      {(['circle', 'square', 'rounded'] as const).map((shape) => (
                        <button
                          key={`shape-${shape}`}
                          onClick={() => update('photoShape', shape)}
                          className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                            customization.photoShape === shape
                              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/40'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 bg-primary/20 ${
                              shape === 'circle' ? 'rounded-full' : shape === 'rounded' ? 'rounded-xl' : 'rounded-none'
                            }`}
                          />
                          <span className={`text-xs font-semibold capitalize ${customization.photoShape === shape ? 'text-primary' : 'text-muted-foreground'}`}>
                            {shape}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-text">Card Border Radius</label>
                      <div className="flex items-center gap-3 mt-1">
                        <input
                          type="range"
                          min={0}
                          max={24}
                          value={customization.cardRadius}
                          onChange={(e) => update('cardRadius', Number(e.target.value))}
                          className="flex-1 accent-primary"
                        />
                        <span className="text-sm font-mono text-muted-foreground w-8 text-right">{customization.cardRadius}px</span>
                      </div>
                    </div>
                    <div>
                      <label className="label-text">Photo Size</label>
                      <div className="flex items-center gap-3 mt-1">
                        <input
                          type="range"
                          min={40}
                          max={100}
                          value={customization.photoSize}
                          onChange={(e) => update('photoSize', Number(e.target.value))}
                          className="flex-1 accent-primary"
                        />
                        <span className="text-sm font-mono text-muted-foreground w-8 text-right">{customization.photoSize}px</span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {section.id === 'visibility' && (
                <div className="space-y-3">
                  {[
                    { key: 'showQR', label: 'QR Code' },
                    { key: 'showBarcode', label: 'Barcode' },
                    { key: 'showLogo', label: 'Company Logo' },
                    { key: 'showPhoto', label: 'Profile Photo' },
                    { key: 'showBloodGroup', label: 'Blood Group' },
                    { key: 'showAddress', label: 'Address' },
                    { key: 'showEmergencyContact', label: 'Emergency Contact' },
                    { key: 'showSignature', label: 'Signature Line' },
                    { key: 'showValidTill', label: 'Valid Till Date' },
                    { key: 'showDepartment', label: 'Department Badge' },
                  ].map((item) => (
                    <div key={`vis-${item.key}`} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <span className="text-sm text-foreground">{item.label}</span>
                      <button
                        onClick={() => update(item.key, !customization[item.key as keyof typeof customization])}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                          customization[item.key as keyof typeof customization] ? 'bg-primary' : 'bg-muted-foreground/30'
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                            customization[item.key as keyof typeof customization] ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}