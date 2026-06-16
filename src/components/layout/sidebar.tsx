'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  CreditCard, 
  Settings, 
  Activity, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className = '' }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Appointments', href: '/appointments', icon: Calendar },
    { name: 'Patients', href: '/patients', icon: Users },
    { name: 'Billing', href: '/billing', icon: CreditCard },
    { name: 'Staff Management', href: '/staff', icon: Settings },
  ];

  return (
    <aside 
      className={`bg-slate-900 text-slate-100 h-screen flex flex-col transition-all duration-300 border-r border-slate-800 relative ${
        isCollapsed ? 'w-20' : 'w-64'
      } ${className}`}
    >
      {/* Header / Logo */}
      <div className="h-16 flex items-center px-4 border-b border-slate-800 gap-3 overflow-hidden">
        <Activity className="h-8 w-8 text-blue-500 shrink-0" />
        {!isCollapsed && (
          <span className="font-bold text-lg tracking-wide bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent truncate">
            ClinicPlus
          </span>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group ${
                isActive 
                  ? 'bg-blue-600 text-white font-medium shadow-md shadow-blue-900/20' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`} />
              {!isCollapsed && <span className="truncate text-sm">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 bg-slate-800 text-slate-200 rounded-full p-1 border border-slate-700 hover:bg-slate-700 transition-colors shadow-lg"
      >
        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>
    </aside>
  );
}
