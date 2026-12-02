'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  LayoutDashboard,
  UserPlus,
  BarChart2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const navItems = [
  {
    key: 'nav-dashboard',
    label: 'Risk Dashboard',
    href: '/',
    icon: LayoutDashboard,
    badge: 4,
  },
  {
    key: 'nav-patient-input',
    label: 'Patient Data Input',
    href: '/patient-data-input',
    icon: UserPlus,
    badge: null,
  },
  {
    key: 'nav-feature-analysis',
    label: 'Feature Analysis',
    href: '/feature-importance-analysis',
    icon: BarChart2,
    badge: null,
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className="relative flex flex-col h-screen bg-card border-r border-border transition-all duration-300 ease-in-out flex-shrink-0"
      style={{ width: collapsed ? 64 : 240 }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-border h-[60px]">
        <AppLogo size={28} />
        {!collapsed && (
          <span className="font-semibold text-base text-foreground whitespace-nowrap overflow-hidden">
            HealthPredict
          </span>
        )}
      </div>
      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-hidden">
        {!collapsed && (
          <p className="section-label px-2 mb-3">Navigation</p>
        )}
        {navItems?.map((item) => {
          const Icon = item?.icon;
          const isActive = pathname === item?.href;
          return (
            <Link
              key={item?.key}
              href={item?.href}
              title={collapsed ? item?.label : undefined}
              className={`flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium transition-colors duration-150 group relative ${
                isActive
                  ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && (
                <span className="flex-1 whitespace-nowrap">{item?.label}</span>
              )}
              {!collapsed && item?.badge !== null && (
                <span className="ml-auto text-xs font-semibold bg-danger text-white rounded-full px-1.5 py-0.5 leading-none">
                  {item?.badge}
                </span>
              )}
              {collapsed && item?.badge !== null && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>
      {/* Bottom */}
      <div className="px-2 py-4 border-t border-border space-y-2">
        {!collapsed && (
          <div className="flex items-center gap-2 px-2 py-2 rounded-md bg-muted">
            <ShieldCheck size={16} className="text-success flex-shrink-0" />
            <span className="text-xs text-muted-foreground">HIPAA Compliant</span>
          </div>
        )}
        <div className="flex items-center gap-2 px-2 py-2">
          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Activity size={14} className="text-primary" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground truncate">Dr. Sarah Chen</p>
              <p className="text-xs text-muted-foreground truncate">Clinical Analyst</p>
            </div>
          )}
        </div>
      </div>
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-[72px] w-6 h-6 bg-card border border-border rounded-full flex items-center justify-center shadow-sm hover:bg-muted transition-colors duration-150 z-10"
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? (
          <ChevronRight size={12} className="text-muted-foreground" />
        ) : (
          <ChevronLeft size={12} className="text-muted-foreground" />
        )}
      </button>
    </aside>
  );
}