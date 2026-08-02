'use client';
import React from 'react';
import { Eye, EyeOff, Save, Undo2, Redo2 } from 'lucide-react';
import type { CreatorTab } from './IDCardCreatorShell';

interface CreatorTopbarProps {
  activeTab: CreatorTab;
  setActiveTab: (tab: CreatorTab) => void;
  previewVisible: boolean;
  onTogglePreview: () => void;
}

const tabs: { id: CreatorTab; label: string }[] = [
  { id: 'user-info', label: 'User Info' },
  { id: 'users', label: 'All Users' },
  { id: 'customize', label: 'Customize' },
  { id: 'export', label: 'Export' },
];

export default function CreatorTopbar({
  activeTab, setActiveTab, previewVisible, onTogglePreview,
}: CreatorTopbarProps) {
  return (
    <div className="h-14 bg-card border-b border-border flex items-center px-4 gap-4 flex-shrink-0">
      {/* Tabs */}
      <div className="flex items-center gap-1 flex-1">
        {tabs.map((tab) => (
          <button
            key={`topbar-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn ${activeTab === tab.id ? 'tab-btn-active' : 'tab-btn-inactive'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button className="btn-ghost p-2 h-8 w-8" title="Undo (Ctrl+Z)">
          <Undo2 size={15} />
        </button>
        <button className="btn-ghost p-2 h-8 w-8" title="Redo (Ctrl+Y)">
          <Redo2 size={15} />
        </button>
        <div className="w-px h-6 bg-border mx-1" />
        <button
          onClick={onTogglePreview}
          className="btn-ghost gap-1.5 text-xs px-3 h-8"
          title="Toggle preview panel"
        >
          {previewVisible ? <EyeOff size={14} /> : <Eye size={14} />}
          {previewVisible ? 'Hide Preview' : 'Show Preview'}
        </button>
        <button className="btn-primary gap-1.5 text-xs px-3 h-8">
          <Save size={14} />
          Save
        </button>
      </div>
    </div>
  );
}