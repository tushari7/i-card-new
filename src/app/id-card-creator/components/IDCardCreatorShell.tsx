'use client';
import React, { useState } from 'react';
import CreatorSidebar from './CreatorSidebar';
import CreatorTopbar from './CreatorTopbar';
import UserInfoTab from './UserInfoTab';
import UsersTableTab from './UsersTableTab';
import CustomizationTab from './CustomizationTab';
import ExportTab from './ExportTab';
import LivePreviewPanel from './LivePreviewPanel';
import { IDCardProvider } from '@/context/IDCardContext';

export type CreatorTab = 'user-info' | 'users' | 'customize' | 'export';
export type SidebarSection = 'dashboard' | 'templates' | 'create' | 'users' | 'saved' | 'settings';

export default function IDCardCreatorShell() {
  const [activeTab, setActiveTab] = useState<CreatorTab>('user-info');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(true);

  return (
    <IDCardProvider>
      <div className="flex h-screen bg-background overflow-hidden">
        {/* Sidebar */}
        <CreatorSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((v) => !v)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Topbar */}
          <CreatorTopbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            previewVisible={previewVisible}
            onTogglePreview={() => setPreviewVisible((v) => !v)}
          />

          {/* Content + Preview */}
          <div className="flex-1 flex overflow-hidden">
            {/* Center Panel */}
            <div className="flex-1 overflow-y-auto scrollbar-thin bg-muted/20">
              <div className="max-w-2xl mx-auto p-6">
                {activeTab === 'user-info' && <UserInfoTab />}
                {activeTab === 'users' && <UsersTableTab setActiveTab={setActiveTab} />}
                {activeTab === 'customize' && <CustomizationTab />}
                {activeTab === 'export' && <ExportTab />}
              </div>
            </div>

            {/* Right: Live Preview */}
            {previewVisible && (
              <div className="w-80 xl:w-96 border-l border-border bg-card overflow-y-auto scrollbar-thin flex-shrink-0">
                <LivePreviewPanel />
              </div>
            )}
          </div>
        </div>
      </div>
    </IDCardProvider>
  );
}