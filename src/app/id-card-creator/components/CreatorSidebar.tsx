'use client';
import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import {
  LayoutDashboard, LayoutTemplate, CreditCard, Users, Bookmark, Settings,
  ChevronLeft, ChevronRight, Home,
} from 'lucide-react';
import type { CreatorTab } from './IDCardCreatorShell';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeTab: CreatorTab;
  setActiveTab: (tab: CreatorTab) => void;
}

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', tab: null, href: '/' },
  { id: 'templates', icon: LayoutTemplate, label: 'Templates', tab: null, href: '/template-gallery' },
  { id: 'create', icon: CreditCard, label: 'Create Card', tab: 'user-info' as CreatorTab },
  { id: 'users', icon: Users, label: 'Users', tab: 'users' as CreatorTab, badge: null },
  { id: 'customize', icon: Settings, label: 'Customize', tab: 'customize' as CreatorTab },
  { id: 'export', icon: Bookmark, label: 'Export', tab: 'export' as CreatorTab },
];

export default function CreatorSidebar({ collapsed, onToggle, activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside
      className={`flex-shrink-0 flex flex-col bg-card border-r border-border sidebar-transition overflow-hidden ${
        collapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-2 p-4 border-b border-border h-14 ${collapsed ? 'justify-center' : ''}`}>
        <AppLogo size={50} />
        {!collapsed && (
          <span className="font-bold text-sm text-gradient truncate">Tushar Graphics</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto scrollbar-thin">
        {navItems.map((item) => {
          const isActive = item.tab ? activeTab === item.tab : false;
          return item.href ? (
            <Link
              key={`sidebar-${item.id}`}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'} ${collapsed ? 'justify-center px-0' : ''}`}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </Link>
          ) : (
            <button
              key={`sidebar-${item.id}`}
              onClick={() => item.tab && setActiveTab(item.tab)}
              title={collapsed ? item.label : undefined}
              className={`nav-item w-full ${isActive ? 'nav-item-active' : 'nav-item-inactive'} ${collapsed ? 'justify-center px-0' : ''}`}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {!collapsed && <span className="text-sm">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Home link */}
      <div className="p-2 border-t border-border">
        <Link
          href="/"
          title={collapsed ? 'Home' : undefined}
          className={`nav-item nav-item-inactive w-full ${collapsed ? 'justify-center px-0' : ''}`}
        >
          <Home size={18} className="flex-shrink-0" />
          {!collapsed && <span className="text-sm">Back to Home</span>}
        </Link>
      </div>

      {/* Collapse Toggle */}
      <div className="p-2 border-t border-border">
        <button
          onClick={onToggle}
          className={`nav-item nav-item-inactive w-full ${collapsed ? 'justify-center px-0' : 'justify-end'}`}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : (
            <>
              <span className="text-xs text-muted-foreground flex-1">Collapse</span>
              <ChevronLeft size={16} />
            </>
          )}
        </button>
      </div>
    </aside>
  );
}